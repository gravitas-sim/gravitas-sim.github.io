# The generated teaching pages: a browser sweep, and Find and the adopter's guide

> **Status: measured on 2026-12-11, on the tip of `v4` (`d896a1494`).** `tests/adoptionPages.test.js` reads the 152 generated files as text. This page records what a browser meets on them: every one of the 146 investigation pages and 3 activity pages opened at both widths in both languages (596 cells), axe over the same 149 pages, and the measured first screens of the two pages whose composition is open, Find (`/teaching/find/`) and the adopter's guide (`/teaching/adopt/`). It changes no generated page, no threshold, ceiling, floor or tolerance.
>
> **Update, same day: Find and the guide are now built as D-R4-412T-01 to -09 record** (a native `details` for the filters, shut below 768 px; Start here before the contents row). The tables below are the figures before that change; the figures after are in the last section, 'After the change'.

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

## After the change: the filters' disclosure and the guide's order

The maintainer chose (decided by recommendation, 2026-12-11) Find's alternative C at 375 only, a native `details` that `js/teach/find.js` leaves shut below 768 px, opens from 768 px up and opens whenever the address carries a filter, with a summary that says how many filters are set; and the guide's alternative B, Start here first and the contents row after it, kept as a wrapped row of links; and to leave the long ledes as they are. Both pages are generated, so the change is in `tools/build-adoption-pages.mjs` (the disclosure's markup and its two style rules, which only Find carries, and the order of the guide's body) and `js/teach/find.js` (the open state and the summary's count); the 152 files were regenerated and no generated file was edited by hand.

**Conditions.** As above (Chromium 158.0.8127.88 on a 4-vCPU Linux container, Node 22.23.5, Playwright 1.64.0, service workers blocked, the static server, 1366 by 800 and 375 by 812, English and Spanish), on the branch's first commit (`10a62dc3e`, tree clean of anything but the files this section adds). `node tools/surface-measure.mjs --only 'page:teaching-find#' --print` and `--only 'page:teaching-adopt#' --print`, one run each, before and after on the same container: `surface-measure-after.json` holds the after rows, `surface-measure.json` the before (the before was measured again today on `origin/v4` and matched it to the pixel).

| Page, state | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- |
| Find: first found investigation, y px (Tab presses), before | 691 (21) | 691 (21) | 1,064 (15) | 1,097 (15) |
| Find: first found investigation, after | 745 (22) | 745 (22) | **696 (7)** | **729 (7)** |
| Find: page length (viewport heights), before / after | 9.6 / 9.7 | 9.6 / 9.7 | 10.6 / 10.1 | 11.3 / 10.8 |
| Find, filtered address: Tab presses to the first found investigation, before / after | 22 / 23 | 22 / 23 | 16 / 17 | 16 / 17 |
| Find, filtered address: Tab presses from Level to Clear, before / after | 9 / 9 | 9 / 9 | 9 / 9 | 9 / 9 |
| Guide: first link of the first step, y px (Tab presses), before | 724 (21) | 724 (21) | 1,280 (15) | 1,333 (15) |
| Guide: first link of the first step, after | **545 (12)** | **545 (12)** | **818 (6)** | **871 (6)** |
| Guide: first contents link, y px (Tab presses), before | 411 (12) | 411 (12) | 451 (6) | 479 (6) |
| Guide: first contents link, after | 978 (14) | 1,028 (14) | 1,772 (8) | 1,949 (8) |
| Guide: Tab presses to a section by its contents link (The first semester), before / after | 15 / 17 | 15 / 17 | 9 / 11 | 9 / 11 |
| Guide: page length, before / after | 6.1 / 6.1 | 6.6 / 6.6 | 12.9 / 12.9 | 14.2 / 14.2 |

What the figures say, and what they cost:

- **Find at 375: the first found investigation is on the first screen** (696 px and 729 px of 812), seven Tab presses where there were fifteen; the first screen holds the title, the lede, the section heading, the shut Filters line ("none set"), the count and the first rows. At 1366 the filters are open as before, and the summary line is one more Tab stop and 54 px: the first found investigation is at 745 px with 22 presses (it was 691 with 21), still on the first screen. A reader who wants a filter at 375 presses the summary once (Enter or Space) and finds all nine filters as they were; a shared address that carries a filter opens it.
- **The guide at 375: the first step's link is at 818 px (English) and 871 px (Spanish), 6 Tab presses**, 462 and 462 px higher than before but, honestly, still below the first screen of 812 px (6 px below in English). Start here's heading and the opening of its first step are on the first screen. At 1366 the first step's link is on the first screen at 545 px (it was at 724).
- **The cost the register recorded for B**: a reader who wants another section goes past the first section to the contents row, two Tab presses more at both widths (the two links of the first section stand before the row); the row's first link is at 978 px at 1366 (it was 411) and below the first screen at 375. The row is unchanged: a wrapped row of links, no disclosure.
- **The 26 px link rule, every padding and every heading are unchanged**; the disclosure's summary is 41 to 42 px tall and `details.ad-filters > summary` sets a 26 px minimum.

**The sweep and axe over the 149 pages, run again.** `sweep.mjs` (596 cells, 8 minutes, `began` 21:10 and `ended` 21:18 UTC) gives the same figure in every field of every cell as `sweep.json` (the two files differ only in their `measuredAt`): Start is wholly on the first screen on 146 of 146 pages at 1366 and on 141 and 135 of 146 at 375 (the 16 cells of D-R4-412-72, whose ledes are left as they are), the hand-out link is at the same px with 27 Tab presses at 1366 and 21 at 375 on the 120 pages that carry one, no page scrolls sideways, no script or console error, every contents link reaches a drawn heading. `axe-sweep.mjs` (596 runs, no rule off) reports 0 violations, byte for byte the same as `axe.json`. The generator changed only the two pages that are not in the sweep, so no investigation or activity page changed by a byte. **Find and the guide**, which the sweep leaves out, are run by `find-adopt-axe.mjs` (`find-adopt-axe.json`): 32 runs (Find shut, Find opened or shut by its summary, Find opened by the address, the guide; 1366, 1024 and 375 in English and Spanish on Midnight, and 1024 and 375 in English on Daylight), 0 violations, no sideways scroll, the disclosure shut at 375 and open from 768 px up in every run that did not open it by its summary, open when the address carries a filter, its summary 41 to 42 px tall.

**The walks** (`e2e/pageFamilyWalks.spec.js`, `walks-after.json`): the 20 teaching walks (five at each of the two widths in each language) pass, none loosened and none changed. The hand-out walk (find a page, open it, reach its hand-out) takes 22 and 27 Tab presses at 1366 and 7 and 21 at 375 (it was 21 and 27, and 15 and 21): the hand-out link itself is at the same place on the investigation page. The filtered view walk and the guide walk pass as they stood, and their figures are in the table above.

**Text.** A text diff of the main region of all 152 generated pages before and after, by block: the guide's 82 blocks are the same 82, in a different order; Find gains one block, "Filters" and "Filtros" (the summary's label); the 150 other pages are the same. No sentence is lost. The summary's count ("none set", "2 set", "ninguno activo", "2 activos") is written by the script at the time and is new text.

**Size** (`node tools/build-service-worker.mjs && node build.js`, then each tool, on this branch and on `origin/v4` in a second checkout on the same container): `npm run budget:routes` teach-find in the published sources 14.2 KB (its ceiling) to 15 KB, in the build 2.8 KB to 3.1 KB (its ceiling is 2.9 KB), every other route's line unchanged (58 of the 60 lines identical), two problems reported, both against the ceilings of that one route; `node tools/bundle-budget.mjs` initial download unchanged at 788.6 KB of 801.1, the whole-site gzip total 3,764,323 to 3,764,422 bytes (+99 B) against a limit of 3,676.1 KB it already stood at, reported OVER by 0.1 KB; `node tools/data-budget.mjs --check` first-visit precache gzip 5,891,158 to 5,891,494 bytes (+336 B) against a limit of 5,891,158, reported over (the mode is `exact`, so it reports and does not fail). No ceiling was changed.

**What was not run.** A phone, a screen reader, a fluent reader of Spanish (the four words of the summary's count and the label "Filtros" are new Spanish text, written here and not read by one), observed students or instructors, Firefox and WebKit, a Mac or a GPU, 200 percent zoom and text spacing, forced colours, the production build in a browser.
