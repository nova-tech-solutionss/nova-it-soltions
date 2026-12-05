# Nova IT Solutions — Phase 3 Technical Visual Polish

## Summary

Phase 3 adds a small technical detail to the approved Phase 2 visuals: diagram connectors now have a fine line, direction marker, and a single moving signal point when a visitor hovers a diagram with a mouse. The signal is static on touch-only devices and does not animate when reduced motion is enabled. The existing diagrams’ positions, labels, cards, surrounding layouts, palette, photography, and assessment flow remain as before.

No background image, logo, photograph, or other existing raster/SVG asset was edited. No dependency or new image was added.

## Review and design decision

Reviewed both prior reports, the Phase 1 and Phase 2 captures, the current repository instructions, current Git working tree, and the rendered local production site. Existing uncommitted Phase 1 and Phase 2 work was preserved.

The small opportunity was in two foreground diagrams on non-photographic surfaces: the homepage system map and services workflow. The selected treatment uses existing blue/slate colors, one simple vector connector, and a short hover-triggered transform on an HTML marker. Satoshi remains the site typeface; only existing diagram captions use the restrained monospace face. No site-wide grid, texture, particle, overlay, new section, or background treatment was introduced.

The architecture-specific guidance used was to make motion explain a change, keep it brief and interruptible, avoid SVG paint animation, and honor reduced motion. The signal therefore runs once on pointer hover, transforms an HTML element rather than animating the SVG path, and stays decorative and hidden from assistive technology.

## Skills discovered and applied

| Actual skill | Location | Application |
| --- | --- | --- |
| `frontend-design` | `/Users/eduardofajardo/.agents/skills/frontend-design/SKILL.md` | Used the two-pass plan/critique process and the instruction to spend visual emphasis in one place. Chose a single detail in the existing technical diagrams and kept the other layout quiet. |
| `ui-ux-pro-max` | `/Users/eduardofajardo/.agents/skills/ui-ux-pro-max/SKILL.md`, `references/quick-reference.md` | Queried the UX domain for diagram hover/reduced motion and Next.js stack guidance. Applied hover-only optional motion, a static fallback, reduced-motion suppression, and responsive checks. |
| `design-system` | `/Users/eduardofajardo/.agents/skills/design-system/SKILL.md`, `references/token-architecture.md` | Reused the existing semantic blue/slate palette, type direction, borders, and spacing. A new token layer was unnecessary for a small component-specific accent. |
| `web-design-guidelines` | `/Users/eduardofajardo/.agents/skills/web-design-guidelines/SKILL.md`, `references/command.md` | Checked decorative media semantics, motion preferences, responsive behavior, and visible content. The connector and marker are `aria-hidden`; diagram meaning stays in visible text. |
| `vercel-react-best-practices` | `/Users/eduardofajardo/.agents/skills/vercel-react-best-practices/SKILL.md` and rendering rules | Kept the new connector as a small static React component, with no added client boundary. The animated marker is a lightweight HTML wrapper moved with `transform`; no JavaScript animation or dependency was added. |
| `emil-design-eng` | `/Users/eduardofajardo/.agents/skills/emil-design-eng/SKILL.md` | Used its animation decision framework: the motion explains data moving between diagram stages, runs once on pointer hover, is short, and is stopped under reduced motion. Avoided scroll entrances and always-running motion. |

The current project `AGENTS.md` was read. The installed Next.js server/client, CSS, and image guidance was reviewed before editing. No new skills or tools were installed.

## Implementation

- Added `app/(public)/components/TechnicalConnector.tsx`, a reusable horizontal/vertical vector connector with a static line and direction marker. Its small signal point is an HTML span.
- Updated `app/(public)/components/SystemMap.tsx` to use the connector in both responsive diagram orientations.
- Updated `app/(public)/services/ServiceShowcase.tsx` to use the same connector in all four service diagrams and added a restrained monospace treatment to the existing “Illustrative workflow” caption.
- Updated `app/globals.css` with one-shot hover motion for fine pointers, separate horizontal/vertical transforms, and a reduced-motion rule. No photographic-section selectors or image rules were changed.

There were no content, CTA, assessment, route, API, email, or analytics changes.

## Screenshots

Before captures show the approved Phase 2 diagrams; after captures show Phase 3. All were captured from the local production build with Playwright.

