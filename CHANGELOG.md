# Changelog

All notable changes to this project will be documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com).

---

## [Unreleased]

### Changed
- **The live site is now the Marquee design.** Bone paper, near-black ink, one steel blue, in Bricolage Grotesque and Work Sans. The hero is one large headline over a full-bleed moving band of credentials. Case studies are full-width slabs that alternate sides, each carrying a hand-drawn diagram of the actual work instead of stock imagery. Case study pages lead with the diagram and put Impact on a dark band.
- `DESIGN_SYSTEM.md` rewritten for v4. It now records measured contrast ratios for all nine colour pairs rather than asserting compliance, and documents four traps found during the port: `.gutter` fighting Tailwind padding utilities, `ch` max-widths on wrappers, unconditional `opacity: 0` for animations, and `whitespace-nowrap` forcing sideways scroll on phones.
- Scroll reveal no longer hides content unconditionally. The hidden state is scoped under `html.js-reveal`, a class added by an inline script only when the visitor has not asked for reduced motion and `IntersectionObserver` exists, so JavaScript failing can no longer leave the page blank.

### Added
- Four new design direction probes in `mockups/`, exploring a bolder register than the shipped v3 "quiet executive" look: Ledger (Swiss brutalist archive), Control Room (operational telemetry), Marquee (poster maximalism), and Schematic (engineering drawing sheet). Each is a standalone HTML page carrying the real site content, and each keeps WCAG AA contrast, survives grayscale, and respects reduced motion.
- `PRODUCT.md` at the project root, recording the strategic context the design tooling reads: audience, purpose, brand personality, anti-references, design principles, and accessibility requirements.
- `mockups/06-marquee-hero-f3-size.html`: a size tuner for the F3 hero, which was too large at 16vw. A slider sets the headline size live and reports what it works out to in pixels on the current window, along with whether the line is cropping, running full width, or sitting inside the margins. The switch point is measured from the rendered text rather than assumed, because a guessed constant produced a state where the line claimed to fit but still spilled off the right edge.
- `mockups/06-marquee-hero-options.html`: four replacement hero treatments for Marquee, since the two-stacked-words-split-by-a-bar version read as low effort. F1 Lockup (outlined second word, schematic bleeding to the page edge), F2 Diptych (hard vertical split, dark panel carrying the schematic and the numbers as a spec column), F3 Band (one oversized line cropped evenly off both edges above a moving credential band), F4 Statement (full sentence as the artwork with the three numbers pulled up beneath it). Each carries an honest trade-off.
- Six hand-drawn SVG diagrams in `mockups/assets/diagrams/`, replacing the generic stock tech imagery in the probes. Each case study gets a full diagram drawn from its real facts (physical entry retired for digital and four functions converging on one launch; the retired check path against the guarded real-time payout path; participation running far over forecast while code supply is stepped up live) plus a compact mark that stays readable at thumbnail size. All are monochrome, so they carry into any direction and survive grayscale.

### Changed
- **The live site no longer presents itself as a job search.** Joe is not looking for a role, so the hero's availability pill (green status dot, "Open to senior digital leadership roles") is now a plain role pill reading "Senior Director of Digital Delivery / North America" with no status dot, and the closing paragraph reads "Always glad to talk about digital leadership, large-program execution, and how AI lands inside organizational delivery."
- `PRODUCT.md` rewritten around professional credibility rather than landing a role. The audience is now partners, boards, advisory groups, event organisers and referrals rather than hiring managers, and a sixth design principle was added: state, do not solicit.
- Removed the now-unused `--color-success` token and its design system entry. Its only job was the green availability dot.
- The F3 hero watermark uses the wordless demand mark instead of the full diagram. At smaller headline sizes the full diagram's labels showed through and read as stray text.
- Job-seeking copy removed from the Marquee build. The vertical edge strip now reads "Senior Director of Digital Delivery / North America" instead of announcing availability, and the closing paragraph reads "Always glad to talk about digital leadership, large-program execution, and how AI lands inside organizational delivery." The four hero option chips changed the same way. The archived Round 1 and Round 2 probes and the live site still carry the old line.
- Marquee's hero is now F3 (Band) at 11vw: one large headline sitting inside the margins, a full-bleed moving credential band under it, then the tagline and calls to action. The old two-stacked-words-split-by-a-bar hero is gone. 11vw keeps the line inside the margins at every window width, so it aligns left with the rest of the page; the cropped variant would need roughly 14.4vw or more, which was too large.
- The availability line is not repeated in the hero. The vertical edge strip already carries it, and the band carries the numbers, so a chip would have said the same thing twice on one screen.
- The reveal stagger moved from an inline `transition-delay` on each element to a `--rv-delay` custom property read only by the revealed state. The old form left every element carrying a zero-duration delayed transition at rest, which could hold an element at the wrong opacity.
- Printing now reveals everything first, so a printed page never drops content the reader had not scrolled to.
- Marquee (Direction F) is the chosen direction. Four fixes applied to it:
  - **Hover buffer.** Selected Work rows now keep a 28px gap between the text and the edge of the hover band, so highlighting a row no longer pushes the copy flush against it. Keyboard focus paints the same band, which it previously did not.
  - **Scroll motion.** Sections and rows fade and rise as they enter view, staggered within each group. The hidden state only exists once a script has confirmed the visitor has not asked for reduced motion, so with reduced motion or with JavaScript off nothing is ever hidden.
  - **Contrast.** The steel blue accent was darkened from `oklch(0.52 0.16 252)` to `oklch(0.48 0.16 252)`. It was failing WCAG AA at 4.04:1 against the hover band; it now measures 4.77:1 there and 5.39:1 elsewhere.
  - **Availability line.** The vertical edge strip is no longer hidden from screen readers, and on narrow screens it reflows into a horizontal bar instead of disappearing, so the availability line reaches everyone.
