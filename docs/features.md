# Features: Professional Website

Joe's public website at joet.build: the one link he hands to anyone who asks what he does.
It shows three de-identified case studies, his track record, his personal AI projects, an about section and a way to get in touch.

Last real work: 2026-08-19, putting the new "Marquee" design live on the real site.

**Code:** WEB
**Use:** parked

## How to read this file

A feature is one thing the project does for Joe, named in plain words.
Its state is `built` (Joe uses it today on the real site), `half built` (a part works, and a main part is missing or was never used for real) or `backlog` (nothing is built).
`WEB-F4` is feature 4, `WEB-F4-2` is line 2 of feature 4, and `WEB-3` is open item 3 of `docs/open-items.md`.
An id never changes and is never given again.
A line keeps its number when it moves from "Left" to "Done".
A new feature or line gets the highest number plus one.
Nothing is deleted: a line that is no longer wanted moves under "Dropped" with the date and why.
A "left" line names the open items behind it.
The facts are in those items.
Every open item names its feature on its `**Feature:**` line.
The rule is "Feature lists" in Joe's global `CLAUDE.md`.

## 1. The first screen

**Id:** WEB-F1
**State:** built
**What it does:** The top of the home page says who Joe is and the scale of his work in under a minute.
A large headline, a moving band of credentials, his three numbers, and a strip at the side with his role.

**Done:**

- 1: The Marquee design is live since 2026-08-19: bone paper, near-black ink and one steel blue, in big poster type.
- 2: One large headline that sits inside the margins at every window width, over a full-width moving band of credentials.
- 3: The track record as three still numbers: 20+ years, 30+ national programs, 10M+ users. The old count-up animation is gone.
- 4: A strip at the side names Joe's role and North America, and turns into a bar on a phone instead of vanishing.
- 5: Since 2026-08-19 the site says nothing about looking for a job: no "open to roles" line and no availability badge.

**Left:**

Nothing is open.

## 2. The case studies

**Id:** WEB-F2
**State:** built
**What it does:** Three large programs Joe led, with the client names taken out.
They are a quick list on the home page, and each one has its own page.

**Done:**

- 1: Three studies: a national promotion that went fully digital, real-time prize payouts, and a promotion under extreme demand and fraud.
- 2: On the home page they are full-width rows that alternate sides, with a quote from the third study under them.
- 3: Each study has its own page with the challenge, what Joe did, the impact and the lesson, and its own title for search and for sharing.
- 4: Each study carries a hand-drawn diagram of the real work, in place of the old stock pictures.

**Left:**

Nothing is open.

## 3. The personal AI projects

**Id:** WEB-F3
**State:** built
**What it does:** Three cards for Joe's personal AI projects on GitHub, shown as learning and not as his paid work.

**Done:**

- 1: Three cards: an automated search pipeline, a task manager and a rental tax pipeline.
- 2: The words were rewritten on 2026-04-30 so they never claim Joe uses AI in his client work.

**Left:**

- 3: Joe says if each card should open its own project. Today all three open his GitHub profile.
  You get: A visitor who clicks a project lands on that project, not on your profile. Your answer sets it.
  Marks: middle gain, small job, Joe answers.
  Open items: 7.
- 4: Joe says if the projects should get pages of their own, like the case studies.
  You get: One rule is settled: the AI projects get pages of their own, or not. Nothing is built before it.
  Marks: small gain, small job, Joe answers.
  Open items: 7.

## 4. About Joe and getting in touch

**Id:** WEB-F4
**State:** built
**What it does:** A short about section, then a closing section and a footer with LinkedIn, email, GitHub and Joe's CV.

**Done:**

- 1: An about section in two columns on a wide screen.
- 2: The closing words invite a conversation and never ask for a job.
- 3: LinkedIn, email and GitHub links in the closing section and the footer.
- 4: A button to download Joe's CV in the top bar, on the first screen and in the closing section. The CV file was last replaced on 2026-05-20.

**Left:**

