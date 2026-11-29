# VAJREX V2 baseline

The branch baseline is `3414f88` and keeps the original V2 `index.html` from `8b759db`. The static file is the visual and content reference for this migration.

- The page opens with a sticky header, an oversized two-line hero, and a values ribbon. The ribbon is followed by Services, Approach, Industries, Selected Work, Insights, About, FAQ, and Contact, in that order. A dark footer closes the page.
- The core palette is ivory `#f8f7f3`, forest green `#315a46`, dark green `#1d2b23`, lime `#e3efbc`, ink `#171717`, and muted text `#535951`. The header and footer use the original hand-drawn SVG wordmark. Industry symbols are text glyphs and work previews are CSS stripes.
- Bricolage Grotesque sets display headings, Instrument Serif sets italic emphasis and insight titles, and Manrope sets body and interface copy. The original stylesheet loads weights 400, 500, 600, 700 and 800 for the sans-serif families and regular/italic 400 for Instrument Serif.
- The layout is capped at 1200px. At 860px, the main navigation becomes a menu, intro/hero/about columns stack, and industry and process cards form two columns. At 520px, the card grids and process become single-column, with tighter padding and mobile heading sizes.
- The skip link and calls to action use in-page anchors. The mobile menu toggles its expanded state, closes when a link is selected, and restores focus to the toggle on Escape. Insights and FAQs use native disclosures. The booking link targets the status notice and the footer displays the current year.
- Anchor scrolling is the only authored motion. The reduced-motion media query switches it to immediate scrolling.

Before source changes, the original was captured in Chromium at 1440 × 1000 and 390 × 844 with reduced motion and the fonts fully loaded. The browser's direct Google Fonts requests failed certificate validation in the cloud environment. For the baseline capture, Playwright served the original Google Fonts stylesheet and its font binaries after they were fetched with TLS verification. The original HTML and CSS used their existing URLs and remained intact.

## Production comparison

| Viewport | Original V2 | Next.js |
| --- | --- | --- |
| 1440 × 1000 desktop | [Original desktop](screenshots/baseline-desktop.webp) | [Migrated desktop](screenshots/migrated-desktop.webp) |
| 390 × 844 mobile | [Original mobile](screenshots/baseline-mobile.webp) | [Migrated mobile](screenshots/migrated-mobile.webp) |

Playwright compared the production home page and the original in Chromium at 320px, 390px, 768px, 1024px, and 1440px. Section and heading geometry, visible copy, page dimensions, loaded font families, and grid layouts matched at each width. Both pages fit without horizontal scrolling. The full-page comparisons differ by 54 pixels out of 9,051,840 on desktop and 113 out of 3,490,500 on mobile. The differences are limited to rasterization on a few glyphs.

Keyboard and interaction checks covered the skip link, the mobile menu and Escape focus return, section links, all four FAQs and three insight disclosures, the booking notice, the footer link, and reduced-motion scrolling. The production browser reported no console warnings, script errors, or failed resource requests during these checks.
