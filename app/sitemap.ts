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

const UPDATED_PATHS = new Set([
  "/",
  "/compress-image",
  "/image-compressor",
  "/resize-image",
  "/crop-image",
  "/compress-image-to-50kb",
  "/compress-image-to-20kb",
  "/compress-image-to-100kb",
  "/guides/reduce-image-size-without-losing-quality",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  // Static date: new Date() is not allowed during prerendering
  // with Cache Components enabled.
  const previousUpdate = new Date("2026-10-08T00:00:00Z");
  const contentUpdate = new Date("2026-10-27T00:00:00Z");
  // Content, guide navigation and structured data updated on this date.
  // Keep this explicit; a build alone should not refresh lastmod.
  const recentUpdate = new Date("2026-11-08T00:00:00Z");
  const seoUpdate = new Date("2026-11-28T00:00:00Z");
  const guideUpdate = new Date("2026-12-07T00:00:00Z");
  const improvedGuides = new Set(["/guides/reduce-image-resolution", "/guides/reduce-image-size-without-losing-quality"]);
  const seoPaths = new Set(["/crop-image", "/compress-image-to-50kb", "/guides", "/guides/reduce-image-resolution", "/guides/reduce-image-size-without-losing-quality"]);
  const recentPaths = new Set([
    "/",
    "/convert-image",
    ...GUIDE_PATHS,
    ...CONVERT_PAIRS.map((pair) => pair.href),
    ...LEGAL_PATHS.map((entry) => entry.path),
  ]);
  const comparisonPaths = new Set(["/guides/best-free-image-compressor", "/guides", "/image-compressor"]);
  const lastModified = (path: string) => comparisonPaths.has(path)
    ? new Date("2026-12-13T00:00:00Z")
    : improvedGuides.has(path) ? guideUpdate : seoPaths.has(path) ? seoUpdate : recentPaths.has(path)
    ? recentUpdate
    : UPDATED_PATHS.has(path) ? contentUpdate : previousUpdate;
  return [
    {
      url: SITE_URL,
      lastModified: lastModified("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...TOOLS.map((tool) => ({
      url: `${SITE_URL}${tool.href}`,
      lastModified: lastModified(tool.href),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...CONVERT_PAIRS.map((pair) => ({
      url: `${SITE_URL}${pair.href}`,
      lastModified: lastModified(pair.href),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...GUIDE_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: lastModified(path),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...LEGAL_PATHS.map((entry) => ({
      url: `${SITE_URL}${entry.path}`,
      lastModified: lastModified(entry.path),
      changeFrequency: "yearly" as const,
      priority: entry.priority,
    })),
  ];
}
