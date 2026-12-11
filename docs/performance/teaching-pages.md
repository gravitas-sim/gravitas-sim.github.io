# The generated teaching pages: a browser sweep, and Find and the adopter's guide

> **Status: measured on 2026-12-11, on the tip of `v4` (`d896a1494`).** `tests/adoptionPages.test.js` reads the 152 generated files as text. This page records what a browser meets on them: every one of the 146 investigation pages and 3 activity pages opened at both widths in both languages (596 cells), axe over the same 149 pages, and the measured first screens of the two pages whose composition is open, Find (`/teaching/find/`) and the adopter's guide (`/teaching/adopt/`). It changes no generated page, no threshold, ceiling, floor or tolerance.

## Conditions

**Machine.** A cloud container: 4 vCPUs, Linux 6.18, Node 22.23.5 (CI's major), Playwright 1.64.0, headless Chromium 158.0.8127.88 (build 1243 linked at the 1248 path the pinned Playwright asks for, so not the pinned toolchain's own build), software rendering, no GPU. Not a Mac, not a phone, no throttling.

**Tree.** `v4` at `d896a1494`, clean. Service workers blocked; `tools/static-server.mjs` (no compression, no caching); a context for each page and cell; the first-visit dialogs seeded away. 1366 by 800 and 375 by 812 (an emulated touch device), English and Spanish; axe also at 1024 by 768 (the width the generator's 26 px link rule is held at) and on the Daylight theme.

**Tools.** All in `docs/performance/teaching-pages/`: `sweep.mjs` (the 596 cells, `sweep.json`), `axe-sweep.mjs` (596 axe runs, `axe.json`), `aggregate.mjs` (`summary.json`), `alternatives.mjs` (the alternatives below, `alternatives.json`, captures in `spike/teaching-find-adopt/`), `surface-measure.json` (`node tools/surface-measure.mjs --only '<row>#' --print` for the five rows, one run each), `walks.json` (the annotations of the new walks).

## The 149 pages

| Family, width, language | Pages | Start wholly on the first screen | Start bottom edge (px) min / median / max | Tab presses to Start | Hand-out pages | Hand-out top (px) | Tab presses to it | Page length (viewport heights) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| investigation, 1366, en | 146 | 146 | 327 / 439 / 580 | 13 | 120 | 1,149 / 1,211 / 1,369 | 27 | 1.0 / 5.8 / 8.7 |
| investigation, 1366, es | 146 | 146 | 327 / 439 / 580 | 13 | 120 | 1,234 / 1,314 / 1,478 | 27 | 1.0 / 6.0 / 8.9 |
| investigation, 375, en | 146 | **141** | 350 / 578 / 913 | 7 | 120 | 1,886 / 2,053 / 2,390 | 21 | 1.2 / 8.8 / 13.3 |
| investigation, 375, es | 146 | **135** | 350 / 606 / 969 | 7 | 120 | 1,981 / 2,157 / 2,516 | 21 | 1.3 / 9.4 / 14.1 |
| activity, 1366, en | 3 | 3 | 546 / 574 / 574 | 14 | 0 | n/a | n/a | 1.5 / 1.5 / 1.8 |
| activity, 1366, es | 3 | 3 | 574 | 14 | 0 | n/a | n/a | 1.6 / 1.6 / 1.8 |
| activity, 375, en | 3 | 3 | 633 / 638 / 666 | 8 | 0 | n/a | n/a | 2.1 / 2.1 / 2.3 |
| activity, 375, es | 3 | 3 | 638 / 638 / 666 | 8 | 0 | n/a | n/a | 2.2 / 2.2 / 2.4 |

"Start" is the first `a.ui-button` of the main region (Open it; on an activity page the first format's Open it). The hand-out is "Make an activity from it"; 120 investigation pages carry one, the 22 guided investigations of the Observatory, the 3-D lab and the mission lab carry a Hand it out section without that button, and the 4 pages that point to a moved investigation have a single section. Tab presses are counted from the top of the page, so they are the same on every page of a family.

What the sweep found:

- **Start misses the first screen of a phone on 16 of 584 investigation cells**: 5 pages in English and 11 in Spanish (11 distinct pages; the five of English are among the eleven). The bottom edge of Start is 824 to 969 px of 812, and its top edge is also below the first screen on 10 of the 16. The cause is the lede, which is the Library entry's summary: on `weighing-the-stars-for-real` in Spanish it is 641 px tall at 375. The composition did not set this; it is stated here because the ledger's earlier figure was for the sampled pages. The list is `startNotWhollyInFirstScreen` in `summary.json`. It is put to the maintainer in D-R4-412-72.
- **No page scrolls sideways**, every one of the 146 contents rows' links reaches a drawn heading, no id repeats, every page has one `h1` and the language asked for, the picture is drawn at 1366 on the 120 pages that have one and loaded on all of them (it is not drawn at 375), and there is no script error, console error or failed request on any cell.
- **axe: 0 violations on 596 runs** over the 149 pages (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa and best-practice, no rule off; 1024 English Midnight, 1024 Spanish Midnight, 1024 English Daylight, 375 English Midnight), so the target-size rule at 1024 holds on every page and the generator's 26 px link rule is unchanged. Links that stand in a list row (the ready-made cuts, the related investigations, the citations) are 16 to 20 px tall boxes in rows 35 px or more apart; the sweep lists them as `links_under_26` and axe passes them.
- **Two things seen and not changed.** Every page carries the shell's breadcrumb and the page's own, so "Teach" is a link twice before the title and a Tab stop twice (on the guide the page's own crumb is "Teach" alone); and the table of Find sits in a scroll wrapper that is a Tab stop 6,769 px tall at 1366, where the table does not scroll sideways. Neither is a composition choice made here: the first would change the generated pages' crumb and the second the table frame shared with the other document tables.

## Find and the adopter's guide

The rows were open because nothing had been measured. D-R4-490-01 records that Find keeps its filters before the table and that the guide keeps its contents list, so both are as they were composed. The figures (`surface-measure.json`; the walks pass in both languages at both widths, `walks.json`):

| Page, state | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- |
| Find: first found investigation, y px (Tab presses) | 691 (21) | 691 (21) | 1,064 (15), one scroll | 1,097 (15), one scroll |
| Find: page length | 9.6 | 9.6 | 10.6 | 11.3 |
| Find, filtered address (`?level=intro&chapter=3`): first found investigation (Tab presses) | 691 (22) | 691 (22) | 1,064 (16) | 1,097 (16) |
| Find, filtered address: page length | 2.4 | 2.4 | 3.1 | 3.3 |
| Guide: first contents link, y px (Tab presses) | 411 (12) | 411 (12) | 451 (6) | 479 (6) |
| Guide: first link of the first step, y px (Tab presses) | 724 (21) | 724 (21) | 1,280 (15) | 1,333 (15) |
| Guide: page length | 6.1 | 6.6 | 12.9 | 14.2 |

At 375 neither page shows its first real action on the first screen. The alternatives, laid over the page in the browser and measured the same way (`alternatives.json`; English; Spanish is within 55 px):

| Page | Alternative | 1366: y px (Tab presses) | 375: y px (Tab presses) |
| --- | --- | --- | --- |
| Find | A, as built: nine filters, then the table | 691 (21) | 1,064 (15) |
| Find | B: Level, Time, Subject and Textbook chapter in the row, the other five in a shut More filters | 615 (17) | 879 (11) |
| Find | C: all nine behind one shut Filters disclosure | 603 (13) | **719 (7)** |
| Guide | A, as built: the contents row, then Start here | 724 (21) | 1,280 (15) |
| Guide | B: Start here, then the contents row | 545 (12) | 818 (6) |
| Guide | C: the contents row as a shut disclosure, then Start here | 621 (13) | 886 (7) |

Neither choice is built. The recorded direction for the family keeps both compositions, and each alternative is a composition `DESIGN_SYSTEM.md` does not record; the rows stay DEFERRED with redesign FOUNDATIONS ONLY, and the recommendations are in D-R4-412-70 and D-R4-412-71. The route row `route:teaching-find-filters` is closed REVIEWED CLEAR on the walk and the filtered state above.

## What the new walks do

`e2e/pageFamilyWalks.spec.js` gains three walks (12 tests; 88 in all, every one passing, none loosened): a shared filtered view of the finder (the address sets two filters, the count and every row agree with them, the filters stand before the table, a change by keyboard moves the address and Clear empties it and returns focus to Level; 9 Tab presses from Level to Clear); the guide (a section by its contents link, 15 Tab presses at 1366 and 9 at 375 to The first semester, then the first step's link to the Teach quick start, 21 and 15); and an investigation page and an activity page (Open it 13 and 7, Preview 14 and 8, Instructor materials by the contents row 16 and 10, the first format of an activity 14 and 8, Enter opens the lesson panel).

## What was not run

A phone, a screen reader, a fluent reader of Spanish, observed students or instructors; Firefox and WebKit; a Mac or a GPU; 200 percent zoom and text spacing on these pages; forced colours on the 149 pages (the outline sweep covers one page of each family); the production build. The Spanish text is the catalog's and was read only as far as language and structure go.
