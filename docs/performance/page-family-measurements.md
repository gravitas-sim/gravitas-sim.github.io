# Page families: the keyboard walks and the page measurements

> **Status: measured and walked on 2026-12-11, on the tip of `v4` (`652e4d77b`).** This page records two things taken once, on one machine, before any surface-ledger row of the seven page families is closed: the task walks of `e2e/pageFamilyWalks.spec.js`, and the page-measurement tool's figures for every row that tool can measure. It closes no ledger row and moves no threshold, tolerance, ceiling or floor. Closing a row from these figures belongs to the prompt that owns the family (owners 489 to 495).

## What was asked

`docs/surface-ledger.json` has 41 rows owned by the seven page-family prompts: 24 are OPEN and 17 REVISED. A row closes on a task walk of the page by keyboard at both widths in both languages, and on a measurement. No walk existed for these families (`e2e/homeLibraryWalk.spec.js` covers Home and the Library only), and the committed record (`docs/surface-measurements.json`) holds before figures only. This page supplies both, so each family can close its rows from figures and not from a description.

| Family | Owner | Rows | Walked here |
| --- | --- | --- | --- |
| Courses and the sequence view | 489 | `page:courses`, `route:course`, `route:course-add`, `route:course-draft`, `route:library-sequence` | a student opens the example course and continues; the first unit; the first screen of each of the six courses; a sequence from the Library start view to its first step; a course from the same view |
| Teaching and investigation pages | 490 | `page:teaching-find`, `page:teaching-adopt`, `page:teaching-alignment`, `family:teaching-investigations`, `family:teaching-activities`, `route:teaching-find-filters` | an instructor finds a teaching page, opens it and reaches its hand-out |
| Teach pages | 491 | `page:teaching`, `page:teaching-kit`, `page:instructors`, `page:submissions`, `page:evaluation`, `route:teaching-activity`, `mode:instructor-materials` | an instructor uses the first built-in course as is |
| Authoring | 492 | `page:scenario-studio`, `page:composer`, `page:course-builder`, `page:course-packages`, `page:figure-builder`, `route:author`, `route:studio-open` and three conflict dialogs | the checks line on each of the three builders |
| The Observatory | 493 | `page:observatory`, `mode:observatory-panels`, `route:observatory-guide`, `route:observatory-open` | Open, then the panel index, to the fit summary |
| The labs | 494 | `page:lab3d`, `page:kernel-diagnostics`, `page:mission-lab`, `page:mission-diagnostics`, `page:experiments`, `route:lab3d-system` | Play in the 3-D lab; Compute in the mission lab |
| Reference pages | 495 | `page:validation`, `page:glossary`, `page:manual` | the find tasks of the validation and glossary pages |

## Conditions

**Machine.** A cloud container: 4 vCPUs (Intel Xeon at 2.30 GHz), 15 GiB, Linux 6.18, Node 22.23.5 (CI's major), Playwright 1.64.0, headless Chromium 158.0.8127.88 (build 1243 linked at the 1248 path the pinned Playwright asks for, so not the pinned toolchain's own build), software rendering and no GPU. Not a Mac, not a phone, no throttling. The browser build and Node patch differ from the committed record's (Node 22.23.4, Chromium 156.0.8078.4); they are the same as the build that measured the fourth checkpoint's table.

**Tree.** `v4` at `652e4d77b`; the measurement ran on that tree, clean. The walk spec was added on top of it and changes no page.

**Measurement.** `node tools/surface-measure.mjs --only '<row>#<state> ' --print` for each of the 27 measured states (the tool takes a substring of the row, state and path, so each run names one row exactly and writes nothing; `docs/surface-measurements.json` is not touched), three passes of all 27 in order (`measure.sh` here). 1366 by 800 and 375 by 812, English and Spanish, the default theme, service worker blocked, `tools/static-server.mjs` with no compression and no caching, unthrottled, local. 27 states × 4 cells × 3 passes = 324 cell measurements, 81 tool runs, every one exit 0. Pass 1 ran from 13:54:40Z to 13:56:39Z with the one-minute load at 0.13 before it and 0.83 after; pass 2 from 13:56:39Z to 13:58:37Z (load 0.83 to 1.26); pass 3 from 13:58:37Z to 14:00:33Z (load 1.26 to 1.30). The load is the tool's own Chromium; the highest one-minute reading logged after any row was 1.83. Nothing else ran in a browser during the three passes. A formatter and a linter (a few seconds of CPU, no browser) ran on the spec during passes 1 and 2.

