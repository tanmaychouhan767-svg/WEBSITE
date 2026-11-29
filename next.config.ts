import type { NextConfig } from "next";
import { allowIndexing, calendlyOrigin, getCalendlyUrl } from "./src/lib/site-config";

const contentSecurityPolicy = [
  "default-src 'self'",
  // Static App Router pages use inline scripts to bootstrap the React payload.
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self'",
  "style-src-attr 'none'",
  "img-src 'self'",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  getCalendlyUrl() ? `frame-src ${calendlyOrigin}` : "frame-src 'none'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  // Keep the repository-owned AGENTS.md as the source of project instructions.
  agentRules: false,
  poweredByHeader: false,
  // Preserve the build's crawler decision when the home page is regenerated.
  env: { SITE_INDEXABLE: String(allowIndexing) },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
          ...(!allowIndexing ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
