# DESIGN_SYSTEM.md — Sarun (Joe) Teeravechyan

> **Version:** v4.0 "Marquee" (2026-08-19)
> Previous: `v1.0` blue-tinted dark; `v2.0` Dark Craft / Executive Blue; `v3.0` Quiet Executive (dark, Inter Tight). See git tags.
> Reference build: `mockups/06-marquee.html`.

## Design Direction

Poster maximalism in a calm palette.
Bone paper, near-black ink, one steel blue.
Boldness comes from scale, structure, and typography, never from saturated color or effects.

The organising ideas are a large cropped-feeling headline, a full-bleed moving credential band, and case studies presented as alternating full-width slabs with hand-drawn diagrams of the work.

---

## Colors

All tokens live in `app/globals.css` under `@theme`.
Every pair below was measured, not assumed: OKLCH converted to sRGB and run through the WCAG contrast formula.

| Token | Hex | Usage |
|---|---|---|
| `--color-bone` | `#ECE9E1` | Page ground |
| `--color-bone-2` | `#DFDCD2` | Studies band, hover band on work rows |
| `--color-ink` | `#0E1017` | Type, rules, dark bands |
| `--color-ink-soft` | `#45474F` | Body copy and labels on bone |
| `--color-on-ink` | `#EBE8DF` | Type on ink |
| `--color-on-ink-soft` | `#ADAFB7` | Body copy on ink |
| `--color-accent` | `#005DB3` | Links, row numbers, kickers on bone |
| `--color-accent-on-ink` | `#64A9F3` | Accent on ink bands |
| `--color-on-accent` | `#ECE9E1` | Type on a filled accent button |

**Measured contrast** (all pass AA for normal text):

| Pair | Ratio |
|---|---|
| ink on bone | 15.69 |
| ink-soft on bone | 7.63 |
| ink-soft on bone-2 | 6.74 |
| accent on bone | 5.39 |
| accent on bone-2 | 4.77 |
| on-ink on ink | 15.45 |
| on-ink-soft on ink | 8.68 |
| accent-on-ink on ink | 7.67 |
| bone on accent | 5.39 |

The accent sits at `oklch(0.48 0.16 252)`.
It was originally `0.52`, which measured 4.04 against the hover band and failed.
Do not lighten it.

**Rules:** never `#000` or `#fff`. Every neutral is tinted. No colour beyond this table without approval. The design must survive grayscale, so colour never carries meaning on its own.

---

## Typography

