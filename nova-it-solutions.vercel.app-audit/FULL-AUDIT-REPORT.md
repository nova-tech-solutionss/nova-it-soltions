# Full SEO audit: nova-it-solutions.vercel.app

**Audit date:** 2026-12-05 · **Scope:** publicly available production website · **Prepared from:** bounded sitemap crawl, raw HTML/headers, browser review, and WebSearch spot-checks.

## Executive verdict

Nova’s site is technically crawlable across all 12 sitemap URLs and presents a coherent services offer with a useful assessment funnel, but its search footprint is difficult to distinguish from similarly named businesses and it has little first-party evidence to support competitive commercial queries. **Heuristic SEO health: 63/100.** The business type is B2B technology consulting and delivery (modernization, automation, custom software, technical staffing, managed IT) for public-sector, government-contractor, regulated, and enterprise teams. The biggest lever is to establish a verified primary brand/domain entity and publish focused service pages backed by Nova’s own evidence. The top blockers are (1) unconfirmed domain/entity details, (2) no structured data and no first-party outcome proof in the crawled pages, and (3) one generic services route carrying several distinct offerings.

## Coverage and data limitations

| Item | Result |
|---|---|
| URLs in sitemap | 12 |
| Sitemap URLs fetched | 12/12 HTTP 200; no fetch errors |
| HTML pages / pages crawled | 12 / 12 (full sitemap coverage; not a complete site crawl) |
| Robots | Allows all; names sitemap index |
| Browser review | Playwright desktop/mobile visual and responsive checks; one warm mobile performance sample |
| Search research | WebSearch spot-checks for brand/entity and category competitors |
| Not connected | Google Search Console, GA4, CrUX, PageSpeed Insights, Lighthouse, DataForSEO, backlink index, analytics, live Google PAA |
| Tool limitation | Bundled `claude-seo` crawler/checker scripts were unavailable; discovery was manual and bounded to sitemap, static links, and specified route checks |

Unsitemap-linked/dynamic routes were not exhaustively discovered. A `/contact` route check redirected to `/assessment`. Common Crawl returned 504; no backlink totals are claimed. Numeric search demand, keyword difficulty, rankings, traffic, conversion, and field Core Web Vitals are unmeasured.

## Weighted score breakdown

Scores are expert heuristics from observed evidence, not a ranking/traffic score. Weights total 100.

| Category | Weight | Score | Weighted points | Takeaway |
|---|---:|---:|---:|---|
| Technical SEO | 22 | 82 | 18.04 | Crawlable sitemap, HTTPS, canonicals, consistent H1s; hardening headers and crawl scope remain |
| Content Quality | 23 | 58 | 13.34 | Clear offer, but thin audience-specific proof and no resource hub |
| On-Page SEO | 20 | 72 | 14.40 | Unique metadata and headings; some long titles and short descriptions |
| Schema | 10 | 25 | 2.50 | No JSON-LD detected on 12 pages |
| Performance | 10 | 70 | 7.00 | Responsive sample was fast, but no lab/field validation; score provisional |
| AI Search Readiness | 10 | 32 | 3.20 | Crawlable HTML and clear brand, but no llms.txt and weak entity grounding |
| Images | 5 | 90 | 4.50 | No missing alt attributes in corpus; many empty alts appear intentionally decorative |
| **Total** | **100** |  | **62.98 → 63/100** | Heuristic; see limitations above |

## Keyword opportunities

WebSearch and the page corpus were used for qualitative discovery only. Every volume, numeric difficulty, and current position is intentionally null. Difficulty and opportunity are inferred and should be replaced with GSC/keyword-tool data before prioritization. Full machine-readable rows are in [`raw/keyword-discovery.json`](raw/keyword-discovery.json).

