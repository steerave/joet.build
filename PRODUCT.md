# Product

## Register

brand

## Users

Senior hiring managers, executive recruiters, and VP/C-level leaders evaluating Sarun (Joe) Teeravechyan for a senior digital leadership role.
They arrive from LinkedIn or a referral, usually on desktop, usually with a stack of other candidates open.
They scan before they read.
The job to be done: decide in under sixty seconds whether this person has run programs at a scale that matters, then find enough substance to justify a conversation.

## Product Purpose

A personal portfolio site that lands Joe a senior digital delivery role.
It carries three de-identified case studies, a credibility strip, personal AI projects, an about section, and a contact path.
Success is a reply from a real hiring manager, not traffic.

## Brand Personality

Assured, exacting, unshowy.
The voice is a senior operator describing what actually happened, without adjectives.
Boldness comes from structure, scale, and typography, not from saturated color, motion, or effects.
The site should feel like it was art-directed on purpose by someone with taste, while still reading as a delivery leader's site rather than a designer's portfolio.

## Anti-references

- **AI-portfolio template tells.** Mouse-tracking spotlight grids, ambient glows, gradient dividers, count-up stat animations, numbered card indices (01 / 02 / 03).
- **Developer cosplay.** Terminal breadcrumbs, monospace section eyebrows, monogram badges, anything that signals "engineer" instead of "leader". Monospace is permitted only where it reads as archival or instrumentation, never as a terminal.
- **SaaS landing page.** The hero-metric template, identical three-up card grids, feature-benefit platitude cards.
- **Designer's portfolio.** Loud for its own sake. If a hiring manager cannot tell within five seconds what Joe does, the design has failed.
- Also banned by the current design system: side-stripe borders (`border-l` greater than 1px), glassmorphism beyond the nav blur, pure `#000` or `#fff`.

## Design Principles

1. **The record does the talking.** Scale, rules, and position carry emphasis. No decoration stands in for evidence.
2. **Form follows the work.** These case studies are about coordinating live systems under load. The layout should behave like a record of that, not like a generic grid.
3. **Bold structure, calm color.** Commit hard on type scale, grid, and composition. Keep the palette restrained and tinted.
4. **Legible in sixty seconds.** Any direction must still let a scanner get role, scale, and proof without scrolling twice.
5. **No overclaim.** AI is framed as personal study and organizational interest, never as applied professional work.

## Accessibility & Inclusion

WCAG 2.1 AA, actually verified, not asserted.
All text at least 4.5:1 against its background.
Visible `:focus-visible` ring, skip-to-content link, real `<a>` and `<button>` elements only.
All motion respects `prefers-reduced-motion`.
Interactive targets at least 44px tall.
Color is never the sole carrier of meaning, so directions must survive grayscale.