**Spread.** The three passes agree exactly: for all 108 cells the page length, the Tab presses to the primary action, its position in pixels, the scroll count and the word count are identical in all three runs (spread 0 on every field). The figures below are the median, which is the common value.

**Before.** The record as it stood before the labs' own rows were rewritten, `git show 9191da18e^:docs/surface-measurements.json`: measured at `bdd6a1af` on 2026-11-14 (the model page's rows again on 2026-11-17, not a family measured here). "n/a" means the record held no figure for that cell (the row had no primary action named, or the row's selector did not exist yet). "not rendered" means the tool's own error: the named control is not drawn, so no Tab or position figure exists.

**Walks.** `node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off`, the same machine, two workers, sources served by the suite's own server, nothing else running. 76 tests (19 walks × 2 widths × 2 languages). Two consecutive runs: 76 of 76 passed in 35.4 s and in 32.8 s, with every annotation identical between the runs. A first version of the spec passed 56 of 72; the 16 failures were mistakes in the spec (listed under [What the first run found in the spec](#what-the-first-run-found-in-the-spec)), none a defect of a page, and no tolerance of any kind was changed to pass them.

## Page length, viewport heights (before → after)

The scroll height of the page in viewport heights, so 1.0 is one screen.

| Prompt | Row | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- | --- |
| 493 | `page:observatory` | 1.4 | 1.4 | 1.9 | 2.0 |
| 494 | `page:experiments` | 2.1 → 1.9 | 2.1 → 1.9 | 3.4 | 3.6 |
| 492 | `page:figure-builder` | 2.5 → 2.6 | 2.6 | 3.9 | 4.0 |
| 494 | `page:lab3d` | 2.9 | 2.9 → 3.0 | 4.4 | 4.5 → 4.6 |
| 494 | `page:kernel-diagnostics` | 1.4 | 1.4 → 1.5 | 2.0 → 2.1 | 2.1 → 2.2 |
| 494 | `page:mission-lab` | 9.1 | 9.5 | 12.3 → 12.5 | 12.9 → 13.4 |
| 494 | `page:mission-diagnostics` | 4.1 → 4.2 | 4.2 → 4.3 | 7.9 → 8.1 | 8.4 → 8.5 |
| 489 | `page:courses` | 1.0 | 1.0 | 1.2 | 1.4 |
| 491 | `page:teaching` | 28.8 → 28.9 | 30.4 → 30.6 | 51.2 → 52.0 | 54.1 → 54.9 |
| 490 | `page:teaching-find` | 9.6 | 9.6 | 10.5 → 10.6 | 11.1 → 11.3 |
| 490 | `page:teaching-adopt` | 6.1 | 6.4 → 6.6 | 12.4 → 12.9 | 13.6 → 14.2 |
| 490 | `page:teaching-alignment` | 9.6 → 9.8 | 9.6 → 9.9 | 16.8 → 17.8 | 19.2 → 20.2 |
| 491 | `page:teaching-kit` | 1.1 | 1.1 | 1.7 | 1.8 → 1.9 |
| 491 | `page:instructors` | 1.5 → 1.6 | 1.6 → 1.7 | 2.7 → 2.8 | 2.9 → 3.0 |
| 491 | `page:submissions` | 3.5 → 3.8 | 3.6 → 3.9 | 4.9 → 5.4 | 5.4 → 5.9 |
| 491 | `page:evaluation` | 15.0 → 15.6 | 15.4 → 16.0 | 23.8 → 25.9 | 26.0 → 28.5 |
| 492 | `page:scenario-studio` | 4.6 → 4.7 | 4.8 | 2.4 | 2.4 → 2.6 |
| 492 | `page:composer` | 4.2 → 4.3 | 4.3 → 4.4 | 4.3 | 4.4 → 4.5 |
| 492 | `page:course-builder` | 5.1 | 5.1 → 5.2 | 7.2 → 7.4 | 7.5 → 7.7 |
| 492 | `page:course-packages` | 1.1 | 1.1 | 1.5 | 1.5 → 1.6 |
| 495 | `page:validation` | 52.9 → 60.8 | 53.0 → 60.9 | 92.7 → 99.7 | 93.0 → 100.0 |
| 495 | `page:glossary` | 16.5 → 17.5 | 17.3 → 18.4 | 20.9 → 22.4 | 22.0 → 23.7 |
| 490 | `family:teaching-investigations` | 5.3 → 5.8 | 5.5 → 6.1 | 7.9 → 8.9 | 8.4 → 9.4 |
| 490 | `family:teaching-activities` | 1.6 → 1.8 | 1.7 → 1.8 | 2.3 | 2.4 |
| 489 | `route:library-sequence` | 3.0 → 3.3 | 3.1 → 3.4 | 5.3 → 5.6 | 5.3 → 5.6 |
| 493 | `route:observatory-guide` | 2.3 | 2.3 | 3.9 | 4.0 |
| 489 | `route:course` | 3.9 → 4.4 | 3.9 → 4.4 | 5.7 → 6.4 | 6.2 → 6.9 |

## Tab presses from the top of the page to the first real action (before → after)

The tool's own count: Tab presses from the top of the page to the control the row names as its primary action.

| Prompt | Row | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- | --- |
| 493 | `page:observatory` | 12 | 12 | 6 | 6 |
| 494 | `page:experiments` | 22 | 22 | 16 | 16 |
| 492 | `page:figure-builder` | 19 | 19 | 13 | 13 |
| 494 | `page:lab3d` | 25 → 9 | 25 → 9 | 25 → 9 | 25 → 9 |
| 494 | `page:kernel-diagnostics` | 15 → 16 | 15 → 16 | 15 → 16 | 15 → 16 |
| 494 | `page:mission-lab` | 29 → 9 | 29 → 9 | 29 → 9 | 29 → 9 |
| 494 | `page:mission-diagnostics` | 18 → 19 | 18 → 19 | 18 → 19 | 18 → 19 |
| 489 | `page:courses` | no control named | no control named | no control named | no control named |
| 491 | `page:teaching` | n/a → 10 | n/a → 10 | n/a → 4 | n/a → 4 |
| 490 | `page:teaching-find` | 21 | 21 | 15 | 15 |
| 490 | `page:teaching-adopt` | 12 | 12 | 6 | 6 |
| 490 | `page:teaching-alignment` | no control named | no control named | no control named | no control named |
| 491 | `page:teaching-kit` | 14 | 14 | 8 | 8 |
| 491 | `page:instructors` | 14 | 14 | 14 | 14 |
| 491 | `page:submissions` | 15 | 15 | 9 | 9 |
| 491 | `page:evaluation` | 12 → 25 | 12 → 25 | 12 → 25 | 12 → 25 |
| 492 | `page:scenario-studio` | 71 → 72 | 71 → 72 | not rendered | not rendered |
| 492 | `page:composer` | 11 → 12 | 11 → 12 | not rendered | not rendered |
| 492 | `page:course-builder` | 12 → 13 | 12 → 13 | not rendered | not rendered |
| 492 | `page:course-packages` | 12 | 12 | 6 | 6 |
| 495 | `page:validation` | 12 → 14 | 12 → 14 | 6 → 8 | 6 → 8 |
| 495 | `page:glossary` | no control named | no control named | no control named | no control named |
| 490 | `family:teaching-investigations` | no control named | no control named | no control named | no control named |
| 490 | `family:teaching-activities` | no control named | no control named | no control named | no control named |
| 489 | `route:library-sequence` | no control named | no control named | no control named | no control named |
| 493 | `route:observatory-guide` | no control named | no control named | no control named | no control named |
| 489 | `route:course` | no control named | no control named | no control named | no control named |

## Where that action is: document position in pixels (scrolls of one viewport to bring it on screen)

| Prompt | Row | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- | --- |
| 493 | `page:observatory` | 439 → 441 (0) | 439 → 441 (0) | 577 (0) | 602 (0) |
| 494 | `page:experiments` | 1022 → 836 (1) | 1042 → 861 (1) | 1930 (2) | 2045 → 2070 (2) |
| 492 | `page:figure-builder` | 1137 → 1147 (1) | 1137 → 1147 (1) | 1353 (1) | 1425 (1) |
| 494 | `page:lab3d` | 558 → 202 (0) | 558 → 202 (0) | 1540 → 322 (1 → 0) | 1580 → 322 (1 → 0) |
| 494 | `page:kernel-diagnostics` | 462 → 487 (0) | 462 → 487 (0) | 874 → 924 (1) | 924 → 973 (1) |
| 494 | `page:mission-lab` | 1616 → 202 (2 → 0) | 1690 → 202 (2 → 0) | 2623 → 371 (3 → 0) | 2747 → 421 (3 → 0) |
| 494 | `page:mission-diagnostics` | 685 → 726 (0) | 710 → 776 (0 → 5) | 1407 → 1497 (1) | 1457 → 1547 (1) |
| 489 | `page:courses` | no control named | no control named | no control named | no control named |
| 491 | `page:teaching` | n/a → 445 (n/a → 0) | n/a → 445 (n/a → 0) | n/a → 498 (n/a → 0) | n/a → 526 (n/a → 0) |
| 490 | `page:teaching-find` | 687 → 691 (0) | 687 → 691 (0) | 1036 → 1064 (1) | 1069 → 1097 (1) |
| 490 | `page:teaching-adopt` | 404 → 411 (0) | 404 → 411 (0) | 444 → 451 (0) | 472 → 479 (0) |
| 490 | `page:teaching-alignment` | no control named | no control named | no control named | no control named |
| 491 | `page:teaching-kit` | 741 (0) | 763 (0) | 1151 → 1173 (1) | 1284 → 1312 (1) |
| 491 | `page:instructors` | 644 → 661 (0) | 644 → 661 (0) | 997 → 1048 (1) | 997 → 1073 (1) |
| 491 | `page:submissions` | 1357 → 1515 (1) | 1354 → 1561 (1) | 1911 → 2246 (2) | 2070 → 2449 (2 → 3) |
| 491 | `page:evaluation` | 1876 → 2270 (2) | 1901 → 2365 (2) | 3463 → 4373 (4 → 5) | 3587 → 4621 (4 → 5) |
| 492 | `page:scenario-studio` | 2751 → 2816 (3) | 2868 → 2935 (3) | not rendered | not rendered |
| 492 | `page:composer` | 315 → 350 (0) | 315 → 375 (0) | not rendered | not rendered |
| 492 | `page:course-builder` | 292 → 326 (0) | 292 → 326 (0) | not rendered | not rendered |
| 492 | `page:course-packages` | 432 (0) | 457 (0) | 618 → 642 (0) | 642 (0) |
| 495 | `page:validation` | 655 → 575 (0) | 655 → 628 (0) | 1060 → 907 (1) | 1085 → 977 (1) |
| 495 | `page:glossary` | no control named | no control named | no control named | no control named |
| 490 | `family:teaching-investigations` | no control named | no control named | no control named | no control named |
| 490 | `family:teaching-activities` | no control named | no control named | no control named | no control named |
| 489 | `route:library-sequence` | no control named | no control named | no control named | no control named |
| 493 | `route:observatory-guide` | no control named | no control named | no control named | no control named |
| 489 | `route:course` | no control named | no control named | no control named | no control named |

## What the figures say

Every figure the fourth checkpoint's table quotes from this tool is reproduced to the digit: the evaluation page's Tab presses to its primary action 12 to 25 at both widths and that control from 1,876 to 2,270 px at 1366 and 3,463 to 4,373 px at 375; the submissions page's primary control 1,357 to 1,515 px and 1,911 to 2,246 px; the validation page 52.9 to 60.8 and 92.7 to 99.7 viewport heights with Tab presses 12 to 14 and 6 to 8; the glossary 16.5 to 17.5 and 20.9 to 22.4; the course page 3.9 to 4.4 and 5.7 to 6.4; the sequence view 3.0 to 3.3 and 5.3 to 5.6; the investigation pages 5.3 to 5.8 and 7.9 to 8.9; the alignment page 9.6 to 9.8 and 16.8 to 17.8; the activity pages 1.6 to 1.8 and 2.3 unchanged at 375. The labs' rows are the ones the labs' own prompt rewrote in the committed record, so the before column here is the record from before that rewrite: Play in the 3-D lab 558 and 1,540 px down to 202 and 322, Compute in the mission lab 1,616 and 2,623 px to 202 and 371, in English.

What the walks and this run add:

- **Spanish is never shorter than English.** In all 54 pairs the Spanish page is at least as long as the English, by 0.0 to 2.9 viewport heights after (the largest: `page:teaching` at 375, 54.9 against 52.0; `page:evaluation` at 375, 28.5 against 25.9), and in all 54 pairs of the before record too. The ledger rows state English figures; a row that closes on English figures alone leaves the larger ones unstated.
- **The three builders have no phone figure for their first action.** At 375 the tool records `not rendered` for `#st-body-add`, `#cp-new` and `#cb-example` in both languages, because the builders are read-only on a phone and say so; the row's primary action cannot be measured there. The checks-line walk below does reach the checks on each builder at 375 (11, 11 and 5 Tab presses).
- **One figure is odd and was not examined.** `page:mission-diagnostics` in Spanish at 1366 reports 5 viewport scrolls for a control 776 px down a window 800 px high; the English figure is 0, and the three passes agree on it. It is listed, not explained.
- **Fourteen of the 41 rows have no measured state** (`page:manual`, `route:author`, `route:observatory-open`, `route:lab3d-system`, `route:course-draft`, `route:teaching-activity`, `mode:observatory-panels`, `mode:instructor-materials`, `route:studio-open`, `route:course-add`, `route:teaching-find-filters` and the three conflict dialogs). The tool measures only a state the ledger declares in the row's `measure` list, so it cannot produce a figure for them; their owners must declare a state or close them on a walk. One of them, `mode:observatory-panels`, has a walk here (the panel index); that walk settles nothing about its row, which also lists matched captures, zoom and spacing.

## The walks

`e2e/pageFamilyWalks.spec.js`, in the form of `e2e/homeLibraryWalk.spec.js`: keyboard only (Tab to the control, Enter, PageDown where the task asks the reader to scroll), at 1366 by 800 and 375 by 812, in English and in Spanish, the Tab presses of each stage recorded as annotations of the test. The only bound is on the search for a control (250 presses), so a walk fails when the control cannot be reached or the task does not land, not when the control is far. Where a row claims a first screen, the positions are recorded and not asserted.

| Walk | Where it ends |
| --- | --- |
| A student opens the example course from the Courses page, goes to Continue, and Enter opens the next lesson | the lesson after the one the seeded progress says is finished, in a new tab, with the lesson panel showing |
| A student goes to the first unit of the course | the first unit's heading wholly in view |
| The first screen of each of the six built-in courses | recorded for title, progress, Continue and the first unit link, not asserted |
| An instructor finds a teaching page from the finder, opens it, reaches the hand-out (Make an activity from it) | the application with the assignment builder showing |
| An instructor uses the first built-in course as is | the course-package builder with that course |
| The checks line on the scenario studio, the investigation composer and the course-package builder | the line's link takes the reader to the checks heading, wholly in view |
| Open, then the Observatory panel index, to the fit summary (and, separately, Tab alone) | the fit summary focused, and Enter opens its panel |
| Play in the 3-D lab | the system stops, then plays again and its clock advances |
| Compute in the mission lab | the status passes through its working state to Done and the results show |
| The reference find tasks: an area, the limits, the control that reruns every check, one glossary entry, the retired words | the target wholly in view, reached by a contents link, Enter and PageDown |
| A sequence from the Library start view and its first step; a course from the same view | the first step's lesson panel; the course page |

Tab presses, from the top of the page unless the stage says otherwise (identical in the two runs):

| Walk | Stage | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- | --- |
| a student opens the example course and continues | to the example course | 15 | 15 | 15 | 15 |
|  | to Continue | 9 | 9 | 9 | 9 |
| a student goes to the first unit of the course | to the first unit | 10 | 10 | 10 | 10 |
| an instructor finds a teaching page, opens it and reaches its hand-out | to the first found investigation | 21 | 21 | 15 | 15 |
|  | to the hand-out (make an activity) | 27 | 27 | 21 | 21 |
| an instructor uses the first built-in course as is | to the first course | 10 | 10 | 4 | 4 |
| on the scenario studio the checks line takes the reader to the checks | to the checks line | 11 | 11 | 11 | 11 |
| on the investigation composer the checks line takes the reader to the checks | to the checks line | 11 | 11 | 11 | 11 |
| on the course-package builder the checks line takes the reader to the checks | to the checks line | 11 | 11 | 5 | 5 |
| Open, then the panel index, to the fit summary | to Open | 12 | 12 | 6 | 6 |
|  | from Open to the fit summary in the panel index | 14 | 14 | 14 | 14 |
| Open, then Tab alone, to the fit summary | to Open | 12 | 12 | 6 | 6 |
|  | from Open to the fit summary without the index | 20 | 20 | 20 | 20 |
| Play in the 3-D lab starts and stops the system | to Play | 9 | 9 | 9 | 9 |
| Compute in the mission lab computes the mission again | to Compute | 9 | 9 | 9 | 9 |
| the validation page: find the area Eccentric Kepler orbit | Tab presses plus Enter and PageDown | 23 | 23 | 19 | 19 |
| the validation page: find what it does not establish | Tab presses plus Enter and PageDown | 14 | 14 | 8 | 8 |
| the validation page: reach the control that reruns the checks | Tab presses plus Enter and PageDown | 14 | 14 | 8 | 8 |
| the glossary: find the entry Roche limit | Tab presses plus Enter and PageDown | 20 | 20 | 17 | 17 |
| the glossary: find the words no longer used | Tab presses plus Enter and PageDown | 15 | 15 | 9 | 9 |
| a sequence opens from the start view, and its first step opens | to the first sequence | 23 | 23 | 17 | 17 |
|  | to the first step | 20 | 20 | 14 | 14 |
| a course opens from the start view | to the example course | 22 | 22 | 16 | 16 |

For the reference find tasks the figure is Tab presses plus Enter plus PageDown, the keyboard route the page offers. The split is in `walks.json`: the validation area is 22 Tab presses and one Enter at 1366 and 17 Tab presses and two Enters at 375 (the area list is a closed disclosure there); the glossary entry Roche limit is 17 Tab presses, one Enter and two PageDown at 1366 and 12, two and three at 375; the control that reruns the checks is reached by Tab alone (14 and 8).

### What the walks found

- **Every walk passes**, in both languages at both widths, with no script error on any page (the suite's fixture fails a test on an uncaught error or a console error).
- **The first screen of the six courses.** With the example course's progress seeded so that Continue names a later lesson, the title, the progress line, Continue and the first unit link are wholly inside the first screen for all six built-in courses at both widths in both languages (28 of 28 recorded cells; the lowest first unit link ends at 360 px of 800 at 1366 and 611 px of 812 at 375, in Spanish). This is the claim of the courses prompt's repair; the walk records it and the row's owner decides.
- **The checks line says "pass" while the checks are still running.** On the composer and the course-package builder the line first reads `Checks: Checking…` and `Checks: Checking.` with its state set to `pass`, then settles (`The investigation is valid.`, `Nothing to fix.`). `js/authoring/checksLine.js` sets `pass` for any non-empty summary without an error entry, so a running check and a finished one share a state. A reader or a script that reads the state sees a pass before there is one.
- **The scenario studio opens with its line failing** at both widths and in both languages (`4 problem(s) to fix before the scenario can be saved.`), which is the page's own account of its starting state, recorded as the first thing a reader meets there.
- **The panel index shortens the route.** From the Open button to the fit summary is 14 Tab presses through the index and 20 by Tab alone, at both widths and in both languages.
- **A heading can land a fraction of a pixel above the window.** After Enter on a contents or checks link, some headings at 375 landed less than a pixel above the top of the window (the glossary's retired-words heading is at -0.08 px, and the page cannot scroll further), so the target is not wholly in view to the fraction. The spec reads a target as wholly in view to the whole CSS pixel (the rounded top and bottom inside the window). This is the spec's own definition, stated here, and is not a project tolerance.
- **The labs' controls are where the lab prompt put them.** Play and Compute are each 9 Tab presses from the top at both widths in both languages. The 3-D lab plays on opening, so the first Enter on Play stops it.
- **The teaching walk's costs** are 21 and 27 Tab presses (1366) and 15 and 21 (375) to the first found page and to its hand-out; the first built-in course is 10 and 4.

### What the first run found in the spec

The first version of the spec passed 56 of 72 tests. The 16 failures were the spec's: the first-unit test four times (item 1), the sequence test four times (2), the glossary entry four times (3) and four heading checks (4). Each was corrected in the spec and none by loosening anything:

1. The first-unit link scrolls to the unit and leaves the address as it was (it does not set `#ch-unit-0`); the test had expected the fragment. It now expects the unit's heading in view.
2. `?sequence=the-sky` shows the sequence the path leads to under the first (two groups); the test counted both. It now counts the first group, whose five entries are the sequence's.
3. A link that scrolls smoothly was read before it had finished, and PageDown pressed at once restarted the scroll; the keyboard find now waits for the page to stop scrolling before it reads and before each PageDown.
4. "Wholly in view" read to the fraction of a pixel (see above); it now reads to the whole CSS pixel.

A fifth correction was not a failure: the checks line was first recorded while the checks were still running, and the spec now records both the first reading and the settled one.

## What was not run

Nothing here is a person, a phone, a screen reader or a fluent reader of Spanish; the Spanish text is the catalog's, read by the walks only as far as language and structure go. NOT RUN: a real phone or any device other than Chromium's emulation of a touch viewport; a screen reader; a fluent Spanish reader; observed students or instructors; the walks at 200 percent zoom and with text spacing; forced colours; a Mac or a GPU (the figures are software rendering on a cloud machine and compare only with runs under these conditions); the production build and `npm run docs:sync -- --full` (its build group needs the production build, which needs the instructor passphrase and was not handled; the tests group of the sync was run and committed); the 14 rows listed above that have no measured state, other than the one panel-index walk; Firefox and WebKit.

The walks do not assert the first-screen positions, the Tab-press counts or any length; a walk fails only when a control cannot be reached or a task does not land.

## Reproducing it

```
git checkout 652e4d77b                 # the tip measured
docs/performance/page-family-measurements/measure.sh /tmp/page-family-measurements
git show 9191da18e^:docs/surface-measurements.json > /tmp/before.json
node docs/performance/page-family-measurements/aggregate.mjs /tmp/page-family-measurements /tmp/before.json
node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off
```

`figures.json` here holds the 108 cells with their before figures, the medians, the spread of the three passes and the tool's error where it gave one; `walks.json` holds each walk's result and its annotations. Compare a later run only on a machine with these conditions.

## The sequence view after the Find card folds (2026-12-11)

`route:library-sequence`, `/library/?sequence=the-sky&group=sequence`, measured twice on the same machine and conditions as above (a cloud container, Node 22.23.5, Playwright 1.64.0, headless Chromium 158, service worker blocked, no throttling, nothing else running): `v4` at `16bf22aa`, and the same tree with the Find card folded (its button the design system's link-button component) behind its heading while a sequence is open (`node tools/surface-measure.mjs --only 'route:library-sequence#sequence ' --print`, three passes each; the three passes agree exactly on every field). Positions are document y in pixels, from the top of the page.

| Cell | Page, viewport heights | Title | Progress line | First step link | Tab presses to the first step |
| --- | --- | --- | --- | --- | --- |
| 1366 x 800 en | 3.3 → 3.1 | 552 → 401 | 652 → 501 | 687 → 536 | 20 → 13 |
| 1366 x 800 es | 3.4 → 3.2 | 552 → 401 | 652 → 501 | 687 → 536 | 20 → 13 |
| 375 x 812 en | 5.6 → 5.2 | 804 → 479 | 990 → 665 | 1,025 → 701 | 14 → 7 |
| 375 x 812 es | 5.6 → 5.2 | 804 → 479 | 990 → 665 | 1,025 → 701 | 14 → 7 |

The Find card is 54 px high folded at 1366 and 70 px at 375 (197 px and 386 px before). The title and the progress line are wholly inside the first screen in all four cells; the first step link starts inside it (264 of its 485 px at 1366, 111 of its 431 px at 375) and ends at 1,021 and 1,132 px, so it is not wholly inside; a scroll of 221 and 320 px brings it wholly on screen. The tool's `scroll_viewports` for this cell reads 4 and 6 after (4 and 1 before) and is not comparable: it scrolls whole viewports and stops only when the link is wholly on screen, so a card that starts inside the first screen and ends below it is scrolled past. The words on the page fall by 85 to 86 (the folded card's labels are not drawn). Walks and checks are in the pull request and in register row D-R4-412S-03.
