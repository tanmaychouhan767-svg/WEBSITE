import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return allowIndexing && siteUrl ? [{ url: siteUrl.href }] : [];
}
