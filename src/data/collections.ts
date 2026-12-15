import type { Collection } from "./types";

export const COLLECTIONS: Collection[] = [
  {
    slug: "latest",
    name: "Latest",
    description:
      "Recently added open-source AI tools, coding agents, and local-first models indexed on AltStack.",
  },
  {
    slug: "trending",
    name: "Trending",
    description:
      "Fastest-growing open-source AI repositories ranked by 30-day GitHub star velocity and developer adoption.",
  },
  {
    slug: "self-hosted",
    name: "Self-hosted",
    description:
      "Private AI tools and infrastructure you can deploy on your own GPUs, VPC, or home lab without external data sharing.",
  },
  {
    slug: "ai-native",
    name: "AI-native",
    description:
      "Tools engineered from the ground up around LLM reasoning, tool calling, structured outputs, and autonomous workflows.",
    badge: "New",
  },
  {
    slug: "local-first",
    name: "Local-first",
    description:
      "Desktop and CLI AI apps designed to run offline with local weights, SQLite/embedded vectors, and zero cloud lock-in.",
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
