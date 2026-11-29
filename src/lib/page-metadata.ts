import type { Metadata } from "next";
import { siteUrl } from "./site-config";

export function pageMetadata(title: string, description: string, path: string, type: "website" | "article" = "website"): Metadata {
  const url = siteUrl ? new URL(path, siteUrl).href : undefined;
  return {
    title: `${title} | VAJREX`,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type,
      siteName: "VAJREX",
      title,
      description,
      url,
      images: siteUrl ? [{ url: "/vajrex-social.png", width: 1200, height: 630, alt: "VAJREX wordmark" }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: siteUrl ? [{ url: "/vajrex-social.png", alt: "VAJREX wordmark" }] : undefined,
    },
  };
}
