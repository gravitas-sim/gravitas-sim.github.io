# Reference pages: what the first build cost at phone width, and what the repair measured

> **Status: measured on 2026-12-11. The tip is `v4` at `d896a149`; the repair is this branch (`1ecca0b` and `00f5565`).** This page records the keyboard cost and the length of the validation page and the glossary before the reference-page redesign (`98bbc6de`, the commit before the redesign), on the tip, and with the repair, each measured the same way on one machine; the alternatives that were measured and not built; what the walks and the measurement tool found about themselves; and what was not run. It moves no threshold, tolerance, count, ceiling or floor, and changes no check and no statement of what the validation page does not establish.

## What was asked

The fourth continuation checkpoint (D-R4-412-01) found, from the reference pages' own register row (D-R4-495-01), that the first build of the family's direction (D-R4-DIRECTION-03) cost the keyboard more at 375 px than the page it replaced: "area 12 to 18, rerun 1 to 6, Roche limit 9 to 15", and that the validation page grew (52.9 to 60.8 viewport heights at 1366 and 92.7 to 99.7 at 375, on the page-measurement tool). R-IV-11 of D-R4-412-02 asks for these "brought back to their before figures or recorded", and for `page:manual` to be recorded DEFERRED as D-R4-495-03 says. The task is a repair: a template that fails its measurement is repaired or reverted in the same pull request.

## Conditions

**Machine.** A cloud container: 4 vCPUs (Intel Xeon at 2.10 GHz), 15 GiB, Linux 6.18, Node 22.23.5 (CI's major), Playwright 1.64.0, headless Chromium 158.0.8127.88 (build 1243 linked at the 1248 path the pinned Playwright asks for, so not the pinned toolchain's own build), software rendering, no GPU. Not a Mac, not a phone, no throttling. The same build and Node as `docs/performance/page-family-measurements.md`.