- 5: Joe says if a CV button still fits a site that is not a job search.
  You get: The site stops asking for a CV download in three places, or you choose to keep it.
  Marks: middle gain, small job, Joe answers.
  Open items: 7.

## 5. How a shared link looks

**Id:** WEB-F5
**State:** half built
**What it does:** When someone pastes the link into LinkedIn, a message or an email, the preview shows a title, a line about Joe and a picture.
**Works for real when:** A link to the site, pasted into LinkedIn or a message, shows a picture of the new first screen.

**Done:**

- 1: Every page has a title and a line for the preview, and each case study has its own.

**Left:**

- 2: A picture for the preview, made from the new first screen. The files hold no picture for it today.
  You get: A link you share shows a picture of the site, not a bare title.
  Marks: big gain, small job, Claude does, must-have.
  Open items: 2.

## 6. Readable by everyone, on any screen

**Id:** WEB-F6
**State:** built
**What it does:** The site meets the usual standard for people with weak eyesight, a keyboard or a screen reader, and fits a phone, a tablet and a desktop.

**Done:**

- 1: Every pair of colours was measured, not assumed, and all nine pass. The numbers are in the design rules.
- 2: A visible focus ring, a link to skip to the content, and buttons at least 44 pixels tall.
- 3: Movement stops for anyone whose device asks for less motion, and nothing stays hidden if the animation never runs.
- 4: No sideways scrolling at phone width, checked in a narrow test window.

**Left:**

- 5: Check every page on a real phone. Only a narrow test window was used so far.
  You get: Proof that every page looks right on a real phone, where most shared links are opened.
  Marks: middle gain, small job, Joe does.
  Open items: 1.

## 7. Trying designs before building them

**Id:** WEB-F7
**State:** built
**What it does:** Before a redesign, several full sample pages with Joe's real words are built side by side, so Joe picks by eye.

**Done:**

- 1: Round 1 in April 2026: three samples. Joe picked the quiet dark look, which ran as version 3.
- 2: Round 2 in August 2026: four bold samples. Joe picked Marquee.
- 3: Four options for the first screen and a slider for the headline size. Joe picked the moving band, at a comfortable size.
- 4: A sample was published as a page Joe could open on his phone.
- 5: A short brief says who the site is for and what it must never look like, and the design rules say how it looks.

**Left:**

- 6: Take the old "open to roles" line out of the archived samples, or delete them.
  You get: Nothing in the public project says you are looking for a job.
  Marks: small gain, small job, Claude does.
  Open items: 5.

## 8. Putting the site live

**Id:** WEB-F8
**State:** built
**What it does:** The site runs on Vercel at joet.build, and a push to GitHub puts it live.

**Done:**

- 1: The address joet.build was set up on 2026-04-04.
- 2: Vercel puts the site live on every push to the main branch.
- 3: Versions 1.0, 2.0, 3.0 and 3.0.1 are marked in git, so any of them can be brought back.

**Left:**

- 4: Mark the Marquee design as version 4.0, the way the earlier versions were marked.
  You get: The live design has a version name, so it can be brought back like the three before it.
  Marks: small gain, small job, Claude does.
  Open items: 3.

## 9. Housekeeping

**Id:** WEB-F9
**State:** none
**What it does:** Work that belongs to no feature: tidy-up, notes to bring up to date, and questions for Joe.

**Left:**

- 1: Remove the pictures and starter files the site no longer uses.
  You get: A tidier project. Nothing changes on the site.
  Marks: small gain, small job, Claude does.
  Open items: 4.
- 2: The notes on top of the project still describe the old dark site, and one still says the goal is a new job.
  You get: A new session starts from the real site, and does not think the goal is a new job.
  Marks: middle gain, small job, Claude does.
  Open items: 6.
- 3: Joe answers three questions: the AI project links, pages for the AI projects, and the CV button.
  You get: Three choices are settled: the project links, pages for the projects, and the CV button.
  Marks: middle gain, small job, Joe answers.
  Open items: 7.
