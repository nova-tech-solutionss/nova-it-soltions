# Priority findings

## High: Confirm primary brand domain and identity

Six WebSearch proxy queries did not surface the audited Vercel host. The LinkedIn profile lists `www.novadev.solutions`, Raleigh, and 2024; the audited site footer lists Charlotte; The Manifest lists Charlotte and 2023. The two novadev domain checks failed DNS resolution from this environment, which is not proof they are globally unavailable. Confirm the canonical domain and matching entity before changing canonicals, adding `sameAs`, or publishing local schema.

## High: Add first-party evidence and separate service landing pages

The sitemap has 12 pages and one general `/services` route. No first-party client proof or outcomes were found; all case studies are external industry examples. Create indexable pages for only confirmed services, then publish approved Nova-owned references and measurable outcomes with clear attribution.

## Medium: Add accurate organization and service structured data

No JSON-LD was detected on 12 pages. The fix kit includes conservative drafts. Do not publish placeholders or unconfirmed legal/location/social facts; validate schema after filling verified fields.

## Medium: Improve touch areas and heading outline

Manual mobile inspection found 13/36 visible interactive targets below 44px in at least one dimension, including 18–20px footer links. The homepage also jumps from H4 to H2 in a section transition. Increase touch area and normalize semantic headings while preserving the approved visual design.

## Low: Review metadata and hosting headers

Five of 12 titles exceed 60 characters; seven descriptions are below 120 characters. These are heuristics, not strict errors. The captured homepage headers lacked CSP, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy. Consider hosting-level hardening after compatibility review.
