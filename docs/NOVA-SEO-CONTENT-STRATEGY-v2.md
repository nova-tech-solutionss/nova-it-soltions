# Nova IT Solutions — SEO Content Strategy & Implementation Reference

## 1. Objective and instructions to Codex
Build an editorial Insights & Resources section that attracts qualified organic traffic, answers real customer questions, and connects readers to existing services, case studies and the lead funnel. Inspect the repository, routing, design tokens, SEO implementation and form integration before making changes. Reuse existing components and conventions; do not replace the homepage hero images, redesign unrelated pages, introduce a CMS or database without approval, or deploy automatically. Report changed files, assumptions, tests and blockers.

## 2. Research provenance and limitations
The supplied AlsoAsked diagram uses the seed “Can ChatGPT build me an app?” with English/US/New York settings. It shows related questions, not verified search volumes, difficulty or conversion rates. AnswerThePublic screenshots supplied December 6, 2026 show 26 scheduled keywords (December 6–31) and the detailed brief for December 6 only. The first numeric metric is monthly searches (confirmed by Day 1 detail); the second is an unlabeled metric, likely difficulty, not confirmed. Preserve Low and N/A literally. Geography and metric methodology are unverified. The remaining four days of the claimed 30-day calendar are not visible. All titles and briefs except the Day 1 source title/brief are editorial proposals, not extracted article briefs. Validate additional topics using Google autocomplete, People Also Ask, Keyword Planner, Trends and Search Console before publication. Record source, date, geography, intent, volume/difficulty if available, and validation status. Never invent metrics.

### Observed questions and mapping
| Observed question | Destination |
|---|---|
| Can ChatGPT build me an app?; Can ChatGPT create an entire app? | AI app capabilities guide |
| How do I build an app with ChatGPT? | Practical AI app tutorial |
| How much will it cost to start an app? | App cost guide |
| Is it legal to use AI to build an app?; Can I sell an app made with AI?; How to legally create an app? | AI app legal considerations |
| Do I need an LLC to start an app? | App business guide, with jurisdiction caveat |
| How to create mobile apps that make $3,000 a day?; What is the quickest money making app? | Address realistic monetization in business guide; no earnings promises |
| What is AI not allowed to say?; What not to ask ChatGPT?; What is AI's biggest fear?; Is it illegal to say you are an LLC if you are not?; What not to put in your LLC name?; Can I just walk away from an LLC? | Exclude as off-topic |

## 3. Information architecture
- `/insights`: editorial index with featured guide, topic navigation, recent articles and useful resource links.
- `/insights/<slug>`: individual canonical article. Use existing router conventions if different.
- Primary clusters: Government & IT Modernization; IT Consulting & Regulated Industries; Workflow Automation; Secure Software & Integration; Staffing & Delivery Models (only if confirmed offered). Secondary clusters: App Development and Web Development & SEO. Broad commercial terms should map to existing service pages where intent matches, rather than duplicate articles.
- Map each cluster to the actual existing service route; do not invent live URLs. Link to relevant existing case studies only, clearly distinguishing third-party examples from Nova work.
- Keep article index discoverable in navigation and footer. Use crawlable links, not JavaScript-only click handlers.
- Avoid separate indexable pages for synonyms, thin tags, empty categories or duplicate filter combinations.

## 4. Editorial design and UX
Use the existing Nova visual system: editorial typography, restrained technical framing, existing color palette and spacing. Avoid generic rounded-card grids, gradient-heavy AI aesthetics and unnecessary decorative icons. Use a prominent featured story, numbered or divided editorial rows, category labels, concise summaries and reading times derived from actual text. Article pages should have a breadcrumb, clear H1, author/reviewer information when verified, publication/update dates, readable body width, optional table of contents, diagrams or tables when useful, related reading and contextual CTA. Mobile layout must remain legible with no horizontal overflow. Support keyboard navigation, visible focus, reduced motion and accessible contrast. Preserve existing backgrounds elsewhere.

