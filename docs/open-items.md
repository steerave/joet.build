# Open items

Work found and not yet done.
Each item stands alone.
Numbers are never reused, and items are never deleted.
Every item names its feature in `docs/features.md`.
This repository is public, so nothing private goes in here.

## 1. Check the whole site on a real phone

**Status:** open
**Feature:** WEB-F6 Readable by everyone, on any screen
**Plain:** The site has only been looked at in a narrow test window, never on a real phone.

Found 2026-11-26, writing the feature list.

- `WORKING_NOTES.md`, "Next Steps (post v4.0)", step 1: mobile was checked at 387px in an iframe, not on hardware.
- Session 10 of the same file says the v4 port was checked by loading the site into a 402px iframe, because window resizing did not work in the automation browser.
- A real-device check has been on the "Next" list in `docs/status.md` since 2026-04-04 and was never done.
- It needs Joe's phone, or a session that can open the site on a real device.

Done looks like: the home page and all three case study pages have been opened on a real phone, what was found is written in `WORKING_NOTES.md`, and anything broken has its own item.

## 2. Give the site a picture for link previews

**Status:** open
**Feature:** WEB-F5 How a shared link looks
**Plain:** A shared link to joet.build shows a title and a line about Joe, but no picture of the site as it looks today.

Found 2026-11-26, writing the feature list.

- `WORKING_NOTES.md` step 2 and `docs/status.md` (2026-04-10 and 2026-04-30) say the share picture "still reflects v1".
- The repo holds no share picture at all: `public/` has no `og-image` file, `app/` has no `opengraph-image` file, and the `openGraph` metadata in `app/layout.tsx` and `app/work/[slug]/page.tsx` names no image.
- So either the v1 picture is set somewhere outside the repo, or there is none. Not known which: the live site was not opened for this check.

Done looks like: a share picture made from the v4 first screen is in the repo and wired into the metadata, and a pasted link to joet.build shows it.

## 3. Mark the Marquee design as version 4.0

**Status:** open
**Feature:** WEB-F8 Putting the site live
**Plain:** The design that joet.build shows since 2026-08-19 has no version number in the project's history. The four earlier versions have one, so Claude can bring them back.

Found 2026-11-26, writing the feature list.

- Git tags are `v1.0`, `v2.0`, `v3.0` and `v3.0.1`. There is no `v4.0`.
- `CHANGELOG.md` keeps all the v4 work under `[Unreleased]`, and its last line there says "Nothing in app/ or components/ changed. The live site is untouched.", which stopped being true on 2026-08-19.
- The "Versions" table in `README.md` ends at `v3.0.1`.
- The port to the live site is commit `d11dc96` (2026-08-19), and its notes are commit `35c697b`.

Done looks like: `CHANGELOG.md` has a `[4.0.0] - 2026-08-19` section with the stale line gone, a `v4.0` tag sits on the port, and the README table has a v4.0 row.

## 4. Remove the pictures and starter files the site no longer uses

**Status:** open
**Feature:** WEB-F9 Housekeeping
**Plain:** Old pictures and leftover starter files sit in the project, and nothing on the site shows them.

Found 2026-11-26, writing the feature list.

- `WORKING_NOTES.md` step 3: `public/casestudy-1.webp`, `casestudy-2.webp`, `casestudy-3.webp` and `public/hero-bg.webp` are unreferenced since the diagrams replaced them. "Delete once the design is settled." The design is settled.
- `lib/case-studies.ts` still gives each study an `image` field naming those files, and no component reads that field.
- `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg` and `window.svg` are named nowhere in `app/`, `components/` or `lib/`. They look like the files a new Next.js project starts with.
- The archived samples in `mockups/` use their own copies under `mockups/assets/`, so removing these does not break them. Check that before deleting.

Done looks like: the unused files and the `image` field are gone, the site builds, and every page still shows its diagram.

## 5. Take the "open to roles" line out of the archived design samples

**Status:** open
**Feature:** WEB-F7 Trying designs before building them
**Plain:** Old sample pages kept in the public project still say Joe is looking for a job.

Found 2026-11-26, writing the feature list.

- `WORKING_NOTES.md` step 4: samples 01 to 05 and 07 "still carry the old job-seeking line".
- A search on 2026-11-26 found "Open to senior" in `mockups/01-editorial.html`, `02-boardroom.html`, `03-quiet-executive.html`, `04-ledger.html`, `05-control-room.html` and `07-schematic.html`.
- The repository is public, so anyone can read these pages, and `PRODUCT.md` says the site must never read as a job search.
- Session 9 of `WORKING_NOTES.md` left them on purpose as a historical record. Scrub or delete is a choice; either closes this.

Done looks like: no file in the repo carries the job-seeking line, and `mockups/index.html` still opens every sample that is kept.

## 6. The notes on top of the project describe the old dark site

**Status:** open
**Feature:** WEB-F9 Housekeeping
**Plain:** The notes that a new Claude session reads first describe the old dark design of joet.build. One still says the goal of the site is a new job.

Found 2026-11-26, writing the feature list.

- `CLAUDE.md` (gitignored, on disk only) says the goal is to "Land a new role". `PRODUCT.md` says the opposite since 2026-08-19: the site is not a job search.
- `CLAUDE.md` also says Next.js 14, the Inter font and a Tailwind config file, and calls `personal_website_copy.md` at the root the one source of copy. The site is Next.js 16 with Tailwind v4 and Bricolage Grotesque plus Work Sans, that file sits in `assets/`, and the copy lives in the components and `lib/case-studies.ts`. Its file list still names `WhatIDo` and `CaseStudies`, removed in v3.
- `README.md` "Features" describes v3: a dark theme, Inter Tight, an availability pill in the hero, and AI project cards that "link directly to GitHub repos". The cards all link to the GitHub profile.
- The "Current Status" box at the top of `WORKING_NOTES.md` says v4 is live and, two lines later, "No production code has changed. Nothing in app/ or components/ was touched."
- Claude's saved memory for this project says v4 "is settled but not ported" and Next.js 14. That file is outside the repo.

Done looks like: `CLAUDE.md`, `README.md`, `WORKING_NOTES.md` and the memory note describe the v4 site and its real purpose, and nothing in them contradicts `PRODUCT.md`.

## 7. Questions for Joe about the AI project cards and the CV button

**Status:** open
**Feature:** WEB-F9 Housekeeping
**Plain:** Question for Joe: three questions about joet.build, such as: does the "Download CV" button stay, now that the site is not a job search? The other two ask where the three AI project cards lead, and if those projects get pages of their own.

Found 2026-11-26, writing the feature list.

1. **Should each AI project card open its own project?** Today all three cards in `components/AIProjects.tsx` open the GitHub profile, while the README says they link to the repos. Checked on GitHub 2027-01-01: `automated-search-pipeline` and `task-manager` are public, and `rental-tax-pipeline` is private. It is the repo of Joe's own tax project. So that card cannot open its project. Sets WEB-F3-3.
2. **Should the AI projects get pages of their own**, like the case studies? It has been on the to-do list in `WORKING_NOTES.md` since April. Sets WEB-F3-4.
3. **Does a "Download CV" button still fit?** It is in the top bar, on the first screen and in the closing section. `PRODUCT.md` says there must be no call to action "that reads as applying for something". The CV file was last replaced on 2026-05-20. Sets WEB-F4-5.

Done looks like: Joe has answered all three, the answers are written in `WORKING_NOTES.md` or `PRODUCT.md`, any work they make has its own item, and the lines in `docs/features.md` are updated.
