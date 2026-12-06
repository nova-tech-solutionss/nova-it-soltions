# Fix kit

These are drafts for review and implementation; this audit did not change the live site.

## Deployment checklist

1. **TO CONFIRM:** Preferred production domain and whether `nova-it-solutions.vercel.app` is temporary or canonical. The LinkedIn profile lists `www.novadev.solutions`, which could not be resolved from this environment.
2. **TO CONFIRM:** Legal organization name, official public address/service area, and whether the LinkedIn and The Manifest records refer to this business. Observed city/founding-year details conflict.
3. **TO CONFIRM:** Approved logo asset URL and any official social profile URLs before adding `sameAs` values.
4. **TO CONFIRM:** Exact scope of each service and target industries before publishing page metadata or service schema.
5. **TO CONFIRM:** Any first-party client names, results, testimonials, credentials, or certifications before making those claims. External case studies must remain attributed to their original publishers and must not imply Nova was the provider.

## Files

- `01-organization-schema.jsonld`: Organization draft. Add to the canonical homepage only after items 1–3 are confirmed; replace the placeholder URL and logo URL.
- `02-service-schema.jsonld`: Service draft template. Use only on an actual, indexable service page after item 4 is confirmed.
- `03-robots-or-llms.txt`: Current robots directives plus optional `llms.txt` draft. Do not replace the existing robots policy without reviewing the deployed file.
- `04-titles-and-descriptions.csv`: Proposed metadata for current sitemap pages. Review against final page copy and canonical domain before publishing.
- `05-copy-and-offsite.md`: Copy suggestions and profile update checklist.

## Verification

- Re-fetch all sitemap URLs and check response status, title, description, canonical, robots directives, and heading outline.
- Validate JSON-LD syntax using Schema Markup Validator. Use Google Rich Results Test only for supported result types; Organization and Service markup may not create a rich result.
- Review metadata in rendered page source and inspect a search snippet after recrawl; snippets may be rewritten by search engines.
- Verify profile links resolve to the confirmed canonical site and that every public fact is consistent.

No item in this kit is a deployment instruction; apply after the confirmation items above are resolved.