## 5. Primary research calendar — AnswerThePublic
Original dates are source schedule, not mandatory publishing dates. Treat these as research tasks; merge or map to service pages where indicated. Validate SERP intent before creating routes. Prioritize government modernization, legacy modernization, consulting, government contractors, and healthcare (only if capability confirmed). Staffing content is conditional on owner confirmation. Do not claim certifications, contract awards, clearances or compliance guarantees.

| Dec 2026 | Exact keyword | Monthly searches | Second metric (unconfirmed) | Proposed destination/title | Proposed slug | Brief |
|---|---|---|---|---|---|---|
| 6 | government it modernization | 35 | N/A | Government IT Modernization: A Practical Roadmap | government-it-modernization | Assessment, phased migration, compliance checkpoints |
| 7 | legacy system modernization | 193 | 12 | How to Modernize Legacy Systems Without Unnecessary Disruption | legacy-system-modernization | Inventory, dependencies, incremental migration, rollback |
| 8 | modernize legacy government systems | Low | N/A | Merge into government modernization guide | government-it-modernization | Government-specific constraints; avoid duplicate intent |
| 9 | it consulting services | 2.8K | N/A | Existing IT consulting service page | existing route | Commercial service scope and outcomes |
| 10 | it consulting firm | 3.7K | 10 | How to Choose an IT Consulting Firm | choose-it-consulting-firm | Evaluation criteria; check overlap with service page |
| 11 | technology consulting company | 3.6K | N/A | Map to existing consulting service page | existing route | Validate synonym intent; avoid doorway page |
| 12 | government workflow automation | 16 | 14 | How to Automate Government Workflows | government-workflow-automation | Approvals, audit trails, access controls |
| 13 | public sector process automation | Low | N/A | Merge into government workflow automation | government-workflow-automation | Public sector examples |
| 14 | automate approval workflows | Low | N/A | How to Automate Approval Workflows | automate-approval-workflows | Routing, escalation, exceptions, auditability |
| 15 | compliant software development | Low | N/A | Secure and Compliance-Aware Software Development | compliance-aware-software-development | Requirements, evidence, testing |
| 16 | nist compliant software | Low | N/A | How NIST Guidance Applies to Software Development | nist-software-development | Distinguish frameworks and applicable requirements |
| 17 | secure software development government | Low | N/A | Secure Software Development for Government Projects | secure-government-software-development | Threat modeling, secure SDLC, contract scope |
| 18 | it staff augmentation government | Low | N/A | Government IT Staff Augmentation | government-it-staff-augmentation | Hold until service capability verified |
| 19 | technical staffing services | 53 | 59 | Existing staffing service page if offered | existing route | Hold until capability verified |
| 20 | government it contractors | 321 | 18 | How to Evaluate Government IT Contractors | government-it-contractors | Procurement considerations; no unsupported credentials |
| 21 | staff augmentation vs consulting | 101 | N/A | Staff Augmentation vs IT Consulting | staff-augmentation-vs-consulting | Responsibility, cost models, outcomes |
| 22 | it staffing vs managed services | Low | N/A | IT Staffing vs Managed Services | it-staffing-vs-managed-services | Ownership, SLAs, operational responsibility |
| 23 | staff augmentation vs project outsourcing | 19 | N/A | Staff Augmentation vs Project Outsourcing | staff-augmentation-vs-outsourcing | Delivery risks and decision matrix |
| 24 | custom software vs cots | Low | N/A | Custom Software vs COTS: A Decision Guide | custom-software-vs-cots | Lifecycle cost, fit, integration |
| 25 | build vs buy software government | Low | N/A | Merge into custom software vs COTS initially | custom-software-vs-cots | Government procurement and decision factors |
| 26 | custom software for regulated industries | Low | N/A | Custom Software for Regulated Industries | custom-software-regulated-industries | Requirements, controls, evidence |
| 27 | it consulting for regulated industries | Low | N/A | Existing regulated-industry consulting page or distinct guide | existing route | Avoid duplicate commercial landing page |
| 28 | healthcare it consulting | 647 | 13 | Healthcare IT Consulting | existing route or healthcare-it-consulting | Verify services; privacy and applicable HIPAA scope |
| 29 | financial services it consulting | 64 | N/A | Financial Services IT Consulting | existing route or financial-services-it-consulting | Verify capabilities and applicable obligations |
| 30 | django react application | 31 | N/A | Building Business Applications With Django and React | django-react-application | Architecture, API, auth, testing |
| 31 | django rest framework development | Low | N/A | Django REST Framework for Business APIs | django-rest-framework-development | API design, permissions, validation, deployment |

