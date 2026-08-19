# WORKING_NOTES.md — Sarun (Joe) Teeravechyan Portfolio Site

## Current Status
> **v3.0.1 shipped.** Site live at [joet.build](https://www.joet.build).
> **v4 direction exploration open (2026-08-19)**: four bold probes built in `mockups/`, awaiting a pick.
> No production code has changed. Nothing in `app/` or `components/` was touched.

---

## What's Been Done

### v1.0 (2026-04-04)
- Full site structure, copy, design system
- 9 sections, scroll animations, count-up, alternating case studies
- Deployed to Vercel; tagged `v1.0`

### v2.0 (2026-04-10)
- Visual redesign: Dark Craft / Executive Blue, Anybody + DM Mono, infinite grid hero
- Mouse-tracking spotlight, restored case study images, third AI project
- Tagged `v2.0`, deployed

### v3.0 (2026-04-30) — Quiet Executive redesign
Triggered by `$impeccable critique` finding multiple anti-pattern violations and WCAG AA failures despite explicit compliance claim.

- **Critique findings addressed:**
  - 5x `border-l-[3px]` side-stripe borders → all removed
  - Two near-identical card grids → cut WhatIDo entirely
  - Em dashes in copy → reduced (a few preserved in case study insight quotes)
  - WCAG failures (`#444`, `#2e2e2e`, `#1e1e1e`, `#666`, `#ffffff`) → token-driven palette, all ≥4.5:1
  - Terminal-style cosplay (`~/portfolio · main ›`, `SJT` monogram, mono labels) → removed
  - Numbered card indices (01/02/03) → removed
  - Mouse-tracking grid hero → replaced with quiet static hero
- **New shape:**
  - Inter Tight (display) + Inter (body); Anybody and DM Mono dropped
  - Selected Work on home is a list; each case study at `/work/[slug]`
  - "Download CV" button in nav, hero, and CTA (links to `/Joe_Teeravechyan_Resume.pdf`)
  - Availability pill with green dot in hero
  - Real footer links (LinkedIn, GitHub, Email)
- **Files added:** `lib/case-studies.ts`, `components/CaseStudyListItem.tsx`, `components/CaseStudyDetail.tsx`, `app/work/[slug]/page.tsx`, `mockups/01-editorial.html`, `mockups/02-boardroom.html`, `mockups/03-quiet-executive.html`, `mockups/index.html`
- **Files removed:** `components/WhatIDo.tsx`, `components/CaseStudy.tsx`
- Build passes (`npx next build`); 4 routes statically generated

---

## Key Decisions Log

| Decision | Rationale |
|---|---|
| v3 register: quiet executive (mockup C) | Closest to current dark palette; killed dev cosplay; smallest distance with biggest credibility lift |
| Font system: Inter Tight + Inter (strict, no Anybody) | User chose option 2A; prioritizes seriousness over distinctive signature |
| Case study layout: list + detail pages (not inline) | User chose option 1B; faster skim, more polished, supports per-study SEO |
| Cut WhatIDo entirely | Platitude cards repeat hero + About content; added no signal |
| Cut narrative summary block + "How This Site Was Built" | Restated themes case studies already prove |
| Background `#0B0B0F` (not pure `#080808`) | Per impeccable rule: tint every neutral toward brand hue; never use `#000`/`#fff` |
| `text-primary` `#ECECF0` (not `#ffffff`) | Same rule — no pure white |
| CV button links to `/Joe_Teeravechyan_Resume.pdf` | Filename matches the file the user wants downloaded; button labels stay "Curriculum Vitae" / "Download CV" for executive register |
| Static stats (no count-up) | Animation read as SaaS-y and shaved no perceived value |
| Removed all hardcoded hex literals from components | Now flow exclusively from `@theme` tokens |
| Cut nav `Connect` link | Footer now has the real connect links; nav is Work / AI / About / CV |
| Cut DM Mono entirely | Mono read as terminal/dev cosplay, wrong audience signal |

| Cut from v2 | Why |
|---|---|
| Mouse-tracking spotlight grid | "AI portfolio" template tell |
| Section-glow gradient dividers | Decorative, low signal |
| Count-up scroll-triggered animation | Reads SaaS-y, no real value |
| `border-l-[3px]` side stripes (5x) | Impeccable absolute ban |
| Hero terminal breadcrumb | Dev cosplay; wrong audience |
| `01 / 02 / 03` card indices | Template fingerprint |
| Mono section eyebrows | Terminal aesthetic |
| Hero ambient glow | Decorative |
| CTA radial intersection glow | Decorative |

---

## Open Questions / TODO

- [ ] OG image — current one reflects v1 design; update to v3 hero screenshot after first prod render.
- [ ] Decide whether AI Projects deserves longer-form pages too (mirror `/work/[slug]` pattern at `/projects/[slug]`).
- [ ] Reference image at `assets/personal_website_playbook.md` line items not yet validated against v3.
- [ ] Smoke-test all routes on real mobile device.
- [x] ~~Upload resume PDF~~ — `Joe_Teeravechyan_Resume.pdf` in `public/` (2026-04-30).
- [x] ~~Headshot~~ — declined; no good photo available, leaving site faceless for now.

---

## Next Steps (v4 exploration)

1. **Pick a direction** from `mockups/index.html` (Ledger / Control Room / Marquee / Schematic), or ask for a hybrid.
2. Once picked, rewrite `DESIGN_SYSTEM.md` for the new register before touching any component.
3. Port the winner into `app/` and `components/`, one section at a time.
4. Re-run `$impeccable audit` after the port; the probes are standalone HTML and have not been checked against the real Next.js build.
5. Only three probes carry case study imagery decisions; Control Room and Schematic deliberately have none.

---

## Next Steps (Post v3.0.1)

1. Visual smoke test on phone + real-device browsers (still TODO — only desktop curl-verified).
2. Update OG image after first prod render (still TODO).
3. Re-run `$impeccable critique` if/when site changes meaningfully.
4. Add `priority` to AIProjects-style pattern if expanding to longer-form project pages later.

## v3.0.1 — 2026-04-30 (released)

Released same day as v3.0 to fold in copy honesty + audit fixes:
- Copy: removed AI overclaim across hero, about, AI projects subtitle, CTA, page metadata; AI now framed as adoption/organizational study, not applied work
- Favicon: renamed `app/favicon.svg` → `app/icon.svg` so Next.js auto-detection finally injects `<link rel="icon">`. Previously 404'd silently across v1/v2/v3.
- Perf: `priority` + `sizes` on case study detail hero `Image` (LCP element no longer lazy)
- A11y: `min-h-[44px]` on all primary CTAs (WCAG 2.2 AAA), `min-h-[40px]` on nav CV button (compact AA)
- Theming: new `--color-on-accent` token replaces last two `text-[#0B1220]` hex literals
- Audit projection: 17/20 → 20/20

---

## Session Log

### Session 1 — Project Setup
Defined structure, copy, design decisions; created CLAUDE.md, DESIGN_SYSTEM.md, WORKING_NOTES.md.

### Session 2 — v1.0 Build (2026-04-03/04)
Built all 9 sections; deployed; tagged `v1.0`.

### Session 3 — v2.0 Redesign (2026-04-10)
Brainstormed v2 direction; wrote spec + plan in `docs/superpowers/`; implemented Dark Craft / Executive Blue; deployed; tagged `v2.0`.

### Session 4 — v3.0 Redesign (2026-04-30)
Ran `$impeccable critique` against v2; surfaced multiple AI-portfolio anti-patterns and WCAG failures. Built three tonal probes (`mockups/01-editorial.html`, `02-boardroom.html`, `03-quiet-executive.html`); user picked C (quiet executive) and 2A (Inter Tight + Inter). Refactored case studies to list + detail pattern; recolored entire palette per contrast and "no pure black/white" rule; removed all dev-cosplay elements; build passes.

### Session 5 - v4 direction exploration (2026-08-19)
User asked for bold, creative, non-traditional directions, reversing the v3 "quiet executive" call.
Confirmed two things by interview: boldness comes from structure and scale, not saturated color; and which lanes to build.

Created `PRODUCT.md` (required by `impeccable`, was missing) capturing register `brand`, audience, personality, anti-references, and the no-overclaim rule.

Built four probes, each with the full real content and all three case studies:

| File | Direction | Fonts | Palette |
|---|---|---|---|
| `mockups/04-ledger.html` | Ledger - Swiss brutalist archive | Archivo Black + Archivo | Warm paper, near-black ink, one vermilion |
| `mockups/05-control-room.html` | Control Room - operational telemetry | Chivo + Chivo Mono | Dark slate, one amber |
| `mockups/06-marquee.html` | Marquee - poster maximalism | Bricolage Grotesque + Work Sans | Bone, near-black ink, one steel blue |
| `mockups/07-schematic.html` | Schematic - engineering drawing sheet | Barlow Condensed + Barlow | Cyanotype blue, one amber |

`mockups/index.html` now groups probes into Round 1 (April) and Round 2 (August), each with an honest trade-off note.

**Imagery decision (Option A).** The three stock `casestudy-*.webp` renders (particle wave, node mesh, wireframe city) were dropped from the probes. They are generic tech stock and say nothing about the work. Replaced with six hand-drawn SVGs in `mockups/assets/diagrams/`, built from the real case study facts:

| Asset | Shows |
|---|---|
| `01-ticketless.svg` | Physical entry retired for digital; four functions running as parallel lanes through three test phases, converging on one launch |
| `02-payouts.svg` | Retired check path (days to weeks) against the guarded real-time path (seconds), with monitoring and fail-safe around the guarded steps |
| `03-demand.svg` | Actual participation far over a flat forecast; code supply stepped up at three live ingestion events, never reaching the depletion threshold |
| `*-mark.svg` | Compact 160x120 versions, three or four strokes each, readable at 120px thumbnail size |

All six are monochrome (ink, mid grey, hairline) on a transparent background, so they carry into any of the four directions and survive grayscale. Marquee uses the full diagrams; Ledger uses the marks. Control Room and Schematic already carry their own inline diagrams.

Claude Code has no image generation. This was the alternative to wiring in an external image tool, and it is also the better answer: the diagrams are unique to Joe and they prove the claim rather than decorate it. If photography is wanted later, use real stock (Unsplash), not AI-generated imagery, which is exactly the tell the anti-references warn about.

Verified in browser: every SVG label measured with `getBBox()` for overflow and collisions. Fixed a `LAUNCH` label sitting on top of the converging lines, and loosened two node labels that cleared their boxes by only 3px. `public/casestudy-*.webp` is untouched, since the live site still uses it.

All four verified in a real browser at desktop width. Bugs found and fixed during verification:
- Marquee ghost buttons inherited the accent link color instead of ink.
- Schematic's `DELIVERY FRAMEWORK` SVG label overflowed its box; all 14 flow labels re-measured against their boxes via `getBBox()` and resized to fit.
- Schematic's drafting grid was a repeating gradient painted across the whole ~4000px document, which stalled the renderer; now `background-attachment: fixed` so it only paints the viewport.
