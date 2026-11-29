# VAJREX

VAJREX V2 runs on the Next.js App Router. The original `index.html` is the visual reference. See the [baseline analysis and screenshots](docs/v2-baseline.md).

## Development

Use Node.js 24. The migration was verified with Node.js 24.22.3 and npm 11.19.1.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To serve the original alongside the app, run `python -m http.server 3100 --bind 127.0.0.1` from the project root and open `http://127.0.0.1:3100/index.html`.

```sh
npm run lint
npm run typecheck
npm audit
npm run build
npm start
```

The main toolchain is pinned in `package.json` and `package-lock.json`.

| Package | Version |
| --- | --- |
| Next.js | 16.4.6 |
| React and React DOM | 19.3.1 |
| TypeScript | 6.0.3 |
| Tailwind CSS and its PostCSS plugin | 4.3.5 |
| ESLint | 10.16.0 |
| PostCSS | 8.5.34 |

## Project structure

```text
src/
  app/               App Router page, metadata, favicon, and styles
    fonts/           Local WOFF2 assets and SIL Open Font License notices
  components/
    site/            Header, mobile navigation, wordmark, footer, and sections
    ui/              Reusable UI primitives, using the shadcn/ui directory convention
  content/           Homepage copy and metadata
docs/
  v2-baseline.md     Design reference and comparison
  screenshots/       Full-page desktop and mobile images
.github/             CI and Dependabot
netlify.toml         Netlify build configuration
```

The home page is pre-rendered with Server Components and revalidated daily so the server-rendered footer year can roll forward. The mobile navigation is the only site-authored Client Component. FAQs and insight disclosures use native `details` and `summary` elements.

The global stylesheet keeps the V2 cascade. Tailwind's theme and utilities are available, with Preflight omitted to preserve the original browser defaults. The Latin font subsets retain the original font-face weight mapping and fallback stacks. Each family ships with its upstream license. [Bricolage Grotesque](https://github.com/google/fonts/tree/main/ofl/bricolagegrotesque) · [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) · [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope)

## Security and hosting

- Next.js 16.4.6 is above the 16.4.5 patch level listed in the November 3 Next.js advisories reviewed for this migration. The React 19.3 line lists 19.3.1 among the patched React Server Components versions. The full and production-only npm audits reported zero known vulnerabilities on November 29, 2026. [Next.js advisories](https://github.com/vercel/next.js/security/advisories) · [React advisories](https://github.com/react/react/security/advisories)
- Production responses set a Content Security Policy and block framing. The policy allows inline scripts for the static App Router bootstrap and restricts connections, CSS and fonts to the site origin. This leaves inline script execution as a limitation of the static rendering setup. [Next.js CSP guidance](https://nextjs.org/docs/app/guides/content-security-policy)
- The project has no required application environment variables. Netlify is configured to build with Node.js 24 and use its built-in Next.js integration. Hosting settings and deployment behavior still need validation on Netlify. [Netlify Next.js runtime](https://github.com/netlify/next-runtime)
- The consultation button opens the original booking status notice. The booking service, approved portfolio content, business contact details, and privacy notice are pending release work.

Next.js automatic agent-rule generation is disabled so development runs preserve the repository’s `AGENTS.md`. CI runs installation, linting, type checks, an audit gate for high or critical findings, and a production build. Dependabot checks npm and GitHub Actions dependencies weekly.
