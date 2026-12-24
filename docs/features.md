# Features: Professional Website

Joe's public website at joet.build: the one link he hands to anyone who asks what he does.
It shows three de-identified case studies, his track record, his personal AI projects, an about section and a way to get in touch.

Last real work: 2026-08-19, putting the new "Marquee" design live on the real site.

**Code:** WEB
**Use:** parked

## How to read this file

A feature is one thing the project does for Joe, named in plain words.
Its state is `built` (Joe uses it today on the real site), `half built` (a part works, and a main part is missing, or Joe never used it on his real work) or `backlog` (nothing is built).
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

- 3: Joe answers: should each of the three AI project cards on the home page of joet.build open its own project on GitHub?
  Today all three cards open Joe's GitHub profile, not a project. No file says if the three projects are public on GitHub, and a visitor can open a project only when it is public.
  You get: Claude knows where each card must lead. If you say yes, a visitor who clicks a card sees that one project, not your whole profile.
  Marks: middle gain, small job, Joe answers.
  Open items: 7.
- 4: Joe answers: should each personal AI project get a page of its own on joet.build, like the three case studies?
  Title: A page for each AI project on joet.build
  Today each of the three AI projects is one card on the home page, and each case study has a full page. The question has waited on the to-do list since April 2026. Nothing is built.
  You get: The question leaves the to-do list. If you say yes, Claude builds a page for each AI project. If you say no, the cards stay as they are.
  If yes: Claude writes and builds three new pages for your public website. The question has waited since April 2026.
  Marks: roadmap, small gain, small job, Joe answers.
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

- 5: Joe answers: does the "Download CV" button stay on joet.build, now that the site is not a job search?
  Today the button is in three places: the top bar, the first screen and the closing section. The site's own brief says no button may read as applying for something. The CV file was last replaced on 2026-05-20.
  You get: If you say no, Claude takes the button out of all three places. If you say yes, the button stays and the question is closed.
  Marks: middle gain, small job, Joe answers.
  Open items: 7.

## 5. How a shared link looks

**Id:** WEB-F5
**State:** half built
**What it does:** When someone pastes a link to joet.build into LinkedIn, a message or an email, the preview shows a title, a line about Joe and a picture.
**Ready to use when:** A link to the site, pasted into LinkedIn or a message, shows a picture of the new first screen.

**Done:**

- 1: Every page has a title and a line for the preview, and each case study has its own.

**Left:**

- 2: Claude makes a picture of the first screen of joet.build, to show when someone shares a link to the site.
  Today each page of joet.build gives a title and a line about Joe to show with a shared link. The project's files hold no picture for it. Old notes say a picture of the first design still shows, and nobody opened the live site to check.
  You get: A link you paste into LinkedIn, a message or an email shows a picture of your site as it looks now, with the title.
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

- 5: Joe opens the home page and the three case study pages of joet.build on his phone and tells Claude what looks wrong.
  Today the site was only checked in a narrow test window on a computer, about 400 pixels wide. A check on a real phone has waited on the to-do list since 2026-04-04.
  You get: You know if each of the four pages looks right on a real phone, where most shared links are opened. Claude gets a list of what to fix.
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

- 6: Claude takes the line that says Joe is open to senior roles out of six old design sample pages, or deletes those pages.
  Today six sample pages from the earlier design rounds are kept in the project, and anyone can read the project on GitHub. They still say Joe is open to senior roles. The live site stopped saying so on 2026-08-19. The six were kept on purpose, as a record.
  You get: No page in the public project says you are looking for a job. Nothing changes on joet.build itself.
  Marks: small gain, small job, Claude does.
  Open items: 5.

## 8. Putting the site live

**Id:** WEB-F8
**State:** built
**What it does:** The site runs at joet.build on Vercel, a hosting service. Each change that Claude sends to GitHub shows on the live site with no other step.

**Done:**

- 1: The address joet.build was set up on 2026-04-04.
- 2: Vercel puts the site live on every push to the main branch.
- 3: Versions 1.0, 2.0, 3.0 and 3.0.1 are marked in git, so any of them can be brought back.

**Left:**

- 4: Claude marks the Marquee design, the one now live on joet.build, as version 4.0 in the project's history and its list of changes.
  Today versions 1.0, 2.0, 3.0 and 3.0.1 are marked. Marquee went live on 2026-08-19 and has no mark. The list of changes still files it as not released, and still says the live site is untouched.
  You get: The live design has a version name, so Claude can bring it back later, the way it can with the earlier versions.
  Marks: small gain, small job, Claude does.
  Open items: 3.

## 9. Housekeeping

**Id:** WEB-F9
**State:** none
**What it does:** Work that belongs to no feature: tidy-up, notes to bring up to date, and questions for Joe.

**Left:**

- 1: Claude deletes nine old picture files that no page of joet.build shows.
  Today the project still holds four stock pictures that the hand-drawn diagrams replaced, and five small pictures that seem left over from setting the project up. No page shows any of them.
  You get: Nothing you can see on joet.build. The project holds nine fewer files that nothing uses.
  Marks: small gain, small job, Claude does.
  Open items: 4.
- 2: Claude rewrites four out-of-date notes about the project so they describe joet.build as it is today.
  Today the notes that a new Claude session reads first describe the old dark design, from before 2026-08-19. One still says the goal of the site is to land a new job.
  You get: A new Claude session reads notes that match the live site. No note tells it that the goal of the site is a new job.
  Marks: middle gain, small job, Claude does.
  Open items: 6.
- 3: Joe answers three questions about joet.build, such as: does the "Download CV" button stay on the site?
  Today three small choices wait for Joe. They are: where the three AI project cards lead, if those projects get pages of their own, and if the CV button stays. Each one is also a step of its own in this list.
  You get: All three choices are written down, and Claude can start the work that follows from each one.
  Marks: middle gain, small job, Joe answers.
  Open items: 7.
