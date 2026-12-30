export type PreviewStyle =
  | "chat"
  | "terminal"
  | "workflow"
  | "dashboard"
  | "code"
  | "api";

export type SortOption =
  | "default"
  | "oldest"
  | "latest"
  | "popular"
  | "name-asc"
  | "name-desc"
  | "stars"
  | "trending"
  | "forks"
  | "last-commit"
  | "repo-age";

export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  extendedDescription: string;
  overview: string[];
  highlights: string[];
  websiteUrl: string;
  repoUrl: string;
  repoSlug: string;
  stars: number;
  starsGrowth30d: number;
  starsGrowthPercent: number;
  starsHistory: number[];
  forks: number;
  lastCommit: string;
  lastCommitHours: number;
  repoAge: string;
  repoAgeMonths: number;
  version: string;
  license: string;
  selfHosted: boolean;
  isAiNative: boolean;
  isLocalFirst: boolean;
  isVerified: boolean;
  isTrending: boolean;
  isFeatured: boolean;
  addedAt: string;
  alternatives: string[];
  categories: string[];
  tags: string[];
  accentColor: string;
  iconKey: string;
  /** Optional <title>/og:title override for the tool detail page. */
  metaTitle?: string;
  /** Optional meta description override for the tool detail page. */
  metaDescription?: string;
  previewStyle: PreviewStyle;
}

export interface ProprietaryTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  editorialIntro: string[];
  /** Optional why-switch comparison table rendered on the detail page. */
  comparison?: {
    headers: string[];
    rows: string[][];
  };
  websiteUrl: string;
  accentColor: string;
  iconKey: string;
  featured: boolean;
  updatedAt: string;
}

export interface SubCategory {
  slug: string;
  name: string;
  description: string;
  isTrending?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  growthPercent: number;
  isTrending: boolean;
  subcategories: SubCategory[];
}

export interface Collection {
  slug: string;
  name: string;
  description: string;
  badge?: string;
}

export interface LicenseInfo {
  slug: string;
  name: string;
  fullName: string;
  summary: string;
  permissions: string[];
  conditions: string[];
}

export interface TagInfo {
  slug: string;
  name: string;
  description: string;
}