### Day 1 — detailed implementation brief
Source title selected: Government IT Modernization: A 2026 Roadmap. Other source options: 7 Steps to Modernize Government IT Without Disruption; Why Government IT Modernization Stalls and How to Fix It. Source scheduled December 6, 2026, 7 AM GMT-5. Source content idea: practical assessment, prioritization, phased migration and compliance checkpoints, illustrated by a sample phased plan; position Nova as a stack-neutral partner combining software, infrastructure and compliance support only to the extent verified. Source rationale: agency leaders seeking secure modernization of aging infrastructure and applications.

Editorial decision: use evergreen title above, with primary query government IT modernization. Proposed description: Learn how to assess aging government systems, prioritize modernization, plan phased migration and manage security and operational risk. Audience: agency IT leaders and government contractors. Outline: direct definition; inventory and dependencies; risk and prioritization matrix; target architecture and procurement constraints; pilot and phased migration; security and applicable controls; testing, rollback and continuity; illustrative roadmap with milestones and exit criteria; common questions; contextual CTA to discuss modernization. Clearly label sample plan hypothetical. No invented savings or zero-downtime promises. Research official sources before drafting: GAO (gao.gov), NIST (nist.gov), OMB (whitehouse.gov/omb), and applicable agency guidance. Verify current documents and applicability; do not imply universal NIST, FedRAMP, FISMA or CMMC obligations. Link to actual modernization and government service routes and verified relevant case studies. CTA: Discuss your modernization roadmap. Draft only pending editorial review.

### Recommended launch sequence
Implement infrastructure first, then draft government modernization, legacy modernization, government workflow automation, custom software vs COTS and choosing an IT consulting firm. Validate consulting and healthcare service pages separately. The five AlsoAsked-informed app topics remain a secondary cluster. Do not publish all topics merely to meet calendar dates. Consolidate duplicate intents across both backlogs.

### Secondary backlog — original proposed 30 topics
This secondary backlog is a research and drafting schedule, not an obligation to publish daily. Publish only approved, useful articles. H/M are editorial estimates of lead relevance, not measured metrics. A = app; B = automation; C = software; D = cloud; E = web/SEO. All slugs are relative to `/insights/`. Rows 1–5 are informed by the supplied AlsoAsked diagram; remaining rows are proposed seed topics requiring validation.

