# Startup states: reproducing the reported contrast, name and landmark findings

An independent automated scan of the built site reported colour-contrast and accessible-name violations on `/lab3d/` (the 3-D kernel diagnostics page) and `/studio/`, and landmark ("region") findings. A second scan, with axe-core 4.14.0 in Chromium 141 at 1280 by 900 on a production-CI build, found no violations on those two pages in four themes, and no region finding on the front page at the states it sampled. It also saw one early sample of the front page in which the brand link and the two selects in the shell had no accessible name, and a later sample in which they had one.

The raw output of the first scan (the nodes, the timing, the theme, the URL and the browser version) was not available to this work and could not be obtained. Nothing below reads it. The findings are reproduced from first principles, from the states a student's browser passes through, and each one is either reproduced with its state, selector and duration or reported as not reproduced, with the states that were sampled.

This page is the record. It changes no application code. It states its criteria first (the next section was committed before the full measurement was read), then what was run, then what was found.

## Result in brief

- **Contrast: not reproduced as a barrier anywhere.** No `color-contrast` finding appeared on `/lab3d/`, `/studio/` or `/3d/` in any of 96 sampled states (both builds, two viewports, four themes, two languages, from first paint to 3.6 s). The only contrast reports are on the front page's splash wordmark, mid-fade, for roughly 0.6 to 0.9 s on the way in and again on the way out of a first load. At full opacity the wordmark reads 5.31:1 (Daylight) to 11.54:1 against the splash in every theme, and it is a logotype.
- **`region`: reproduced, and not a barrier.** One finding, on the splash `<div>`, only while it exists (the first 3.7 s of a first load, about 0.4 s of an internal navigation). It is an axe best practice, not an AA criterion. No front-page, `/lab3d/`, `/3d/` or `/studio/` state after the page settles reports it.
- **Brand link and two selects with no name: reproduced, as a few frames under reduced motion.** On a first load with reduced motion (the system's setting or the page's own), 46 of 64 front-page runs exposed the three controls with an empty name for 23 to 108 ms (up to 0.36 s with the CPU slowed four times), then named them. With ordinary motion, and on an internal navigation, 0 of 64 runs did. The cause is located (below). It closes before a student could press a key in it, so it is a transient and no barrier; it explains why the earliest scan flagged them and a later one did not.
- **Accessible names on `/studio/` and `/3d/`: reproduced, and a barrier on a slow connection.** Until the page's script runs, 16 nodes on `/studio/` and 6 on `/3d/` are rendered and focusable with no name (empty buttons, two selects, three empty headings and a `<summary>` on the studio; the zoom and view pads on the lab). On a local server that is 47 to 108 ms; with the CPU slowed four times, 257 to 397 ms; at 400 ms latency and 1.6 Mbit/s, **2.1 to 8.5 s**, and Tab landed on them inside that window in every slowed run of the studio and the lab. `/lab3d/` is clean in all of its states (its markup carries English text before the script runs).
- **A concrete proposal, not made here:** give the 22 nodes their English name in the markup, as `/lab3d/` does ([Proposal](#proposal)). It is more than a handful of edits and a judgement about English text before a Spanish catalogue loads, so it is put to the maintainer with a test sketch and is not applied. No application code changes in this pull request.
- **Why the repository's accessibility spec does not see any of it:** it waits for the splash to end (`window.splashScreenEnded`) before it scans the front page and for the page's own script before it scans the others, so it samples the settled state only. That state is clean on both builds.
- **Keyboard and the browser's accessibility tree were run; a real screen reader was NOT RUN.** The first scan's raw output was not available.

## Criteria

These are fixed before the measurement is read and are not edited to fit it.

### What counts as a finding

A finding is a node that a rule reports in a state a browser reaches. Three rules are kept apart, because they are different kinds of claim:

| Rule | Kind of claim | What this page asks of it |
| --- | --- | --- |
| `color-contrast` | WCAG 2.1 success criterion 1.4.3, level AA | The ratio of the computed foreground to the composited background, against 4.5:1 for normal text and 3:1 for large text (at least 18 pt, or 14 pt bold). Axe's own threshold is the reported one. The recorded values are axe's `fgColor`, `bgColor`, `contrastRatio`, `fontSize`, `fontWeight` and `expectedContrastRatio`. |
| `link-name`, `select-name` | WCAG 4.1.2 Name, Role, Value, level A | A control that is exposed to assistive technology (not `display:none`, not `visibility:hidden`, not `aria-hidden`, not `inert`) and whose accessible name is empty. |
| `region` | An axe **best practice**, not a success criterion and not part of WCAG AA | Reported on its own line, never counted with the AA findings. |

### What makes a finding a barrier

An axe report is a measurement. It becomes a student-facing barrier only if all of these hold:

1. **It is reproduced.** The same node, the same rule, in a stated state, in more than one run.
2. **The node can be met by a student.** It is rendered (non-empty client rectangle, not clipped away) and, for a control, focusable by keyboard. A node that is `visibility:hidden` is not met.
3. **It persists.** It is present for at least one second, or in every sample from the point the page is settled. A state that lasts a few frames and resolves by itself is **transient**.
4. **It is not excused by the criterion's own exceptions.** WCAG 1.4.3 exempts incidental text (pure decoration, text that is not visible to anyone) and logotypes. Whether a node is meaningful or decorative is decided from what the markup carries and where else the same words are available, and is recorded.

A finding that fails condition 3 is reported as a transient with its measured duration. It is not turned into a barrier by being reproducible, and it is not dismissed for being short: the duration, who could meet it and what a screen reader would announce are all recorded.

### Settled

A page is settled when its splash (if any) is removed, `data-ready` is set where the page sets one, and no finite transition or animation is still running. This is the rule `e2e/accessibility.spec.js` uses (`waitForStableStyles`).

### States sampled

| Dimension | Values |
| --- | --- |
| Pages | `/`, `/lab3d/`, `/3d/?system=R3` (the 3-D lab; `/lab3d/` is the diagnostics page), `/studio/` |
| Build | the source tree, served unbuilt; a production-CI build (`npm run build:ci` in a scratch copy), served from `dist/` |
| Viewport | 1280 by 900 and 375 by 812 |
| Theme | midnight (the default), deep, observatory, daylight (storage key `gravitas_theme`) |
| Language | English and Spanish (storage key `gravitas_locale`) |
| Startup | a genuine first load (the splash); an internal navigation (the session token is set, the splash is skipped); reduced motion by the system's setting; reduced motion by the page's own setting (`gravitas_motion`) |
| Load | ordinary; a slowed network (400 ms latency, 1.6 Mbit/s down); a CPU slowed four times; the Spanish catalogue delayed by 3 s; the Spanish catalogue refused |
| Time | from navigation to at least 3.5 s on every page, and to 5.6 s on the front page, whose splash lasts about 3.7 s |

### How a state is sampled

- **Axe, run back to back.** axe-core 4.14.0 in the page, all of `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and `best-practice`, started at the first moment the body exists and repeated without a gap, each run stamped with its start and end (milliseconds from navigation). A run takes about 60 to 200 ms, so the sampling is as dense as axe allows and no denser; it cannot see a state shorter than one run.
- **A frame sampler.** One sample per animation frame, written only when something changes: for the brand link and the two selects, whether the element is visible (`checkVisibility` with the visibility property), its computed `visibility` and `display`, its client rectangle, whether an ancestor is `aria-hidden` or `inert`, and a name computed from content that skips what is not rendered. It sees every frame the page paints.
- **The browser's own accessibility tree.** The Chrome DevTools Protocol `Accessibility.getPartialAXTree` for the same three nodes, as fast as it answers, giving whether the node is ignored and the name Chrome computes.
- **Keyboard.** Tab pressed every 150 ms (and, where stated, faster) from navigation, recording where focus lands.
- **A screen reader's view.** Playwright's accessibility snapshot, and the browser's own accessibility tree, approximate what a screen reader is given. **A real screen reader (NVDA, JAWS, VoiceOver, TalkBack) was NOT RUN.** Nothing on this page says what any of them announces; it says what the browser exposes to them.

### What would justify a change to application code

A change is proposed only for a finding that satisfies all four barrier conditions above, and only as one localized change with a test that fails before it and passes after it, using the existing theme tokens. No rule is disabled, no region is exempted, no colour or token is changed, and no landmark behaviour is changed without evidence about whether the content is meaningful.

## What was run

Four passes with `probe.mjs`, one browser at a time, each case in a fresh context with the splash's own storage (a genuine first visit unless stated). The cases are written by `cases.mjs`; `condense.mjs` reduces the probe output to the small files in `raw/`; `summarise.mjs` prints the tables below from them.

| Pass | Cases | What | Raw file |
| --- | --- | --- | --- |
| Axe matrix | 128 | `/`, `/lab3d/`, `/3d/?system=R3`, `/studio/` x source and build x 1280 by 900 and 375 by 812 x four themes x two languages. Axe run back to back from the first moment the body exists to 5.6 s (front page) or 3.6 s (the others): 1,347 runs on the front page, 27 to 53 per case on the others. | `raw/matrix-axe.json` |
| Front page, four startups | 128 | Both builds x two viewports x four themes x two languages x (ordinary first load, reduced motion by the system, reduced motion by `gravitas_motion`, internal navigation). Frame sampler to 4.4 s. | `raw/frames-root.json` |
| The other pages under load | 48 | `/studio/`, `/3d/`, `/lab3d/` x both builds x English and Spanish x (ordinary, 400 ms latency and 1.6 Mbit/s, CPU x4, both). Frame sampler, Tab every 150 ms. | `raw/frames-pages.json` |
| Front page under load | 16 | Slowed network, CPU x4, each with and without reduced motion; the Spanish catalogue delayed by 3 s and refused; a Tab trace and accessibility snapshots during the splash. | `raw/frames-root-load.json` |

Smaller files: `raw/splash-plateau.json` (the wordmark's computed colours at full opacity in each theme), `raw/splash-windows.json` (when the splash was reported, case by case), `raw/reveal-transitions.json` (the reveal frame by frame, reduced against ordinary motion) and `raw/transient-names-observed.json` (the one axe run that caught the unnamed controls, the frames around it, and the browser's own accessibility tree polled as fast as it answers).

About twenty exploratory runs came before the criteria were committed: they are where the reduced-motion hypothesis and the studio's empty buttons were first seen, and the passes above were designed afterwards to measure them. Nothing from them is reported except through the passes.

### Toolchain

Node 22.23.5; Playwright 1.64.0 (the repository's pin); axe-core 4.14.0 (the pin) through `@axe-core/playwright` 4.13.0 for the repository's own spec, and injected directly for the probe; Chromium **158.0.8127.88** headless shell (the browser on the machine: the pinned Playwright asks for build 1248, which is not installed, so its lookup was pointed at the installed build through a directory of links; the scans this record follows used Chromium 141); Linux, 4 virtual CPUs, software rendering, no GPU. The source tree was served by `tools/static-server.mjs` from the checkout; the build is `npm run build:ci` run in a scratch copy of the tree (its writes to `instructors/materials.enc.json` and `social-card.png` never reached the checkout) and served from its `dist/`. "Slowed network" is Chrome's own throttle (400 ms latency, 1.6 Mbit/s down, 0.75 Mbit/s up), "CPU x4" its CPU throttle.

Both builds were sampled because the published site is the sources (the deploy job uploads the committed tree and GitHub Pages serves it unbundled, as `playwright.config.js` records), and the build is what the bundle budgets measure. The source build is slower to reach its first script (many small files), which is why its windows are longer under a slow network.

## Findings

Every state sampled is in one of these rows. "Barrier" is the test of the criteria above: reproduced, met by a student, persists for a second, not excused.

| # | Reported | Rule | Node | Where and when | Duration | Persists to settled? | Barrier? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | colour contrast | `color-contrast` (AA, 1.4.3) | `/lab3d/`, `/studio/`, `/3d/`, every node | 96 cases: both builds, 2 viewports, 4 themes, 2 languages, first paint to 3.6 s | no report in any run | no | **Not reproduced** |
| 2 | colour contrast | `color-contrast` (AA, 1.4.3) | `.splash-wordmark` | front page, genuine first load only, 32 of 32 cases | two stretches: the fade in (start 0.42 to 0.75 s, end 1.07 to 1.58 s) and the fade out (start 2.7 to 3.3 s, end 3.6 to 3.9 s). Worst axe reading 1.01:1 mid-fade | no: 0 findings after 3.9 s | **No**: a logotype, 5.31 to 11.54:1 at full opacity, decorative and doubled elsewhere |
| 3 | landmark | `region` (best practice) | `#splash` (and `:root` when axe lost the node as it was removed) | front page, genuine first load: 32 of 32; internal navigation: while the splash exists | first start 61 to 133 ms; last end 3.6 to 3.9 s | no | **No**: a decorative wordmark, no operation, gone in 3.7 s |
| 4 | region on the root | `region` | any node | front page, `/lab3d/`, `/3d/`, `/studio/` after settling | none | none | **Not reproduced** |
| 5 | brand link and two selects without a name | `link-name`, `select-name` (A, 4.1.2) | `.gs-brand`, `select[data-gs-lang]`, `select[data-gs-theme]` | front page, genuine first load with reduced motion: 46 of 64 runs (23 of 32 on each build); ordinary motion 0 of 32, internal navigation 0 of 32; Spanish and English alike; any theme | 23 to 108 ms; 33 to 358 ms with CPU x4 or a slow network | no: named in the next one to three frames | **No**: a transient of one to three frames; closed before a key press |
| 6 | accessible names | `button-name`, `select-name`, `empty-heading`, `summary-name` (A, 4.1.2; best practice for the headings) | `/studio/`: 16 nodes; `/3d/`: 6 nodes (listed below) | before the page's script runs, both builds, both viewports, every theme and language, 32 of 32 cases each | local: 47 to 108 ms. CPU x4: 257 to 397 ms. Slowed network: **2.1 to 8.5 s** | no | **Yes on a slowed network**; a transient locally |
| 7 | accessible names | the same rules | `/lab3d/` | 32 cases of the matrix and 16 under load | none | none | **Not reproduced** |
| 8 | any rule | all of `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice` | every page | every case, runs that start 400 ms after the shell is first visible | none | n/a | **No finding in a settled state** |

### 1 and 7. Contrast on the diagnostics page and the studio, and names on the diagnostics page: not reproduced

`/lab3d/` produced no axe finding in any of its 32 matrix cases or its 16 load cases. Its static markup carries English text in every label and button (`<label for="lb-problem">Problem</label>`), so a control has a name from the first frame and the script only replaces the words.

`/studio/` and `/3d/` produced no contrast finding in any of 64 cases. Their names are row 6. The text on both pages is tokens from the shared stylesheets, and nothing on either fades in.

### 2 and 3. The splash

`#splash` is a full-screen `<div>` over the sandbox for the first 3.5 to 3.7 s of a genuine first load; it holds one `<p class="splash-wordmark">GRAVITAS</p>`. It fades in over 1.6 s, holds, and fades out over 1.2 s starting at 2.3 s, then the page removes it and reveals the shell.

- **`region` reports `#splash`** (the paragraph is outside every landmark) on every run from the first axe run (61 to 133 ms) until the node is removed (3.6 to 3.9 s). In 28 of 32 cases the last run lost the node mid-analysis and named `:root`; it is the same content.
- **`color-contrast` reports `.splash-wordmark`** in two stretches, the fade in (starting 417 to 749 ms, ending 1.07 to 1.58 s) and the fade out (starting 2.7 to 3.3 s, ending 3.6 to 3.9 s): 377 of 1,347 front-page runs. Axe composites the text's opacity into the foreground it reports, so mid-fade the foreground approaches the background (worst 1.01:1; for Midnight `#153b50` on `#153c52`). Between the two stretches the wordmark is at full opacity and no run reports it.
- **At full opacity** (read at about 2.0 s, `raw/splash-plateau.json`) the wordmark, 102.4 px at weight 600, reads:

| Theme | Foreground | Splash background | Ratio | Needs |
| --- | --- | --- | --- | --- |
| Midnight | rgb(34, 211, 238) | rgb(0, 1, 5) | 11.54:1 | 3:1 (large text); 4.5:1 also met |
| Deep space | rgb(56, 189, 248) | rgb(7, 8, 15) | 9.33:1 | the same |
| Observatory red | rgb(251, 113, 133) | rgb(12, 6, 5) | 7.47:1 | the same |
| Daylight | rgb(2, 105, 159) | rgb(238, 242, 249) | 5.31:1 | the same |

The text-shadow glow is not counted in these figures.

So the reported contrast is the opacity of a fading wordmark, measured by a tool that cannot tell a fade from a state. Two things make it not a WCAG 1.4.3 failure on any reading: the settled colour meets 4.5:1 in all four themes, and a logotype has no minimum contrast. It is not a barrier: it carries no information and no operation, and it lasts under a second at a time.

**Is the splash meaningful or decorative?** Decorative, and redundant for anyone who cannot see it. Its only content is the product name, which is also the page's title, its level-one heading ("Gravitas: interactive astrophysics sandbox", visually hidden, in `<main>`), the shell's brand link ("Gravitas home", whose visible `GRAVITAS` is `aria-hidden`) and the welcome dialog's name. It has no control, no state and nothing to read that the page does not say again. It is not hidden from assistive technology today: the accessibility tree during the splash has `paragraph: GRAVITAS` (Chrome's snapshot at 1.5 s), and `ACCESSIBILITY.md` says in so many words that it "is still read; it is just not structure".

### 5. The brand link and the two selects, under reduced motion

What happens, frame by frame, on a first load with reduced motion:

1. The shell is `visibility: hidden` while `html[data-startup='splash']` holds and `#splash` is in the page (`css/styles.css`). A hidden element is not in the accessibility tree, cannot take focus and is not tested by axe. This is why the early states of the front page in ordinary motion are clean: the shell does not exist for assistive technology until the reveal, at 3.57 to 3.63 s.
2. The page removes `#splash` and the shell becomes `visibility: visible`.
3. Under reduced motion every element gets `transition-duration: 1ms` or `0.01ms` (`css/styles.css`, `css/components.css`, and `:root[data-motion] *`), and `transition-property` stays at its initial `all`. `visibility` is inherited, so each element, one level at a time, starts its own transition when its parent's computed value moves. Read per frame (`raw/reveal-transitions.json`), in one run the shell container is visible at 363 ms, the brand link at 402, the visually hidden `.gs-vh` label span at 445 and the English `.gs-en` span at 471, with `getAnimations()` listing `visibility` transitions running on the shell, the brand, the spans, the labels and the list items at those frames; in the ordinary-motion run all of them become visible in the same frame (3,599 ms) with `transition: all 0s`.
4. For one to three frames the link and the two selects are exposed while the text that names them is still `visibility: hidden`: the browser reports a link with no name and two comboboxes with no label.
5. The next frames name them. With ordinary motion the transition durations are `0s` on these elements (read at rest: `all | 0s`), nothing staggers, and the window does not exist. An internal navigation never hides the shell, so it has no reveal.

| Build | Startup | Runs | Runs with the window | Window, ms (least, median, greatest) | Never closed |
| --- | --- | --- | --- | --- | --- |
| source | ordinary first load | 16 | 0 | none | 0 |
| source | reduced motion, system | 16 | 12 | 23, 62, 81 | 0 |
| source | reduced motion, page setting | 16 | 11 | 23, 68, 106 | 0 |
| source | internal navigation | 16 | 0 | none | 0 |
| build | ordinary first load | 16 | 0 | none | 0 |
| build | reduced motion, system | 16 | 12 | 41, 75, 108 | 0 |
| build | reduced motion, page setting | 16 | 11 | 30, 71, 83 | 0 |
| build | internal navigation | 16 | 0 | none | 0 |

(In the runs without a window under reduced motion no frame was seen with the controls exposed and unnamed. Windows are between the first frame the control is visible and unnamed and the first frame it is named, so they are at most the figure shown and at least one frame short of it.) With the CPU slowed four times the window grows to 341 ms (source) and 358 ms (build) because frames are longer. On a slowed network with reduced motion it is 33 and 50 ms; with ordinary motion on a slowed network the shell appears when the six-second failsafe fires (8.3 to 9.3 s in these runs) and there is no window.

How the early scan saw it: in the one run of the probe in which an axe run overlapped the window, axe reported exactly the three nodes (`link-name` on `.gs-brand`, `select-name` on both selects), with "Element does not have text that is visible to screen readers" and "does not have an implicit (wrapped) <label>", and the next run was clean (`raw/transient-names-observed.json`). The browser's own accessibility tree, polled as fast as it answers, showed one of the three controls exposed with an empty name in three of four reduced-motion runs (one poll each) and in none of four ordinary ones; Playwright's snapshot taken 308 ms into a reduced-motion first load reads `link: /url: /#home` and `combobox` twice, without names, and at 1.2 s `link "Gravitas home"`, `combobox "Language"`, `combobox "Theme"`.

It does not depend on the language catalogue. The three names are static in the markup in both languages (`gs-en` and `gs-es` spans, one hidden by `html:lang()`), a catalogue delayed by 3 s or refused (the request for the Spanish catalogue aborted) left the names in place in every run (Spanish with the delay; English by fallback with the refusal), and the base does not contain the language-loading repair.

### 6. `/studio/` and `/3d/`: names before the page's script runs

The markup of both pages has empty `data-i18n` elements and unlabelled icon buttons that the page's module script fills in (`js/studioPage.js`, `js/lab3dLab.js`). Until it runs, the page is painted and operable with:

- **`/studio/`**, at 1280 px (16 nodes): `#st-new`, `#st-open`, `#st-save`, `#st-undo`, `#st-redo`, `#st-copy`, `#st-from-go`, `#st-drafts-open`, `#st-drafts-delete`, `#st-preview-go` (buttons with no text); `#st-from`, `#st-drafts` (selects with no label text); `#st-checks-h`, `#st-diff-h`, `#st-preview-h` (empty headings); one `<summary>`. At 375 px, 6 of them (the toolbar buttons are not rendered).
- **`/3d/`** (6 nodes): the four view-pad buttons (`button[data-cam="-1,0"]`, `"1,0"`, `"0,1"`, `"0,-1"`, an arrow in an `aria-hidden` span) and `#l3-pad-in`, `#l3-pad-out`.

The window is from the first frame the control is painted to the frame its text or label is set (`raw/frames-pages.json`; frame sampler; Tab pressed every 150 ms):

| Build | Page | Load | Page script ready (DOMContentLoaded) | First painted and unnamed | Window | Tab landed in it |
| --- | --- | --- | --- | --- | --- | --- |
| source | studio | ordinary | 92 to 111 ms | 37 to 45 ms | 73 to 85 ms | 0 |
| source | studio | CPU x4 | 351 to 407 ms | 118 to 147 ms | 297 to 376 ms | 0 |
| source | studio | slowed network | 9.56 to 9.82 s | 2.69 to 2.79 s | **6.9 to 8.5 s** | 6 presses in each run |
| source | 3-D lab | ordinary | 88 to 134 ms | 36 to 40 ms | 97 to 108 ms | 0 |
| source | 3-D lab | CPU x4 | 249 to 489 ms | 93 to 120 ms | 368 to 382 ms | 0 |
| source | 3-D lab | slowed network | 7.47 to 7.73 s | 2.69 to 2.78 s | **4.8 to 5.4 s** | 1 press in each run |
| build | studio | ordinary | 68 to 72 ms | 41 to 44 ms | 47 ms | 0 |
| build | studio | CPU x4 | 278 to 280 ms | 99 to 109 ms | 257 to 347 ms | 0 |
| build | studio | slowed network | 4.21 to 4.50 s | 2.14 to 2.28 s | **2.1 to 3.8 s** | 2 or 3 presses in each run |
| build | 3-D lab | ordinary | 61 to 130 ms | 25 to 32 ms | 90 to 108 ms | 0 |
| build | 3-D lab | CPU x4 | 286 to 432 ms | 78 to 110 ms | 364 to 397 ms | 0 |
| build | 3-D lab | slowed network | 5.89 to 6.14 s | 2.14 to 2.28 s | **3.8 to 4.4 s** | 1 press in each run |
| both | diagnostics | every load | 38 ms to 3.96 s | n/a | none | n/a |

(The Spanish runs are the longer figure of each pair, because the Spanish catalogue loads after the English words. "Tab landed in it" counts presses that put focus on a watched control between its first frame and the frame it was named.) The slowed-network figures are what the published site gives: the source is what is served, and it needs the most requests before its script runs.

A student who opens the studio on a slow connection therefore sees a toolbar of blank buttons, can tab onto them, and a screen reader on the same page has nothing to say about them, for the two to eight seconds before the page is ready. When the script runs the names arrive and nothing is wrong afterwards: no axe run that started 400 ms after the shell was first visible reported anything, on any page, in any state sampled.

## Keyboard and screen reader

| What | Status | Result |
| --- | --- | --- |
| Keyboard, Tab every 150 ms from navigation, front page, ordinary first load | RUN | Focus never lands on the shell until the reveal (first shell stop at 4.2 s, source). It does land during the splash on controls the splash covers: the skip link at 0.18 s, then the timeline buttons and scrubber (0.39 to 1.5 s, source), unseen (`raw/frames-root-load.json`). **An observation this record did not set out to measure and does not judge**: a student pressing Tab in the first 3.5 s of a first load moves focus under an opaque splash. It is a candidate for an item of its own. |
| Keyboard, reduced motion | RUN | The shell is visible from 0.5 s; in the source run the Tab trace reached the brand link at 1.13 s, after the window (0.50 to 0.57 s) had closed. No Tab landed in the front page's window in any run. |
| Keyboard, `/studio/` and `/3d/` under a slowed network | RUN | Focus lands on the empty buttons while they are unnamed (table above). |
| Browser accessibility tree (Chrome DevTools protocol, polled as fast as it answers) | RUN | One of the three controls was exposed with an empty name in three of four reduced-motion runs (one poll each) and in none of four ordinary ones. |
| Playwright accessibility snapshot | RUN | As above: unnamed `link` and `combobox` x 2 at 308 ms of a reduced-motion first load; named at 1.2 s. During the ordinary splash the tree is: skip link, `main` with the level-one heading and the canvas description, a status, `paragraph: GRAVITAS`, the playback region and its buttons; the banner is absent until the reveal. |
| **Screen reader (NVDA, JAWS, VoiceOver, TalkBack)** | **NOT RUN** | Nothing here states what any of them announces. A tree with a link and two comboboxes without names is what they would be given in the window; how each announces or buffers it is not known from this work. |
| Narrow viewport (375 by 812) | RUN | The matrix and the root passes include it; its findings match the wide ones, with the studio's toolbar buttons not rendered. |

## Why the repository's accessibility spec does not report any of this

`e2e/accessibility.spec.js` opens the front page through `app.boot`, which waits for `window.splashScreenEnded === true` (the splash is gone) and then for the sandbox's controls, and every standalone page through `page.goto(..., { waitUntil: 'domcontentloaded' })` followed by `expect(selector)` for something the page's script creates (`#lb-problem`, `body[data-ready="true"]`) or, for `/3d/`, `#l3-canvas`. Both then wait for transitions to finish (`waitForStableStyles`) before a single axe run. So the spec samples the settled state, which this record finds clean in both builds, and never the splash, the reveal, or the stretch before a page's script. Rows 2, 3, 5 and 6 all live in those stretches. The spec includes the two named routes, the separate 3-D lab, the WCAG AA tags and the best-practice rules, and is right to; it samples a different state from the one reported.

## Runs of the repository's own tooling

**`npm run a11y:axe`** (`e2e/accessibility.spec.js`, project `chromium`, sources, Playwright's own server on 4173, two workers, `--trace off`): **512 passed in 14.9 minutes**, with the rule set and the empty `OFF` list the spec carries and its one recorded exemption (`region` on the preserved original-version page) unchanged. This is the settled-state result the Findings table's row 8 agrees with. The spec ran against the sources only (it is not in the list of specs that also run on the build).

**The narrow spec** (`startup-states/startup-states.spec.js`, the surveyed states as assertions): **36 passed against the production-CI build and 36 passed against the sources**, one worker. It asserts, for each of the four pages in four themes and two languages, no axe finding once the page is settled (32 tests); that every finding during the front page's splash is confined to the splash (`region` on `#splash`, `color-contrast` on `.splash-wordmark`) and that the shell is not exposed while the splash is up; and, for ordinary motion, reduced motion by the system and by the page's setting, that the three shell controls are named from the first frame they are exposed except for a window that closes within 250 ms (and is absent in ordinary motion). It does not assert row 6, because that is the finding left standing.

## Conclusion

**Reproduced, from first principles, without the first scan's raw output.** The reported states exist, with these corrections to what was reported:

- The accessible-name violations on `/studio/` are real and are a barrier on a slow connection (2.1 to 8.5 s of blank, focusable, unnamed controls, with a focus landing on them), a flash of 47 to 108 ms locally. They are on `/3d/` as well, which is where the lab's zoom and view pads are; `/lab3d/` is clean.
- The brand link and the two selects were exposed without a name for one to three frames under reduced motion, from a located cause. A transient with no student-facing effect measured; it is why one early scan flagged them and a later one did not.
- The contrast and region findings are the splash: a fading decorative wordmark whose settled colour passes in every theme, over a `<div>` outside the landmarks. Best practice and AA readings are kept apart above, and neither is a barrier.
- No contrast finding exists on `/lab3d/`, `/studio/` or `/3d/` in any state.

Provisional severity: P2 stands for row 6 on a slowed network only, as a user-facing barrier on two pages, one of them the student-facing 3-D lab; the other rows are not barriers, and row 6 is a tenth of a second on an ordinary connection.

## Proposal

**One proposal, not applied here.** Give the 22 nodes of row 6 their English name in the markup of `/studio/` and `/3d/`, as `/lab3d/` already does for every one of its labels and buttons, so that a control that is painted has a name from the first frame. The page's script keeps replacing the words from the catalogue (it already writes the same English text), so a Spanish reader sees the English name for the same window in place of nothing, as `/lab3d/` does today.

Why it is a proposal and not a change: it is 22 edits across two pages and puts English words in two places, which the catalogue and the markup have to keep in step; a Spanish reader's first frames are English, which is a visible change the maintainer should choose. The measured window on an ordinary connection is 0.05 to 0.11 s; the barrier is on a slow one.

The test it would carry: a browser test that delays the page's script by two seconds (`page.route`), waits one second, and asserts that axe's `button-name`, `select-name`, `empty-heading` and `summary-name` find nothing on `/studio/` and `/3d/` in English and Spanish. It fails on the current markup (16 and 6 nodes) and passes after. The theme tokens and every colour stay as they are.

Alternative considered: hide the unnamed controls until their words arrive (`visibility: hidden` on `[data-i18n]:empty` and on buttons that have a `data-i18n-aria-label` and no `aria-label`, in the pages' own styles). It closes the window by construction, with no English text in the markup, but it is not self-healing if a key has no entry, and it changes what a sighted reader sees for the same frames.

**No proposal** for the splash (decorative, a logotype, transient; marking it `aria-hidden` would clear both of its reports but is not needed to remove a barrier) or for the reduced-motion window (one to three frames; a change belongs to the reduced-motion blanket rules, which every page shares, and would have to keep `visibility` out of the shell's transitions through the reveal; no evidence here that a student meets it). The keyboard focus under the splash is outside what this record measured.

## Reproduce

```bash
# a production-CI build in a scratch copy, then serve both
cp -r <checkout> /tmp/scratch && cd /tmp/scratch && npm run build:ci
node tools/static-server.mjs --root . --port 4311 &        # in the checkout: the sources
node tools/static-server.mjs --root dist --port 4312 &     # in the scratch copy: the build

# the case lists, the passes, the small files, the tables
node docs/accessibility/startup-states/cases.mjs /tmp/startup src=4311 dist=4312
node docs/accessibility/startup-states/probe.mjs /tmp/startup/matrix-axe.cases.json /tmp/startup/matrix-axe.out.json
node docs/accessibility/startup-states/condense.mjs matrix /tmp/startup/matrix-axe.out.json > docs/accessibility/startup-states/raw/matrix-axe.json
node docs/accessibility/startup-states/summarise.mjs

# the surveyed states as assertions, against the build
GRAVITAS_STARTUP_BASE=http://localhost:4312 \
  node_modules/.bin/playwright test -c docs/accessibility/startup-states/playwright.config.js

# the repository's own spec
npm run a11y:axe
```

## Limits

- The first scan's raw output, timing, theme, URL and browser version were not available and could not be obtained. Nothing here confirms or contradicts what it contained; it says which states exist.
- One machine, one browser engine (Chromium 158, not 141), software rendering. Frame times here are 12 to 45 ms; on a faster machine the reduced-motion window is fewer milliseconds, on a slower one more (the CPU x4 rows).
- The network throttle is one profile (400 ms latency, 1.6 Mbit/s). Row 6's duration is the time to the page's script, so it scales with the connection; it is not a measurement of any student's.
- A window is bounded by frames: it is at most the figure shown and at least one frame short of it. Axe runs take 60 to 200 ms, so axe alone cannot see a state of a few frames; the frame sampler and the browser's tree were used for those.
- Axe's "needs review" (incomplete) results were not examined except for noting that the contrast ones during the splash exist.
- Real screen readers, real keyboards on real devices, forced colors, zoom, other browsers and other pages were not run. The sweep specs' coverage of those is in `ACCESSIBILITY.md`.
- The checkout's `instructors/materials.enc.json` and `social-card.png` were not touched; the build that rewrites them ran in a scratch copy.
- For about ten seconds, one short measurement of the splash's colours ran while the repository's spec was running; the two did not interfere with a result.

## Files

- `startup-states/probe.mjs`, `cases.mjs`, `condense.mjs`, `summarise.mjs`: the instrument, the case lists, the reduction and the tables.
- `startup-states/startup-states.spec.js` and `playwright.config.js`: the surveyed states as assertions, run against a served build. They are beside this page, not in `e2e/`, so the repository's suite does not run them.
- `startup-states/raw/`: `matrix-axe.json`, `frames-root.json`, `frames-pages.json`, `frames-root-load.json`, `splash-plateau.json`, `splash-windows.json`, `reveal-transitions.json`, `transient-names-observed.json`.