- `mockups/index.html` now groups the probes into Round 1 (April 2026) and Round 2 (August 2026), marks which option shipped, and states an honest trade-off for every new direction.
- Mockup image paths are now self-contained under `mockups/assets/`, so the folder renders whether it is opened directly or served from any root. Previously they pointed at `../public/`, which only resolved when the whole project root was served.

Nothing in `app/` or `components/` changed. The live site is untouched.

---

## [3.0.1] — 2026-04-30

### Changed
- Hero, About, AI Projects, CTA, and page metadata copy rewritten to remove AI overclaim. AI is now framed honestly as a study/adoption interest (organizational application, system fit, change management) rather than applied professional experience. New AI Projects subtitle: "I build personal AI projects to stay grounded in the tools — the work I want to lead is the organizational side." Hero headline reduced to a single confident sentence: "I lead complex digital programs at national scale." Page title now "Sarun (Joe) Teeravechyan — Senior Digital Delivery Leader."
- Refreshed favicon to v3 palette: `#0b0e14` → `#0B0B0F` background, `#4A6FA5` → `#5B8FD4` accent letters, tighter letter-spacing.

### Fixed
- Favicon was never being served at any URL — `app/favicon.svg` doesn't match Next.js App Router auto-detection conventions. Renamed to `app/icon.svg`, which Next.js now auto-injects as `<link rel="icon">` in the document head. Hard-refresh required to clear browser favicon cache.
- Case study detail page hero image was `loading="lazy"` despite being the LCP element. Added `priority` and `sizes` props to `CaseStudyDetail` `Image` to preload above-the-fold image and avoid unnecessary 2x retina download.
- Touch target sizes: added `min-h-[44px]` to all primary CTAs (Hero "View Selected Work", "Download CV"; CTA section "LinkedIn", "Email", "Download CV") to satisfy WCAG 2.2 AAA (44×44 minimum). Nav "Curriculum Vitae" button bumped to `min-h-[40px]` (still above WCAG AA 24×24 minimum, kept compact for nav proportion).

### Added
- New design token `--color-on-accent: #0B1220` for text on filled accent buttons. Replaces two stray hex literals (`text-[#0B1220]`) in `Hero.tsx` and `CTA.tsx` that bypassed the token system in v3.0.

---

## [3.0.0] — 2026-04-30

### Added
- New `/work/[slug]` route: each case study now has its own page with full Challenge / What I Did / Impact / Insight read, hero image, and per-page metadata
- Selected Work on the home page is now a fast-skim list — kicker · title · summary · arrow — with hover slide
- Availability pill in hero with green-dot indicator: "Open to senior digital leadership roles"
- "Download CV" button in hero, in CTA section, and "Curriculum Vitae" button in nav (all link to `/Joe_Teeravechyan_Resume.pdf`)
- Real footer links: LinkedIn, GitHub, Email (replaces dead one-line copyright)
- `lib/case-studies.ts` — single source of truth for case study data, used by home list and detail pages
- New components: `CaseStudyListItem` (home row), `CaseStudyDetail` (full read)

