import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { TOOLS } from "../src/data/tools";

interface DailySnapshot {
  date: string;
  stars: number;
}

interface SyncedStatsEntry {
  stars: number;
  starsGrowth30d: number;
  starsGrowthPercent: number;
  starsHistory: number[];
  dailySnapshots?: DailySnapshot[];
  forks: number;
  lastCommit: string;
  lastCommitHours: number;
  repoAge: string;
  repoAgeMonths: number;
  version: string;
  license: string;
  syncedAt: string;
}

const STATS_PATH = path.resolve(process.cwd(), "src/data/github-stats.json");
const KNOWN_LICENSES = new Set([
  "MIT",
  "Apache-2.0",
  "AGPL-3.0",
  "BSD-3-Clause",
  "MPL-2.0",
  "GPL-3.0",
  "Elastic-2.0",
]);

function formatRelativeHours(pushedAtIso: string): {
  label: string;
  hours: number;
} {
  const diffMs = Math.max(0, Date.now() - new Date(pushedAtIso).getTime());
  const hours = Math.max(1, Math.round(diffMs / (1000 * 60 * 60)));
  if (hours < 24) {
    return { label: `${hours} ${hours === 1 ? "hour" : "hours"} ago`, hours };
  }
  const days = Math.round(hours / 24);
  if (days < 30) {
    return { label: `${days} ${days === 1 ? "day" : "days"} ago`, hours };
  }
  const months = Math.max(1, Math.round(days / 30));
  return {
    label: `${months} ${months === 1 ? "month" : "months"} ago`,
    hours,
  };
}

function formatRepoAge(createdAtIso: string): {
  label: string;
  months: number;
} {
  const diffMs = Math.max(0, Date.now() - new Date(createdAtIso).getTime());
  const months = Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24 * 30.4)));
  if (months < 12) {
    return { label: `${months} ${months === 1 ? "month" : "months"}`, months };
  }
  const years = Math.round(months / 12);
  return { label: `${years} ${years === 1 ? "year" : "years"}`, months };
}

function normalizeLicense(spdx: string | null | undefined, fallback: string): string {
  if (!spdx || spdx === "NOASSERTION") return fallback;
  if (KNOWN_LICENSES.has(spdx)) return spdx;
  return fallback;
}

async function fetchJson(url: string, token?: string) {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "altstack-sync",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(url, { headers });
  return res;
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  let existing: Record<string, SyncedStatsEntry> = {};
  try {
    const raw = await readFile(STATS_PATH, "utf8");
    existing = JSON.parse(raw) as Record<string, SyncedStatsEntry>;
  } catch {
    existing = {};
  }

  let updated = 0;
  let rateLimited = false;

  for (const tool of TOOLS) {
    if (rateLimited) break;

    const repoUrl = `https://api.github.com/repos/${tool.repoSlug}`;
    const res = await fetchJson(repoUrl, token);

    if (res.status === 403 || res.status === 429) {
      console.warn(
        `[warn] GitHub API rate limit hit (${res.status}) at ${tool.repoSlug}. Stopping cleanly and keeping existing data.`
      );
      rateLimited = true;
      break;
    }

    if (!res.ok) {
      console.warn(`[skip] ${tool.slug} (${tool.repoSlug}): HTTP ${res.status}`);
      continue;
    }

    const repoData = (await res.json()) as {
      stargazers_count?: number;
      forks_count?: number;
      pushed_at?: string;
      created_at?: string;
      license?: { spdx_id?: string };
    };

    const prev = existing[tool.slug];
    const stars = repoData.stargazers_count ?? tool.stars;
    const forks = repoData.forks_count ?? tool.forks;
    const commitInfo = repoData.pushed_at
      ? formatRelativeHours(repoData.pushed_at)
      : { label: tool.lastCommit, hours: tool.lastCommitHours };
    const ageInfo = repoData.created_at
      ? formatRepoAge(repoData.created_at)
      : { label: tool.repoAge, months: tool.repoAgeMonths };
    const license = normalizeLicense(repoData.license?.spdx_id, tool.license);

    // Fetch latest release tag when authenticated (stays inside 60 req/hr cap otherwise)
    let version = prev?.version ?? tool.version;
    if (token) {
      const relRes = await fetchJson(`${repoUrl}/releases/latest`, token);
      if (relRes.ok) {
        const rel = (await relRes.json()) as { tag_name?: string };
        if (rel.tag_name) version = rel.tag_name;
      }
    }

    const today = new Date().toISOString().slice(0, 10);
    const currentMonth = today.slice(0, 7);
    const prevMonth = prev?.syncedAt?.slice(0, 7);

    const baseHistory = prev?.starsHistory ?? tool.starsHistory;
    const latestK = Number((stars / 1000).toFixed(1));
    let starsHistory: number[];
    if (baseHistory.length === 0) {
      starsHistory = [latestK];
    } else if (prevMonth === currentMonth) {
      // Same month: update the latest point in-place instead of shifting daily.
      starsHistory = [...baseHistory.slice(0, -1), latestK];
    } else if (baseHistory.length >= 12) {
      starsHistory = [...baseHistory.slice(1), latestK];
    } else {
      starsHistory = [...baseHistory, latestK];
    }

    // Track daily snapshots (up to 35 days) so 30d growth reflects real ~30d delta.
    const cutoff = new Date(Date.now() - 35 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const snapshots = (prev?.dailySnapshots ?? []).filter(
      (s) => s.date >= cutoff && s.date !== today
    );
    snapshots.push({ date: today, stars });
    snapshots.sort((a, b) => a.date.localeCompare(b.date));

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const baselineSnap =
      snapshots.find((s) => s.date >= thirtyDaysAgo && s.date < today) ?? null;

    let starsGrowth30d = prev?.starsGrowth30d ?? tool.starsGrowth30d;
    let starsGrowthPercent = prev?.starsGrowthPercent ?? tool.starsGrowthPercent;
    if (baselineSnap && baselineSnap.stars > 0) {
      const delta = stars - baselineSnap.stars;
      if (delta >= 0) {
        starsGrowth30d = delta;
        starsGrowthPercent = Number(
          ((delta / baselineSnap.stars) * 100).toFixed(1)
        );
      }
    }

    existing[tool.slug] = {
      stars,
      starsGrowth30d,
      starsGrowthPercent,
      starsHistory,
      dailySnapshots: snapshots,
      forks,
      lastCommit: commitInfo.label,
      lastCommitHours: commitInfo.hours,
      repoAge: ageInfo.label,
      repoAgeMonths: ageInfo.months,
      version,
      license,
      syncedAt: new Date().toISOString(),
    };
    updated++;
    console.log(
      `[ok] ${tool.slug}: ★ ${stars.toLocaleString("en-US")} | forks ${forks.toLocaleString("en-US")} | ${commitInfo.label}`
    );
  }

  await writeFile(STATS_PATH, JSON.stringify(existing, null, 2) + "\n", "utf8");
  console.log(`\nSynced ${updated}/${TOOLS.length} repositories to ${STATS_PATH}`);
}

main();
