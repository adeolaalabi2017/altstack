import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { TOOLS } from "../src/data/tools";
import { PROPRIETARY_TOOLS } from "../src/data/alternatives";

const OUT_DIR = path.resolve(process.cwd(), "public/logos");

const DOMAIN_OVERRIDES: Record<string, string> = {
  "claude-code": "claude.ai",
  "openai-api": "openai.com",
  "github-copilot": "github.com",
  langsmith: "langchain.com",
  notebooklm: "notebooklm.google.com",
  "wispr-flow": "wisprflow.ai",
  cursor: "cursor.com",
  v0: "v0.dev",
  lovable: "lovable.dev",
  midjourney: "midjourney.com",
  elevenlabs: "elevenlabs.io",
  pinecone: "pinecone.io",
  apify: "apify.com",
  browserbase: "browserbase.com",
  n8n: "n8n.io",
  perplexity: "perplexity.ai",
  chatgpt: "chatgpt.com",
  claude: "claude.ai",
};

function getHostname(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

async function fetchImage(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      },
    });
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) return null;
    const buf = new Uint8Array(await res.arrayBuffer());
    if (buf.byteLength < 350) return null;
    return buf;
  } catch {
    return null;
  }
}

async function resolveToolLogo(
  iconKey: string,
  websiteUrl: string,
  repoSlug?: string
): Promise<{ data: Uint8Array; source: string } | null> {
  const overrideDomain = DOMAIN_OVERRIDES[iconKey];
  const host = overrideDomain ?? getHostname(websiteUrl);
  const repoOwner = repoSlug ? repoSlug.split("/")[0] : null;

  const candidates: { url: string; label: string }[] = [];

  if (host && host !== "github.com" && !host.endsWith(".github.io")) {
    candidates.push({
      url: `https://www.google.com/s2/favicons?domain=${host}&sz=128`,
      label: `favicon:${host}`,
    });
  }

  if (repoOwner) {
    candidates.push({
      url: `https://github.com/${repoOwner}.png?size=128`,
      label: `github:${repoOwner}`,
    });
  }

  if (host && (host === "github.com" || host.endsWith(".github.io"))) {
    candidates.push({
      url: `https://www.google.com/s2/favicons?domain=${host}&sz=128`,
      label: `favicon:${host}`,
    });
  }

  for (const c of candidates) {
    const data = await fetchImage(c.url);
    if (data) {
      return { data, source: c.label };
    }
  }
  return null;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const entries = new Map<
    string,
    { iconKey: string; websiteUrl: string; repoSlug?: string }
  >();

  for (const tool of TOOLS) {
    entries.set(tool.iconKey, {
      iconKey: tool.iconKey,
      websiteUrl: tool.websiteUrl,
      repoSlug: tool.repoSlug,
    });
  }

  for (const alt of PROPRIETARY_TOOLS) {
    entries.set(alt.iconKey, {
      iconKey: alt.iconKey,
      websiteUrl: alt.websiteUrl,
    });
  }

  let ok = 0;
  const failures: string[] = [];
  const tiny: string[] = [];

  await Promise.all(
    Array.from(entries.values()).map(async (entry) => {
      const target = path.join(OUT_DIR, `${entry.iconKey}.png`);
      if (existsSync(target)) {
        ok++;
        return;
      }
      const result = await resolveToolLogo(
        entry.iconKey,
        entry.websiteUrl,
        entry.repoSlug
      );
      if (!result) {
        failures.push(entry.iconKey);
        return;
      }
      await writeFile(target, result.data);
      ok++;
      if (result.data.byteLength < 600) {
        tiny.push(`${entry.iconKey} (${result.data.byteLength}B via ${result.source})`);
      }
      console.log(
        `[ok] ${entry.iconKey}.png <- ${result.source} (${result.data.byteLength}B)`
      );
    })
  );

  console.log(`\nSummary: ${ok}/${entries.size} fetched.`);
  if (tiny.length > 0) console.log("Small files (<600B):", tiny);
  if (failures.length > 0) console.log("Failures:", failures);
}

main();
