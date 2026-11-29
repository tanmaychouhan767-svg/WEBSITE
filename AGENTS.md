# VAJREX development rules

The original V2 static website is in `index.html` on main (baseline commit `8b759db48af2e56f386fecf83371cd3a7f2ad0bf`). Preserve its ivory/forest-green palette, custom SVG wordmark, Bricolage Grotesque / Instrument Serif / Manrope typography, exact section order, responsive layout and copy. Do not substitute the later V3 blue design. Visual changes require explicit approval.

Migrate to a supported patched Next.js App Router release with compatible React, TypeScript strict mode and Tailwind CSS; retain existing CSS where useful for visual fidelity. Use small components and server rendering by default; client components only for interaction. Preserve navigation, FAQ, insight disclosure and booking behavior. Capture desktop/mobile baseline and compare after migration. No fake testimonials, metrics, client assets or business details.

Calendly: use validated HTTPS calendly.com public event URL from NEXT_PUBLIC_CALENDLY_URL; accessible lazy-loaded embed or external fallback; show honest unavailable state when missing. No patient information or secrets in repo. Add privacy notice before launch.

Verify current official security advisories, lock dependencies, configure Dependabot and CI, appropriate security headers/CSP compatible with real Next.js and Calendly behavior. Run clean install, lint, typecheck, build, dependency audit and browser tests; document failures and unresolved issues. No blind forced audit fixes. Configure Netlify using official supported Next.js integration; document environment variables and deployment. Do not deploy or merge untested work. Work on feature/nextjs-production-migration and open PR against main with screenshots, test evidence and blockers.