| Opportunity (commercial/transactional unless stated) | Cluster | Difficulty | Opportunity | Suggested destination |
|---|---|---|---|---|
| IT consulting for government contractors | Government contractor IT | High | High | `/industries/government-contractors` (new) |
| government IT modernization consulting | Public-sector modernization | High | High | `/services/it-modernization` (new) |
| application modernization services for public sector | Public-sector modernization | High | Medium | `/services/it-modernization` (new) |
| government workflow automation consulting | Workflow automation | Medium | High | `/services/workflow-automation` (new) |
| workflow automation for regulated organizations | Workflow automation | Medium | High | `/services/workflow-automation` (new) |
| custom software development for government contractors | Custom software | High | High | `/services/custom-software` (new) |
| custom software for regulated organizations | Custom software | High | High | `/services/custom-software` (new) |
| secure custom software development for government | Custom software | High | Medium | `/services/custom-software` (new) |
| technical staffing for government contractors | Technical staffing | High | High | `/services/technical-staffing` (new) |
| government IT staffing and staff augmentation | Technical staffing | High | Medium | `/services/technical-staffing` (new) |
| IT readiness assessment for government contractors | Readiness assessment | Medium | High | `/assessment` |
| IT readiness assessment for regulated organizations | Readiness assessment | Medium | High | `/assessment` |
| government contractor IT compliance automation | Compliance workflow | Medium | High | `/industries/government-contractors` (new) |
| compliance tracking software for government contractors | Compliance workflow | High | Medium | `/services/workflow-automation` (new) |
| secure document workflow for public sector | Document workflow | Medium | Medium | `/services/workflow-automation` (new) |
| legacy system integration for government agencies | Integration | High | Medium | `/services/it-modernization` (new) |
| managed IT services for regulated organizations | Managed IT | High | Medium | `/services/managed-it` (new) |
| government cloud migration consulting | Cloud modernization | High | Medium | `/services/cloud-migration` (new) |
| AI automation for government subcontractors | AI automation | High | High | `/industries/government-contractors` (new) |
| workflow modernization for healthcare operations | Regulated industry workflows | High | Medium | `/industries/healthcare` (new; validate audience fit) |

### Questions to answer in content

These are inferred questions, not live SERP PAA. The current assessment/services pages answer some at a high level, but none has a dedicated answer-led guide in the sitemap.

| Question | Source | Intent / stage | Answered? | Suggested format |
|---|---|---|---|---|
| What should a government contractor’s IT readiness assessment cover? | Inferred | Commercial / BOFU | Partly | Assessment methodology page |
| How can a team modernize legacy government systems without disrupting service? | Inferred | Informational / MOFU | Partly | Phased modernization guide |
| Which workflows are good candidates for automation? | Inferred | Informational / TOFU | Partly | Workflow selection checklist |
| How do regulated teams keep human review in AI workflows? | Inferred | Informational / MOFU | No | Governance guide |
| What should technical staffing support include for a government program? | Inferred | Commercial / BOFU | No | Staffing service page and FAQ |
| How can custom software integrate with existing systems? | Inferred | Informational / MOFU | Partly | Integration guide |
| How should teams plan cloud migration for regulated workloads? | Inferred | Informational / MOFU | No | Cloud migration guide |
| How long does application modernization usually take? | Inferred | Commercial / BOFU | No | Explain scope-dependent planning; avoid unsupported duration promises |
| What information is needed before an IT readiness assessment? | Inferred | Transactional / BOFU | Partly | Assessment FAQ |
| How should a contractor manage compliance records and approvals? | Inferred | Informational / MOFU | No | Records and approval workflow guide |

## Competitor snapshot and content gaps

These are representative WebSearch results for category queries, not a verified top-three organic overlap set or a rank comparison.

