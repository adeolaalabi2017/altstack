import React from "react";
import type { Metadata } from "next";

export const SITE_NAME = "AltStack";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://altstack.dev"
).replace(/\/$/, "");
export const DEFAULT_OG_IMAGE = "/og-image.png";

export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/" || clean.endsWith("/") || /\.[a-z0-9]+$/i.test(clean)) {
    return `${SITE_URL}${clean}`;
  }
  return `${SITE_URL}${clean}/`;
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  type = "website",
  publishedTime,
}: BuildMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = ogImage.startsWith("http")
    ? ogImage
    : absoluteUrl(ogImage);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return React.createElement("script", {
    type: "application/ld+json",
    // Escape "<" so `</script>` sequences from external data (e.g. synced
    // GitHub release tags) cannot break out of the script tag.
    dangerouslySetInnerHTML: {
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    },
  });
}
