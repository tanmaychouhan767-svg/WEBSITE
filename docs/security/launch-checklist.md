# Security launch checklist

- [ ] Review the final dependency audit and applicable official framework advisories. Confirm CI checks on the exact release commit.
- [ ] Verify selected live and preview routes serve the intended CSP, framing protections, permissions policy, referrer policy and crawler headers. Verify HTTPS redirect and HSTS behavior at Netlify's edge.
- [ ] Use a clean browser profile to compare preview console and network initiators with the owner's Chrome report. Keep preview-only collaboration requests separate from application failures.
- [ ] Confirm preview visitor access controls if privacy is required. Check robots and sitemap on the correct hostname. Noindex alone does not protect draft information.
- [ ] Confirm the actual Calendly event, privacy text and external fallback with the owner. Use an approved test workflow and business-only information.
- [ ] Review every release media file for rights, metadata and consent. Keep any pending or confidential material private.
- [ ] Review owner approval before changing hosting settings or promoting a deploy. Keep a verified rollback target.