### Changed
- Complete v3 redesign: "Quiet executive" — closer to Linear/Vercel marketing aesthetic, stripped of developer-portfolio cosplay
- Fonts: Anybody + DM Mono → **Inter Tight** (display) + **Inter** (body); DM Mono usage removed entirely
- Background: `#080808` → `#0B0B0F` (slightly tinted toward cool blue per "no pure black" rule)
- All text tokens recolored and verified to pass ≥4.5:1 contrast: `--color-text-primary` `#ECECF0` (was `#ffffff`), `--color-text-body` `#A6A6B0` (was `#999999`), `--color-text-muted` `#80808B` (was `#777777`)
- Nav: `SJT` mono monogram → "Sarun Teeravechyan" wordmark in Inter Tight; added "Curriculum Vitae" button
- Hero: removed terminal breadcrumb (`~/portfolio · main ›`), removed mouse-tracking spotlight grid, removed ambient glow
- Credibility Strip: removed scroll-triggered count-up animation; numbers are now static
- AI Projects cards: removed numbered indices (01/02/03), removed `border-l-[3px]` side stripe; whole card is now a link
- About: switched from centered single-column to two-column (heading left, prose right) on desktop
- CTA section: removed radial glow intersection animation; ghost button colors fixed for AA contrast
- Case study layout: from 3 alternating inline sections to 1 list + 3 detail pages

### Fixed
- WCAG AA contrast failures across the v2.0 build:
  - Hero "Connect" link `#444` (1.94:1) → token-driven, passes AA
  - CTA "Email" button `#444` (1.94:1) → token-driven, passes AA
  - Footer copyright `#2e2e2e` (1.21:1, effectively invisible) → `--color-text-muted` `#80808B`
  - Hero breadcrumb `#1e1e1e` / `#1a2a3a` (~1.0:1, invisible) → element removed
  - Hero disclaimer `#666` (~4.0:1) → element removed
- Removed hardcoded hex values across all components (Hero, CTA, Footer, Nav) — all colors now flow from `@theme` tokens

### Removed
- `components/WhatIDo.tsx` — platitude cards added no information beyond hero + about
- `components/CaseStudy.tsx` — replaced by detail-page pattern
- Narrative summary block in `app/page.tsx` (post-case-studies)
- "How This Site Was Built" reflective note
- 5 instances of `border-l-[Npx]` side-stripe borders across `WhatIDo`, `AIProjects`, `CaseStudy` (Impact + Insight), `page.tsx` narrative
- Mono section eyebrows on every section (CASE STUDIES / EXPERTISE / PROJECTS / ABOUT / CONNECT)
- Anybody and DM Mono fonts
- Section-glow gradient dividers
- Count-up animation logic and dependencies
- `--color-bg` tinting toward pure `#080808`

---

## [2.0.0] — 2026-04-10

### Added
- Infinite grid hero with mouse spotlight effect (pure CSS + React, no framer-motion)
- Anybody + DM Mono fonts replacing Geist/Newsreader — wider, more distinctive display type
- Skip-to-content link for keyboard navigation (WCAG 2.4.1)
- Visible `:focus-visible` ring on all interactive elements (WCAG 2.4.7)
- Third AI project card: Rental Tax Pipeline

### Changed
- Complete visual redesign: Dark Craft / Executive Blue aesthetic
- Accent color: amber `#ff9f2f` → steel blue `#5b8fd4` (more executive, consistent with v1 palette intent)
- Background: `#0b0e14` → `#080808` (deeper, less blue-tinted)
- `text-muted` token: `#444444` → `#777777` — improves contrast from 2.25:1 to 5.2:1 (WCAG AA pass)
- Count-up animation: switched from IntersectionObserver to scroll listener + immediate mount check — reliably fires on all screen sizes
- Count-up respects `prefers-reduced-motion` — jumps to final value for users who have it enabled
- ScrollReveal `rootMargin` reduced from `-40px` to `-10px` — prevents reveals being skipped on small viewports
- Case study images restored (casestudy-1/2/3.webp) using `next/image`, sticky on desktop
- AI project renamed: "AI Job Search Pipeline" → "Automated Search Pipeline"
- Hero ghost watermark removed
- Hero tagline and disclaimer colors brightened for readability (#5a5a5a → #888888, #2a2a2a → #666666)

### Fixed
- Count-up numbers no longer failing to animate on mobile
- Spotlight mask-image no longer relying on CSS variable inheritance (was unreliable across browsers)
- Stat numbers: `aria-label` on container, `aria-hidden` on animated display — screen readers no longer announce intermediate count values

---

## [1.0.0] — 2026-04-04

### Added
- Full single-page portfolio site: Nav, Hero, CredibilityStrip, WhatIDo, CaseStudy×3, AIProjects, About, CTA, Footer
- Blue-tinted dark theme (`#0b0e14` background, `#4A6FA5` accent)
- Scroll-triggered animations with IntersectionObserver (fade-up, fade-left, fade-right, scale-up)
- Count-up animation on credibility strip (20+, 30+, 10M+)
- Alternating case study layouts with Midjourney images
- AI Projects section (two cards: Job Search Tool, Task Manager)
- Sticky nav with backdrop blur and smooth scroll
- CTA section with radial glow animation
- SVG monogram favicon
- SEO metadata and Open Graph tags
- Fully responsive across mobile, tablet, and desktop
- Reduced motion support