| Day | Cluster | Article title | Slug | Intent / priority | Content brief |
|---|---|---|---|---|---|
| 1 | A | Can ChatGPT Build You an App? | can-chatgpt-build-an-app | Research/H | Capabilities, limitations, prototype vs production, security, when to hire |
| 2 | A | How Much Does It Cost to Build an App? | app-development-cost | Commercial/H | Scope, platform, labor, hosting, maintenance, transparent assumptions |
| 3 | A | How to Build an App With ChatGPT | build-app-with-chatgpt | Tutorial/M | Requirements, code, auth, database, tests, deployment; practical example |
| 4 | A | Is It Legal to Build and Sell an App Using AI? | legal-considerations-ai-apps | Research/M | Licensing, terms, IP, privacy; US scope and legal review |
| 5 | A | How to Turn Your App Idea Into a Business | turn-app-idea-into-business | Research/H | Validation, MVP, monetization, entity considerations; no income guarantees |
| 6 | A | How Long Does App Development Take? | app-development-timeline | Commercial/H | Phases, dependencies, example schedules |
| 7 | A | No-Code vs Custom App Development | no-code-vs-custom-app-development | Comparison/H | Tradeoffs, ownership, scalability, decision matrix |
| 8 | B | How Can I Automate My Business With AI? | automate-business-with-ai | Research/H | Workflow audit, use cases, human oversight |
| 9 | B | How Much Does AI Automation Cost? | ai-automation-cost | Commercial/H | Implementation and recurring costs, assumptions |
| 10 | B | Can AI Answer My Business Phone Calls? | ai-business-phone-answering | Research/H | Routing, escalation, consent, reliability |
| 11 | B | Which Business Processes Should I Automate First? | business-processes-to-automate | Research/H | Prioritization matrix, risk and effort |
| 12 | B | How to Automate Employee Onboarding | automate-employee-onboarding | Tutorial/M | Checklist, approvals, HR integrations, access control |
| 13 | B | How to Calculate AI Automation ROI | ai-automation-roi | Commercial/H | Time savings, costs, error rates, scenario model |
| 14 | C | How Much Does Custom Software Cost? | custom-software-cost | Commercial/H | Discovery, complexity, integration, lifecycle cost |
| 15 | C | Should I Build or Buy Business Software? | build-vs-buy-software | Comparison/H | Total cost, fit, ownership, vendor risk |
| 16 | C | How to Build a Custom CRM | build-custom-crm | Research/H | Requirements, permissions, data model, integrations |
| 17 | C | How to Connect Different Business Systems | business-system-integration | Research/H | APIs, webhooks, sync, error handling |
| 18 | C | How to Choose a Software Development Company | choose-software-development-company | Commercial/H | Evaluation, deliverables, ownership, references |
| 19 | C | How to Replace Spreadsheets With Business Software | replace-spreadsheets-with-software | Research/H | Migration, validation, workflows, access |
| 20 | D | How to Modernize Legacy Software | modernize-legacy-software | Research/H | Assessment, incremental migration, rollback |
| 21 | D | How to Migrate Applications to the Cloud | cloud-application-migration | Research/H | Inventory, migration strategy, testing, security |
| 22 | D | How to Reduce AWS Costs | reduce-aws-costs | Tutorial/M | Measurement, rightsizing, storage, tradeoffs |
| 23 | D | Cloud vs On-Premise Infrastructure | cloud-vs-on-premise | Comparison/H | Cost, compliance, operations, hybrid options |
| 24 | D | How to Modernize Applications Without Downtime | modernization-without-downtime | Research/H | Incremental releases, observability, rollback; no guarantees |
| 25 | D | IT Modernization for Government Contractors | government-contractor-it-modernization | Research/H | Contract-specific requirements, security, evidence; no blanket compliance claims |
| 26 | E | Why Is My Website Not Showing Up on Google? | website-not-showing-on-google | Tutorial/H | Indexing, crawlability, Search Console, content |
| 27 | E | Why Is My Website Not Generating Leads? | website-not-generating-leads | Research/H | Traffic, intent, UX, trust, conversion measurement |
| 28 | E | How Much Does a Professional Website Cost? | professional-website-cost | Commercial/H | Scope, hosting, maintenance, pricing assumptions |
| 29 | E | How Can My Business Appear in AI Search Results? | business-ai-search-visibility | Research/H | Helpful content, discoverability, citations; no placement guarantees |
| 30 | E | How to Turn Website Visitors Into Customers | turn-website-visitors-into-customers | Research/H | Funnel, CTA, forms, testing and attribution |

## 6. Article implementation contract
Use existing content infrastructure; if absent, prefer version-controlled Markdown/MDX or typed content records supported by the current stack. Do not install dependencies unnecessarily. Suggested fields: slug, title, description, cluster, primaryQuery, relatedQueries, intent, researchStatus, publicationStatus, author, reviewer, publishedAt, updatedAt, sources, serviceRoute, caseStudyRoutes, relatedSlugs, CTA, body. Drafts must not appear in public routes, feeds or sitemaps. Use verified authors and dates only. Sanitize rendered content and avoid executing untrusted MDX.

