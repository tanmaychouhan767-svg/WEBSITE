# VAJREX Phase 2 production readiness

## Security review

On November 29, 2026, the official Next.js and React advisory lists and the Node.js 24 LTS security release were checked. Next.js 16.4.6 exceeds the 16.4.5 patch level in the November advisory set, and the React 19.3 line lists 19.3.1 as a patched version. Node.js 24.22.3 is the current security-patched version on the Node 24 line at review time. CI uses that version, and the package declares the patched 24.x baseline. The npm lockfile pins the full graph. Playwright 1.65.1 is development-only. [Next.js advisories](https://github.com/vercel/next.js/security/advisories) · [React advisories](https://github.com/react/react/security/advisories) · [Node.js security release](https://nodejs.org/en/blog/release/v24.22.3)

Production uses a single application-owned CSP. Inline event attributes, inline styles, eval, form submissions, objects, base URLs, and embedding of the VAJREX page are blocked. Fonts, CSS, connections and external scripts remain same-origin. A validated booking configuration permits only the HTTPS Calendly origin in frame-src. The Calendly document and its own resources are isolated in that cross-origin frame. Referrer suppression applies to both the frame and external link. The iframe uses the direct scheduling URL from Calendly’s documented iframe-only embed. [Calendly iframe guide](https://calendly.com/help/how-to-embed-calendly-with-an-iframe)

The remaining script element allowance is for the inline Next.js App Router hydration payload. Request-specific nonces would require dynamic rendering and would remove the current static/ISR behavior. Next.js experimental SRI checks external build assets and does not authorize the inline Flight payload. Hashing generated inline payloads would require a supported way to keep each response header synchronized with build artifacts and ISR regeneration on both Next.js and Netlify. The stable deployment keeps the narrow inline-script exception and blocks inline event attributes. Production Playwright coverage verifies headers and successful hydration. [Next.js CSP options](https://nextjs.org/docs/app/guides/content-security-policy)

Dependabot covers npm and GitHub Actions weekly. CI retains read-only repository permissions, pinned action SHAs and clean peer checking. It now gates on the full npm audit and runs Chromium against all four production build variants.

## Netlify preview

1. On an authorized Netlify project, use repository-root builds, npm run build, the .next publish directory, and Netlify's automatically managed OpenNext adapter. The configuration follows the current Next.js integration. Verify the build uses the latest patched Node 24 and that the generated server function uses a supported Node 24 runtime. [Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) · [Netlify Functions runtime](https://docs.netlify.com/build/functions/configuration/#nodejs-version-for-runtime)
2. Enable access protection for the preview before creating it. Scope values to the intended deploy context. Keep SITE_INDEXABLE false for Deploy Previews and branch deploys. Set NEXT_PUBLIC_SITE_URL only to the verified final HTTPS origin. Set NEXT_PUBLIC_CALENDLY_URL only after the owner supplies the direct public event link. Leave it blank otherwise. Rebuild after changing either public build variable. [Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/)
3. On the protected preview, confirm the adapter serves the page, static assets, robots.txt and sitemap.xml. Check the HTML and HTTP noindex directives and inspect the returned CSP, framing, MIME and referrer headers. Validate hydration, mobile sizing, calendar loading, fallback and cookies with the real Calendly event. Check any hosting-level headers or injected preview tools for interference. Netlify and Calendly live behavior remain to be verified.
4. For the eventual public launch, enable SITE_INDEXABLE only in the approved production context after checking the final domain, canonical tag, social image, sitemap and approved privacy notice. Crawler directives do not provide access control. Preview robots rules allow fetches so crawlers can read noindex, and omit the sitemap declaration.

## Owner approvals and launch blockers

- Final HTTPS domain, operator identity and jurisdiction, privacy contact and any business contact details published on the site.
- Official Calendly event URL, booking fields, provider notices, cookie settings, calendar integrations and retention. Keep questions business-related and leave out patient or medical information.
- Approved privacy notice and effective date. Verify actual hosting logs, data recipients, retention, transfers and applicable rights. The editable draft is kept in docs until approved for publication.
- Written permission for client names, logos, results and media. Verify claims and time periods. Obtain approved attribution and quote consent for testimonials and rights, captions and transcripts for video. Use the structures in src/content/portfolio.ts when genuine entries are available. The V2 preview labels remain explicit, with no client assets or metrics added.
- Protected Netlify preview checks and owner approval before a public deployment.

## Verification evidence

- Node.js 24.22.3 and npm 11.19.1 passed clean installation with strict peer checks, lint, strict TypeScript, and the Turbopack production build. Both full and production dependency audits reported zero known vulnerabilities. The home page remains statically prerendered with its existing daily revalidation.
- Chromium passed 20 regression checks across four production builds. The missing and invalid variants preserve the V2 notice, the configured variant uses an intercepted Calendly request, and the preview variant stays noindex even when indexing is requested. The suite covers 320, 390, 768, 1024 and 1440px layouts, keyboard navigation, disclosures, reduced motion, browser errors, metadata and headers.
- With booking unset, the desktop 1440px and mobile 390px full-page captures match the approved Phase 1 captures pixel for pixel.
- A local browser check removed the inline script exception from a copy of the production response. Chromium blocked the App Router bootstrap and the mobile menu ceased to hydrate. The checked-in CSP preserves hydration with the exception scoped to script elements.
