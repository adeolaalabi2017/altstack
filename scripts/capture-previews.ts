import { mkdir, stat, unlink, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";
import { TOOLS } from "../src/data/tools";

const PREVIEWS_DIR = path.resolve(process.cwd(), "public/previews");
const MANIFEST_PATH = path.resolve(
  process.cwd(),
  "src/data/available-previews.json"
);
const CHROME_BIN = "/usr/bin/google-chrome";
const FORCE = process.argv.includes("--force");
const CONCURRENCY = 3;
const TIMEOUT_MS = 25_000;
const MIN_BYTES = 15_000;

async function captureOne(slug: string, url: string): Promise<boolean> {
  const outPath = path.join(PREVIEWS_DIR, `${slug}.png`);

  if (!FORCE && existsSync(outPath)) {
    try {
      const info = await stat(outPath);
      if (info.size >= MIN_BYTES) {
        return true;
      }
    } catch {
      // Re-capture
    }
  }

  const proc = spawn(
    CHROME_BIN,
    [
      "--headless=new",
      "--disable-gpu",
      // Keep the sandbox enabled: this captures untrusted third-party sites.
      // (If this ever runs as root, move capture into a non-root container.)
      "--hide-scrollbars",
      "--window-size=1280,720",
      "--virtual-time-budget=5000",
      `--screenshot=${outPath}`,
      url,
    ],
    {
      stdio: "ignore",
    }
  );

  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    try {
      proc.kill();
    } catch {
      // Ignore kill error
    }
  }, TIMEOUT_MS);

  await new Promise<void>((resolve) => {
    proc.once("exit", () => resolve());
    proc.once("error", () => resolve());
  });
  clearTimeout(timer);

  if (timedOut || !existsSync(outPath)) {
    try {
      if (existsSync(outPath)) await unlink(outPath);
    } catch {
      // Ignore cleanup error
    }
    return false;
  }

  try {
    const info = await stat(outPath);
    if (info.size < MIN_BYTES) {
      await unlink(outPath);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function main() {
  await mkdir(PREVIEWS_DIR, { recursive: true });

  const captured: string[] = [];
  const failed: string[] = [];
  let cursor = 0;

  async function worker() {
    while (cursor < TOOLS.length) {
      const tool = TOOLS[cursor++];
      const ok = await captureOne(tool.slug, tool.websiteUrl);
      if (ok) {
        captured.push(tool.slug);
        console.log(`[ok] ${tool.slug}.png <- ${tool.websiteUrl}`);
      } else {
        failed.push(tool.slug);
        console.log(`[skip] ${tool.slug} (${tool.websiteUrl})`);
      }
    }
  }

  await Promise.all(
    Array.from({ length: CONCURRENCY }, () => worker())
  );

  captured.sort();
  await writeFile(
    MANIFEST_PATH,
    JSON.stringify(captured, null, 2) + "\n",
    "utf8"
  );

  console.log(
    `\nSummary: ${captured.length}/${TOOLS.length} previews captured. Fallback mockups used for ${failed.length} tools.`
  );
}

main();
