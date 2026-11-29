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

The home page is pre-rendered with Server Components and revalidated daily so the server-rendered footer year can roll forward. The mobile navigation and on-demand booking disclosure are the site-authored Client Components. FAQs and insight disclosures use native `details` and `summary` elements.

The global stylesheet keeps the V2 cascade. Tailwind's theme and utilities are available, with Preflight omitted to preserve the original browser defaults. The Latin font subsets retain the original font-face weight mapping and fallback stacks. Each family ships with its upstream license. [Bricolage Grotesque](https://github.com/google/fonts/tree/main/ofl/bricolagegrotesque) · [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) · [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope)

## Booking, SEO and production

Copy .env.example to a local environment file and fill in only verified values. The site supports an optional direct HTTPS Calendly event URL and a final HTTPS site origin. Leave SITE_INDEXABLE false until production is approved. See the [production readiness guide](docs/production-readiness.md) and [privacy draft](docs/privacy-draft.md).

Install Playwright Chromium with `npx playwright install chromium`. Then run `npm run test:e2e` against the default missing-config production build. Use E2E_MODE=invalid, E2E_MODE=configured or E2E_MODE=preview with the same command for the other build variants. The test runner supplies isolated public configuration and intercepts the synthetic Calendly request.