| Competitor example | Observed content advantage | Nova opportunity |
|---|---|---|
| [SORINT.US](https://us.sorint.com/) | Combines consulting, staffing, engineering, operations, and outcome examples | Explain Nova’s service boundaries and publish verified delivery evidence |
| [EY Technology Transformation](https://www.ey.com/en_us/services/consulting/technology-transformation) | Dedicated strategy, architecture, operations, resiliency, modernization coverage | Give each Nova service an indexable landing page with buyer questions and scope |
| [CGI Federal Cloud & IT Modernization](https://www.cgi.com/us/en-us/federal/cloud-IT-modernization) | Public-sector-specific modernization, security, DevSecOps, and partner context | Describe public-sector delivery constraints, procurement fit, and safeguards accurately |
| [Elite Technical Government IT Staffing](https://www.elitetechnical.com/industries/state-local-government-it-staffing/) | Dedicated role detail, FAQs, engagement paths, case proof | Create a focused staffing page with supported roles and process |

| Gap | Type / stage | Why it matters | Format / priority / effort |
|---|---|---|---|
| Dedicated service pages for each offering | Missing page / BOFU | Current `/services` route has a service selector; only selected content is exposed in the initial route body | IT modernization, workflow automation, software, staffing pages / High / High |
| Nova-owned case studies, testimonials, or outcome evidence | Missing proof / BOFU | Six case studies are explicitly external industry examples; they are not Nova client claims | Obtain approved first-party proof, label scope and attribution / High / Medium |
| Audience pages for government contractors and regulated sectors | Missing page / MOFU | Site speaks to broad operational needs but does not give each buyer a tailored path | Verified audience pages / High / High |
| Educational guides for assessment, modernization, automation, and governance | Missing content / TOFU-MOFU | No resource/blog pages appeared in the sitemap | Evidence-led guides and checklists / Medium / Medium |
| Service and organization structured data | Technical enhancement | Entity and service meaning is not machine-readable in JSON-LD | Add verified Organization and page-appropriate Service schema / Medium / Low |

## AI/agentic readiness, brand grounding, and off-site consistency

### Crawler and agentic checks

| Check | Result |
|---|---|
| `robots.txt` | 200; allows all; sitemap declared |
| XML sitemap | Index plus one child sitemap; 12 URLs, all fetched 200 |
| `llms.txt` | 404 |
| `ai-catalog.json` | 404 |
| `/.well-known/webmcp.json` | 404 |
| Lighthouse Agentic Browsing fraction | Not measured; required Lighthouse/agentic script unavailable |
| Citability | Directional manual assessment: core offer is readable, but service pages and first-party examples are limited |

### Search & Entity Grounding Check (WebSearch Proxy)

WebSearch-only, point-in-time check on 2026-12-05. Search result ordering is not a rank measurement. The audited host did not surface in the tested result sets; that does not prove Google non-indexation.

| Exact query | Type | Audited host surfaced? | Other observed evidence |
|---|---|---|---|
| `site:nova-it-solutions.vercel.app "Nova IT Solutions"` | Brand | No | No host result in this WebSearch snapshot |
| `"Nova IT Solutions" "regulated organizations"` | Category | No | Name collisions and unrelated businesses |
| `"Nova IT Solutions" Charlotte government technology consulting` | Brand/category | No | LinkedIn profile and third-party listing; conflicting location facts |
| `"Nova IT Solutions" IT readiness assessment` | Use case | No | Audited host not surfaced |
| `"Nova IT Solutions" "mission-critical operations"` | Use case | No | Audited host not surfaced |
| `"Nova IT Solutions" government contractor workflow automation custom software` | Use case | No | Audited host not surfaced |

### Off-site entity consistency

| Surface | Observed name/site/location | Status |
|---|---|---|
| Audited site | Nova IT Solutions; Vercel hostname canonical; footer gives Charlotte, NC; contact uses novateam.team | Verified on audited pages only |
| [LinkedIn company profile](https://www.linkedin.com/company/novadevsolutions) | Nova IT Solutions; lists `www.novadev.solutions`, Raleigh, NC, founded 2024 | Potential mismatch; same legal entity and primary domain not confirmed |
| [The Manifest listing](https://themanifest.com/company/nova-it-solutions-0) | Nova IT Solutions; Charlotte, NC; founded 2023 | Third-party claim; entity match and founding year unconfirmed |
| `novadev.solutions` / `www.novadev.solutions` | DNS resolution failed from this audit environment | Not proof of global unavailability; owner should confirm preferred canonical domain |

Do not add `sameAs`, founding date, local business address, or profile links to schema until the owner confirms the legal entity, preferred domain, location, and matching profiles.

## Top copy-paste fixes

1. **Add Organization schema after confirming identity fields.** Draft: [`fixes/01-organization-schema.jsonld`](fixes/01-organization-schema.jsonld). `sameAs` is intentionally omitted pending confirmation.
2. **Add Service schema to relevant dedicated service pages.** Draft: [`fixes/02-service-schema.jsonld`](fixes/02-service-schema.jsonld). Apply only when the service page and provider identity are confirmed.
3. **Keep crawler access and offer an optional AI-readable summary.** [`fixes/03-robots-or-llms.txt`](fixes/03-robots-or-llms.txt) preserves the current allow-all policy and provides a conservative `llms.txt` draft.
4. **Tune page metadata.** [`fixes/04-titles-and-descriptions.csv`](fixes/04-titles-and-descriptions.csv) proposes concise metadata for current pages.
5. **Clarify the hero and external proof.** [`fixes/05-copy-and-offsite.md`](fixes/05-copy-and-offsite.md) contains answer-first copy and exact off-site profile fields to verify.

## Category findings

### Technical SEO — 82/100

- **Works:** `robots.txt` allows crawling; sitemap index and child sitemap are valid and enumerate 12 pages. All 12 returned 200, with canonical tags and a single H1. HTTP redirects to HTTPS (308); HSTS is present (`max-age=63072000; includeSubDomains; preload`). No `noindex` was observed.
- **Medium:** No `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, or `Permissions-Policy` appeared in captured homepage response headers. This is hosting hardening, not a direct ranking defect. Review compatibility and deploy at hosting layer.
- **Low:** `/contact` redirects to `/assessment` and is absent from sitemap/static links. Confirm this legacy route is intended; update old references or make the assessment CTA explicit.
- **Coverage limitation:** Sitemap-complete, not exhaustive BFS; dynamic and unsitemap-linked routes may be missing.

### Content Quality — 58/100

- The site clearly communicates a technology delivery offer and describes a six-step approach, CI/CD lifecycle, and an IT Readiness Assessment.
- There is no first-party customer outcome evidence in the 12-page corpus. The case-study library correctly presents external industry case studies; keep publisher attribution and disclosure prominent.
- The homepage/about claims would benefit from verifiable credentials, named service scope, and approved Nova-owned proof. No credentials or client metrics should be inferred.
- No education/resource hub or dedicated industry/service landing pages were present in the sitemap.

### On-Page SEO — 72/100

- **Works:** 12/12 pages have unique titles, descriptions, canonicals, and one H1; no `noindex` was detected.
- Five title tags exceed 60 characters (80, 65, 76, 71, 75). Seven descriptions are under 120 characters (including Privacy at 85; others 108–119). These are review heuristics rather than strict character limits. See proposed metadata CSV.
- Homepage heading order includes an H4 immediately before an H2 (“Why Choose Nova IT Solutions” then “We bring technology…”); revise hierarchy to follow section nesting while preserving visual styling.
- Service selector content is consolidated at `/services`; create crawlable, internally linked pages for distinct services.

### Schema — 25/100

- No JSON-LD blocks were detected on any of the 12 fetched HTML pages.
- Add Organization schema with only verified name, URL, logo, and contact points. `sameAs`, address, founding date, and person credentials are gated on confirmation. Add Service schema only to relevant service pages. Validate with Schema Markup Validator and Rich Results Test where applicable.

### Performance — 70/100 (provisional)

- One unthrottled mobile Playwright sample at 390×844 in a warm browser context: LCP 432 ms, CLS 0, load event 395 ms, 38 resources, 5,400 transferred bytes. It is not field CWV, Lighthouse, or PageSpeed data and should not be generalized.
- Desktop and mobile screenshots were reviewed. Mobile viewport width and document width were both 390 CSS px; no horizontal overflow. Homepage had no broken images.
- Collect PSI/Lighthouse lab data and CrUX field data when available, then compare on representative pages and cold/warm runs.

### Images — 90/100

- Across 12 pages, 174 image elements were present and none lacked an `alt` attribute. Many empty values are likely decorative logos/backgrounds; preserve empty alt for decorative images and add concise descriptive alt only when an image conveys content.
- Zero broken homepage images were observed in the browser run. No full-site network validation for all lazy-loaded media was completed.

### AI Search — 32/100

- Main pages render readable HTML and expose a clear business offer. `robots.txt` permits crawling and declares the sitemap.
- `/llms.txt`, `/ai-catalog.json`, and `/.well-known/webmcp.json` returned 404. `llms.txt` is optional; prioritize accurate service facts and stronger first-party evidence before adding machine-readable summaries.
- Search/entity proxy did not surface the audited Vercel host on six queries and showed name/domain/location ambiguity. Confirm the canonical domain and align owned profiles before entity markup.
- Agentic browsing fraction and assistant citations were not measured by a live assistant scraper.

### Supplementary: backlinks, SXO, and visual/mobile

- **Backlinks:** No backlink index or Search Console connection. Common Crawl lookup returned 504; backlink profile and referring-domain count are unknown.
- **SXO:** Search intent appears mixed across the single services page. Separate pages by offering and use case to match commercial queries and provide clear next steps.
- **Visual/mobile:** The desktop homepage and case-study index preserve a coherent editorial layout. At 390px, no horizontal overflow and no browser console errors/warnings were observed on fresh homepage navigation. A manual review found 13 of 36 visible interactive elements smaller than 44px in at least one dimension, including footer links around 18–20px tall. Increase touch area/spacing where practical; this is a usability finding, not a formal WCAG audit.

## Evidence files

- Raw crawl and page headers: [`raw/`](raw/)
- Desktop/mobile screenshots: [`screenshots/`](screenshots/)
- Machine-readable audit data: [`audit-data.json`](audit-data.json)
- Prioritized tasks: [`ACTION-PLAN.md`](ACTION-PLAN.md)
- Fix kit and confirmation checklist: [`fixes/README.md`](fixes/README.md)
