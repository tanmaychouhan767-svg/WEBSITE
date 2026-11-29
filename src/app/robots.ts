import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  // Let crawlers read the noindex headers and HTML metadata on previews.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(allowIndexing && siteUrl
      ? { sitemap: new URL("/sitemap.xml", siteUrl).href }
      : {}),
  };
}