**Trees.** Three, each measured clean with the same tools: *before* is `98bbc6de`, the commit before the redesign (the pages of `tools/reference-page-facts.mjs`'s own "before" record), measured with the tip's tool and ledger copied in; *tip* is `d896a149`; *repair* is this branch with the commits that change the pages and the tool.

**Measurements.** (1) `node tools/reference-page-facts.mjs --print`: the input events from the top of a page to five find tasks, at 1366 by 800 and 375 by 812, in English and Spanish, service worker blocked, one pass (the count is a count of key presses and does not vary between passes; the committed record was one pass too). (2) `docs/performance/reference-page-costs/measure.sh`: `node tools/surface-measure.mjs --only 'page:validation#page '` and the glossary's, three passes in order, nothing written to `docs/surface-measurements.json`; the median is the figure and the spread of the three passes is in `figures.json` (0 on every cell that follows unless stated). (3) The walks of `e2e/pageFamilyWalks.spec.js`: `node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off`, two workers; the tip's walks are the committed `docs/performance/page-family-measurements/walks.json`, the before's were run on the before tree, the repair's on this branch. Nothing else ran in a browser during a measurement.

## What was found first

The register's figures came from `tools/reference-page-facts.mjs` as committed. Reading its routes against the pages showed three things the figures depended on that were the tool's, and a fourth that was the page's:

1. **A summary that is not drawn was counted as a Tab stop.** At 1366 the phone's copy of the area list (a closed disclosure, hidden at wide width) has a summary with no Tab stop; the tool took the summary's position as -1 and counted the link inside it from there, which comes to 5. So the register's "area 17 to 5 at 1366" is not a figure: the reader at 1366 reaches the area through the open two-column list, 22 Tab presses and one Enter on the tip (the walk records 23).
2. **A disclosure that the pointer walk had opened was left open for the keyboard walk.** At 375 the area link then cost the Tab presses to the link and no Enter to open the disclosure, one fewer than a reader presses (the walk records 17 Tab presses and 2 Enter presses at 375 for the same route, where the register's 18 is Tab presses 17 and one Enter).
3. **Enter on a link that leads to a place moves the Tab order to that place.** The tool counted only Tab from the top to the link that lands nearest the target. A reader of a card of tasks presses Tab to a task link, Enter, and Tab on from where the link lands, which can cost less than Tab from the top to the link itself. The tool now takes the cheaper route; it counts the header's stops as before (the skip link is not a route, because it would take the header out of every figure), and on the before page it gives the committed before figures to the digit (17, 17, 0, 15 and 21 at 1366; 12, 11, 1, 9 and 16 at 375).

4. **The glossary's task card showed its own markup as text and had no link.** `tools/glossary.mjs` wrote each task through `both`, which escapes `<`, `>` and `&`, so the card on the tip reads `<strong>Look up a word of the science.</strong> Pick its <a href="#terms-contents">topic</a>; ...` as visible text, in both languages and at both widths, and has no link to follow (the page's tests pinned the contents list, not the card). So the register's "the task card adds three tab stops ahead of the list" holds for the validation page; the glossary's card added none, and its Roche-limit cost at 375 rose for another reason: the contents' five section links and a closed disclosure's summary, all new, stand ahead of the topics. Making the three tasks links, as the direction says they are, would add three more stops to the glossary: that is the `prototypeGlossaryLinksOnly` row below.

## Figures

### Keyboard: the five find tasks of `tools/reference-page-facts.mjs`

Input events from the top of the page to the target, English; Spanish only where it differs, in brackets. The tool is the corrected one on all three trees (see above), so the columns compare like with like. "Before" is the page before the redesign (`98bbc6de`).

| Task | before 1366 | before 375 | tip 1366 | tip 375 | repair 1366 | repair 375 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| area "Eccentric Kepler orbit" | 17 | 12 | 17 | 13 | 17 | 11 |
| "What this does not establish" | 17 | 11 | 14 | 8 | 14 | 8 |
| the control that reruns the checks | 0 | 1 | 0 | 6 | 0 | 0 |
| glossary entry "Roche limit" | 15 | 9 (es 10) | 17 | 11 (es 12) | 15 | 9 (es 10) |
| "Words we no longer use" | 21 | 16 | 15 | 9 | 19 | 13 |

At both widths the repair is at or below the before page on all five tasks. The glossary entry "Roche limit" is equal to the digit, 15 and 9 (10 in Spanish, as before). "Words we no longer use" is 19 and 13, below the before page's 21 and 16 and above the tip's 15 and 9, because the seven topics now stand ahead of that task's link.

As the committed tool reads them (the figures of D-R4-495-01 and D-R4-412-01): the tip at 375 is area 18, rerun 6 and Roche limit 15; the repair is area 10, rerun 0 and Roche limit 9. The same tool reads the area at 1366 as 5 on both (finding 1 above), which is not a figure. These are in `facts.json` as `repairReadByTheToolAsCommitted`; the tip's are the committed `docs/reference-page-facts.json`.

### Keyboard: the walks of `e2e/pageFamilyWalks.spec.js`

Tab, Enter and PageDown presses of the walk, which presses Tab from the top to the link that lands nearest the target (opening a closed disclosure that holds it), and so does not use a link at the top as a jump. English; Spanish only where it differs.

| Walk (Tab, Enter and PageDown presses) | before 1366 | before 375 | tip 1366 | tip 375 | repair 1366 | repair 375 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| find the area Eccentric Kepler orbit | 17 | 12 | 23 | 19 | 22 | 11 |
| find what it does not establish | 17 | 11 | 14 | 8 | 14 | 8 |
| reach the control that reruns the checks | 12 | 6 | 14 | 8 | 11 | 5 |
| find the entry Roche limit | 15 | 10 | 20 | 17 | 15 | 10 |
| find the words no longer used | 21 | 16 | 15 | 9 | 19 | 13 |

At 375 the repair is at or below the before page on every walk. At 1366 the area is 22 on this route against 17 before: the walk's route passes the card's links, the "one file" link and the contents' four section links on the way to the list. The route a reader of the card takes is the one of the new walk, "the area list in the card reaches an area": Tab to the card's link to the list, Enter, Tab on from where it lands, Enter. It is 15 Tab presses and two Enter presses at 1366 (17, the before figure) and 9 and two at 375 (11).

### The page-measurement tool (`node tools/surface-measure.mjs`), three passes, spread 0

| Validation page | 1366 en | 1366 es | 375 en | 375 es |
| --- | ---: | ---: | ---: | ---: |
| before: length, viewport heights | 59.5 | 59.6 | 99.2 | 99.4 |
| before: Tab presses to Run all checks | 12 | 12 | 6 | 6 |
| before: where it is, px (scrolls of one viewport) | 655 (0) | 680 (0) | 1085 (1) | 1085 (1) |
| tip: length, viewport heights | 60.8 | 60.9 | 99.7 | 100.0 |
| tip: Tab presses to Run all checks | 14 | 14 | 8 | 8 |
| tip: where it is, px (scrolls of one viewport) | 575 (0) | 628 (0) | 907 (1) | 977 (1) |
| repair: length, viewport heights | 60.7 | 60.9 | 99.4 | 99.7 |
| repair: Tab presses to Run all checks | 11 | 11 | 5 | 5 |
| repair: where it is, px (scrolls of one viewport) | 454 (0) | 482 (0) | 572 (0) | 597 (0) |

| Glossary | 1366 en | 1366 es | 375 en | 375 es |
| --- | ---: | ---: | ---: | ---: |
| before: length, viewport heights | 16.7 | 17.6 | 21.3 | 22.5 |
| tip: length, viewport heights | 17.5 | 18.4 | 22.4 | 23.7 |
| repair: length, viewport heights | 17.5 | 18.3 | 22.4 | 23.7 |

The validation row's primary action is `#valRunBtn`. On the repair it is 5 Tab presses from the top at 375 (before 6, tip 8) and 11 at 1366 (before 12, tip 14), and at 375 it is inside the first screen (572 px of 812) where on the tip it was 907 and on the before page 1,085.

### Page length

The checkpoint quotes the validation page as 52.9 to 60.8 viewport heights at 1366 and 92.7 to 99.7 at 375 "on the tip's measurement". That "before" is the committed record (`docs/surface-measurements.json`, measured at `bdd6a1af` on 2026-11-14), when `validation/data.json` held 442 checks in 48 areas. By `98bbc6de`, the commit before the redesign, the file held 517 checks in 49 areas (generated 2026-12-09), and the page that was there then measures 59.5 and 99.2. So of the 7.9 and 7.0 viewport heights, **6.6 and 6.5 are 75 more checks and one more area**, and 1.3 and 0.5 are the first build of the card and the contents. The length of the checks cannot come back without removing checks, which no one may do here.

The repair returns 0.3 at 375 (99.7 to 99.4; Spanish 100.0 to 99.7) and 0.1 at 1366 (60.8 to 60.7; Spanish 60.9, the same): the run section's own block (a heading, a bordered box and a button row) is folded into the card, and the contents' disclosure at 375 is now the card's second task. What is left, 1.2 viewport heights at 1366 and 0.2 at 375 over the page before the redesign, is the opening the direction asks for: the card and, at 1366, the two-column list of 49 areas. It is recorded here and not repaired: the direction fixes two columns from 768 px, and a third would have been a composition choice.

The glossary is not repaired for length: 16.7 to 17.5 at 1366 and 21.3 to 22.4 at 375 (Spanish 17.6 to 18.3 and 22.5 to 23.7), the same as the tip. The page now has a line naming what it holds, a card of three tasks that holds its seven topics, and a contents list, none of which the page before the redesign had. That is 0.8 and 1.1 viewport heights of opening, recorded as the direction's price.


## What the repair is

**The validation page** (`validation/index.html`, `js/validationPage.js`, `css/page.css`). The opening card's three tasks keep their order and their bold lead. The first is now the control: the run button, with the note that was in the "Run it yourself" section (the same sentence, kept in `#valRunNote`), the progress bar and the result line (`#valRunBar`, `#valRunResult`), inside `#run`; the section and its heading are gone, because its job is the card's first task. The second is, from 768 px, the link to the open two-column list of areas in the contents as before, and at 375 the closed disclosure of the 49 areas itself (`#areas-card`), written by `paintAreaToc` from the same grouping as the tables and the wide list (`groupChecks`). The third is the link to what the page does not establish. A phone's first stops after the header are therefore the run, the area list and the limits. The pass count and date line stays under the tasks, read from the results. The disclosure in the card does not carry the shared contents rule (`.doc-toc-narrow`), whose summary is a flex row that drops the browser's marker and leaves the area list on the tip looking like a heading; it keeps the browser's marker, and the page's own rules (`.val-find-narrow`) are two.

**The glossary** (`tools/glossary.mjs`, then `node tools/glossary.mjs --write`; never by hand). The three tasks are written with their markup (`bothHtml`), so they are bold leads and links, in both languages. The first task holds the seven topics, open, as its choices (`ul#terms-contents.gl-topics.gl-pick`, the existing compact list), so a phone's first stops after the header are the topics. The contents are the five sections. The glossary's contents no longer carry a disclosure: seven short choices are the task, not a long list, and the direction's own example of a list that stays open is five.

**Tests and walks.** `tests/referencePagesContents.test.js` pins the new composition (the three tasks, the control in the first, the list in the second, the topics in the first of the glossary, no markup shown as text, the Spanish half carrying the same links) and keeps every id and every anchor pin; `e2e/pageFamilyWalks.spec.js` is unchanged for the 76 walks and gains three composition walks at each width in both languages (12 tests): the first stops of each page, and the area list in the card reaching an area. The two pages' recorded outlines (`tools/page-outlines.json`) changed as the diff shows: the validation page loses one heading and one region (the run section's), and the glossary loses the contents' sub-heading.

