import { existsSync } from "node:fs";
import path from "node:path";
import { TOOLS } from "../src/data/tools";
import { PROPRIETARY_TOOLS } from "../src/data/alternatives";
import { getAllSubcategories } from "../src/data/categories";
import { LICENSES } from "../src/data/licenses";
import { AI_LABS } from "../src/data/labs";
import availablePreviews from "../src/data/available-previews.json";

const errors: string[] = [];
const warnings: string[] = [];

const altSlugs = new Set(PROPRIETARY_TOOLS.map((a) => a.slug));
const subSlugs = new Set(getAllSubcategories().map((s) => s.slug));
const licNames = new Set(LICENSES.map((l) => l.name));

const seenToolSlugs = new Set<string>();
const seenRepoSlugs = new Set<string>();

for (const tool of TOOLS) {
  if (seenToolSlugs.has(tool.slug)) {
    errors.push(`Duplicate tool slug: ${tool.slug}`);
  }
  seenToolSlugs.add(tool.slug);

  if (seenRepoSlugs.has(tool.repoSlug)) {
    errors.push(`Duplicate repoSlug: ${tool.repoSlug}`);
  }
  seenRepoSlugs.add(tool.repoSlug);

  for (const alt of tool.alternatives) {
    if (!altSlugs.has(alt)) {
      errors.push(`Tool ${tool.slug} references unknown alternative: ${alt}`);
    }
  }
  for (const cat of tool.categories) {
    if (!subSlugs.has(cat)) {
      errors.push(`Tool ${tool.slug} references unknown category: ${cat}`);
    }
  }
  if (!licNames.has(tool.license)) {
    errors.push(`Tool ${tool.slug} has unknown license: ${tool.license}`);
  }
  if (!existsSync(path.resolve(process.cwd(), `public/logos/${tool.iconKey}.png`))) {
    warnings.push(`Missing logo for tool ${tool.slug}: public/logos/${tool.iconKey}.png`);
  }
}

for (const alt of PROPRIETARY_TOOLS) {
  if (!existsSync(path.resolve(process.cwd(), `public/logos/${alt.iconKey}.png`))) {
    warnings.push(`Missing logo for alternative ${alt.slug}: public/logos/${alt.iconKey}.png`);
  }
}

const KNOWN_MONOGRAM_KEYS = new Set(["lab-ssi"]);

for (const lab of AI_LABS) {
  if (
    !KNOWN_MONOGRAM_KEYS.has(lab.iconKey) &&
    !existsSync(path.resolve(process.cwd(), `public/logos/${lab.iconKey}.png`))
  ) {
    warnings.push(`Missing logo for lab ${lab.slug}: public/logos/${lab.iconKey}.png`);
  }
}

for (const slug of availablePreviews as string[]) {
  if (!existsSync(path.resolve(process.cwd(), `public/previews/${slug}.png`))) {
    errors.push(`available-previews.json lists ${slug}, but public/previews/${slug}.png is missing`);
  }
}

for (const w of warnings) console.warn(`[warn] ${w}`);
for (const e of errors) console.error(`[error] ${e}`);

console.log(
  `Checked ${TOOLS.length} tools, ${PROPRIETARY_TOOLS.length} alternatives, ${subSlugs.size} subcategories, ${AI_LABS.length} labs, ${(availablePreviews as string[]).length} previews (${warnings.length} warnings, ${errors.length} errors).`
);

if (errors.length > 0) {
  process.exit(1);
}
