import { TOOLS } from "./tools";
import { PROPRIETARY_TOOLS } from "./alternatives";
import { CATEGORIES, getAllSubcategories } from "./categories";
import { LICENSES } from "./licenses";
import type { SortOption, TagInfo, Tool } from "./types";

export const TOOLS_PER_PAGE = 12;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Order by" },
  { value: "oldest", label: "Oldest" },
  { value: "latest", label: "Latest" },
  { value: "popular", label: "Most popular" },
  { value: "name-asc", label: "Name (A to Z)" },
  { value: "name-desc", label: "Name (Z to A)" },
  { value: "stars", label: "Most stars" },
  { value: "trending", label: "Trending" },
  { value: "forks", label: "Most forks" },
  { value: "last-commit", label: "Last commit" },
  { value: "repo-age", label: "Repository age" },
];

export interface FilterParams {
  q?: string;
  alternatives?: string[];
  categories?: string[];
  licenses?: string[];
  collection?: string;
  tag?: string;
  sort?: SortOption;
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

export function getToolsForAlternative(altSlug: string): Tool[] {
  return TOOLS.filter((t) => t.alternatives.includes(altSlug)).sort(
    (a, b) => b.stars - a.stars
  );
}

export function getToolsForCategory(catSlug: string): Tool[] {
  const parent = CATEGORIES.find((c) => c.slug === catSlug);
  if (parent) {
    const subSlugs = new Set(parent.subcategories.map((s) => s.slug));
    return TOOLS.filter((t) => t.categories.some((c) => subSlugs.has(c)));
  }
  return TOOLS.filter((t) => t.categories.includes(catSlug));
}

export function getToolsForCollection(collectionSlug: string): Tool[] {
  switch (collectionSlug) {
    case "latest":
      return [...TOOLS].sort(
        (a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
      );
    case "trending":
      return TOOLS.filter((t) => t.isTrending).sort(
        (a, b) => b.starsGrowthPercent - a.starsGrowthPercent
      );
    case "self-hosted":
      return TOOLS.filter((t) => t.selfHosted).sort((a, b) => b.stars - a.stars);
    case "ai-native":
      return TOOLS.filter((t) => t.isAiNative).sort((a, b) => b.stars - a.stars);
    case "local-first":
      return TOOLS.filter((t) => t.isLocalFirst).sort(
        (a, b) => b.stars - a.stars
      );
    default:
      return TOOLS;
  }
}

export function getToolsForLicense(licenseSlug: string): Tool[] {
  const norm = licenseSlug.toLowerCase().replace(/\./g, "-");
  const match = LICENSES.find((l) => l.slug === norm);
  const target = match ? match.name.toLowerCase() : licenseSlug.toLowerCase();
  return TOOLS.filter((t) => t.license.toLowerCase() === target).sort(
    (a, b) => b.stars - a.stars
  );
}

export function getAllTags(): (TagInfo & { count: number })[] {
  const counts = new Map<string, number>();
  for (const tool of TOOLS) {
    for (const tag of tool.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([slug, count]) => ({
      slug,
      name: formatTagName(slug),
      description: `Open-source AI tools tagged with ${formatTagName(slug)}.`,
      count,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function formatTagName(slug: string): string {
  const special: Record<string, string> = {
    ai: "AI",
    cli: "CLI",
    cpp: "C/C++",
    gpu: "GPU",
    gguf: "GGUF",
    rag: "RAG",
    mcp: "MCP",
    lsp: "LSP",
    llm: "LLM",
    ocr: "OCR",
    tts: "TTS",
    vscode: "VS Code",
    "chat-ui": "Chat UI",
    "vector-db": "Vector DB",
    "local-llm": "Local LLM",
    "local-first": "Local-first",
    "self-hosted": "Self-hosted",
    "app-builder": "App Builder",
    "coding-agent": "Coding Agent",
    "multi-agent": "Multi-Agent",
    "hybrid-search": "Hybrid Search",
    "knowledge-graph": "Knowledge Graph",
    "ci-cd": "CI/CD",
    opentelemetry: "OpenTelemetry",
    typescript: "TypeScript",
    python: "Python",
    rust: "Rust",
    go: "Go",
  };
  if (special[slug]) return special[slug];
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getToolsForTag(tagSlug: string): Tool[] {
  return TOOLS.filter((t) => t.tags.includes(tagSlug)).sort(
    (a, b) => b.stars - a.stars
  );
}

export function filterAndSortTools(
  params: FilterParams,
  baseList?: Tool[]
): Tool[] {
  let list = [...(baseList ?? TOOLS)];

  if (params.collection) {
    const colSet = new Set(
      getToolsForCollection(params.collection).map((t) => t.slug)
    );
    list = list.filter((t) => colSet.has(t.slug));
  }

  if (params.tag) {
    list = list.filter((t) => t.tags.includes(params.tag!));
  }

  if (params.q && params.q.trim().length > 0) {
    const needle = params.q.trim().toLowerCase();
    list = list.filter(
      (t) =>
        t.name.toLowerCase().includes(needle) ||
        t.tagline.toLowerCase().includes(needle) ||
        t.description.toLowerCase().includes(needle) ||
        t.tags.some((tag) => tag.toLowerCase().includes(needle)) ||
        t.alternatives.some((alt) => alt.toLowerCase().includes(needle)) ||
        t.categories.some((cat) => cat.toLowerCase().includes(needle))
    );
  }

  if (params.alternatives && params.alternatives.length > 0) {
    list = list.filter((t) =>
      params.alternatives!.some((alt) => t.alternatives.includes(alt))
    );
  }

  if (params.categories && params.categories.length > 0) {
    const expanded = new Set<string>();
    for (const c of params.categories) {
      const parent = CATEGORIES.find((p) => p.slug === c);
      if (parent) {
        parent.subcategories.forEach((s) => expanded.add(s.slug));
      } else {
        expanded.add(c);
      }
    }
    list = list.filter((t) => t.categories.some((cat) => expanded.has(cat)));
  }

  if (params.licenses && params.licenses.length > 0) {
    const licSet = new Set(params.licenses.map((l) => l.toLowerCase()));
    list = list.filter((t) => licSet.has(t.license.toLowerCase()));
  }

  const sort = params.sort ?? "default";
  switch (sort) {
    case "oldest":
      list.sort(
        (a, b) => new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime()
      );
      break;
    case "latest":
      list.sort(
        (a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
      );
      break;
    case "popular":
      list.sort(
        (a, b) =>
          b.stars + b.starsGrowth30d * 4 - (a.stars + a.starsGrowth30d * 4)
      );
      break;
    case "name-asc":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      list.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "stars":
      list.sort((a, b) => b.stars - a.stars);
      break;
    case "trending":
      list.sort((a, b) => b.starsGrowthPercent - a.starsGrowthPercent);
      break;
    case "forks":
      list.sort((a, b) => b.forks - a.forks);
      break;
    case "last-commit":
      list.sort((a, b) => a.lastCommitHours - b.lastCommitHours);
      break;
    case "repo-age":
      list.sort((a, b) => b.repoAgeMonths - a.repoAgeMonths);
      break;
    case "default":
    default:
      list.sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return b.stars - a.stars;
      });
      break;
  }

  return list;
}

export function getSimilarTools(tool: Tool, limit = 4): Tool[] {
  const scored = TOOLS.filter((t) => t.slug !== tool.slug).map((candidate) => {
    let score = 0;
    for (const cat of candidate.categories) {
      if (tool.categories.includes(cat)) score += 4;
    }
    for (const alt of candidate.alternatives) {
      if (tool.alternatives.includes(alt)) score += 3;
    }
    for (const tag of candidate.tags) {
      if (tool.tags.includes(tag)) score += 1;
    }
    return { tool: candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score || b.tool.stars - a.tool.stars)
    .slice(0, limit)
    .map((s) => s.tool);
}

export function getComplementaryTools(tool: Tool, limit = 4): Tool[] {
  const ownCats = new Set(tool.categories);
  const candidates = TOOLS.filter(
    (t) =>
      t.slug !== tool.slug &&
      !t.categories.some((c) => ownCats.has(c)) &&
      (t.isFeatured || t.isTrending || t.stars > 25000)
  );
  // Diversify across categories
  const picked: Tool[] = [];
  const usedCats = new Set<string>();
  for (const c of candidates.sort((a, b) => b.stars - a.stars)) {
    const primaryCat = c.categories[0] || "";
    if (!usedCats.has(primaryCat)) {
      picked.push(c);
      usedCats.add(primaryCat);
    }
    if (picked.length >= limit) break;
  }
  return picked;
}

export function getFilterFacets(baseList?: Tool[]) {
  const source = baseList ?? TOOLS;

  const altFacets = PROPRIETARY_TOOLS.map((alt) => ({
    slug: alt.slug,
    name: alt.name,
    count: source.filter((t) => t.alternatives.includes(alt.slug)).length,
  }))
    .filter((f) => f.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const subcats = getAllSubcategories();
  const catFacets = subcats
    .map((sub) => ({
      slug: sub.slug,
      name: sub.name,
      count: source.filter((t) => t.categories.includes(sub.slug)).length,
    }))
    .filter((f) => f.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const licFacets = LICENSES.map((lic) => ({
    slug: lic.slug,
    name: lic.name,
    count: source.filter(
      (t) => t.license.toLowerCase() === lic.name.toLowerCase()
    ).length,
  }))
    .filter((f) => f.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  return { altFacets, catFacets, licFacets };
}
