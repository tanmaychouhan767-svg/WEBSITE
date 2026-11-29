import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/home";
import { allowIndexing, getCalendlyUrl, siteUrl } from "@/lib/site-config";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { BookingProvider } from "@/components/site/consultation-booking";
import "./globals.css";

const shareImage = siteUrl
  ? new URL("/vajrex-social.png", siteUrl).href
  : undefined;

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  ...(siteUrl && {
    metadataBase: siteUrl,
    alternates: { canonical: siteUrl.href },
  }),
  robots: { index: allowIndexing, follow: allowIndexing },
  openGraph: {
    type: "website",
    siteName: "VAJREX",
    title: site.title,
    description: site.description,
    url: siteUrl?.href,
    images: shareImage
      ? [{ url: shareImage, width: 1200, height: 630, alt: "VAJREX wordmark" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: shareImage ? [{ url: shareImage, alt: "VAJREX wordmark" }] : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <BookingProvider url={getCalendlyUrl()}>
          <a className="skip" href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </BookingProvider>
      </body>
    </html>
  );
}
