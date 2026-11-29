# VAJREX development rules — V4 design branch

Read docs/v4.1-refinement-brief.md first, then docs/v4-redesign-brief.md in full before implementation. V4.1 is the latest owner-approved scope and overrides conflicting V4 visual/interaction instructions. Continue existing draft PR #2. It is the approved design scope and supersedes the previous V2 pixel-preservation, typography and section-order instructions on this branch only. The original V2 static baseline remains in index.html and Git history; Phase 2 baseline is 5a665e0. Preserve original SVG wordmark, growth positioning and approved green/ivory palette. Use Montserrat and Philosopher.

Keep supported patched Next.js App Router, React, strict TypeScript and Tailwind, server-first components and small client islands. Preserve accessibility, responsive behavior, booking, noindex preview controls and all security requirements. No fake testimonials, metrics, client assets or business details.

Calendly: validate HTTPS calendly.com event URL from NEXT_PUBLIC_CALENDLY_URL; lazy accessible embed and external fallback; honest unavailable state when missing. Do not expose secrets or collect patient information. Do not publish unapproved privacy notice.

Verify dependency advisories, lockfile, CI, Dependabot, CSP/security headers and Netlify compatibility. Run clean install, lint, typecheck, audit, build and browser tests. Preserve meaningful regression coverage while updating intentional layout expectations. Record screenshot evidence and limitations. No blind forced audit fixes.

Work only on feature/vajrex-design-refinement. Open draft PR against feature/nextjs-production-migration. Do not merge, change Netlify settings or deploy publicly. Keep current hosted version untouched until owner approval.