**What did not change.** No check, tolerance, count or statement of what is not established; no count typed into a page (the pass count and date are read from `validation/data.json`); the English-only area labels; every id and every `g-<slug>` anchor; the glossary only through its generator. One sentence was not carried over: the card's first task used to say "Run all checks in this tab; it takes about ten seconds and sends nothing anywhere", which the note beside the button already says.

## Alternatives measured and not built

Each was built as a scratch copy of the tip with the one change and measured with the same tool (`facts.json`, `prototypeValidationReorder` and `prototypeGlossaryLinksOnly`), not shipped and not made to pass any suite. Keyboard events, English; Spanish where it differs.

| Task | tip 1366 | tip 375 | protoV 1366 | protoV 375 | protoG 1366 | protoG 375 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| area "Eccentric Kepler orbit" | 17 | 13 | 18 | 14 | 17 | 13 |
| "What this does not establish" | 14 | 8 | 15 | 9 | 14 | 8 |
| the control that reruns the checks | 0 | 6 | 0 | 0 | 0 | 6 |
| glossary entry "Roche limit" | 17 | 11 (es 12) | 17 | 11 (es 12) | 17 | 12 (es 13) |
| "Words we no longer use" | 15 | 9 | 15 | 9 | 13 | 7 |

- **Keep every task a link and only reorder** (the validation page with the run section above the card and the area list first in the contents; the glossary with the card's links made real and nothing else): the rerun returns to 0, but the area at 375 is 14 and at 1366 is 18, and the glossary's Roche limit at 375 is 12 (13 in Spanish). The card's three links and the contents' links stand ahead of what a reader came for; reordering moves them and does not remove them.
- **Put the control and the lists in the card** (built): every figure at or under the before page at 375, and the glossary's Roche limit equal to it; the validation page's length 0.2 shorter at 375 than the tip.
- **Revert the redesign of the two pages**: every figure is the before page's by definition, and the pointer figures of D-R4-495-01 (area 3 to 2 and retired words 6 to 1 at 1366), the pass count line and the contents go with it. Not built.

My recommendation is the second, which is what the branch holds: it keeps what the direction asks for (a purpose line, a task card, a contents list, a closed disclosure for the long list at 375) and puts the card's tasks where the reader's hands are. The one decision in it that the maintainer may want to take differently is that seven topics are open in the glossary's card where a list of that length could have been a disclosure: as a disclosure it would add the summary's Tab and its Enter to a route that is equal to the before page's now (arithmetic from the route, not built or measured).

## Size, and what else was run

Built from the sources on this machine (`node tools/build-service-worker.mjs && node build.js`), with the tip and the repair each built in the same directory, because chunk names are content hashes of the build and a build in another directory reads about 100 B gzipped differently (the tip built elsewhere reads 3,764,289 B of deferred JavaScript; built here it reads 3,764,422 B, which the committed ceiling of 3676.1 KB reports as over; the ceilings are CI's to set and none was changed here).

- **Route budgets** (`npm run budget:routes`): every route within its ceiling; the table is identical to the tip's. Neither page is a route of that table.
- **Initial download** (`node tools/bundle-budget.mjs`): 807,509 bytes, 788.6 KB of 801.1 KB, unchanged.
- **Deferred JavaScript**: 3,764,422 B gzipped on both trees built here, so the repair adds none; `js/validationPage.js` is a page script, not a chunk (as source 7,335 B gzipped on the tip, 7,349 B on the repair).
- **First visit and idle** (`node tools/data-budget.mjs --check`): first-visit gzip 5,890,533 B on the tip (exactly at its ceiling) and 5,890,533 B on the repair, so none added and none over; idle 1,761,302 B, unchanged. The files, gzipped: `css/page.css` +24 B (17,307 to 17,331), `js/validationPage.js` +14, `glossary/index.html` -115 and `validation/index.html` -54. The first build of this branch read 94 B over (the area disclosure carried the contents' rules and a chevron of its own); it was brought back under by letting the disclosure keep the browser's marker and drop its own rules, which `tests/offlineTiers.test.js` and `tests/budgetPolicy.test.js` had flagged. Nothing was raised or lowered.
- **Regenerated**: `sw-manifest.js` (`node tools/build-service-worker.mjs`; 1,416 files, as on the tip), the precache block of `OFFLINE_AND_LOW_END.md` (`npm run docs:sync`; unchanged from the tip, the stylesheets still 520 KB), the test counts in `README.md` and `manual/facts.tex` (`--groups=tests`: Jest 25,408 to 25,410 and end-to-end 4,880 to 4,892; the production build's group was not run, so no deferred or idle figure in the documents moved), `tools/i18n-freshness/page-es.json` (`node tools/i18n-freshness.mjs --write`: 6 stamped, 7 removed, all hashes), `docs/surface-ledger.md` (`npm run surface-ledger`), the pages' shell and policy stamps (`node tools/shell.mjs --write` and `node tools/csp.mjs --write`: no other page changed; `tests/shell.test.js` and `tests/csp.test.js` pass). The two pages' entries of `tools/page-outlines.json` were edited by hand to what the outline test reads, not regenerated whole, because that regeneration would also rewrite `lesson.finish`, whose outline test fails on the tip as well (`3 4+` recorded, `3 4` read), a failure that is not this branch's.
- **Instructor closure**: none of the files this branch changes is read by `tools/build-instructor-materials.js` or the instructor digest audit, so the instructor bundle needs no rebuild.
- **Run and green**: `tests/referencePagesContents.test.js`, `tests/shell.test.js`, `tests/csp.test.js`, `tests/i18nFreshness.test.js`, `tests/glossaryTerms.test.js`, `tests/terminology.test.js`, `tests/a11yNet.test.js`, `tests/modelPageNavigation.test.js`, `tests/navigationChecks.test.js`, `tests/explainers.test.js`, `tests/localization2.test.js`, `tests/noveltyBadges.test.js`; `e2e/pageFamilyWalks.spec.js` 88 of 88; `e2e/accessibility.spec.js` axe for the glossary and the validation report, 16 of 16 (English and Spanish, four themes, at the spec's own window), and axe with the WCAG 2.2 AA tags at 375 by 812 on both pages in both languages in the midnight theme, the validation page with the area disclosure open, no violation (a one-off script, not a gate); `e2e/a11ySweepII.spec.js` for the two pages (outline, reduced motion, reflow at 320 px, forced colours, target size), the empty-state, failed-worker and glossary specs.

## What was not run

Nothing here is a person, a phone, a screen reader or a fluent reader of Spanish. NOT RUN: a real phone or any device other than Chromium's emulation of a touch viewport; a screen reader; a fluent Spanish reader (the Spanish text of the cards is the catalog's wording of the English, read by the walks only as far as language and structure go); observed students or instructors; the walks at 200 percent zoom and with text spacing (the reflow sweep at 320 px, the forced-colours sweep and the target-size sweep were run, see below); a Mac or a GPU; Firefox and WebKit; the production build's browser smoke; the instructor bundle build (no passphrase was handled; none of the files changed is an instructor-closure source); the page `manual` (no measured state: its page is the browser's PDF viewer, and no LaTeX engine is installed here).

## Reproducing it

```
git checkout d896a149                  # the tip measured
docs/performance/reference-page-costs/measure.sh /tmp/reference-page-costs-tip
node tools/reference-page-facts.mjs --print
git checkout fix/reference-pages-costs # the repair
docs/performance/reference-page-costs/measure.sh /tmp/reference-page-costs-repair
node docs/performance/reference-page-costs/aggregate.mjs before=<dir> tip=<dir> repair=<dir> > figures.json
node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off
```

`figures.json` here holds each cell with its median and the spread of the three passes; `facts.json` the five find tasks of each tree; `walks.json` the reference walks of each tree. Compare a later run only on a machine with these conditions.
