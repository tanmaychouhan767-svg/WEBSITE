# VAJREX V4 implementation and verification

## Design and architecture

- The homepage pairs a bold Montserrat headline with a Philosopher italic second line, following the approved type reference. It uses the original wordmark, forest and ivory surfaces, a lime philosophy strip, and a 12-column hero.
- The homepage includes an expandable service grid, a CSS scroll-linked SVG journey, editorial industries and brand-story layouts, separate work and case study previews, featured Insights, a native single-open FAQ, and the existing inline Calendly experience.
- The shared App Router layout serves navigation and consultation links on every page. Work and case studies use separate typed collections. The three Insights articles are prerendered and include estimated reading time, section headings, related articles and route-specific metadata. Missing article slugs return 404.
- Route metadata and sitemap entries respect the existing preview indexing controls. The original CSP, Calendly URL validation, environment variables, dependency pins, CI, Dependabot configuration and Netlify settings are preserved.

## Screenshots and measurements

Full-page Chromium captures used reduced motion, loaded fonts, no booking configuration and a closed booking panel. The baseline is commit `5a665e0`. Height is document scroll height. Width and margins are measured on the hero content wrapper.

| Viewport | Metric | Phase 2 | V4 | Change |
| --- | --- | ---: | ---: | ---: |
| 390 × 844 | Homepage height | 8,950 px | 6,184 px | 30.9% shorter |
| 1440 × 900 | Wrapper width | 1,200 px | 1,325 px | 10.4% wider |
| 1440 × 900 | Horizontal margin, each side | 120 px | 58 px | −62 px |
| 1920 × 900 | Wrapper width | 1,200 px | 1,680 px | 40.0% wider |
| 1920 × 900 | Horizontal margin, each side | 360 px | 120 px | −240 px |

- Desktop [Phase 2](screenshots/v4-baseline-desktop.webp) and [V4](screenshots/v4-redesign-desktop.webp)
- Mobile [Phase 2](screenshots/v4-baseline-mobile.webp) and [V4](screenshots/v4-redesign-mobile.webp)

## Asset provenance

Montserrat and Philosopher are local Latin WOFF2 subsets distributed by Google Fonts. Their SIL Open Font Licenses are in `src/app/fonts`. The conceptual ascent illustration, journey, service icons and abstract article covers were created for V4. No external visual requests are needed to render them. Work and case studies have public empty states pending approved material.

## Verification

- Clean install with `npm ci --strict-peer-deps`, lint, typecheck and a production build.
- npm dependency audit reported zero vulnerabilities at the time of verification.
- All four production Playwright modes passed. Missing booking passed 14 tests, invalid booking passed 4, configured booking passed 5, and preview passed 4. Skips are mode-specific. Coverage includes widths 320, 390, 768, 1024, 1440, 1920 and 2560 px, booking availability, preview indexing, actual CSP headers, keyboard disclosure behavior, reduced motion and insight navigation.
- axe-core found no WCAG 2 A/AA or 2.1 AA violations on the homepage, portfolio and case study listings, Insights listing and one article at 390 px and 1440 px. This automated scan covers the default page states.
- Browsers without CSS scroll-driven animation support show the entire journey statically. Chromium was used for browser verification.
- Booking was verified against a fixture. The real Calendly event, Netlify hosting and hosted preview were outside the local verification. Portfolio detail routes are deferred until approved entries are available.
