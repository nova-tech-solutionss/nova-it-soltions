# SEO action plan

Priorities use observed coverage and business fit. Dates are based on audit date 2026-12-05.

## Quick wins (Days 1–7)

| Task | Priority | Surface | Effort | Unblocks / depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|
| Confirm primary domain, legal entity, public location, contact details, and matching social profiles | P0 | Off-Site Accounts | Low | Owner confirmation | Check redirects/canonical domain and compare owned profile links and facts | One consistent canonical domain/name/location across owned profiles |
| Apply concise title/description edits from the fix CSV where they match final page copy | P1 | Codebase/CMS | Low | Domain/content confirmation | Re-fetch all sitemap HTML and compare unique title/description/canonical | All current pages retain unique metadata; snippets state page intent |
| Correct homepage heading sequence while retaining approved visual style | P1 | Codebase/CMS | Low | None | Inspect rendered heading outline and screenshot at desktop/mobile | No skipped heading sequence in homepage content outline |
| Increase mobile footer link target size and spacing | P1 | Codebase/CMS | Low | None | Review all visible controls at 390px and keyboard focus | Footer links have practical touch areas near 44×44 CSS px |
| Add Organization JSON-LD with verified fields only | P1 | Codebase/CMS | Low | Confirm primary domain and organization facts | Schema Markup Validator; inspect rendered head | Valid Organization entity on canonical pages; no speculative `sameAs` |
| Confirm whether `/contact` should permanently lead to `/assessment` | P2 | Codebase/CMS | Low | Owner intent | Check route status, redirect target, and all internal links | Route purpose is explicit and no stale contact URLs remain |

## Strategic investments (Weeks 2–8)

| Task | Priority | Surface | Effort | Unblocks / depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|
| Create dedicated crawlable pages for modernization, automation, custom software, staffing, and managed IT | P1 | Codebase/CMS | High | Confirm actual service scope and capacity | Render each URL without interaction; add sitemap/internal links; inspect indexability | Dedicated pages discovered in sitemap and impressions begin for distinct intent clusters |
| Publish government contractor and regulated-industry pages only for supported markets | P1 | Codebase/CMS | High | Confirm target markets, procurement experience, supported claims | Review claims with owner; inspect internal links and page usefulness | Qualified impressions/clicks for audience-specific terms |
| Gather and publish Nova-owned references, testimonials, or project outcomes with permission | P1 | Codebase/CMS | Medium | Client approval and substantiated results | Validate attribution, scope, dates, and measurable outcome against source | At least one approved first-party evidence page; no borrowed external outcomes |
| Build an assessment methodology and educational guides | P2 | Codebase/CMS | Medium | Confirm assessment dimensions and privacy details | Check that each guide answers one query with source-backed steps | Guide impressions, internal clicks to assessment, engaged visits |
| Add page-appropriate Service schema to the new service pages | P2 | Codebase/CMS | Low | Service pages and provider entity finalized | Validate JSON-LD and compare it to visible copy | No validation errors; schema matches rendered service claims |
| Establish GSC, GA4 (or approved analytics), PSI/CrUX monitoring | P1 | Off-Site Accounts | Medium | Account access and privacy/consent decision | Verify property ownership, data collection, CWV availability | Baseline queries, landing pages, conversions, and CWV documented |
| Reconcile LinkedIn and directory entity records; update canonical website link | P1 | Off-Site Accounts | Low | Confirm the correct profile and domain | Recheck each profile after edits; note evidence links | All controlled profiles point to the confirmed canonical domain |
| Review response security headers at hosting layer | P2 | Hosting/DNS | Medium | Test CSP compatibility and any third-party integrations | Capture production headers and run compatibility checks | Selected headers present without blocking site functionality |

## 30-day recheck protocol — 2027-01-04

1. Re-run the six exact WebSearch proxy queries recorded in `raw/websearch-research.md`; separately inspect Google Search Console query/page data if access is available. Treat proxy visibility and actual rankings as different measurements.
2. Fetch `robots.txt`, sitemap index, every sitemap URL, HTTP-to-HTTPS redirects, canonical tags, titles, descriptions, and JSON-LD. Success: all intended URLs return 200, remain indexable, and each has a self-consistent canonical.
3. Run Rich Results Test / Schema Markup Validator on the homepage and each new service page. Success: no syntax errors and only visible, verified facts are marked up.
4. Collect PSI mobile/desktop results on homepage, services, assessment, and one case study; compare CrUX field CWV only when sufficient field data exists. Success: no new regressions and any Core Web Vitals status is based on the actual report, not the warm sample.
5. Recheck mobile layout, 44px touch areas where possible, image loading, and browser console on 390px and desktop. Success: no horizontal overflow, broken media, or runtime errors.
6. Compare GSC impressions/clicks and assessment completions to the baseline if instrumentation is available. Success threshold: verified baseline exists; do not set traffic growth targets until baseline and conversion measurement are trustworthy.

### Six queries to rerun

1. `site:nova-it-solutions.vercel.app "Nova IT Solutions"`
2. `"Nova IT Solutions" "regulated organizations"`
3. `"Nova IT Solutions" Charlotte government technology consulting`
4. `"Nova IT Solutions" IT readiness assessment`
5. `"Nova IT Solutions" "mission-critical operations"`
6. `"Nova IT Solutions" government contractor workflow automation custom software`
