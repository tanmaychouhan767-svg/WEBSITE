import type { MetadataRoute } from "next";
import { targetIndustries } from "@/content/industries";
import { articles } from "@/content/insights";
import { portfolioCollections } from "@/content/portfolio";
import { allowIndexing, siteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing || !siteUrl) return [];
  const paths = ["/", "/industries", ...targetIndustries.map(({ slug }) => `/industries/${slug}`), "/insights", ...articles.map(({ slug }) => `/insights/${slug}`)];
  for (const collection of portfolioCollections) {
    paths.push(collection.path, ...collection.entries.map(({ slug }) => `${collection.path}/${slug}`));
  }
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
