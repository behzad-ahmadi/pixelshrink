import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { SITE_URL, TOOLS, CONVERT_PAIRS } from "@/lib/site";

const GUIDE_PATHS: string[] = [
  "/guides",
  ...GUIDES.map((guide) => `/guides/${guide.slug}`),
  "/guides/reduce-image-size-without-losing-quality",
];

const LEGAL_PATHS: Array<{ path: string; priority: number }> = [
  { path: "/about", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

/**
 * Explicit lastmod dates. Keep these honest: bump a path only when its
 * content or metadata actually changes — a build alone must not refresh
 * lastmod, and stale dates (e.g. a guide edited after its sitemap date)
 * teach Google to ignore the signal.
 * Static dates because new Date() is not allowed during prerendering
 * with Cache Components enabled.
 */
const SEO_UPDATE = new Date("2026-12-26T00:00:00Z"); // Search Console fixes: visible guide/tool content, metadata, schema, internal links
const AVIF_UPDATE = new Date("2026-12-31T00:00:00Z"); // AVIF to JPG converter page added
const LEGAL_UPDATE = new Date("2026-11-08T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: SEO_UPDATE,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...TOOLS.map((tool) => ({
      url: `${SITE_URL}${tool.href}`,
      lastModified: SEO_UPDATE,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...CONVERT_PAIRS.map((pair) => ({
      url: `${SITE_URL}${pair.href}`,
      lastModified: pair.href === "/convert/avif-to-jpg" ? AVIF_UPDATE : SEO_UPDATE,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...GUIDE_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: SEO_UPDATE,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...LEGAL_PATHS.map((entry) => ({
      url: `${SITE_URL}${entry.path}`,
      lastModified: LEGAL_UPDATE,
      changeFrequency: "yearly" as const,
      priority: entry.priority,
    })),
  ];
}
