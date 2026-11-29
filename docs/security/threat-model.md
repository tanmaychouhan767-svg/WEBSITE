# VAJREX threat model

Public visitors read marketing pages and navigate to a validated Calendly event. The site has no first-party account system or write endpoint. The booking iframe is a cross-origin trust boundary. The browser receives public copy, approved media, the public booking link, and framework hydration data. Site content editors and CI have a separate trust boundary with the Git repository and deployment provider.

| Boundary | Threat | Existing control and residual exposure |
| --- | --- | --- |
| Browser to app | Script or markup injection, hostile frames, unwanted capability access | React text rendering, JSON-LD escaping, CSP, DENY and restricted permissions. Inline hydration script allowance remains a trade-off. |
| Browser to Calendly | Untrusted destination or patient information entered into booking | HTTPS exact-origin event validation, strict frame allowlist, lazy iframe and explicit business-only guidance. Calendly controls its own data collection and availability. |
| Approved assets to public build | Unpublished content, location metadata, overly large or inappropriate files | Manifest path and file validation, size bounds, human review and offline metadata sanitization. No anonymous upload path. |
| CI and dependencies | Credential disclosure, malicious dependency changes, or compromised automation | Minimized token permissions, action pins, disabled checkout credential persistence, secret-pattern checks, lockfile audit and Dependabot. Coverage is limited to reviewed source and available advisories. |
| Preview edge | Shared links disclose drafts or edge tooling changes the page | Noindex, restrictive CSP, and approved public-only preview material. Verify authenticated access separately if required. |