**Display:** [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), weights 600 and 800, via `next/font/google`.
**Body:** [Work Sans](https://fonts.google.com/specimen/Work+Sans), weights 400, 500, 600.

Inter, Inter Tight, DM Mono and Anybody are all gone. Do not reintroduce them.

| Element | Font | Size |
|---|---|---|
| Hero headline | Bricolage 800 | `max(40px, 11vw)`, line-height 0.84 |
| Section heading (About) | Bricolage 800 | `clamp(34px, 5.4vw, 76px)` |
| CTA headline | Bricolage 800 | `clamp(64px, 15vw, 240px)` |
| Case study title (home) | Bricolage 800 | `clamp(24px, 3.1vw, 46px)` |
| Case study title (detail) | Bricolage 800 | `clamp(32px, 5.2vw, 72px)` |
| Pull quote | Bricolage 600 | `clamp(26px, 4.4vw, 62px)` |
| Figures (20+ / 30+ / 10M+) | Bricolage 800 | `clamp(64px, 12vw, 176px)` |
| Body | Work Sans 400 | 16px, line-height 1.6 to 1.72 |
| Lede | Work Sans 500 | `clamp(19px, 2vw, 26px)` |
| `.label` | Work Sans 600 | 11px, uppercase, tracking 0.24em |
| `.btn` | Work Sans 600 | 13px, uppercase, tracking 0.14em |

**11vw on the hero is deliberate.** At that size the line always sits inside the margins at any window width, so it aligns left with the rest of the page. The cropped variant needs roughly 14.4vw or more, and also requires centring plus negative inline margins, or it spills off one side only.

**A `ch` limit must sit on the element that carries the large font size**, not on a wrapper. `ch` resolves against the element's own font-size, so `max-w-[24ch]` on a wrapper measures in body text and crushes a large heading to one word per line.

---

## Layout

| Context | Value |
|---|---|
| Page gutter | `.gutter`, `clamp(20px, 4vw, 56px)` |
| Edge strip width | 44px (`lg:w-11`), content offset by `lg:ml-11` |
| Section rhythm | Deliberately uneven. Bands are tight, prose sections are generous. |
| Work row hover buffer | 28px, via `padding-inline` with a matching negative `margin-inline` |

**Do not put `.gutter` on an element that also uses Tailwind padding utilities.** Both are single-class selectors, so which wins is source-order luck, and with `border-box` the padding then floors the element's width. Use explicit responsive padding on those elements instead.

---

## Components

### EdgeStrip
Fixed 44px bar down the left edge on `lg`, text rotated. Below `lg` it becomes a normal horizontal bar at the top rather than disappearing, so the line reaches everyone including screen readers. `whitespace-nowrap` is applied only at `lg`; on a phone it must wrap or it forces the page to scroll sideways.

### Nav
Static, not sticky. Wordmark left, four text links right. No CV button treatment; it is a plain link.

### Hero
Headline, then a full-bleed ink band carrying the credentials as a slow ticker, then tagline and two buttons. The band's second copy is `aria-hidden`, so the credentials are announced once. The watermark behind the headline is the wordless demand mark; the full diagram's labels show through and read as stray text.

### Credibility Strip
On ink. Three figures that step down from one another via `margin-top`, not `transform`, so `transform` stays free for the reveal animation.

### Case study rows
Full-width slabs, copy and diagram swapping sides on alternate rows. DOM order is always copy first, which is what a phone and a screen reader want; the swap is visual only, via `order` plus a mirrored grid template.

### Case study detail
Kicker, title, overview, the diagram as the hero, Challenge and What I did side by side, a full-width Impact block on ink, the insight as a pull quote.

### CTA
On ink. One enormous word, paragraph, three buttons.

---

## Diagrams

Six hand-drawn SVGs in `public/diagrams/`, built from the real case study facts. Monochrome on transparent, so they carry on any ground and survive grayscale. Full diagrams are 880x495; the `-mark` variants are 160x120 and readable down to about 120px.

`data.diagramAlt` carries a real description. SVG `<title>` and `<desc>` are not exposed through an `<img>` tag, so the alt attribute is the only description a screen reader gets.

---

## Motion

Scroll reveal via `components/ScrollReveal.tsx`, staggered per group.

**The hidden state is conditional.** An inline script in `app/layout.tsx` adds `js-reveal` to `<html>` only after confirming the visitor has not asked for reduced motion and that `IntersectionObserver` exists. Every hiding rule is scoped under `html.js-reveal`. With JavaScript off, or with reduced motion, nothing is ever hidden. Never write an unconditional `opacity: 0` for an animation.

The credential band ticker is the only continuous animation. It stops under `prefers-reduced-motion`.

---

## Accessibility (WCAG 2.1 AA, verified)

- Every colour pair measured; see the table above.
- `:focus-visible` ring: 3px accent, 4px offset.
- Skip link to `#main`, present on every route.
- Work rows paint their hover band on keyboard focus too, not just hover.
- Buttons are `min-height: 52px`, clearing the 44px touch minimum.
- All motion respects `prefers-reduced-motion`, and no content depends on an animation to become visible.
- Diagrams carry real alt text.

---

## Do Not

- Use any colour outside the table, or lighten the accent
- Use `#fff` or `#000`
- Reintroduce Inter, Inter Tight, DM Mono, Anybody, or any monospace
- Add availability badges, status dots, or "open to opportunities" copy: this site is not a job search
- Write `opacity: 0` for an animation without gating it behind `html.js-reveal`
- Combine `.gutter` with Tailwind padding utilities on the same element
- Put a `ch` max-width on a wrapper rather than on the large-type element
- Add side-stripe borders, glassmorphism, or decorative grids