Each article: direct answer near top; substantive explanation; practical steps or decision framework; relevant examples with explicit assumptions; limitations; contextual links; sources; CTA. Use natural language rather than keyword stuffing. Merge overlapping intents; distinguish the AI capability guide from the step-by-step tutorial. Do not impose arbitrary word counts. Legal/security/compliance claims require authoritative sources and review. Do not claim Nova performed work it did not perform.

## 7. Technical SEO, AEO and GEO
- Unique descriptive title, meta description, H1 and self-referencing canonical for each published article. Use production origin from existing configuration.
- Ensure meaningful HTML is available to crawlers through existing SSR/SSG/prerender architecture; do not rely solely on client-side content injection.
- Include published canonical routes in sitemap; verify robots directives and real 404 status. Exclude drafts and duplicate routes.
- Add Article or BlogPosting and BreadcrumbList JSON-LD where accurate; reuse existing Organization identity. Structured data must match visible content. FAQ markup is optional and does not guarantee rich results.
- Use descriptive headings, concise answers, source links, semantic tables, descriptive alt text, optimized images and stable URLs. No hidden keyword text, doorway pages, fabricated reviews or mass-generated thin content.
- Use Open Graph metadata and existing social image conventions. Validate rendered HTML and schema. Do not promise rankings, AI citations or rich results.
- Reference official guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content ; https://developers.google.com/search/docs/appearance/ai-features ; https://developers.google.com/search/docs/appearance/structured-data/article

## 8. Internal linking and conversion
Every article should link to its actual relevant service page, one or more genuinely related articles when available, and a relevant case study if verified. Service pages should link back to useful guides. Use descriptive anchors and avoid forced links. For government guides, link modernization, legacy systems, workflow automation and COTS decision guides; for consulting, link selection criteria and verified industry services. For app guides, link cost, timeline and no-code comparisons together; for automation, link cost, ROI and workflow prioritization; for software, link cost, build/buy and integration; for cloud, link migration, modernization and cost; for web, link indexing, leads and website cost.

Use existing custom lead funnel and Resend-backed submission flow if present. Pass non-sensitive context such as article slug and service interest using supported fields. Example CTA: “Already built an AI prototype? Discuss what it takes to make it production-ready.” Cost guides: “Request a project estimate.” Do not simulate successful submissions. Keep educational answers available without requiring email. Optional later phase: app cost estimator, automation ROI calculator and website estimator, with transparent assumptions and no false precision.

## 9. Measurement and maintenance
Use existing analytics and consent configuration. Track article views, service-link clicks, CTA clicks, funnel starts and confirmed successful submissions; never send personal form data to analytics. Measure Search Console impressions, clicks, CTR, query/page performance, indexing and qualified leads. Establish baseline before launch; review after 30/60/90 days. Update weak content based on evidence, merge overlapping pages with redirects where appropriate, and maintain a research log. No invented performance numbers.

## 10. Delivery phases and acceptance criteria
1. Audit existing repository, routes, styles, metadata, sitemap, case studies, lead funnel and analytics. Produce a route mapping and identify conflicts.
2. Implement index, reusable article template, content schema, draft controls and navigation. Use the five primary launch topics in section 5 as initial drafts; do not publish unreviewed text.
3. Validate and draft remaining topics in batches, reconcile overlapping primary and secondary topics, and obtain editorial approval before publication.
4. Verify internal links, metadata, schema, crawlable content, responsive layout, keyboard access, real 404s, sitemap exclusions, funnel success/error behavior and analytics privacy. Run existing lint, typecheck, build and tests; add focused regression tests. Verify deployed behavior only with authorization.
5. Report changed files, routes, validation evidence, outstanding research and any environment requirements. Do not commit, push or deploy unless requested.

## 11. Suggested Codex kickoff prompt
Read this document and inspect the existing repository. Implement Phase 1 and Phase 2 of the Nova Insights & Resources strategy using the existing design system, routing, SEO architecture and lead funnel. First map existing service and case-study routes and identify conflicts. Preserve current homepage backgrounds and unrelated sections. Create reusable editorial article infrastructure and five clearly marked primary launch drafts; do not publish unvalidated content. Run relevant checks and report results, assumptions and blockers. Do not commit, push or deploy without my approval.
