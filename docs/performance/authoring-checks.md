# The authoring tools: the checks line, measured

> **Status: measured and walked on 2026-12-11.** The checks line of the scenario studio, the investigation composer and the course-package builder (commit `c312c0f`) landed with its register row stating that nothing was measured. This page holds what was measured: the before and after figures of the five authoring pages, the input counts to reach each panel, the walks (keyboard, at 200 percent zoom, with text spacing), the author preview and the assignment builder, and the alternative the row did not capture (the docked strip). It moves no threshold, tolerance, ceiling or floor.

## What was asked

Ten surface-ledger rows are owned by the authoring prompt: `page:scenario-studio`, `page:composer`, `page:course-builder`, `page:course-packages`, `page:figure-builder`, `route:author`, `route:studio-open` and the three conflict dialogs. Each closes on a measurement and a walk. The direction of the family is recorded (`DESIGN_SYSTEM.md`, Workspace for doing: the line above the workspace, the aside ordered by tier), so the three builders close on it; where a row found something a choice would have to settle, the row says so.

## Conditions

**Machine.** A cloud container: 4 vCPUs (Intel Xeon at 2.30 GHz), 15 GiB, Linux 6.18, Node 22.23.5, Playwright 1.64.0, headless Chromium 158.0.8127.88 (build 1243 linked at the 1248 path the pinned Playwright asks for), software rendering and no GPU. Not a Mac, not a phone, no throttling.

**Trees.** *Before* is `c312c0f^` (the parent of the commit that added the line and ordered the asides), in a worktree, measured with the same tools as the tree after. *After* is this branch, on `v4` at `d896a1494`.

**Page measurement.** `node tools/surface-measure.mjs --only '<row>#<state> ' --print`, one run per row and state (`measure.sh` here), 1366 by 800 and 375 by 812, English and Spanish, default theme, service worker blocked, no compression, unthrottled, local; three passes, and for all 32 cells the length, Tab presses, position, scrolls and words are identical in the three passes (spread 0). The one-minute load was 2.6 at the start of the first pass (a browser suite had just ended) and between 1.1 and 2.5 during the others; the browser is the load. `docs/surface-measurements.json` is not written.

**Input counts.** `inputs.mjs` here: for each panel of each builder's aside, from a fresh load of the page (the browser remembers where focus last was, so every count starts from a new load), the PageDown presses until the heading is wholly in the window and the Tab presses until focus is on a control inside the panel, at 1366 by 800, 800 by 900 (the aside is stacked under the workspace below 901 px) and 375 by 812, in both languages. `inputs-before.json` and `inputs-after.json` hold every figure.

**Walks.** `node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off`, two workers, sources served by the suite's own server. `walks.json` holds each authoring walk with its Tab presses and notes.

## What the line costs (surface-measure, before → after)