| View | Before | After |
| --- | --- | --- |
| Home, desktop | `screenshots/before/phase3-home-before-desktop.png` | `screenshots/after/phase3-home-after-desktop.png` |
| Home, mobile | `screenshots/before/phase3-home-before-mobile.png` | `screenshots/after/phase3-home-after-mobile.png` |
| Home, tablet | — | `screenshots/after/phase3-home-after-tablet.png` |
| Services, desktop | `screenshots/before/phase3-services-before-desktop.png` | `screenshots/after/phase3-services-after-desktop.png` |
| Services, mobile | `screenshots/before/phase3-services-before-mobile.png` | `screenshots/after/phase3-services-after-mobile.png` |
| Services, tablet | — | `screenshots/after/phase3-services-after-tablet.png` |
| System map, hovered | — | `screenshots/after/phase3-system-map-hover.png` |

The homepage hero, section photography, and footer compositions match the Phase 2 screenshots visually; no new marks appear over them.

## Protected visual asset verification

SHA-256 sums were collected before implementation and after implementation. Every public raster and SVG asset listed below matches exactly. The five existing photographic backgrounds remain referenced in their original components; `main_hero_background.png` remains unused by a public page as previously recorded.

| Existing asset | SHA-256 before = after |
| --- | --- |
| `public/images/main_hero_background.png` | `95f5a7bcc507c8d23dbe0e28684f5b91ea36f0fa5a5ba00e70a7131f6f568acb` |
| `public/images/second_hero_background.png` | `8b9cc392fc01a3b615c0bbdcdf1733073dcb503e671b255ec8a69f0cc215415d` |
| `public/images/section2_background.png` | `5ccbdcc4dd738d90e66ec57cecd0b3f69ff8fa3176093f6c62a54ca6fcb8c83c` |
| `public/images/footer_desktop.png` | `9fb5e403cdbbca274e67eb9ff5a393c87019a9cd8bce8fbca092e7e2b69b7686` |
| `public/images/footer_mobile.png` | `0c99ab3c15d03ff0ef5de36f4d531c7435a578da347e8a67ea8942ed85688170` |
| `public/images/nova_logo.png` | `bf64215bcfba2f3c2e24a8c93994ff312d20b0aab09218239922dd6f82bfb0ce` |
| `public/images/user-1.png` | `b7615f39f9e7864d9f79a8f91170991b01adf0a389931eb4e0290485450b6010` |
| `public/images/user-2.jpg` | `cca5559b25418a86d83470f1ffad66fecc9379e3336e647940e53515fdf1eabe` |
| `public/images/user-3.jpg` | `43d2e0ed753a376ec7666f246791539cf0d02f1cc4929b79fb474c765656ebb1` |
| `public/images/user-4.jpg` | `619ebae318634f1d35c54f21b0a69c564580181fe6fc938e2753191c47446dbb` |
| `public/images/graph.svg` | `8f4bdf8da41b27b34c66ae3a89379486288ff459108002ed3df2a316f99b8719` |
| `public/images/graph_line.svg` | `b106d2a99c70cac60f6678468d5a8bf7dbb4c10914c940911c618c90ac073c5f` |
| `public/images/icons/slack.jpeg` | `e5a0dc94eb301c5cae77c6e8bdc00172a557d999e756c9620f136e044c01b1c4` |
| `public/file.svg` | `2b67812c325c199a02536cdbeea0c593a72f707d323b72ee3e08dbab06753bd4` |
| `public/globe.svg` | `b614b9bf183925957661ac851498fe1d8029fd43a62fbfed86f9e2624a57e7cf` |
| `public/next.svg` | `55995dfad6ecb4945a1e856ddca03c5e16aa5bf13fd21b4df6a74ae79357bcfc` |
| `public/vercel.svg` | `f081337b2fee635b455b63275406a3e7f39d6a014e25ad90dab5a67e62a12ac4` |
| `public/window.svg` | `644768c4aaeb4767bce293344eeb0c125fb804a94d801440424072202d85e3a1` |

## Validation

- `npm run build` — passed; the site and sitemap built successfully.
- `npm run lint` — passed.
- `npm test` — passed: 11 tests, 0 failures. Existing Node typeless-package warning remains.
- `npm run typecheck` — passed.
- `git diff --check` — passed.
- Playwright: captured home and services at 390px, 768px, and 1440px; visually reviewed desktop home, desktop services, mobile services, and the hovered system diagram.
- Playwright: no horizontal overflow on home and services at 320px, 375px, 390px, 768px, 1024px, 1440px, or 1920px. Assessment intro remained present after navigation.
- Motion: computed style showed the packet transform progressing on hover. With `prefers-reduced-motion: reduce`, animation name was `none` and transform was static.
- Browser console: 0 errors and 0 warnings after route review.
- Protected public raster/SVG asset checksums: all match their pre-change values exactly.

## Scope and limitations

The moving signal is optional explanatory motion on fine-pointer hover; touch users retain a complete static diagram. Reduced-motion users see the static version. Browser checks and screenshots are local; no production deployment, email, or production environment change was made. Existing unrelated Git changes from prior phases were left intact.
