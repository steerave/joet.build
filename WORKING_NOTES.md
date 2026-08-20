# WORKING_NOTES.md — Sarun (Joe) Teeravechyan Portfolio Site

## Current Status
> **v3.0.1 shipped.** Site live at [joet.build](https://www.joet.build).
> **v4.0 Marquee is LIVE at [joet.build](https://www.joet.build) (2026-08-19).**
> The port is done: home page and all three case study pages.
> `mockups/06-marquee.html` remains the reference build.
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

## Next Steps (post v4.0)

1. Real-device check on an actual phone. Mobile was verified at 387px in an iframe, not on hardware.
2. OG image still reflects v1. Replace with a v4 hero capture.
3. `public/casestudy-*.webp` and `public/hero-bg.webp` are now unreferenced. Delete once the design is settled.
4. `mockups/01` to `05` and `07` still carry the old job-seeking line. Archived probes, scrub or delete when convenient.
5. Consider whether AI Projects deserve detail pages mirroring `/work/[slug]`.

---

## Superseded: Next Steps (v4, Marquee)

1. Design is settled. `mockups/06-marquee.html` is the reference build: F3 Band hero at 11vw, credential band, stepped figures, alternating case study slabs with diagrams, studies, about, CTA.
2. Build the chosen hero into `mockups/06-marquee.html` so the whole page can be read as one piece.
3. Rewrite `DESIGN_SYSTEM.md` for the Marquee register before touching any component. Fonts become Bricolage Grotesque + Work Sans; palette becomes bone / ink / one steel blue.
4. Port into `app/` and `components/`, one section at a time. The scroll-reveal script in the probe is vanilla; the real site already has `components/ScrollReveal.tsx`, so reuse that rather than porting the script.
5. Re-run `$impeccable audit` after the port. The probes are standalone HTML and have not been checked against the real Next.js build.
6. Decide whether the case study diagrams replace `public/casestudy-*.webp` on the live detail pages too. They are 16:9, which matches the existing hero image slot.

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

### Session 6 - Marquee chosen, four fixes (2026-08-19)

User picked Direction F (Marquee) and raised four points. All four are done and verified in a browser.

**1. Hero reads as low effort.** The two stacked words split by a bar was the weakest part. Built `mockups/06-marquee-hero-options.html` with four replacements, each at full width with the real copy:

| Option | Move | Trade-off |
|---|---|---|
| F1 Lockup | Bar removed, words tightly stacked, `SCALE` outlined rather than filled, convergence schematic bleeding to the page edge | Still the least informative hero |
| F2 Diptych | Hard full-bleed vertical split; whole sentence left, dark panel right carrying the inverted schematic and the three numbers as a spec column | Least poster-like |
| F3 Band | One oversized line cropped evenly off both edges, over a moving credential band, schematic as a pale wash | The only animated element on the site, and it sits at the top |
| F4 Statement | Two-word poster dropped; the sentence is the artwork, three numbers pulled up under a heavy rule | Quietest of the four |

**2. Selected Work hover had no buffer.** Rows 1 and 3 put text flush against the hover band edge. `.slab` now carries `padding-inline` with a matching negative `margin-inline`, so the band extends 28px past the text on both sides while the content stays aligned with the rest of the page. Keyboard focus now paints the same band, which it did not before.

**3. Motion added.** Sections and rows fade and rise on entering the viewport, staggered within each group. The hidden state lives behind `html.reveal-ready`, a class added by a head script only after it confirms the visitor has not asked for reduced motion and that `IntersectionObserver` exists. Verified both ways: hidden while waiting to reveal, opacity 1 when the class is absent. With reduced motion the class is never added, so nothing is ever hidden.

**4. Accessibility.** Ran a real contrast pass, converting every OKLCH token to sRGB and computing WCAG ratios rather than asserting compliance. One failure found: the accent on the hover band at 4.04:1. Accent darkened to `oklch(0.48 0.16 252)`, now 4.77:1 there and 5.39:1 elsewhere; all nine pairs pass AA for normal text. Also fixed the availability strip, which was `aria-hidden` on desktop and `display: none` on mobile, so the line reached nobody using a screen reader. It is now exposed, and reflows to a horizontal bar on narrow screens instead of vanishing.

Bugs found and fixed while verifying the hero options: F1 was cropping the diagram's convergence and LAUNCH node, so it now bleeds to the page edge instead; F3's headline was capped at 232px and therefore fit inside wide viewports rather than bleeding, and Chrome clamps overflowing centred text to the start edge, so it needed negative inline margins to crop evenly (now 118px each side, no sideways page scroll); F4 was scaling a 160px thumbnail mark up to 480px, so it now uses the full diagram.

### Session 7 - F3 chosen, headline sized (2026-08-19)

User leaned F3 (Band) but said the headline was far too large.

**The constraint worth knowing.** "NATIONAL SCALE" renders at roughly 6.92px of width per 1px of font-size in Bricolage Grotesque 800. For the line to outrun the window and crop, the size has to be about **14.4vw or more**. On a 1940px window that is still 279px. So the crop and a small headline are mutually exclusive: below the threshold F3 stops being a cropped poster and becomes a large headline sitting over the credential band. Both are defensible, but it is a fork, not a slider.

Built `mockups/06-marquee-hero-f3-size.html` so the size can be chosen by eye rather than argued about: a slider drives `--hero-size`, and the readout gives the vw value, the pixel equivalent on the current window, and which of three states the line is in.

| State | Condition | Alignment |
|---|---|---|
| Cropping | text wider than the window | centred, cut evenly both sides |
| Full width | wider than the margins but not the window | centred, touches the edges |
| Inside margins | fits within the gutters | left aligned, like any other headline |

Two bugs found and fixed while verifying:

- The first version used a hard-coded 14.4vw threshold. Between 14.2 and 14.4vw it reported "not cropping" and switched to left alignment, but the line still spilled 24px off the right, because the switch point depends on the gutter as well as the window. It now measures the rendered glyph run and decides from that. Verified across ten sizes from 7vw to 18vw: no state where the label disagrees with the geometry, and no sideways page scroll at any size.
- The F3 watermark used the full demand diagram. Once the headline shrank, the diagram's labels showed through the wash and read as stray text on the page. Swapped to the wordless mark at slightly higher opacity.

### Session 8 - F3 built in at 11vw (2026-08-19)

User picked the "Comfortable" preset. F3 is now the hero in `mockups/06-marquee.html`.

Structure: `.hero-top` (gutter, wordless demand mark as a wash) then a full-bleed `.hero-band` ticker then `.hero-foot` (tagline and calls to action). The band sits outside the gutter so it spans the full shell width; the other two blocks carry the gutter themselves.

**11vw is a deliberate choice, not a default.** At 11vw the line always sits inside the margins at any window width, so it aligns left like everything else on the page. The cropped look needs about 14.4vw or more. Changing the size past that threshold also means changing the alignment to centred with negative inline margins, or the line spills off one side only.

**No availability chip in the hero.** The fixed edge strip already states it and the band carries the numbers. Repeating it would have said the same thing twice above the fold.

**Two things worth knowing for the port.**

A long detour went into what looked like the reveal animation being broken: nothing faded in, and elements stayed at opacity 0 even after the hiding rule stopped applying. The cause was the automation browser tab being backgrounded. Chrome does not run `IntersectionObserver` for a hidden document and freezes its transitions in a `running` state. Not a site bug, and it does not affect real visitors.

It did surface a real flaw though. The stagger was set as an inline `transition-delay` on every revealed element, which left each one carrying a zero-duration delayed transition even at rest. That is what held elements at the wrong opacity once the rule stopped matching. The delay now lives in a `--rv-delay` custom property that only the revealed state reads, so a resting element has no transition at all. Verified: zero stray transitions on a resting element, and removing the enabling class restores all 24 elements to full opacity immediately, where before 15 stayed stuck.

Also added a `beforeprint` handler that reveals everything, so printing cannot drop content the reader has not scrolled past.

### Session 9 - availability copy removed, preview published (2026-08-19)

User is no longer job hunting, so the availability line comes out.

Changed in the Marquee family only:

| Where | Was | Now |
|---|---|---|
| Edge strip | Open to senior digital leadership roles / North America | Senior Director of Digital Delivery / North America |
| Closing paragraph | Open to senior roles and conversations around... | Always glad to talk about... |
| Hero option chips (5) | Open to senior digital leadership roles | Senior Director of Digital Delivery |

The edge strip kept its text rather than being emptied, because the strip is a signature element of the direction and an empty black bar would read as a mistake.

**Still carrying the old line, deliberately not changed yet:**
- `components/Hero.tsx` and `components/CTA.tsx`, which is the live site at joet.build. This is public and now factually wrong, but changing it is outward-facing and needs a deploy, so it waits on the user.
- `mockups/01` through `05` and `07`. Archived probes, dead ends, left as historical record.
- `PRODUCT.md`, whose stated purpose is still "lands Joe a senior digital delivery role". **This is the bigger open question.** The whole v4 direction was designed against that goal, and the design tooling reads this file. If the site's job has changed, PRODUCT.md needs rewriting before the port, or the port will optimise for the wrong outcome.

**Preview published.** The mockup was packaged as a self-contained page (four diagrams inlined as base64, off-repo links neutralised) and published as an Artifact so it can be opened on a phone: https://claude.ai/code/artifact/bdbbde2b-913d-447a-a77d-da39af1752fa

The build script lives in the session scratchpad, not the repo. To refresh the preview after a change, rebuild and republish the same file path.

### Session 10 - Marquee ported to production (2026-08-19)

The live site is now v4.0 Marquee. Shipped and verified at joet.build.

**What changed.** Tokens, fonts and every component. Bone/ink/steel-blue replacing the dark palette; Bricolage Grotesque and Work Sans replacing Inter Tight and Inter. New `EdgeStrip` component. Hero is the F3 Band. Case studies are alternating full-width slabs with the hand-drawn diagrams, which also became the hero of each detail page, replacing the stock webp images. `DESIGN_SYSTEM.md` rewritten for v4 with measured contrast ratios.

**Token names were reused rather than renamed** where possible, but the palette shifted enough that `text-text-primary`, `bg-surface` and friends were removed outright. A leftover class of that kind silently produces unstyled text, so after the port every file was grepped for the dead names; none remained.

**Four bugs found in a real browser, all fixed before pushing:**

| Bug | Cause |
|---|---|
| Edge strip overlapped the wordmark and headline | `.gutter` and `lg:p-0` are both single-class selectors, so source order decided the winner; `.gutter` won and `border-box` floored the strip's width at its 112px of padding instead of 44px |
| Detail page title broke to one word per line | `max-w-[24ch]` sat on the header wrapper, where `ch` resolves against 16px body text rather than the 72px heading |
| Page scrolled sideways on a phone | `whitespace-nowrap` on the edge strip forced 422px of text into a 387px viewport; it is only needed when the text is rotated on desktop |
| Flipped case study row put copy in the narrow column | Swapping visual order needs the grid template mirrored too, not just `order` |

**A pre-existing flaw was fixed on the way.** `ScrollReveal` set `opacity: 0` unconditionally in CSS, so with JavaScript disabled the whole page would have rendered blank. The hidden state now lives under `html.js-reveal`, added by an inline head script only when reduced motion is off and `IntersectionObserver` exists.

**On verifying in this environment.** The automation browser tab runs backgrounded, so Chrome does not run `IntersectionObserver`, freezes transitions, and ignores smooth scrolling. Reveal state has to be forced manually and scrolling needs `behavior: 'instant'`. Window resizing also does not work, so mobile was checked by loading the site into a 402px iframe, which gives the media queries a real narrow viewport.