Page length in viewport heights; Tab presses to the page's primary action; that control's position in pixels. On a phone the three builders are read-only and the named control is not drawn (`not rendered`, the tool's own error), so a state of its own, `checks-line`, now measures the line's link at both widths.

| Row | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- |
| `page:scenario-studio` length | 4.6 → 4.7 | 4.8 → 4.8 | 2.4 → 2.4 | 2.5 → 2.6 |
| tabs to Add a body | 71 → 72 | 71 → 72 | not rendered | not rendered |
| Add a body, px | 2,782 → 2,818 | 2,901 → 2,937 | | |
| `page:composer` length | 4.3 → 4.3 | 4.4 → 4.4 | 4.3 → 4.3 | 4.5 → 4.5 |
| tabs to Start a new investigation | 11 → 12 | 11 → 12 | not rendered | not rendered |
| Start a new investigation, px | 316 → 354 | 341 → 379 | | |
| `page:course-builder` length | 5.1 → 5.1 | 5.1 → 5.2 | 7.3 → 7.4 | 7.7 → 7.7 |
| tabs to Load the example course | 12 → 13 | 12 → 13 | not rendered | not rendered |
| Load the example course, px | 292 → 330 | 292 → 330 | | |
| `page:course-packages` | no difference in any cell (1.1 and 1.5 to 1.6 heights, 12 and 6 Tab presses, 432 and 642 px) | | | |
| `page:figure-builder` | no difference in any cell (2.6 and 3.9 to 4.0 heights, 19 and 13 Tab presses, 1,147 and 1,353 to 1,425 px) | | | |

The line is one text line high (22 px, 43 px on the studio at 375 where its sentence wraps) and sits under the title. The measured states of the line itself (`checks-line`, after only):

| State | 1366 en | 1366 es | 375 en | 375 es |
| --- | --- | --- | --- | --- |
| studio: Tab presses, position | 11, 250 px | 11, 250 px | 11, 380 px | 11, 429 px |
| composer: Tab presses, position | 11, 250 px | 11, 250 px | 11, 429 px | 11, 429 px |
| course builder: Tab presses, position | 11, 204 px | 11, 204 px | 5, 265 px | 5, 265 px |

In every one of the 18 cells of the input counts (three builders, three windows, two languages) the line is wholly in the first window, the 11th Tab press (5th on the course builder at 375, where the navigation is shorter) lands on it, and Enter leaves the Checks heading wholly in the window.

## What the line buys, and what the order of the asides costs (input counts)

Reading how the file's checks stand. Before the line the Checks panel was the first panel of the aside, which is beside the workspace from 901 px up and under it below that. At 1366 it is in the first window already (distance 17 px from the top of the aside, 0 PageDown), so the line repeats what is there; where the aside is stacked it is not:

| Window | Builder | PageDown presses to the Checks heading before | the line now |
| --- | --- | --- | --- |
| 800 by 900 | studio, composer | 4 | 0 (in the first window) |
| 800 by 900 | course builder | 5 | 0 |
| 375 by 812 | studio, composer, course builder | 1 | 0 |

The line costs one Tab press to every keyboard reader who goes past it (the studio's Add a body control goes from 71 to 72 presses from the top), and 22 px of page.

The ordering of the asides by tier (`c312c0f` also did this) moved panels. `D-R4-492-02` named its own reversal condition: a task that asks about a panel and now needs more events to reach it. It is met for some panels and not for others, in both directions, and the sums come out as follows. Sum of the PageDown presses to reach every panel in turn, English, before → after: composer 18 → 18 at 375 and 39 → 40 at 800; course builder 25 → 18 at 375 and 50 → 51 at 800; studio unchanged (its aside was not reordered). In Spanish the sums are 19 → 18, 27 → 20 (375) and 39 → 41, 50 → 51 (800). Panels reached in fewer presses than before: 1 to 2 of 8 in the composer and 2 of 8 in the course builder; panels needing more: 2 to 3 of 8 in the composer and 4 to 5 of 8 in the course builder. The two panels the tier table puts first after Checks, Preview and Changes, gained most: on the course builder's Preview the first control is 124 Tab presses away before and 71 after at 1366 (63 and 10 at 375), 7 PageDown presses before and 1 after at 375; Changes 7 and 2. The panels that moved down are Translation and Estimates in the composer, and Estimates (Time), Review (Pins and upgrades), Graph (What it depends on) and Links in the course builder, each one press further at 375 (the Links panel four to five).


**The scenario studio**, English; the aside's panels in the order they now stand. Distance is from the top of the aside in pixels. PageDown is the presses to bring the heading wholly into the window from a fresh load; Tab is the presses to the first control in the panel.

| Panel | Distance 1366 | PageDown 1366 | Tab 1366 | Distance 375 | PageDown 375 | Tab 375 |
| --- | --- | --- | --- | --- | --- | --- |
| Checks | 17 (in the first window) | 0 | 87 → 88 | 17 | 1 | 13 → 14 |
| Preview | 349 | 1 | 91 → 92 | 370 | 1 | 17 → 18 |
| Changes | 760 | 4 | no control | 735 | 2 | no control |

**The investigation composer**, English; the aside's panels in the order they now stand. Distance is from the top of the aside in pixels. PageDown is the presses to bring the heading wholly into the window from a fresh load; Tab is the presses to the first control in the panel.

| Panel | Distance 1366 | PageDown 1366 | Tab 1366 | Distance 375 | PageDown 375 | Tab 375 |
| --- | --- | --- | --- | --- | --- | --- |
| Checks | 17 (in the first window) | 0 | no control | 17 | 1 | no control |
| Preview | 561 → 164 (in the first window) | 1 → 0 | 67 → 68 | 561 → 164 | 2 → 1 | 15 → 16 |
| Changes | 2094 → 701 | not reached → 1 | no control | 2182 → 666 | 4 → 2 | no control |
| Translation | 443 → 819 | 1 → 4 | no control | 443 → 784 | 1 → 2 | no control |
| Estimates | 164 → 937 (was in the first window) | 0 → not reached | no control | 164 → 902 | 1 → 2 | no control |
| Publish | 1098 → 1216 | not reached | 70 → 71 | 1063 → 1181 | 2 → 3 | 18 → 19 |
| Kept from the original, not editable here | before the aside | - | - | before the aside | - | - |
| Answer key | 1415 → 1533 | not reached | no control | 1407 → 1525 | 3 | no control |
| Report evidence | 1906 → 2024 | not reached | 74 → 75 | 1984 → 2102 | 4 | 22 → 23 |

**The course-package builder**, English; the aside's panels in the order they now stand. Distance is from the top of the aside in pixels. PageDown is the presses to bring the heading wholly into the window from a fresh load; Tab is the presses to the first control in the panel.

| Panel | Distance 1366 | PageDown 1366 | Tab 1366 | Distance 375 | PageDown 375 | Tab 375 |
| --- | --- | --- | --- | --- | --- | --- |
| Checks | 17 (in the first window) | 0 | no control | 17 | 1 | no control |
| Preview | 3750 → 164 (in the first window) | not reached → 0 | 124 → 71 | 4206 → 164 | 7 → 1 | 63 → 10 |
| Changes | 4448 → 861 | not reached | no control | 4816 → 774 | 7 → 2 | no control |
| Translation | 646 → 979 | 1 → not reached | no control | 656 → 892 | 2 | no control |
| Time | 416 → 1097 | 1 → not reached | no control | 426 → 1010 | 1 → 2 | no control |
| Pins and upgrades | 164 → 1327 (was in the first window) | 0 → not reached | no control | 164 → 1240 | 1 → 2 | no control |
| What it depends on | 764 → 1580 | 5 → not reached | no control | 774 → 1503 | 2 → 3 | no control |
| Links | 2318 → 3133 | not reached | 70 → 73 | 2600 → 3329 | 4 → 5 | 9 → 12 |


`not reached` means no PageDown stop of the page put the heading wholly in the window (at 1366 the aside is a sticky column taller than the window; a panel low in it is reached by scrolling the page to its end or by moving focus into it). `no control` means the panel holds only text and a list. The figures are English; the Spanish sums are above and `inputs-after.json` holds the rest. The panel `Kept from the original, not editable here`, which the composer places before the aside, is not in the tables.

## The author preview, the assignment builder and the conflict dialogs

Captured in `docs/captures/authoring-checks/states/` at 1366 by 800 and 375 by 812, English and Spanish, Midnight and Daylight (the conflict dialogs in Midnight at 1366 only: a phone is read-only and is offered no file, so no conflict can arise there).

- **`?author=tides&step=3`** is walked by keyboard at both widths in both languages: Tab reaches the step box in 3 presses at 1366 and 4 at 375, a typed number and Enter move the lesson, and Next is 2 presses on. **At 1366 by 800 the authoring bar is squeezed to its top padding** (41 px of its 185): the bar is a flex item with the default shrink in a panel that is already more than full, so the badge, the step box and the facts are inside a band of 41 px that scrolls, and the step box is not in view until focus scrolls it there (the walk records `seen before any key: false` at 1366 and `true` at 375, by the element at the box's centre). It is 41 px at 1366 by 800, 1366 by 900 and 1024 by 768, 122 px at 1366 by 1000 and whole (186 px) at 1920 by 1080. At 375 the bar is whole. The same panel in the student view (`&view=student`) is clipped at its foot at 1366 by 800 on this step: the lesson's own footer buttons begin 18 px below the panel's bottom edge. That is the lesson panel's, not the row's. Alternatives measured by injecting a rule: the bar given `flex-shrink: 0` is whole (186 px) and pushes the rest of the panel down 145 px; the bar with its facts and findings hidden is 75 px. Recorded as a choice, not made (row `route:author`).
- **`?assign=tides`** (owned by `route:assign`, captured here because the earlier row listed it): the builder opens as a dialog; captured in both widths, languages and themes.
- **`?open=`** on each builder opens the draft named, and a name the browser does not hold opens the last draft, at both widths, in both languages (the walk makes the draft in a window wide enough to edit and opens it at the walk's width).
- **The conflict dialog** of each builder opens on Cancel (the choice that loses nothing), keeps focus out of the page behind it through five Tab presses, closes on Escape with the draft unchanged, and Shift+Tab then Enter on Keep both opens the file as `<id>-2` and keeps the draft.

## What the walks found

- **The line said pass while the checks were running** (found by the walks of `D-R4-412-41`). The page sets its summary to `Checking…` and writes the list of what it found and then the summary; the line took any non-empty summary without an error entry for a pass. Repaired in `js/authoring/checksLine.js`: the state is pending until a result is written (a summary written with no list since the last summary is a check under way, and a script that loads after the first check began reads the empty list). The walk now records every state the line takes with the summary it copied, from the first paint, and fails if the line says anything but pending while the summary reads `Checking` or is empty; on the code before the repair it fails on the composer and the course builder with `the line said pass while the summary read "Checking…"`, and on the repaired code it passes.
- **The line was below the first screen of a phone in Spanish.** Placed after the intro and the read-only note, it was at 853 px on the studio and 814 px on the composer in a window 812 px high (Spanish, 375); the tier table puts the check count at hand, on the screen at first sight. It is now directly under the title in the three pages (Tab order unchanged), at 380 to 429 px at 375 and 202 to 250 px at 1366. This is the place of the element inside the region above the workspace; the direction (a line above the workspace) is unchanged.
- **The scenario studio opens with its line failing** (`4 problem(s) to fix before the scenario can be saved.`), the page's own account of its starting state.
- **At 1366 the line repeats the Checks panel**, which is in the first window beside the workspace. Where it earns its place is below 901 px.
- **The authoring bar of the lesson preview is English** (the badge, the labels, the facts and the findings are written in English in both languages, and the checker's messages are English). It is a tool for the person writing the lesson; recorded, not changed.

## 200 percent zoom and text spacing

Run in headless Chromium, as walks of `e2e/pageFamilyWalks.spec.js` (18 tests): a 683 by 400 window (200 percent zoom of 1366 by 800) in both languages, and the four text-spacing properties of WCAG 1.4.12 (line height 1.5, letter spacing 0.12em, word spacing 0.16em, paragraph spacing 2em) set on every element at 1366 by 800 and at 375 by 812. On each of the three builders the page does not scroll sideways, the line is not clipped, Tab reaches the line in 11 presses (5 on the course builder at 375), the link is wholly in the window, and Enter leaves the Checks heading wholly in the window. All pass. This is emulation of zoom by a window size and of text spacing by an injected rule: not a browser's own zoom, not a user stylesheet.

## The docked strip (alternative B)

The row named a docked strip, pinned to the foot of the window, as the alternative and did not build or capture it. Captured here (`docs/captures/authoring-checks/B-docked-strip/`, drawn by injecting a style rule; no file of the site holds it) beside the line as built (`A-line/`) and the page before the line (`before/`), 1366 by 800 and 375 by 812, English and Spanish, Midnight and Daylight. Measured with `docked.mjs`: Tab through the page (95, 78 and 129 stops at 1366 for the studio, composer and course builder) and count the stops whose focused control is under the strip.

| Window | Variant | Studio | Composer | Course builder |
| --- | --- | --- | --- | --- |
| 1366 by 800 | line as built | 0 | 0 | 0 |
| | strip | 10 (5 wholly) | 8 (4 wholly) | 17 (7 wholly) |
| | strip with `scroll-padding-bottom` | 3 (3 wholly) | 3 (3 wholly) | 3 (3 wholly) |
| 683 by 400 (200 percent) | line as built | 0 | 0 | 0 |
| | strip | 7 (5 wholly) | 4 (3 wholly) | 16 (7 wholly) |
| | strip with `scroll-padding-bottom` | 4 (3 wholly) | 4 (3 wholly) | 4 (3 wholly) |
| 375 by 812 | line as built | 0 | 0 | 0 |
| | strip | 4 (1 wholly) | 1 (0) | 8 (1 wholly) |
| | strip with `scroll-padding-bottom` | 3 (0) | 0 | 1 (0) |

(English; the strip's own link is not counted. The Spanish counts differ by a stop or four, in `docked.json`.) The strip takes 4.9 percent of a 1366 by 800 window and 9.8 percent of a 683 by 400 window, 4.8 to 7.4 percent at 375, on every screen, where the line takes 22 px once at the top of the page and none of the window while the reader is elsewhere. Pinned, it does show the state wherever the reader has scrolled, which is what the line does not do, and it is the one thing the strip does that the line does not, mattering most between 768 and 900 px where the checks are under the workspace. Its costs: a focused control under it on 8 to 17 stops of a page at 1366 until scroll padding is added (and then the last controls of the page, which cannot be scrolled clear, still sit under it), a strip that is far from the keyboard order that places its link 11th among the controls, and a second rule to keep correct at every width and zoom. Recommendation: keep the line as built; build the strip only if the maintainer wants the state shown at every scroll position, and then with the scroll padding and padding at the page's foot. The captures are for the maintainer to compare.

## What was not run

Nothing here is a person, a phone, a screen reader or a fluent reader of Spanish. NOT RUN: a real phone or any device other than Chromium's emulation of a touch viewport; a screen reader; a fluent Spanish reader (the Spanish is the catalog's, and the line copies the page's strings, so no Spanish text was added); observed authors; Firefox and WebKit; forced colours; a browser's own zoom and a user stylesheet for text spacing (emulated as stated); a Mac or a GPU.

## Reproducing it

```
git worktree add --detach /tmp/before c312c0f^
docs/performance/authoring-checks/measure.sh /tmp/m-after
(cd /tmp/before && ln -s <this checkout>/node_modules node_modules && <this checkout>/docs/performance/authoring-checks/measure.sh /tmp/m-before)   # with tools/ and docs/surface-ledger.json of this tree copied in
node docs/performance/authoring-checks/aggregate.mjs /tmp/m-before /tmp/m-after docs/performance/authoring-checks/figures.json
node docs/performance/authoring-checks/inputs.mjs /tmp/before /tmp/inputs-before.json
node docs/performance/authoring-checks/inputs.mjs . /tmp/inputs-after.json
node docs/performance/authoring-checks/docked.mjs . /tmp/docked.json
node docs/performance/authoring-checks/captures.mjs . /tmp/before docs/captures/authoring-checks
node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off
```

The captures are reduced to 128 colours for size. `figures.json`, `inputs-before.json`, `inputs-after.json`, `docked.json` and `walks.json` hold the figures; compare a later run only on a machine with these conditions.
