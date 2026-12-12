# Teach pages: the measured figures, the activity route and the instructor materials

> **Status: measured and walked on 2026-12-11, on the tip of this branch (v4 at `d896a1494` and the two commits of this pull request).** This page replaces the Tab-press and contents figures that the Teach-page decisions (D-R4-491-02 and D-R4-491-03) wrote by hand with the page-measurement tool's figures, records what a first measurement of the evaluation page and the submissions page found, and records the one page change made here (an address that names a classroom activity lands on it). It moves no threshold, tolerance, ceiling or floor.

## What was asked

Seven rows of `docs/surface-ledger.json` belong to the Teach pages (owner 491). Five were REVISED with figures counted by hand, and two were OPEN: `route:teaching-activity` and `mode:instructor-materials`. The fourth checkpoint (D-R4-412-01) also found, from the page-measurement tool, that the evaluation page's Tab presses to its primary action went from 12 to 25 and the submissions page's primary control from 1,357 to 1,515 px, and asked for each to be brought back or recorded as a decision.

## Conditions

**Machine.** A cloud container: 4 vCPUs (Intel Xeon at 2.10 GHz; the machine of `docs/performance/page-family-measurements.md` read 2.30 GHz, so figures that are pixel positions and press counts compare, a time would not), 15 GiB, Linux 6.18, Node 22.23.5, Playwright 1.64.0, headless Chromium 158.0.8127.88 (build 1243 linked at the 1248 path the pinned Playwright asks for, so not the pinned toolchain's own build), software rendering and no GPU. Not a Mac, not a phone, no throttling.

**Trees.** Three, read by the same instrument: `before` is `86ffff877^` (the Teach page and the evidence kit as they stood before the quick start was moved and the three task links and the contents were added), `mid` is `86ffff877` (that change) and `tip` is this branch. The tip's `tools/surface-measure.mjs`, `tools/static-server.mjs`, `docs/surface-ledger.json` and `library/library.json` were copied into the two older trees, so each tree answers the same declared states with the same code. The measured tip was committed and clean (`095ac23f5`); two later commits shorten the landing function and its style note without changing what they do, and the 100 walks, axe and the teaching specs were run again on the result.

**Measurement.** `docs/performance/teach-pages-measurements/measure.sh`: for each of 10 measured states, `node tools/surface-measure.mjs --only '<row>#<state> ' --print` (nothing is written to `docs/surface-measurements.json`), at 1366 by 800 and 375 by 812, in English and Spanish, the default theme, service worker blocked, `tools/static-server.mjs` with no compression and no caching, unthrottled, local. 10 states × 3 trees × 4 cells × 3 passes = 360 cell measurements, every tool run exit 0. Nothing else ran in a browser during the three passes (the one-minute load stayed under 1.3, `conditions.log`).

**Spread.** For all 120 cells (10 states × 3 trees × 4), the page length, the Tab presses, the position and the scroll count are identical in the three passes (spread 0 on every field); `figures.json` holds the medians and the spreads.

**Walks.** `node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off`: 100 of 100 pass (the 76 walks of `docs/performance/page-family-measurements.md`, unchanged, and 24 new, 6 walks × 2 widths × 2 languages). `walks.json` holds the new walks' annotations.

## The by-hand figures, replaced

The figures of D-R4-491-02 and D-R4-491-03 counted Tab presses (and Enter) by hand. Re-measured, the figures of `before` and `mid` are reproduced to the digit by two different methods: the tool's Tab presses from the top of the page to the first control of a section (straight Tab), and a walk that presses Tab to the link, Enter, and one Tab (the route the task links and the contents offer).

`/teaching/`, first control of the quick start (`#teachQuickstart a`), Tab presses from the top, identical in `mid` and `tip`:

| State | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- |
| Tab presses, before → after | 50 → 44 | 50 → 44 | 44 → 38 | 44 → 38 |
| the control's place in px, before → after | 6,542 → 2,611 | 6,929 → 2,718 | 13,377 → 5,293 | 14,003 → 5,527 |
| scrolls of one viewport to it, before → after | 8 → 3 | 8 → 3 | 16 → 6 | 17 → 6 |
| page length, viewport heights | 28.9 → 28.9 | 30.6 → 30.6 | 52.0 → 52.0 | 54.9 → 54.9 |

The first action of the page (`#teachMinimal a.is-primary`, the first built-in course) is 10 Tab presses from the top at 1366 and 4 at 375, at 445 px and 498 px (526 px in Spanish), in all three trees.

`/evaluation/`, the first control of each section, Tab presses from the top (identical at the four widths and languages), and the page length:

| First control of | Straight Tab, before | Straight Tab, after | Task link or contents, Enter, one Tab (walk) |
| --- | --- | --- | --- |
| the first form (`#ek-investigations`, the ethics note has none) | 11 | 24 | 9 + Enter + 1 = 10 |
| the concept assessment (`#q01-0`) | 17 | 30 | 10 + Enter + 1 = 11 |
| the usability questionnaire (`#u1-0`) | 45 | 58 | 18 + Enter + 1 = 19 |
| the export (`#ekVersion`) | 54 | 67 | 11 + Enter + 1 = 12 |
| the row's named control (`#setting-0`) | 12 | 25 | 14 + Enter + 2 = 16 (the contents link of section 1) |

| | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- |
| page length, viewport heights, before → after | 15.2 → 15.6 | 15.5 → 16.0 | 24.8 → 25.9 | 27.4 → 28.5 |
| `#setting-0` in px, before → after | 1,925 → 2,270 | 1,950 → 2,365 | 3,513 → 4,373 | 3,686 → 4,621 |

What this changes in what was written. The by-hand figures (ethics 11 to 10, concept assessment 17 to 11, usability 45 to 19, export 54 to 12) are the before column of straight Tab against the walk's route through the task links and the contents; they hold. What was not written is that the same page costs 13 more Tab presses for a reader who does not use the links (every control below the contents, 24 for the first form against 11), and that the page is 0.4 to 0.5 viewport heights longer at 1366 and **1.1** at 375, not 0.5 at both.

## The evaluation page: 12 to 25 Tab presses to its primary action

The row names `#setting-0`, the first radio of the fidelity checklist (the second question of section 1; the first is the text box before it, `#ek-investigations`, at 24). The page opens with three task links and a contents list of ten sections (D-R4-491-02, composition B), which is 13 links before any form: 3 tasks and 10 contents, so 25 = 12 + 13, exactly.

What was tried, by a temporary edit of the page in a scratch tree and the same Tab count (not built, nothing committed):

| Variant | Tab presses to `#setting-0` | to the concept assessment's first control | Enter needed to read the contents |
| --- | --- | --- | --- |
| as built: three tasks and the ten-section contents | 25 | 30 | none |
| the contents in a closed disclosure | 16 | 21 | 1 |
| the three tasks and no contents | 15 | 20 | none (and no link to seven of the ten sections) |
| before the change | 12 | 17 | none |

No variant brings the count back to 12, because the three task links are themselves 3 stops; and the one that comes nearest is a closed disclosure, which the Teach family's rule for the contents of the generated pages (`DESIGN_SYSTEM.md`: a wrapped row of links, "not a disclosure and not a two-column list") records as not chosen. The page's contents composition was chosen in D-R4-491-02; this record does not reopen it.

**Recorded as a decision (D-R4-412-83):** the 25 stands. The page is a document of ten forms, read and filled in from the top, and the three tasks it opens with are what an instructor comes to it to do; the control the row names is the second question of a checklist filled in after the sessions, which is not one of the three tasks. The routes the page offers are 10, 11, 19 and 12 presses with Enter and one Tab for the ethics note, the concept assessment, the usability questionnaire and the export (before, by Tab alone: 11, 17, 45 and 54). The cost to a reader who goes down the page by Tab is stated here, which the first decision did not state. Recommendation: keep as built; ask the maintainer whether the row should name one of the three tasks (the concept assessment's first control, `#q01-0`) instead of the checklist's second question, which would be a change of the row's definition and is not made here; the five states that measure the page are declared in the ledger so that either is a number.

## The submissions page: 1,357 to 1,515 px

The same-machine figures put the primary control (`#includeWritten`, the export option "Include written answers") at 1,515 px at 1366 in English in all three trees: **the Teach frame change did not move it** (`86ffff877` changed neither this page's markup nor its script). The committed record's 1,357 px was measured at `bdd6a1af` on another machine (Chromium 156, 2026-11-14); at `bdd6a1af` on this machine, in the same instrument, the control is at 1,378 px (1,403, 1,958 and 2,117 px in the other cells), so 21 px of the move is the instrument and 137 px is the page.

The 137 px is one commit. A bisection of `bdd6a1af..d896a1494` on the position of the control (1,378 px before, 1,515 px after, `git bisect run`) lands on `6ae2e4445` (2026-11-30, "State on the class summary what it leaves out, in both languages"): `js/instructorSummaryView.js` now draws a heading and three sentences (what the summary does not say: misconceptions, time, evidence tables) in the summary's empty state as well, before the first report is read. By that commit alone the control moves from 1,378 to 1,522 px at 1366 and from 1,936 to 2,231 px at 375, in English (later commits take back 7 and 15 px). The summary section is 354 px tall at 1366 with no report read.

The control the row names is not the page's first action. Where the first action is: the file chooser (`#picker`, "Drop reports, backups or tokens") is 11 Tab presses from the top at 1366 and 5 at 375, at 509 px and 744 px (534 and 794 px in Spanish), the same in all three trees; `#includeWritten` is the fifth control of the page's own, after the chooser, the paste box and its two buttons, at 15 and 9 presses.

**Recorded as a decision (D-R4-412-84):** the 1,515 px stands and is not brought back. Bringing it back means taking the limits out of the empty summary or moving the export section above the summary, and the first is a content decision about what a summary states before anything is read (the register row that asked for it is D-R10-41) and the second reorders the page's job (read the summary, then export). Neither is made. Recommendation: keep as built; read the row's primary action as the file chooser, which is where the page's work starts and which has not moved (a change of the row's definition column, not made here; the state `files` is declared in the ledger so that the figure is the tool's).

## The activity route: `/teaching/?activity=`

The address names a classroom activity and a format, and the page it opens is the Teach page, 29 to 55 viewport heights long, with the list of activities far down it. Before this change nothing in the page moved on such an address: the format asked for was marked (a border and `aria-current`) 9,322 px down at 1366 (59 Tab presses from the top) and 18,755 px down at 375 (53 presses), and the line that says an activity or format was not found was 7,621 px down at 1366, with nothing at the top of the page to show the address had been read.

`landOnActivity` in `js/teachingPage.js` now reads the address once, when the page opens, and brings into view and gives focus to, in order: the line that says what was not found; the format asked for; the activity asked for. An address with a fragment of its own is left to the browser. The target is made focusable (`tabindex="-1"`) so that the next Tab press is its Start and a screen reader is told where it is; `css/teaching.css` gives the three targets a scroll margin of `--space-4` so the focus ring is not cut by the window's edge. No string, no markup and no ordering of the page changed; the Spanish text for the line is the catalogue's own.

Walks (`e2e/pageFamilyWalks.spec.js`, "the Teach pages by keyboard", 4 widths and languages each): for a format asked for, the card is in the first screen after load (top at 16 to 17 px of 800 and 812), one Tab press reaches its Start, Start is wholly in view, and Enter opens the application with the activity's lesson panel showing; for a format or an activity that is not there, the line is in the first screen (top at about 16 px), one Tab press reaches the first Start of the list; for an activity with no format, the activity's card is focused and its title is in the first screen; an address with `#build` still lands on `#build`. Before the change 16 of the 24 walks failed (every walk of the landing); after it 24 pass. axe (`@axe-core/playwright`, wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa and best-practice) found no violation on the four landings at both widths in both languages, and `e2e/accessibility.spec.js` passes for the teaching, evaluation, instructors, submissions and investigation-page cases (64 tests).

The page-measurement tool's figure for the state `format` of the row, Tab presses from the top, reads 59 and 53 before and **246 and 240 after**. That is the tool's own limit and not a longer route: it blurs the focused element and scrolls to the top, but a browser keeps the place where focus was last as the start of sequential navigation (as it does after a fragment link), so the tool's next Tab press starts after the card and goes round the page. The figure that describes what a reader meets is the walk's: 1 press from where the address leaves focus. The tool's page length (28.9, 30.6, 52.0 and 54.9 viewport heights), the card's position (9,322, 9,898, 18,755 and 19,685 px) and the scroll count are unchanged, as they should be: the page did not move, the reader's place in it did.

## The instructor materials, once unlocked

Judged from `js/instructorPortal.js` alone (read in full) and from the public part of `instructors/index.html`, `js/data/activities.js`, `js/data/instructorContent.js` and the investigation registry. **The gated documents were not opened, the passphrase was not used, nothing in `instructors/materials.*` was read or changed, and the unlocked view was not drawn, measured or walked.** What the code says:

- After the passphrase the page shows, in order: a one-sentence lede and a line of version and document count; **General resources**, nine cards (the six documents of `GENERAL`, the Teach page, the model page and the archive of every document); **Classroom activities**, 3 cards with 6 format rows (4 + 1 + 1, `js/data/activities.js`), each with up to a guide, a worksheet, answer keys and an Open link; then **Investigation materials**: a search box, three filter buttons and a topic list, and **one card for every investigation that has instructor content, 120 of 120**, none hidden and none paged, each with up to three document buttons, two links and a closed list of more documents (up to six stops a card, so up to 720). The comment in the code that says twenty-two is older than the catalogue.
- The search box that finds one investigation's guide is behind at least 9 + 3 + 6 = 18 stops of the general resources and the activities (a guide for each activity and an Open link for each format; the worksheets and keys are not countable without the manifest), after the page's own public part ("Start here: what needs no passphrase", four links) and the shell.
- Every string the code builds is English, in a page whose static text has a Spanish for every English: the six document names and descriptions, the card headings and button names ("Download … (PDF)", "Open the investigation", "Adoption page"), the status line, the counts, the filter labels, "Topic", "Any topic" and the search placeholder, the "More documents" summary and the "No worksheet" line. A reader in Spanish meets Spanish headings over English cards. The 120 titles come from the English registry.
- What is sound: the buttons are named in full, the status is announced politely, the filters carry `aria-pressed`, the headings run h1, h2, h3 without a gap, and the frame is the Teach rule's (`.doc-main is-wide`).

**Recorded DEFERRED, redesign FOUNDATIONS ONLY (D-R4-412-82):** the row cannot be closed on a measurement or a walk of the unlocked page, which the brief for this work rules out, and the order of the dashboard is a choice of composition that `DESIGN_SYSTEM.md` records for the Teach pages' first screen but not for this view's. The foundations in place are the frame, the public part above the login and the bilingual static text. Alternatives, from the code and not measured: (A) the investigation search and filters first and the general resources after the list; (B) the order kept, with a wrapped row of three links (general resources, classroom activities, investigation materials) after the lede, the pattern already recorded for the generated pages and the evidence kit, which puts the search at 4 stops and one Enter; (C) the investigation list drawn as compact rows, as the Library's long list is (D-R4-488-01), with the two document buttons in the row. Recommendation: B, with the code-built strings moved to the Spanish and English catalogues, then measured and walked by the owner who holds the passphrase, in the states: the first screen at 1366 and 375, Tab presses to the first document and to the search box, page length, and the filter to one investigation, in both languages. C is the larger gain (the page is 120 cards) and needs its own decision.

## What was not run

NOT RUN: the unlocked instructor view in any form (by instruction); a real phone or any device other than Chromium's emulation; a screen reader; a fluent Spanish reader; observed instructors; the walks at 200 percent zoom and with text spacing; forced colours; a Mac or a GPU; the production build with the instructor bundle (no instructor bundle was built or touched); Firefox and WebKit. The measurements compare only with runs under the conditions above.

## Reproducing it

```
docs/performance/teach-pages-measurements/measure.sh /tmp/teach-pages-measurements
node docs/performance/teach-pages-measurements/aggregate.mjs /tmp/teach-pages-measurements
node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off
```

`figures.json` holds the 120 cells with their medians and spreads; `walks.json` the 24 new walks' annotations. The two trees older than the tip are checked out and removed by the script.

## The instructor materials, once unlocked: built, not measured

Alternative B of D-R4-412-82 is built (D-R4-412M-07): the strings of `js/instructorPortal.js` are in `js/i18n/en.instructorPortal.js` and `es.instructorPortal.js`, the drawing is in `js/instructorPortalView.js`, the view opens with a contents row of three links, and the investigations are compact rows. **Nothing here is a measurement of the unlocked view**: the passphrase was not used and no gated document was opened or built. The figures below come from a synthetic bundle (1,346 placeholder entries, a throwaway passphrase made for the check, the real page and code), Chromium 1243 on one Linux machine with service workers blocked, before (v4 `16bf22aaf`) and after, one pass each.

| Width, language | Page length (viewport heights) | One investigation's row (px) | Investigation list (px) |
|---|---|---|---|
| 1366, en | 68.5 to 60.3 | 355 to 174 | 50,329 to 43,638 |
| 375, en | 134.6 to 109.0 | 594 to 434 | 101,188 to 80,123 |
| 1366, es | 68.5 to 60.9 | 355 to 188 | 50,329 to 43,749 |
| 375, es | 134.8 to 117.4 | 594 to 486 | 101,188 to 86,363 |

Tab presses from the top: the first general document 14 to 17, the first investigation document 54 to 57, the search 49 to 52 by Tab alone and 16 to the third contents link, Enter and one Tab by the link. Axe found nothing on the sign-in or the drawn view at 1280 px in both languages; nothing overflowed or was under 44 px high at 320, 390, 640, 768 and 1440 px in both. The owner who holds the passphrase measures the real view with `tools/surface-measure.mjs` and walks it, both languages, before the ledger row is closed.
