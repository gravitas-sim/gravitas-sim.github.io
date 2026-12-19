# Full-catalog reconciliation

A written record of whether the three catalog ledgers match a freshly generated inventory of the tree, whether every row has a current disposition, and what a read of the combined diff since 3.0 found. It is a record only: the pull request that carries it changes nothing that ships, edits no generated file, no budget, no ceiling, no module-size limit and no test, and fixes no defect. Each defect is listed in section 11 with an owner and a repair that is named and not performed.

The first pass is sections 1 to 12, measured on `a75d660591308370f39751d50559a6bd91779649`. Section 13 is the second pass, measured on `c61b3c26ddbf5487abfcd9b0b1be0ad2e6384ecb` after the repairs that merged in between; it says which first-pass defects are closed and what is still open.

- Measured on `v4` at `a75d660591308370f39751d50559a6bd91779649` (Merge #1041), the tip that carries the second review's lesson corrections (#1025 to #1041). `git fetch` was run first and `origin/v4` showed #1041 in it. This branch adds only this file and one register row on top of that tree; every inventory and check below was run on that tree.
- Compared with the 3.0 tag, `v3.0` = `ce1d59561963338645b880aecb20e89ed899c396` (4,626 files and 4,466 commits apart, in 243 first-parent landings on `v4`).
- Authority: the recorded outcomes D-R4-412V-01, D-R4-429V-01 and D-R4-429V-02 in `DECISION_REGISTER.md` and `INTEGRATION.md`. D-R4-429V-01 (REPAIR FIRST) is lifted by D-R4-429V-02 (CONTINUE WITH NARROWED SCOPE), which authorizes T6 at the narrowed form: the five families that stay foundations only (the lesson family's panel and routes, authoring, the instructor materials, the mission diagnostics page, the manual) are not redesigned and are not counted as redesigned here.
- Automated checks and internal review are kept apart. A green test is never counted as a review. "Internal read" means the text was read against the tree by the author of this record; no second person and no fluent reader of Spanish reviewed it. Where a finding below was found by a read and not re-derived by a second method, it says so.
- Nothing here is a ratification. No register row is marked ratified by this change.

## 1. Result in brief

| Question | Answer |
| --- | --- |
| Does each ledger match a fresh inventory? | Rows: yes, and nothing is missing or extra. Investigations 146 = 146, scenarios 69 = 69, surfaces 93 rows against 34 navigation surfaces, 183 HTML pages, 17 route parameters and 14 dialog elements (section 3). |
| Is any row stale (its source changed after its recorded review)? | **Yes, and the ledger's own check cannot see it.** 125 of 173 catalog rows have changes to their own sources after the landing at which their written text last changed; the hash was re-recorded each time and the text was not (section 4). Of the 40 rows re-recorded by #1041, the text of 21 is false or leaves out a change (section 5.2). |
| Rows still open | 5 investigation rows have an OPEN field (3 editorial, 4 redesign); 22 of 69 scenarios are OPEN; 0 of 93 surface rows are OPEN (section 3). |
| Does every changed task have a new sid? | Of 229 removed 3.0 step ids, 228 are in a `retired` map and **one is not** (`twenty-marks`). **Four kept steps changed their task under their own id** and two more prompts were extended (section 5.1). |
| Leaks, claims, translation | New answer leaks found in prediction steps and instructor text (section 5.3); 10 overstated, 15 unsupported and 1 not-run-claimed public statements (section 5.4); translation drift is two minor items (section 5.5). |
| Corpus, saved worlds, share links | Corpus green. All 61 sandbox links made by the 3.0 writer rebuild with the same settings; the 21 scenarios now at revision 2 make links a 3.0 reader refuses in words (section 6). |
| Budgets, instructor closure | Every route within its ceiling. The deferred-JavaScript total reads 55 bytes over its ceiling on this machine; CI passed on the identical tree (section 7). The queue rebuilds the instructor bundle; **no owner rebuild is owed** (section 7). |
| Defects filed | Nine named repairs, R-1 to R-9, none performed (section 11). |

## 2. Run condition

The work had to have landed, or be recorded NOT RUN, for prompts 430 to 441, 462 to 466, 482 and 497.

| Prompts | State, from the register and `docs/` |
| --- | --- |
| 430, 431, 432, 434, 435, 436, 437, 438, 439, 440, 441 | Landed (rows D-R4-430P-01/02, 431P-01, 432-01/02, 432P-01, 434P-01, 435P-01, 436P-01, 437P-01, 438P-01, 439-01 to 16 and 439P-01 to 08, 440P-01/02, 441P-01). |
| 433 | No register row and no record under `docs/` names it. Nothing is claimed for it. The device and screen-reader runs that the accessibility prompts leave to a person are NOT RUN by maintainer decision, 2026-12-17. |
| 462, 463, 464, 465, 466, 482 | Landed (D-R4-462-01 to 06, 463-01 to 26, 464-01 to 05, 465-01 to 04, 466-01 to 18, 482-01 to 09 and 482-CI-01 to 05). 22 scenarios stay OPEN after them (section 3.2). |
| 497 | Landed (D-R4-497-01 to 07). |

What the landed prompts record as NOT RUN, repeated so none is read as done: a screen reader (430P-01, 431P-01); a real phone or tablet (430P-01, 432-01, 432P-01, 439P-03); a fluent Spanish reader (430P-01, 436P-01; maintainer decision, 2026-12-17); the browser walks of three lessons in Spanish at desktop and phone width and of `/evaluation/` in Spanish (434P-01, 435P-01); the lesson-route harness and screenshots of the two sweep plots (437P-01); `tools/e2e-shards` (441P-01).

## 3. The three ledgers against fresh inventories

Each inventory was generated from the tree by a script that reads the lesson sources, the Library, the scenario registries and the HTML on disk directly. It reuses no code of the ledger tools, so a fault shared with a ledger tool cannot hide. `ledger:check` (173 rows, 69 scenarios), `surface-ledger:check` (93 rows) and `catalog:check` also pass; they are the automated check and this section is the independent one.

### 3.1 Investigations (catalog ledger, `investigation:` rows)

| Inventory | Tree | Ledger | Diff |
| --- | ---: | ---: | --- |
| Library entries of kind investigation | 146 | 146 | empty |
| Lesson files that export a lesson | 120 | 120 live lessons | empty |
| Lessons moved by the retired-investigation record | 4 | 4 | empty (`populations-i-and-ii`, `reading-the-hr-diagram`, `a-stars-life-in-numbers`, `spectra-tell-temperature-and-gravity`) |
| Guides (Observatory 10, 3-D lab 9, mission lab 3) | 22 | 22 | step counts equal |
| Lessons with a registered loader | 120 | n/a | none missing |
| Depths per lesson (core, quantitative, advanced) | 120 | 120 | all equal |
| Spanish step counts per lesson (core, deeper) | 120 | 120 | all equal; English and Spanish counts equal in all 120 |
| Languages per row | 146 | 146 | equal |
| Duplicate or missing step ids | 0 | n/a | none |
| 3.0 investigation ids that no longer ship or resolve | 0 of 146 | n/a | none; none added since 3.0 either |

Every `retired` map in the tree is well formed: no retired key is still a step and every successor is a step. Every step id the ledger's `step_revisions` names is live or retired in the tree, with two exceptions:

- `what-is-a-measurement` says step `twenty-marks` was RETIRED to `marks-to-a-target`, and register row D-R4-403-01 says the same. The lesson's `retired` maps hold only `how-many-marks-by-hand` and `a-pointer-offset`. `twenty-marks` was a 3.0 step, is not a step now and is in no `retired` map; the commit that removed it (`deca98fff`, 2026-12-10) did not add the entry (defect R-1, re-derived from git).
- `what-is-it-made-of` labels `what-the-density-says` REWORDED. It is retired in the tree (successor `what-this-density-needs`) and the ledger sentence goes on to say so; this is an out-of-date label, not a missing record.

Rows by status (all 173 catalog rows; the baseline of the ledger is 146 investigations, 6 activity rows, 4 bench labs, 6 course rows, 11 sequences):

| Kind | Editorial | Redesign |
| --- | --- | --- |
| investigation (146) | REVISED 143, OPEN 3 | REVISED 108, REVIEWED CLEAR 29, CONSOLIDATED 4, OPEN 4, DEFERRED 1 |
| activity (6) | REVISED 6 | REVISED 4, REVIEWED CLEAR 2 |
| bench lab (4) | REVISED 4 | REVISED 4 |
| course (6) | REVISED 6 | REVISED 6 |
| sequence (11) | REVISED 7, REVIEWED CLEAR 4 | REVISED 7, REVIEWED CLEAR 4 |
| walk column (all 173) | VERIFIED 11, NOT VERIFIED 44, NOT RUN 118 | |

The five investigation rows with an OPEN field, each already recorded as open: `the-metallicity-term` (386, redesign), `which-kind-of-variable` (386, redesign), `tides` (348, editorial), `transit-photometry` (329, both) and `weighing-stars` (332, both). The last two stay OPEN on the maintainer's decision (D-R4-412-13, 2026-12-11). The one DEFERRED row is `where-galaxies-live` (402).

### 3.2 Scenarios (the `scenarios` sheet, 69 rows)

| Inventory | Tree | Ledger |
| --- | ---: | ---: |
| `SCENARIO_PRESETS` (js/scenarios.js) | 61 | 61 sandbox rows |
| `SCENARIO_INFO` (js/data/scenarioInfo.js) | 61 | same set |
| 3-D lab reference systems (js/lab3d/references.js) | 8 | 8 `system3d` rows |
| Library `scenario` entries | 69 | 69 |
| Missing from the ledger, extra in the ledger | 0, 0 | |
| Present at 3.0 and gone now, added since | 0, 0 | |

Owners: 462 holds 11 rows, 463 11, 464 7, 465 9, 466 11 and 482 12 of the sandbox's 61; 494 holds the 8 systems. No row has an owner outside 462 to 466, 482 and 494.

Dispositions: REVISED 36, REVIEWED CLEAR 10, DEFERRED 1 (`scenario:3d-r4`, 494), **OPEN 22**. Each OPEN row was measured and its correction or reframing is not made: 462 holds 10 (`retrograde-mars`, `trappist-1-system`, `interstellar-visitor`, `transit-lab`, `exoplanet-characterization-lab`, `blended-binary`, `orbital-transfer-lab`, `habitable-zone-lab`, `keplers-2nd-law`, `kuiper-belt`), 463 holds 4 (`three-body-sensitivity-lab`, `binary-pair`, `binary-planet-lab`, `circumbinary-planet-lab`), 465 holds 7 (`black-hole-lab`, `gw150914`, `binary-bh`, `triple-bh-system`, `pulsar-system`, `millisecond-pulsar`, `tidal-disruption-event`) and 466 holds 1 (`galactic-collision`). The four 463 rows carry no written reason at all. See defect R-4.

### 3.3 Published surfaces (surface ledger, 93 rows)

| Inventory | Tree | Ledger |
| --- | ---: | --- |
| Navigation surfaces (`tools/navigation-inventory.json`) | 34 | each has a row; no row names a surface the inventory lacks |
| HTML pages on disk outside `js/fragments` | 183 | 30 by navigation path, the rest by the two generated families (`teaching/investigation`, `teaching/activity`) and the four `not-a-surface` rows; none unaccounted |
| Route parameters read from the address in `js/` | 17 distinct names | all in the 28 the ledger holds, or in its scan's ignored list with a reason |
| `<dialog>` and `role="dialog"` elements | 14 | each has a row; 5 ledger dialog rows (sound, scenario browser, black hole masses, object inspector, tutorial) name panels built in script, as the ledger's locator says |
| Sitemap URLs | 173 | read from the file by the ledger's view each time |

Rows by kind: page 31, route family 22, dialog 19, mode 12, generated family 2, shared region 3, not a surface 4. Dispositions: REVISED 47, REVIEWED CLEAR 33, DEFERRED 9, NOT A SURFACE 4, OPEN 0. The nine DEFERRED rows are the five foundations-only families and the routes and modes they own (`page:mission-diagnostics`, `page:manual`, `route:investigation`, `route:activity`, `route:author`, `route:lab3d-guide`, `route:mission-guide`, `mode:lesson-panel`, `mode:instructor-materials`), each with its decider, the maintainer.

The surface ledger holds no per-row source hash, so its staleness cannot be computed from the file. As a proxy: the surface measurements (`docs/surface-measurements.json`) were taken at `7d7fcf68` (2026-12-15) and seven landings since then changed page files: #989, #1004 (lesson zoom and text spacing: `css/chrome.css`, `css/components.css`, `js/fragments/lesson.html`), #1007 (`css/components.css`, the teaching pages), #1011, #1012, #1016 (31 page files: one vocabulary on every page) and #1032 (`css/shell.css`, `js/studioPage.js`). Page lengths and Tab counts recorded before them are not current (defect R-7).

## 4. Stale rows: the ledger's check is green and the review is not current

`ledger:check` fails a closed row whose content hash no longer matches. That is satisfied by recording the hash again, which several cross-cutting changes did without changing the row's written text. The definition of a stale row is one whose source changed after its recorded review, so it was computed from the history instead.

Method (script kept outside the repository, re-derivable from `git log --first-parent -m --name-only v3.0..v4`): the 243 first-parent landings on `v4` since 3.0 were listed with the files each changed; for every landing that changed `docs/catalog-ledger.json` the row's text (everything but the hash) was compared with the previous such landing; a row's review landing is the last one at which its text changed; a row is stale when a later landing changed one of its own source or Spanish shadow files. Shared instrument files are not used.

| | Rows |
| --- | ---: |
| Catalog rows | 173 |
| Rows whose own sources changed after their review landing | **125** (120 investigations, 4 bench labs, 1 course) |
| of which changed by #1032 or #1041 (the second review's content corrections) | 50 |
| of which changed only by earlier landings | 75 |
| Rows not stale | 48 (6 activity rows, 5 courses, 11 sequences, 26 investigations) |

Landings that touched stale rows after their review, with the rows each touched: #1007 Spanish lesson gaps 66; #945 Spanish check feedback 37; #1041 lesson answers and held predictions 35; #1032 lesson physics, Spanish feedback and small targets 22; #985 7; #981 6; #989 5; #944, #949, #1016 3 each; #798 2; #975, #946, #803, #1020 1 each.

**Eleven stale rows still say `walk: VERIFIED`** for sources that changed after the walk: `a-lens-passing-by`, `bending-light`, `einstein-rings-and-arcs`, `how-far-and-how-sure`, `how-many-earths`, `ios-fire`, `lagrange-points`, `measuring-the-moon`, `planning-a-transit-campaign`, `tides-that-move-the-moon`, `what-gaia-does-not-see`. A walk is a record about the steps as they were; where the steps changed it describes a lesson that no longer exists. (The read of section 5.2 found `measuring-the-moon` not affected in substance.)

A shared-file caveat: a landing counts here when it changed a file the row owns, and several lessons share one sequence file, so one edit can make several rows stale. The count is therefore an upper bound on rows whose text is actually false; section 5.2 is the measure of that for the 40 rows #1041 re-recorded.

## 5. The read of the combined diff since 3.0

The diff is 4,626 files and about 667,000 added lines; it was read by area and not file by file. Automated pre-passes found the places to read; the read judged them. Each item says whether it was re-derived by a second method.

### 5.1 Lessons: task meaning against the revision record

Pre-pass over all 120 lessons, 3.0 against now (script outside the repository, reading both trees' lesson modules):

| Measure | Count |
| --- | ---: |
| 3.0 step ids added since 3.0 | 359 |
| 3.0 step ids removed | 229 |
| of which in a `retired` map with a successor | 228 |
| of which in no `retired` map | **1** (`what-is-a-measurement` / `twenty-marks`) |
| Retired keys that are still steps; successors that are not steps | 0, 0 |
| Lessons whose kept steps changed relative order | 6 (`architectures`, `how-fast-does-the-star-spin`, `keplers-laws`, `missing-mass`, `phases-and-albedo`, `tides`) |
| Kept steps with a task-bearing field changed under the same sid | 576 (fields 346, tool set-up 278, options 39, reveal 38, prompt 29, rubric 10, answer 3, type 1, depth 4) |

The 346 `fields` changes are almost all a `hint`→`want` rename plus a reading binding (read for each kept sid: id, unit, label, computed value, decimals and tolerance); the 278 `tool` changes are steps that now open the instrument away from the answer. The register row D-R4-306-01 (the task-change contract) says a step reworded in place keeps its task, and a changed task gets a new id with the old one retired.

Internal read of the 56 steps whose options, answer, prompt or type changed under the same sid, the 4 depth moves, the 6 reordered lessons and the 2 numeric answers that moved (2.93→2.94 and 2.37→2.36, both rounding, tolerances unchanged): 50 are the same task (wording, a leak removed, accuracy corrected); 6 are not. Steps 1 to 4 below were re-derived by reading the 3.0 and current step side by side; the others are from the read.

| # | Step | Finding |
| --- | --- | --- |
| 1 | `weighing-stars` / `which-measurement-limits-you` (332) | A four-option question (answer: the period) became a typed measure step with three fields and no options, under the same id. The answer now depends on the student's own error bars. D-R4-332-04 describes the change; no retirement. |
| 2 | `sampling-a-posterior` / `refuse-a-short-run` (362) | The question moved from "what does one 1000-step run do" to "which step counts will be refused"; options 3 and 4 now state different claims ("same intervals, faster" became "only 1000"; "crashes, out of range" became "the long runs") and the misconceptions were remapped. A stored wrong answer 2 or 3 is read against a different statement. |
| 3 | `the-turning-sky` / `predict-tomorrow` (376) | The prompt now asks about two stars at two latitudes; option 3 changed from "about four minutes later" to "a few minutes earlier, by an amount that depends on the star and the latitude", and option 2 gained "by the same amount for every star and every latitude". A stored `2` meant "later". |
| 4 | `the-first-rung` / `predict-the-maser-check` (385) | The yardstick moved from the combined error of both measurements to the maser value's own error; options 2 and 3 no longer map onto each other. A stored `0` now asserts more than it did. |
| 5 | `black-holes` / `say-what-scales-with-what` (352), `the-rotating-disk` / `say-what-it-assumes` (398) | Free-text prompts extended with a new sub-question; the old question is intact and the rubric's full-credit rule unchanged. Unclear whether an added sub-question is the same task: a maintainer ruling. |
| 6 | `missing-mass` (358): `a-different-way-to-read`, `fit-it-both-ways`, `the-prediction-mond-makes`, `does-the-curve-decide` | Moved from core to advanced depth under the same ids (text and answers unchanged; D-R4-358-05). A saved answer keeps its meaning, so nothing is misread; the core set the lesson grades and completes changed. The contract does not name a depth move, so this is a ruling for the maintainer, not a breach. |

Also noted by the read and not counted as defects: the correct option of `plan-a-night/predict-the-dark` loosened from "about four hours shorter" to "a few hours shorter"; `when-orbits-lock/the-report-you-would-write` changed "within 30 degrees" to "a total span of 30 degrees" (the lesson's own bound uses the span); `weighing-stars/weigh-one-star-with-an-error-bar` kept its answer and tolerance while the given error moved from 0.3 to 0.5 (both old and new correct values are accepted); `counts-to-magnitudes/the-zero-point` now computes Z1 + k = 25.016 where it was 24.590 after a kernel fix (the accepted target is unchanged). Not checked: how a stored record that holds only the old typed inputs of `comets-and-the-sun/heat-at-the-ends`, `moons-of-the-giants/the-ratios` and `the-scale-of-the-solar-system/light-time` is shown (the typed field and the computed field swapped); and whether the course-item and `stepBindings` replacement by successor points the retired `the-first-rung/the-error-in-percent` (percent) at `from-the-rung-to-the-hubble-constant` (km/s/Mpc).

A 3.0 progress record read against the revised lessons: 228 of 229 removed ids appear as earlier answers with the task they set (their `was` text); `twenty-marks` appears as an earlier answer without it; the kept ids of items 1 to 4 are read as answers to the new step.

### 5.2 The 40 rows re-recorded by #1041, verified against the tree

#1041 changed the content hash of 40 investigation rows and no word of any row. Each row's written text was read against the lesson sources at the tip (step ids, quoted numbers, leak and question fields, open items, Spanish claims), with the diff made since the row's review in hand. Things that need a browser, a device or a fluent reader are NOT CHECKABLE and are not counted as consistent.

| Verdict | Rows |
| --- | ---: |
| CONSISTENT | 19 |
| STALE-TEXT only (a sentence is false or out of date) | 9 |
| UNDESCRIBED-CHANGE only (a task, answer, hint or held prediction changed and the row says nothing) | 8 |
| Both | 4 |

STALE-TEXT, substantive: `the-transit-that-was-a-star` (the answer is 2.36; the row says 2.37 in Q1, Q3 and Q5; re-derived: `exoplanet-sequence.js:1012` is 2.36); `what-is-a-measurement` (see R-1; the L3 claim about the summary is contradicted by the closing summary); `what-kinds-of-planets-exist` (four sentences: a feedback no longer names 1.33, the held prediction's explanation was reworded, the periodo/período mix is gone, the a-rate-from-few message carries new figures); `the-completeness-curve` (L2 "no panel state was edited" is false; the English bootstrap step lacks the sentence the row quotes); `lines-and-motion` (the row says the sentence calling the canvas stars placeholders was removed; the English still has it at `lines-and-motion.js:62`, re-derived; the Spanish removed it); `one-planet-every-method` (#1041 removed the stated 1.40 percent, so the L4 "DOES NOT HOLD" and the open item are false; the panel does print the density share, so L3 is false); `a-variable-star-from-frames` (L3 and L4: the 0.04 magnitude amplitude is stated in a prediction option and a message before the estimate); `bending-light`; `how-far-is-that-star`. Minor or pre-existing: `the-gaps-in-the-belt`, `two-stars-eclipsing`, `what-a-telescope-resolves`, `why-the-period-is-wrong`.

UNDESCRIBED-CHANGE: `counts-to-magnitudes`, `einstein-rings-and-arcs` (many new refusals in `find-the-lens`), `the-clock-that-drifts` (held prediction `a-wave` now opens on another system with the control hidden; `step_revisions` empty), `the-completeness-curve` (raw-count rows withheld), `what-does-plus-minus-claim` (hits, coverage and se withheld on four predictions), `when-the-method-must-refuse` (profile withheld, trial mass opens at 1), `who-gets-counted` (counted-star mean withheld), `what-is-a-measurement` (first two steps open on one mark, not five), `the-rotating-disk`, `what-a-telescope-resolves`, `where-galaxies-live` and `why-the-period-is-wrong` (new refusals, tightened tolerances, zero uncertainties refused). #1041 also added positivity or range guards to six lessons the rows never mention; they add refusals only.

CONSISTENT: `a-binary-stars-orbit`, `a-lens-passing-by` (walk marginally stale), `a-night-at-the-telescope`, `craters-by-size`, `deep-or-wide`, `design-the-schedule`, `how-fast-does-it-spin`, `measuring-the-moon`, `planning-a-transit-campaign` (walk: Spanish control label only), `propose-an-observation`, `signal-noise-and-exposure`, `standard-candles`, `two-clusters-two-ages`, `two-telescopes-one-question`, `what-a-crater-diameter-is-worth`, `what-a-spectrum-is-made-of`, `what-is-in-this-field`, `which-surface-is-older`, `why-the-bright-ones-win`.

Walks: five of the 40 rows carry a VERIFIED walk. The read calls four of them stale (`a-lens-passing-by`, minor; `bending-light`; `einstein-rings-and-arcs`; `planning-a-transit-campaign`, Spanish label only) and one not (`measuring-the-moon`, whose steps the diff does not touch). The other 35 rows record no verified walk.

### 5.3 Leaks: the 307 rules over everything, then a read of the new accessible and instructor-visible strings

Automated: `author:check`, `author:strict` (120 investigations, 1,604 steps, nothing to report) and `author:standard` (291 recorded findings, none new) pass. These rules read structure, hints and numbers; they do not read the instrument's own readout on a prediction step.

Internal read (the read ran each step's own instrument readout headlessly and read the English and Spanish text; the runs were not repeated here):

- **Accessible names, live regions, plot descriptions: no leak found.** Numeric field names are the visible prompt plus the unit; cue text drops any placeholder that holds a digit; the reveal, event-window, run and take strings, the answer announcements and plot descriptions (about 75 English keys and their Spanish twins) contain none of the asked-for values; no instructor-only string reaches a student-facing string or attribute; 603 instructor expectation rows resolve to live step ids and agree with `answer` and `want`. Read from the markup code: no screen reader was used (NOT RUN).
- **Five held-back predictions** (`D-R4-AUD2-116-01`) hold in both languages: `what-is-a-measurement` / `predict-the-marks` (opens on one mark); `what-does-plus-minus-claim` / `predict-one-sigma` and the two later coverage predictions; `when-the-method-must-refuse` / `predict-the-mass`; `the-completeness-curve` / `predict-the-raw-count`; `who-gets-counted` / `predict-the-shallow-mean` and `predict-the-deep-mean`.
- **Leaks that remain (prediction steps whose own panel prints the answer):** `weighing-the-stars-for-real` / `who-moves-faster` prints K1, K2 and both masses (383); `how-far-is-that-star` / `predict-a-straight-line` prints chi-square 1575.9 on 24 degrees of freedom and "not consistent with the data" (404); `the-metallicity-term` / `which-way-does-metal-go` prints the signed coefficient and both distance moduli (386); `what-is-in-this-field` / `predict-the-list` prints "forty stars" against "Sources listed = 30" (404); `who-gets-counted` / `predict-what-is-missed` prints the faint share (411), and the new `reach-of-your-limit` shows the two reach rows it asks for (411); and the five the register already lists as not done: `inside-a-star` / `predict-the-center` (379), `scaling-the-main-sequence` / `predict-the-slope` (379), `how-fast-does-it-spin` / `two-maxima-predict` (391), `why-the-bright-ones-win` / `predict-the-shells` (411) and `a-variable-star-from-frames` / `predict-the-curve` (406).
- **Order leaks:** deeper steps placed before a core prediction in the quantitative and advanced layouts: `what-gaia-does-not-see` (`which-way-it-pushes`, `answer-a-colleague` before `will-the-distance-move`, 399) and `what-is-a-measurement` (`marks-for-a-target` before `predict-more-marks`, 403).
- **Hints that give half the answer:** the later coverage predictions of `what-does-plus-minus-claim` still show hits and misses against the printed truth, and `predict-the-line` shows slope, chi-square and p-value under "Do not fit yet." (403); four deeper steps before predictions (`a-position-with-an-error-bar`, the spectrograph slit steps, `the-read-noise-role-faint`, `should-it-still-grow`). The separator reply ("Check the separator…") confirms the digits are right, by design.
- **Instructor text against lesson (re-derived for the first two):** the instructor overview and features of `what-is-a-measurement` still describe five marks and "a tenth of a pixel (64)" (`depth/measurement-sequence.js:918`, `:949`), the retired task; the instructor summary of `the-transit-that-was-a-star` says 2.37 where the lesson's answer is 2.36 (`exoplanet-sequence.js:1752` against `:1012` and `:1766`); the student hint on `predict-the-marks` refers to several crosses when one is shown.
- **Wording:** English table captions in `js/powerLawWidgets.js` (new `table(v)` hooks from #1007) are not `t()` keys; the objectives of five held lessons state their own predictions' answers.

### 5.4 New public claims against the evidence register

`docs/evidence-status.md` (from `tools/evidence-status.json`): all 104 anchors resolve and the three files the scan covers show no unanchored claim line; the scan covers only the README, the adopter guide and the 2.0.0 changelog section, so most other public text is outside it. The three `r4-*` register rows still say "planned, nothing run yet" (dated 2026-11-13); that understates the evidence.

Internal read of 52 claim groups (public pages, the manual, teaching pages, Library cards, in-app claim strings, lesson summaries): 25 OK, 10 OVERSTATED, 15 UNSUPPORTED, 1 NOT-RUN-CLAIMED. None of the six items the maintainer marked NOT RUN (fluent Spanish review, device runs, screen-reader runs, observed students, external scientist review, external WCAG audit) is claimed as done, with one exception that predates 3.0: `OFFLINE_AND_LOW_END.md:202` gives frame rates "on the same Chromebook" while the file says no Chromebook was tested.

Re-derived by me: "146 guided investigations (120 in the simulation + 22 in the labs)" in `CITATION.cff:21`, `.zenodo.json`, `paper.md:26` (the sum is 142; four of the 146 Library entries are retired-lesson redirects); the in-app scenario tutorial says "Fifty-three scenarios" and "Cincuenta y tres" where there are 61 (`js/i18n/en.js:733`, `es.js:445`; unchanged since September 2026); `PHYSICS_VALIDATION.md:942` says "the 442 checks" where the file's own total is 517; the README still names `v2` as a CI branch (`README.md:519`). Reported by the read and not re-derived: the adopt page's "107 of 146 at three depths" (20 of the 107 have two); the adopt page's 124 lessons; the changelog's "127 translated lesson files" (124 files are under `js/data/investigations/es`); the adopter guide's lab counts (4 and 17 against 9 and 22); `paper.md` "has never been raised" for the initial-download budget (it was raised several times on `v4`, and is below the 3.0 figure); the conformance report stamped 3.0.0 while citing `v4` checks (0 Supports, 39 Partially supports); the README's "what a 2019 Chromebook actually gets"; and `ACCESSIBILITY.md` saying four resonance instruments have no Run control where another passage says they were fixed.

Scenario cards the project's own review contradicts (all unchanged since 3.0 and still in the app, the Library and the manual; each is an OPEN row of section 3.2, and the ledger's own reasons say what is true): Kuiper Belt called accurate (a schematic ladder at 2.0 to 3.4 AU); Tidal Disruption Event calls a 2,000 solar-mass hole supermassive; GW150914 says the holes emit gravitational waves while spiralling in; the pulsar cards claim millisecond spin and the PSR B1257+12 planets (the world has spin periods of 0.19 to 1.6 s and three planets at one distance); TRAPPIST-1 asks whether the student can keep it stable when the planets do not pull each other as shipped; Habitable Zone Lab says Mars is outside the zone (the review measured it inside); Exoplanet Characterization Lab gives 2.7 millionths of an AU where the measured value is 2.72e-5; Triple BH says one hole is ejected and two merge (neither happens); Binary BH promises jets (none are drawn).

### 5.5 Translation drift (434's structure diff rerun, and a number comparison)

- `npm run i18n:structure` passes: explained by rule `{"source-order":3,"unit-display":135}`, unexplained by kind `{}`. `i18n:check` passes. English and Spanish step counts are equal for all 120 lessons at every depth. These are automated.
- A comparison of every number in the English and Spanish text of every step (15,107 text fields; Spanish read through its positional shadow; decimal comma, thousands marks, units and number words normalized) flagged 38 fields. 36 are explained: billions written as thousands of millions, Gyr written as Myr, a number written in words in one language, an entity against a symbol. Two are drift, both minor: `why-two-lines-become-one` / `does-more-r-always-help`, whose English explanation gives 16.2, 17.6 and 16.6 and says the value "barely moves" while the Spanish gives two of the three and says it "se estabiliza cerca de su límite"; and `a-binary-stars-orbit` / `eight-epochs`, whose Spanish prompt says "than with 12 epochs" where the English prompt names no baseline (the Spanish is the clearer). Also the tutorial scenario count of section 5.4 (both languages).
- This is an automated diff and an internal read. No fluent reader of Spanish has reviewed these texts; that review is NOT RUN by maintainer decision, 2026-12-17.

## 6. The corpus, saved worlds and share links

Corpus (`tests/compat`, against the archived readers of 2.0.0 and 3.0): 11 suites, 345 tests, all pass. The 306 fixtures: `tests/taskChangeContract.test.js` (a 3.0 progress record, the retired step's shown-as-earlier text, the backup, the submission token and the report file), `tests/retiredInvestigation.test.js` (every retired or merged investigation id resolved through the retired-investigation record by the lesson route, progress, assignments, course pins and reports; never `js/data/sequenceAliases.js`), `tests/lessonStepPins.test.js` and the assignment, submission and report suites (16 suites, 598 tests, all pass); the old-progress and old-report fixtures of the 3-D and mission guides (`tests/fixtures/lab3d-guides`, `tests/fixtures/mission-lab`) and the Observatory guides' v3 steps, with the guide and evidence suites (10 suites, 335 tests, all pass).

Saved worlds and share links (a sweep of my own, over all 61 sandbox scenarios, settings level):

| Direction | Result |
| --- | --- |
| A link made by the 3.0 writer (seeded, settings pinned), read by this tree | 61 of 61 rebuild the same settings (revision 1, retained) |
| A link made by this tree, read by the 3.0 reader, scenario at revision 1 | 40 of 40 give the same settings |
| A link made by this tree for a scenario at revision 2, read by the 3.0 reader | 21 of 21 refused: "This link was made by a newer version of Gravitas. Reload the page and…" |

Two settings were added since 3.0 (`body_labels` default `"all"`, `drawing_style` default `"auto"`); a 3.0 link takes their defaults and a 3.0 reader ignores them. No default changed and none was removed. The 21 scenarios at revision 2: `binary-star-system`, `lagrange-point-lab`, `rogue-encounter`, `neutron-star-collision`, `white-dwarf-binary`, `slingshot`, `solar-system`, `coma-cluster`, `alien-dyson-swarm-collapse`, `stellar-nursery`, `supermassive-bh`, `stellar-graveyard`, `micro-bh-swarm`, `compact-object-zoo`, `hungry-hungry-holes`, `supernova-remnant`, `black-hole-billiards`, `intermediate-mass-bh`, `sagittarius-a`, `galactic-center`, `quasar-cannon`; each keeps revision 1 as `retained`. The scenario suites pass (14 suites, 827 tests: revisions, files, producer table, packs, the catalog and surface ledgers, the lesson standard and the Node half of the lesson golden; and 8 suites, 1,266 tests: geometry slices, world facts, settings, review and numerics). The documented migration is `SCENARIO_REVISIONS.md`.

Not done: the bodies built from a 3.0 link for the 14 revised scenarios that the pack test (`tests/scenarioPackRevisions.test.js`, 7 ids) does not name were not compared with a 3.0 build; the sweep above is at the settings level and the retained-row mechanism is exercised by a fixture. The world golden (`e2e/golden/world-construction.json`, `e2e/worldConstruction.spec.js`) is a browser test and was not run.

## 7. Budgets, ceilings and the instructor closure

Against 440's table (D-R4-440P-01 and -02) and the files, at the tip:

| Item | Recorded | At the tip |
| --- | --- | --- |
| `js/data/instructorContent.js` lines, ceiling | 6,690 (3.0: 6,761) | 6,690, ceiling 6,690 |
| `listening-to-spacetime.js` lines, ceiling | 1,541 (3.0: 1,517; 24 over) | 1,541, ceiling 1,541 |
| `a-universe-of-stars.js` lines, ceiling | 1,805 (3.0: 1,786; 19 over) | 1,805, ceiling 1,805 |
| `instructors` route ceiling, sources | 2,507.2 KB, 53 requests | 2,507.2 KB, 53; measured 2,496.6 KB, 53 |
| `instructors` route ceiling, build | 1,906.3 KB, 2 requests | 1,906.3 KB, 2; measured 1,898.1 KB, 1 |
| Instructor closure files | 345, cap 345 | 345 |

Since 3.0 in `tools/module-size-ceilings.json`: 2 entries raised (the two lesson files above, to their present size), 27 lowered, 4 added (`js/i18n/en.js`, `en.rest.js`, `es.js`, `es.rest.js`) and 9 removed. The closure cap was not raised, by maintainer decision. Number ratchet: 184 entries at 3.0, 174 now; one new entry, `js/conservationReadoutView.js` 0 to 2 (code moved out of `js/render.js`).

Other ceilings since 3.0: the deferred-JavaScript limit in `tools/bundle-budget.mjs` 3,125.5 to 3,711.5 KB (+586.0 KB, the deferred raises of the register); first-visit precache 5,417,548 to 5,948,488 bytes (+530,940) and idle precache 1,697,439 to 1,730,156 (+32,717) in `tools/data-budget.json`; in `tools/route-budgets.json` 56 numeric values raised and 35 lowered (the route ceilings were last set to the measurement plus the margin in force by D-R4-439P-01 and D-R4-440P-02, none raised there); `tools/budget-policy.json` initial download 830 to 784.5 KB and the cumulative allowance cap 1,139.7 to 1,725.7 KB. Budget policy mode is "exact" (switched off; files consistent); the cumulative deferred cap's "exact" policy question both external reviews raised is the maintainer's (443 carries it).

Measured here (local build, Node 22.23.5, Linux, `node build.js` then the checks; nothing written): initial download 780.9 KB of 784.5; **deferred JavaScript 3,800,631 bytes gzipped, 3711.6 KB against a ceiling of 3711.5 KB (3,800,576 bytes): 55 bytes over, so `npm run budget:check` exits 1 on this machine**; data budgets all within (first-visit precache 5,948,488 of 5,948,488, idle 1,725,436 of 1,730,156); every route within its ceiling (`npm run budget:routes`, ceilings pinned at `34ade8fb1`: for example Kepler's Laws 2,516.2 KB in 138 requests against 2,524.7 and 138 from sources, 806.2 KB in 79 against 809 and 80 from the build; the largest lesson 2,981.4 KB in 152 against 2,992.3 and 152, and 1,076.6 KB in 89 against 1,080.7 and 90; Home 2,017 KB in 112 against 2,025.5 and 113, and 573.3 KB in 62 against 575.9 and 63). The local deferred figure is from a different Node build than CI's, and the project treats CI as the gate: CI on the head of #1041 (`bce79e9f8`, whose tree is identical to the merge `a75d660`) ran 34 checks green, 7 skipped, 0 failed, including the production build and the aggregate `CI`. Pushes to `v4` run no CI (D-R4-CI-08), so there is no run on the merge commit itself. No ceiling was moved. The local overrun is recorded as an observation (R-9), not as a failure.

Instructor closure and bundle: the closure holds 345 files; 321 of them changed since 3.0; none changed since the last commit of the ciphertext (`ca279f96c`, 2026-12-17, "Rebuild the instructor bundle…"). The queue rebuilds the instructor bundle; **no owner rebuild is owed.** The passphrase was not handled, `instructors:check` was not run and the bundle was not built; `npm run instructors:validate` and `instructors:audit` pass (1,185 documents rendered and nothing written; every file that can change the materials is in the digest). The unlocked instructor view with real materials was never measured (D-R4-412M-07; the maintainer's).

## 8. Checks run (automated), on the exact tree

All logs were written to files; excerpts only here.

| Check | Result |
| --- | --- |
| `ledger:check`, `surface-ledger:check`, `catalog:check` | pass (173 rows and 69 scenarios; 93 rows; current) |
| `author:check`, `author:strict`, `author:standard` | pass (120 investigations, 1,604 steps; 291 recorded findings, none new) |
| `i18n:check`, `i18n:structure` | pass (unexplained: none) |
| `instructors:validate` | pass (1,185 documents rendered, nothing written) |
| Revision record generator, check mode (`tools/build-revision-record.mjs --check`) | current, 142 rows (there is no `tests/revisionRecord.test.js`; the generator's own check is the check) |
| `node tools/dynamics-runs.mjs --check` | the engine runs are current |
| `tests/introCourses`, `tests/changeGuide`, `tests/decisionRegister` (after `git fetch --unshallow`) | 3 suites, 94 tests pass |
| The compatibility corpus `tests/compat` | 11 suites, 345 tests pass |
| Jest chunks: retired-investigation and task-change group; scenarios and ledgers; guides, evidence and i18n; lesson suites; geometry and world facts | 16 suites 598 tests; 14 suites 827; 10 suites 335; 30 suites 640; 8 suites 1,266: all pass. Total of all chunks 92 suites, 4,105 tests, 0 failures, no retry needed |
| `npm run lesson:golden:dom` as named | refuses without `--regenerate-lesson-golden` (exit 2) and would re-record; not passed. The saved screens were instead compared by running `e2e/lessonGolden.spec.js` in compare mode (Chromium, 2 workers, traces off, port 4527): **54 passed** (16.5 min) |
| Every generator node's own check (`generate.mjs --check --only <node>`), 25 nodes: registries, capabilities, catalog, lesson-text, manifest, cards, compute, teaching, library, adoption, preload, thumbnails, scene, instruments, glossary, ledger, surface-ledger, irreversible, validation-data, tools-index, docs-map, conformance, sw, dynamics-runs, world-golden | 24 exit 0; `cards` failed first for want of a browser (the repository's Playwright looks for a browser build that is not installed here) and passes when `PLAYWRIGHT_BROWSERS_PATH` points at a directory that links the installed build; `world-golden` has no check (`check: null`, tested by a browser spec). Not run: `instructors`, `manual` (LaTeX), `build` and `docs` as nodes (the gate's `docs`, `manual` and build checks are in the next row and the budget row) |
| The gate's quick tier, one check at a time, all but `instructors` (43 checks: format, lint, architecture, author:strict, i18n, links, test-policy, deps (0 vulnerabilities), ephemeris, mission, sw, capabilities, registries, catalog, catalog-review, sdk-extensions, docs, instructors-validate, instructors-digest, vendor, thumbnails, manual, teaching, library, adoption, activities, tripwire, tools-index, storage-matrix, budget-policy, lesson-golden, docs-map, cards, scene, ledger, surface-ledger, irreversible, engine-runs, and the five structure checks) | all 43 exit 0 (the structure checks pass with the caveat that raw sources were not fetched) |
| `node build.js`, `budget:check`, `budget:data`, `budget:composition`, `budget:routes` | build ok; `budget:check` exit 1 by 55 bytes locally (section 7); data, composition and routes ok |

Internal review (not automated): the sid and answer comparison of section 5.1, the 40-row verification of 5.2, the leak read of 5.3, the claims read of 5.4, the number comparison of 5.5, the independent inventories of section 3 and the staleness computation of section 4. A green check above is not evidence for any of these.

## 9. NOT RUN

- `npm run release:check -- --fast` as a single command: its quick tier includes `instructors:check`, which this work must not run. Every other quick-tier check was run one at a time (section 8); the gate's slow tier is skipped by `--fast` by definition.
- `npm run lesson:golden:dom` as named (re-records; refused without its flag); replaced by the compare-mode run of its spec.
- `instructors:check`, the instructor bundle build, any handling of the passphrase.
- The fluent Spanish review, device runs (real phones and tablets) and screen-reader runs: NOT RUN by maintainer decision, 2026-12-17. No claim of them is made.
- `npm run surface-ledger:measure` (writes a tracked file and needs a browser): the surface measurements are not refreshed (R-7).
- The world golden and the rest of the browser suites; the 13 scenario captures that need a real GPU; phone-width screens of Home, the entry card, the lesson panel and the instrument help; the assist and binary-run sweep plots in a browser.
- The full Jest suite in one command (run in chunks: section 8); the five flake-watch tests (section 10).
- A comparison of 3.0 and current built bodies for 14 revised scenarios (section 6).
- `tests/revisionRecord.test.js` does not exist; Prompt 433 has no record (section 2).
- Whether the headless authoring tools skip a rule: the crater-list fetch (`/frames/craters-regions.json`) fails in the Node shim and prints a warning in `author:check`, `author:strict` and `author:standard`, all of which pass (R-9).

## 10. Flake-watch tests (listed, not run, not fixed)

These pass only on retry in earlier runs: `e2e/worldHistory.spec.js` "each one is reached, pressed and does what it says"; `e2e/rvSchedule.spec.js` "closing the panel stops both arms"; `e2e/drawingStyle.spec.js` "it names the style, saves a keyboard choice and leaves the world alone"; the orbit-geometry marker presses (`e2e/orbitGeometry.spec.js`); and the instrument-collections link race. No retry was needed in anything run here.

## 11. Defects filed, as named repair prompts

None is fixed here. Label for each repair, owner, evidence and what it must do. Items marked "re-derived" were reproduced by a second method in this work; the rest are findings of the read.

| Repair | Owner | What it must do | Label | Evidence |
| --- | --- | --- | --- | --- |
| **R-1** Record the retired step of What Is a Measurement? | 403 (D-R4-403-01) | Add `twenty-marks` to the `retired` map of the depth file with successor `marks-to-a-target`, release 3.1 and `was` in both languages; correct the ledger row; correct the instructor overview, features and misconception text (`depth/measurement-sequence.js:918`, `:949`, `:966`) that still describe five marks and "(64)"; fix the `predict-the-marks` hint ("the crosses") for one mark. | visible, instructional | re-derived (git, source) |
| **R-2** Give four changed tasks new ids | 332, 362, 376, 385 | `weighing-stars/which-measurement-limits-you`, `sampling-a-posterior/refuse-a-short-run`, `the-turning-sky/predict-tomorrow`, `the-first-rung/predict-the-maser-check`: new ids, old ids in `retired` with successor and `was` text in both languages; or, if the maintainer holds they are rewordings, record why the stored index still reads right. Separate rulings for the maintainer: the four `missing-mass` depth moves (358) and the two extended free-text prompts (352, 398). | visible, instructional | re-derived for the four |
| **R-3** Re-read the stale rows, and make the ledger able to see staleness | each row's owner; tool: 297 | (a) Re-read the 125 rows in section 4, the 50 touched by #1032 or #1041 and the 11 that still say VERIFIED first, and correct the 21 rows of section 5.2 (the sentences named there). (b) Change `node tools/catalog-ledger.mjs --record` so a closed row's hash is not re-recorded unless the row's text changed in the same commit or carries a named "re-read" stamp, and have `ledger:check` list rows whose sources changed after their text. | invisible | computed (section 4); 21 rows read |
| **R-4** Close the 22 OPEN scenarios and the four with no reason | 462 (10), 463 (4), 465 (7), 466 (1) | Make each measured correction or reframing (section 3.2 and the ledger's reasons), including the public cards that state what the review contradicts (section 5.4); write the missing reasons for the four 463 rows; the 13 captures that need a real GPU stay NOT RUN until a person with a GPU runs them. | visible | ledger; the claims read |
| **R-5** Stop prediction steps opening on their answers | 383, 404, 386, 399, 403, 411, 379, 391, 406, 398, 409 | The leaks of section 5.3: open each panel away from the answer or withhold the rows (the same form as the five held-back predictions), reorder the two layouts that put a deeper step before a core prediction, and bring the five register-listed unheld predictions into line. | visible, instructional | the read; the readouts were run, not repeated |
| **R-6** Correct the public counts and claims | adoption pages 490; Home dialogs 487; the documentation facts (`tools/project-metadata`, `fact` markers); the two instructor summaries 394 | The statements of section 5.4: 146 against 142; "Fifty-three scenarios"; 124 lessons; 107 of 146 at three depths; the lab counts; "has never been raised"; the conformance stamp; the Chromebook label and the unmeasured frame rates; the 442 checks; 127 files; the `v2` CI branch; the instructor summary of `the-transit-that-was-a-star` (2.37 against 2.36). Add the Unreleased changelog, the accessibility documents, the teaching pages and the Library cards to the evidence scan. | visible for in-app strings, invisible for documents | counts re-derived; the rest the read |
| **R-7** Re-measure the surfaces | 497 | Run `npm run surface-ledger:measure` in a browser on the tip and record the figures; the measurements predate #1004, #1007, #1012, #1016 and #1032. | invisible | git history |
| **R-8** Ledger record gaps | each row's owner | The 19 REVISED rows with an empty `reason` (`a-variable-star-from-frames`, `counts-to-magnitudes`, `flares`, `how-fast-does-the-star-spin`, `inside-a-star`, `ios-fire`, `scaling-the-main-sequence`, `signal-noise-and-exposure`, `standard-candles`, `the-expanding-universe`, `the-limit`, `the-saturated-star`, `the-shape-of-expansion`, `tides-that-move-the-moon`, `two-greenhouse-models`, `what-a-ccd-records`, `what-a-telescope-resolves`, `why-two-lines-become-one`, `why-venus-is-hot`); the `what-the-density-says` label; `a-night-at-the-telescope` says "(open item)" and holds none; the one Spanish translation drift of section 5.5 (409). `ledger:check` demands a reason only of DEFERRED and CONSOLIDATED rows. | invisible | re-derived |
| **R-9** Observations to confirm | 392, the budget owner | The local deferred-JavaScript reading 55 bytes over its ceiling on Node 22.23.5 (CI green on the same tree): record which Node build the ceiling is measured on, or have CI print the figure; confirm that no authoring rule is skipped by the crater-list fetch warning. | invisible | measured |

## 12. Known open items carried, not fixed

- 13 stale scenario captures that need a real GPU: galactic-center, supernova-remnant, compact-object-zoo, intermediate-mass-bh, sagittarius-a, binary-star-system, solar-system, slingshot, rogue-encounter, alien-dyson-swarm-collapse, hungry-hungry-holes, black-hole-billiards, lagrange-point-lab.
- 12 deferred ceiling raises since 3.0 whose register rows are hard to find by merge number (section 7 gives the totals).
- The number-ratchet entry `js/conservationReadoutView.js` 0 to 2.
- Two wording leftovers: the English My work "Resume" against "Continue"; the Spanish "Terminado" and "Terminada".
- Unchecked phone-width screens (Home, the entry card, the lesson panel, instrument help); the assist and binary-run sweep plots unseen in a browser.
- The two lesson files over their 3.0 size (`listening-to-spacetime.js` 1,541 against 1,517 and `a-universe-of-stars.js` 1,805 against 1,786); the closure cap is not raised, by maintainer decision.
- AUDIT-012 parts 3 to 6 unimplemented and AUDIT-017 not assessable from the public repository.
- Ratification: the register has 1,316 rows whose status cell is DELEGATED and 104 PROPOSED at this tip (the figure given for this work was 136 delegated rows; a count of the status cell does not give that number), and the lowered test floors; all await the maintainer. None is marked ratified here.
- The cumulative deferred cap "exact" policy question is the maintainer's (443 carries it); 443 and 444 follow this record.

## 13. Second pass (measured on `c61b3c26d`)

A second reconciliation of the whole catalog, after the repairs that merged since section 1 to 12 were measured. It is a record only: it fixes no row, no lesson, no test, edits no generated file, no budget, no ceiling and no module-size limit, and marks no register row ratified. Sections 1 to 12 above are the first pass, left as written; this section says what changed since and what is still open.

- Measured on `v4` at `c61b3c26ddbf5487abfcd9b0b1be0ad2e6384ecb` (Merge #1069). `git fetch` was run first, with full history and tags; `origin/v4` and the branch start were the same commit. This branch adds this section and one register row on top of that tree; every inventory and check below was run on that tree before either was added.
- First pass tip: `a75d660591308370f39751d50559a6bd91779649`. Since it: 10 first-parent landings (#1046, #1049, #1050, #1056, #1059, #1061, #1063, #1065, #1068, #1069, carrying #1044 to #1048 and #1051 to #1067), 236 commits, 274 files, 7,176 lines added and 2,747 removed. Since the `v3.0` tag (`ce1d59561963338645b880aecb20e89ed899c396`): 4,701 commits, 252 first-parent landings, 4,644 files.
- Authority: D-R4-412V-01, D-R4-429V-02 (as in the first pass) and the maintainer rulings of 2026-12-18, cited here and not counted as defects: (a) the four `missing-mass` steps `a-different-way-to-read`, `fit-it-both-ways`, `the-prediction-mond-makes` and `does-the-curve-decide` moved from core to advanced depth: accepted; (b) the free-text prompts `black-holes` / `say-what-scales-with-what` and `the-rotating-disk` / `say-what-it-assumes` extended with a sub-question: accepted as the same task; (c) the worlds of `triple-bh-system`, `pulsar-system` and `millisecond-pulsar` stay as they are (only the corrected cards stand): accepted; (d) `bending-light` / `predict-a-new-body` stays one step.
- Automated checks and internal review are kept apart. A green check is never counted as a review. "Internal read" means the text was read against the tree; nobody read the Spanish who is fluent in it (maintainer decision, 2026-12-17: NOT RUN). Three readers each took one area (lessons and leaks; public claims and scenario cards; translation and the phone-width layout) and were given no conclusion; where a finding rests on one read and was not re-derived by a second method, it says so.

### 13.1 Result in brief

| Question | Answer |
| --- | --- |
| Does each ledger match a freshly generated inventory? | **Yes, with no missing and no extra row** in all three. Investigations 146 = 146 (120 live lessons, 4 retired, 22 guides), scenarios 69 = 69, surfaces 93 rows against 34 navigation surfaces, 183 HTML pages, 21 dialog markers and 63 route-parameter reads (13.2). |
| Is any row stale (its source changed after its recorded review)? | **Yes, 5 of 173**, by the git-history rule: `architectures`, `why-we-cannot-see-earth`, `what-is-a-gravitational-wave` (a Spanish loader line added by #945), `gravity-assist` (the same line and one new English sentence from #981) and the retired row `populations-i-and-ii` (the retirement itself, #844). None is on the re-read list (`docs/catalog-reread-list.md` named 130 rows when it was written, and not these); `ledger:check` cannot see them (13.3). The first pass had 125. |
| Rows still open | Catalog: 5 investigation rows OPEN in one or both fields, all five by the maintainer's dated decision D-R4-412-13 or the metallicity records; **0 of 69 scenarios** (first pass: 22); 0 of 93 surfaces (13.4). |
| Does every changed task have a new sid? | **Yes.** All 233 step ids removed since 3.0 are in a `retired` map with a successor (first pass: 228 of 229); the four tasks that changed under their own id have new ids; no step changed task meaning under its own id since the first pass (13.5). |
| Leaks, claims, translation | Of the first pass's 13 leak items, 11 CLOSED, 2 PARTLY, 0 OPEN. Of the 15 public-claim items, 11 CLOSED, 3 PARTLY, 1 OPEN; one new wrong count found (`paper.md:28`). Translation drift: 1 first-pass item closed, 1 still open, 1 new (an English-only widget file) (13.5, 13.6). |
| Corpus, saved worlds, share links | Corpus green (55 suites, 3,511 tests). **61 of 61** sandbox links made by the 3.0 writer rebuild the same settings, and the bodies built from them have the same count, positions, velocities and masses in 61 of 61 (13.8). 24 scenarios are now at revision 2 (first pass 21); links made for them are refused by a 3.0 reader in words. |
| Budgets, instructor closure | Every route, the initial download, the deferred JavaScript total (3,806,070 bytes against 3,806,105: **35 bytes under**, where the first pass read 55 over) and the first-visit tier are within their ceilings; the standing-approval raises CI-60 to CI-70 add up to the files (13.9). Every source hash of the instructor manifest matches the file on disk (346 of 346); the ciphertext itself was not checked (13.9). |
| First-pass defects | R-1 CLOSED, R-2 CLOSED, R-3 PARTLY, R-4 CLOSED, R-5 PARTLY, R-6 PARTLY, R-7 PARTLY, R-8 PARTLY, R-9 PARTLY (13.7). |
| New defects | Twelve named repairs, S-1 to S-12, none performed (13.11). |
| Verdict | **The catalog reconciles on rows and dispositions, and does not yet reconcile on staleness: "no missing or stale row" holds for 168 of 173 catalog rows and for every scenario and surface row; five catalog rows are stale by the history rule (S-1).** |

### 13.2 The three ledgers against fresh inventories

Each inventory was written again for this pass by a script that reads the lesson modules, the guide modules, the retired-investigation record, the scenario registry, the 3-D reference list, the HTML on disk and the navigation inventory directly (scripts kept outside the repository). It reuses nothing of the ledger tools. `ledger:check` (173 rows, 69 scenarios), `surface-ledger:check` (93 rows) and `catalog:check` also pass; they are the automated check and this section the independent one.

| Inventory | Tree | Ledger | Diff |
| --- | ---: | ---: | --- |
| Lesson modules that export a lesson (`js/data/investigations/*.js`) | 120 | 120 live lesson rows | empty |
| Lessons moved by the retired-investigation record | 4 | 4 CONSOLIDATED rows | empty (`populations-i-and-ii`, `reading-the-hr-diagram`, `a-stars-life-in-numbers`, `spectra-tell-temperature-and-gravity`; each target lesson exists) |
| Guides (`GUIDES` of the Observatory exoplanet and populations sets, the 3-D lab, the mission lab) | 22 | 22 | step counts equal in all 22 |
| Depths per lesson (core, quantitative, advanced), English | 120 | 120 | all equal |
| Spanish step counts per lesson (core, deeper), and English against Spanish | 120 | 120 | all equal; English and Spanish equal at both levels in all 120 |
| Languages per lesson row (English and Spanish present) | 120 | 120 | equal |
| Duplicate step ids in a lesson (core and deeper together) | 0 | n/a | none |
| Activities, bench labs, courses, sequences (Library) | 6, 4, 6, 11 | 6, 4, 6, 11 | equal |
| `SCENARIO_PRESETS` | 61 | 61 sandbox rows | empty |
| `SCENARIO_INFO` against `SCENARIO_PRESETS` | 61 against 61 | n/a | same set |
| 3-D lab references (`REFERENCES`, R1 to R8) | 8 | 8 `scenario:3d-r1` to `3d-r8` | empty (the ledger lower-cases the id) |
| Scenario owners | 462: 11, 463: 11, 464: 7, 465: 9, 466: 11, 482: 12, 494: 8 | same | no owner outside the vocabulary |
| Navigation surfaces (`tools/navigation-inventory.json`) | 34 | each has a `nav` row; no row names a surface the inventory lacks | empty |
| HTML pages on disk outside `js/fragments` | 183 (193 with fragments) | the first pass's accounting (30 by navigation path, the rest by the two generated families and the four `not-a-surface` rows) | no page added or removed since the first pass, and no surface row changed, so that accounting stands; eight teaching pages changed text |
| `<dialog>` and `role="dialog"` markers (outside tests, tools, docs) | 21 in 14 files | the first pass's 14 dialog elements and 19 dialog rows, unchanged | counted at `a75d66059` and at the tip: equal; no file added or removed |
| Route-parameter reads (`searchParams`, `URLSearchParams`) in `js/` | 63 | the 22 route-family rows and the scan's ignored list, unchanged | equal at both tips |
| Sitemap URLs | 173 | read from the file | unchanged |

The surface ledger holds no per-row source hash, so its staleness cannot be computed from the file. Since the first pass its rows are byte-for-byte unchanged (`git diff a75d66059 HEAD -- docs/surface-ledger.json` is empty); only `docs/surface-measurements.json` changed (re-measured at `464601ab8`, commit `ec9ad7c5e`: 58 states, 1366x800 and 375x812, English and Spanish, 8 states that cannot be set up). The landings after that measurement that changed page files are in S-7.

### 13.3 Staleness: the ledger's rule and the history rule

- `npm run ledger:check` passes. That is a hash comparison, and a hash re-recorded with no change to the text satisfies it. Since the first pass the tool refuses that (`node tools/catalog-ledger.mjs --record` refuses a closed row whose files changed and whose text did not; `--reread <id> --note` writes a dated stamp into the row; `tests/catalogLedgerReread.test.js` fails a branch that changes a hash and nothing else; `docs/catalog-reread-list.md` is the work list). Those were landed by #1051 and #1052 (`0593d0a0f`, `76405e0bf`).
- The history rule, computed again from the 252 first-parent landings since 3.0 (script kept outside the repository): a row's review landing is the last landing at which its written text changed (everything except its hash and the fields the generator derives: source list, shadows, instrument files, depths, step counts, languages, sequences, courses and entries; a `reread` stamp is text); a row is stale when a later landing changed one of its own source or Spanish shadow files. The same script on `a75d660` gives 137 rows (132 investigations, 4 bench labs, 1 course): the first pass's 125 plus guide and retired rows that share one file.

| | Rows |
| --- | ---: |
| Catalog rows | 173 |
| Stale by the history rule at `c61b3c26d` | **5** |
| Stale at `a75d660` by the same script | 137 |
| Rows carrying a dated `reread` stamp or note | 135 |
| Rows whose walk is still `VERIFIED` over changed sources | 0 (the 11 of the first pass are down to 4 VERIFIED rows: `how-far-and-how-sure`, `lagrange-points`, `measuring-the-moon`, `planning-a-transit-campaign`; none is stale) |

The five (each read: the change is in the diff, the row says nothing of it):

| Row (owner) | Landing | What changed |
| --- | --- | --- |
| `architectures` (395) | #945 (`2b6b22abc`, 2026-12-11) | `js/data/investigations/es/architectures.js`: a `messages` loader export added (six lines of wiring, no text) |
| `why-we-cannot-see-earth` (395) | #945 | the same line in its Spanish shadow |
| `what-is-a-gravitational-wave` (353) | #945 | the same, seven lines |
| `gravity-assist` (351) | #945 and #981 (`b5c15f957`, 2026-12-15) | the Spanish loader line; and one sentence added to the optional step `Say it with your own numbers` in both languages that points to the Gravity Assist Lab on the Experiments page and asks the lab's question (`gravity-assist.js:790`, `es/gravity-assist.js:413`) |
| `populations-i-and-ii` (381, CONSOLIDATED) | #844 (`dcd064dbd`, 2026-12-05) | `js/data/retiredInvestigations.js` and `retiredInvestigationWords.js`: the retirement record the row describes (the row's source files are these shared files) |

Four of the five are wiring and one carries a content sentence; none changes a task, an answer or a prompt. They are stale by the definition and filed as S-1. The other 168 rows are not stale by the script: each either has no change to its own sources after its text, or a later text change or stamp.

The 40 rows #1041 re-recorded by hash only (section 5.2) were each re-read in #1053 to #1060: all 40 carry a stamp dated 2026-12-18 and their text no longer contains the first pass's false sentences (spot read of eight: the 2.37 against 2.36 sentence in `the-transit-that-was-a-star` now names 2.37 only as the earlier value; the rows of `what-is-a-measurement`, `lines-and-motion`, `one-planet-every-method`, `a-variable-star-from-frames`, `what-kinds-of-planets-exist`, `the-completeness-curve`, `bending-light` and `how-far-is-that-star` carry stamps and reasons of 868 to 1,715 characters). This was a spot read, not a second full re-read of 135 rows.

### 13.4 Rows by status, and every row still open

Investigation ledger (173 rows; the status counts are unchanged since the first pass, and no row moved between statuses):

| Kind | Editorial | Redesign |
| --- | --- | --- |
| investigation (146) | REVISED 143, OPEN 3 | REVISED 108, REVIEWED CLEAR 29, CONSOLIDATED 4, OPEN 4, DEFERRED 1 |
| activity (6) | REVISED 6 | REVISED 4, REVIEWED CLEAR 2 |
| bench lab (4) | REVISED 4 | REVISED 4 |
| course (6) | REVISED 6 | REVISED 6 |
| sequence (11) | REVISED 7, REVIEWED CLEAR 4 | REVISED 7, REVIEWED CLEAR 4 |
| walk column (173) | VERIFIED 4, NOT VERIFIED 51, NOT RUN 118 | |

Scenarios sheet (69 rows): **REVISED 49, REVIEWED CLEAR 19, DEFERRED 1, OPEN 0** (first pass: REVISED 36, REVIEWED CLEAR 10, DEFERRED 1, OPEN 22).

Surface ledger (93 rows): REVISED 47, REVIEWED CLEAR 33, DEFERRED 9, NOT A SURFACE 4, OPEN 0 (unchanged).

Every written reason: the 19 REVISED rows with an empty `reason` of the first pass now all have one (0 empty reasons in 173 catalog rows and 0 in 69 scenario rows; the tool still demands a reason only of DEFERRED and CONSOLIDATED rows; the 5 such rows have one).

Rows still open or deferred, each with its reason:

| Row | State | Reason |
| --- | --- | --- |
| `transit-photometry` (329) | OPEN, OPEN | D-R4-412-13, 2026-12-11 (the maintainer's): no closing read of its 30 core and 6 deeper steps has been made, so no answer or status is written. |
| `weighing-stars` (332) | OPEN, OPEN | D-R4-412-13; the row says its walk is NOT VERIFIED (the dock leaves under a third of the width open, owner `css/chrome.css`, a recorded decision) and that it carries no stamp because it stays open. |
| `tides` (348) | OPEN editorial, REVISED | D-R4-412-13. |
| `the-metallicity-term`, `which-kind-of-variable` (386) | REVISED editorial, OPEN redesign | D-R4-386-01 and D-R4-412-13. |
| `where-galaxies-live` (402) | DEFERRED | The pinned raw file that holds the r-band magnitude is not in the local data cache and no fetch was approved (D-R4-402-02); the lesson takes fallback 3A and says what the strip cannot do. |
| `scenario:3d-r4` (494) | DEFERRED | The lab runs only the particle at L4; the L1 half of the summary is a second run that only `/lab3d/` makes; showing both changes the reference problem or adds a lab feature, which that work might not do. |
| nine surface rows | DEFERRED | The five foundations-only families and the routes and modes they own, decider: the maintainer (as in the first pass). |

The task names `weighing-the-stars-for-real` as an example of a row open by D-R4-412-13. In the ledger the rows carrying that decision are `weighing-stars` (not `weighing-the-stars-for-real`), `transit-photometry`, `tides`, `the-metallicity-term` and `which-kind-of-variable`. `weighing-the-stars-for-real` is REVISED and REVIEWED CLEAR (re-read in `7b0f0cae0`) and is not open.

**The 22 scenario rows that were OPEN at the first pass: all 22 are closed, 13 REVISED and 9 REVIEWED CLEAR.** They were closed together by the train that carried #1044 and #1048 (landing #1050, `464601ab8`; the ledger rows were recorded in `50694c271`, "Record what changed for the 22 open scenario rows in the ledger"). Each row's written reason was read here.

| Owner | Row | Now | What the row says was done |
| --- | --- | --- | --- |
| 462 | `retrograde-mars`, `interstellar-visitor`, `transit-lab`, `blended-binary`, `keplers-2nd-law` | REVIEWED CLEAR | Read against the card and measured again (60 frames a second, seed 1); nothing to correct. `transit-lab`'s 12% radius ratio is 12.28% and the card stands. |
| 462 | `trappist-1-system` | REVISED | Card reframed in both languages: only the star pulls on the planets as shipped (b's semi-major axis changes by 6.5e-6), so it no longer asks whether the student can keep the system stable. |
| 462 | `exoplanet-characterization-lab` | REVISED | Card figure corrected in both languages: 2.72e-5 AU (27 millionths), not 2.7 millionths. |
| 462 | `orbital-transfer-lab` | REVISED (revision 2) | The opening speed is 5, not 60 (one transfer lasted 0.54 s of play at 60). |
| 462 | `habitable-zone-lab` | REVISED (revision 2) | The masses of Venus, Mars and Ceres corrected; the zone sentence reframed (Mars is inside). |
| 462 | `kuiper-belt` | REVISED | Reframed as schematic: the eight named objects keep their elements, the belt is a ladder at 2.0 to 3.4 AU. |
| 463 | `three-body-sensitivity-lab`, `binary-pair`, `binary-planet-lab`, `circumbinary-planet-lab` | REVIEWED CLEAR | "Written reason (there was none)": read and measured at 30, 60 and 120 frames a second; every claim within tolerance. The four rows with no reason now have one. |
| 465 | `black-hole-lab`, `gw150914`, `binary-bh`, `triple-bh-system`, `pulsar-system`, `millisecond-pulsar`, `tidal-disruption-event` | REVISED | Cards reframed in both languages to what the world does (no jets drawn; one ripple at the merger, none while spiralling in; no hole ejected and none merged in 3,000 time units; spin periods 0.19 to 1.6 s and three planets near 2.1 AU; a 2,000 solar-mass hole is intermediate, one star and no planet). No world, row or setting changed (ruling (c)). |
| 466 | `galactic-collision` | REVISED (revision 2) | Hole masses stated for the scale model (1,200 and 1,000 solar masses); bodies that started in contact moved apart. |

None of the 22 stays open. Three of them were corrected in the world and are now at revision 2 (`orbital-transfer-lab`, `habitable-zone-lab`, `galactic-collision`), which is why the count of scenarios at revision 2 is 24 and not 21 (13.8). The 13 stale scenario captures that need a real GPU are still NOT RUN (section 12).

### 13.5 The combined diff since 3.0, read by area

The diff since 3.0 is 4,644 files and about 672,000 added lines; since the first pass 274 files. It was read by area. Automated pre-passes found the places; the reading judged them. Three readers each worked on one area with no conclusion given; I checked the points marked "re-derived".

**Lessons: task meaning against the revision record.** A new pre-pass loaded all 120 lessons with every depth laid in at `v3.0`, at `a75d660` and at the tip (script outside the repository; re-derived by the reader and by the corpus tests):

| Measure | First pass | Now |
| --- | ---: | ---: |
| Live lessons, 3.0 to tip | 124 to 120 | 124 to 120 |
| Step ids, 3.0 to tip | n/a | 1,980 to 2,074 |
| Step ids added since 3.0 | 359 | 363 |
| Step ids removed since 3.0 | 229 | **233** |
| of which in a `retired` map with a successor | 228 | **233** |
| in no `retired` map | 1 (`twenty-marks`) | **0** |
| Retired keys still steps; successors that are not steps | 0, 0 | 0, 0 |
| Retired entries in all, with `was` text in both languages and release 3.1 | | 268 (17 with no successor) |
| Kept steps whose options, answer, prompt, fields or depth changed under the same sid since `a75d660` | n/a | 4, all the same task |

- **R-1 and R-2 are closed.** `twenty-marks` is in the lesson's own `retired` map (`measurement-claims.js:108`, successor `marks-to-a-target`). The four tasks that changed under their own id have new ids and retired entries with `was` text in both languages: `weighing-stars` / `which-measurement-limits-you` to `which-reading-limits-the-mass`; `sampling-a-posterior` / `refuse-a-short-run` to `predict-which-runs-are-refused`; `the-turning-sky` / `predict-tomorrow` to `predict-tomorrow-on-two-stars`; `the-first-rung` / `predict-the-maser-check` to `predict-the-maser-gap`. Landed by #1047 and #1049 (`17aacd77c`).
- **The retired maps moved by #1051 are a correction of the first pass's own count.** At `a75d660` 22 retired ids sat only in the deeper-steps files, which nothing that reads a retired id loads; the first pass counted them as retired. `d543cf044` (#1051) moved them into each lesson's own map and `ee57a2e4f` made two lesson tests read them from there. The first pass counted maps wherever they sit, so its 228-of-229 overstated what the readers could resolve; it is 233 of 233 now.
- **The four kept steps with a task-bearing change since the first pass:** `a-variable-star-from-frames` / `predict-the-curve` (a number removed from option 4), `a-binary-stars-orbit` / `eight-epochs` (the prompt now names the baseline, "than with 12"), `what-does-plus-minus-claim` / `upper-limit-coverage` (the target moved 95.6 to 95.5, tolerance unchanged), `the-suns-motion` / `read-the-mean-cross` (misconception text only). The other 112 kept steps that differ changed wording or the instrument set-up (84 `tool` changes: readouts withheld or the start state moved).
- **#1064 to #1069 changed no task meaning** in any kept step: they hold answers through `withhold` and `start`, and edit hints and messages (re-derived: the four options-changed steps are the four new ids above; Spanish answer index and option order equal).
- **One acceptance change under a kept sid:** `signal-noise-and-exposure` / `test-the-pairs`: "read-limited" was a read-noise share of 45 percent or more and is now above 50 percent, with a new "30 percent or less" band for the other side. A stored triple such as 77, 45, 40 passed and now does not. The read judges it the same task with a tighter rule; D-R4-306-01 says a reworded step keeps its task and does not name a changed acceptance rule. Filed as S-9 for the maintainer's ruling, not as a breach.
- Five lessons were reordered so that deeper steps follow the prediction they would give away: `the-rotating-disk`, `signal-noise-and-exposure`, `what-is-a-measurement`, `why-two-lines-become-one`, `what-gaia-does-not-see`.
- The four `missing-mass` depth moves and the two extended free-text prompts are rulings (a) and (b), not defects. The 3.0 progress record read against the revised lessons: all 233 removed ids resolve through a `retired` map to a successor and carry the `was` text of the task they set in both languages, so each appears as an earlier answer with its task; `twenty-marks` was the one that did not at the first pass (the task-change contract tests, 13.8).

**Leaks: the answer rules over everything, then the new accessible and instructor-visible strings.** Automated: `author:check` (120 investigations, 1,604 steps: nothing to report), `author:strict` and `author:standard` pass. Those rules read structure, hints and numbers, not the instrument's own readout on a prediction step. Internal read: for each prediction step the first pass named, the step's `tool` set-up was read against the instrument's readout code, and a recording harness fed each step's spec to its instrument and counted what was drawn and written (the reader's scratch harness; canvases were counted, not looked at: no pixel was read for the three steps whose mock canvas failed). The new test files `tests/predictionsHeld.test.js` and `tests/predictionsHeldMore.test.js` (71 tests, pass) hold the withheld rows by name; a passing test is not the review.

| First-pass leak item | Now | Evidence |
| --- | --- | --- |
| `weighing-the-stars-for-real` / `who-moves-faster` | CLOSED | K1, K2, q and masses withheld (`predictionsHeldMore.test.js:82`) |
| `how-far-is-that-star` / `predict-a-straight-line` | CLOSED | opens at fit 0; chi-square, degrees of freedom, p and verdict withheld at every fit (`:112`) |
| `the-metallicity-term` / `which-way-does-metal-go` | CLOSED (rows; the chart was read in code only: `variablesIIWidgets.js:144`) | coefficient, moduli and distance withheld |
| `what-is-in-this-field` / `predict-the-list` | CLOSED | sources, flags, circles and note withheld; "forty stars" stays as the premise |
| `who-gets-counted` / `predict-what-is-missed` and `reach-of-your-limit` | CLOSED | faint share, missed table and reach rows withheld |
| `inside-a-star` / `predict-the-center` | **PARTLY** | `ratio` and `rhoC` withheld; the panel still prints the dimensionless mass, central pressure and temperature and mu = 0.6, from which about 77 g/cm3 follows by arithmetic (the reader's arithmetic, not run) |
| `scaling-the-main-sequence` / `predict-the-slope` | CLOSED | fits, exponent and model dots withheld |
| `how-fast-does-it-spin` / `two-maxima-predict` | **PARTLY** | period, alternative and fold withheld; the "What is left out" row still says "The period assumes two maxima a rotation" (`js/i18n/en.smallbodies.js:142`, re-derived) and the empty fold panel is captioned "rotation phase, two turns" |
| `why-the-bright-ones-win` / `predict-the-shells` | CLOSED | shells, mean and bias withheld, no bars drawn |
| `a-variable-star-from-frames` / `predict-the-curve` | CLOSED | opens on the check star; period, amplitude and chi-square withheld; the 0.04 removed from the options |
| order leaks `what-gaia-does-not-see`, `what-is-a-measurement` | CLOSED | the deeper steps now follow `the-distance-moves` and `predict-more-marks` |
| half-the-answer hints in `what-does-plus-minus-claim`, `when-the-method-must-refuse` / `predict-the-line`, the four deeper steps before predictions | CLOSED | hits, coverage, truth and first withheld; deeper steps reordered |
| instructor text against lesson (`what-is-a-measurement` overview, `the-transit-that-was-a-star` 2.37) | CLOSED | `depth/measurement-sequence.js:918`, `:949`, `:966` describe the target step; `exoplanet-sequence.js:1752` says 2.36 |

New strings: the strings added by #1064 to #1069 (about 120 files under `js/data/investigations`, its messages and `lesson-text`) were read for any value a student is asked to predict: none states one. One measure step prints a figure its answer follows from by arithmetic (`crW.b.value.correctionHeld` prints "stretches the radius by 1.108" on `the-correction`, a measure step, low severity; S-5). Two instructor texts now contradict the lesson by rounding: `depth/measurement-sequence.js:999` says the upper limit covers 95.6 percent where the lesson and the instrument say 95.5 (re-derived: lines 1053 and 1677 say 95.5), and `js/data/instructorContent.js:5598` says "three stars give 0.78 +/- 0.46" where the reader found the lesson says 0.77 (the reader's finding; the phrase in the lesson was not found by my search; S-4). No lesson `objectives` or `summary` changed since the first pass, so the first pass's item that five held lessons' objectives state their own predictions' answers is untouched and still open (S-5).

**New public claims, against the evidence register and anchors.** `node tools/evidence-status.mjs --check` passes (docs/evidence-status.md current); the scan now also covers the Unreleased changelog, `ACCESSIBILITY.md`, `ACCESSIBILITY_CONFORMANCE.md`, `library/library.json`, `library/README.md` and the teaching pages (#1049). Of the claims added since `a75d660` that carry a number or a "measured" or "tested" verb (README and generated facts 517, 142, 120 and 124; 15.1 frames a second at four times CPU throttling, one machine, "no Chromebook was measured"; the card figures 27 and 60 bodies; "near 424"; "about 800,000 times its horizon"): each holds against the tree or an anchor. None of the six NOT RUN items (fluent Spanish review, device runs, screen-reader runs, observed students, external scientist review, external WCAG audit) is claimed as done in any added line. One wording risk: `docs/catalog-reread-list.md:111` says the lesson walks ran at "phone (Pixel 7 profile) width", which is an emulation and the sentence does not say so.

**Translation drift (the structure diff rerun).** `npm run i18n:structure` passes (215 units, 2,074 steps; 138 differences, all explained: source-order 3, unit-display 135; 0 unexplained, 0 untranslated, 0 missing files) and `i18n:check` passes (0 stale entries). A skeleton comparison with display strings masked finds English and Spanish identical in all 2,074 steps for `tool.withhold` (124 steps), `start`, `hide`, `rows`, `answer` and the validator source; the Spanish tool differs from English only in `tool.title` and `tool.note`. The four steps whose options changed have the same answer index and option order in Spanish. A number comparison of every English and Spanish text field in the 126 steps (42 lessons) changed since the first pass found no new drift (23 raw flags were number words: "both"/"dos", "half"/"medio", "341 thousand"/"341 mil"). Open from the first pass: `why-two-lines-become-one` / `does-more-r-always-help` (the English lists 16.2, 17.6 and 16.6 and says "barely moves"; the Spanish gives two of three and says "se estabiliza cerca de su límite"; byte-identical to the first pass; S-6). Closed: `a-binary-stars-orbit` / `eight-epochs`. New: `js/powerLawWidgets.js` and `js/powerLawLab.js` hold no `t()` call; the English table captions, column names, titles and canvas labels are English only, and the Spanish lesson tells the student to read the row "Measured precession" (neither file changed since the first pass; S-6). This is an automated diff and an internal read; the Spanish was not reviewed by a fluent reader (NOT RUN).

**What changed after the first pass, read on its own.**

- #1064 to #1069 (held answers, about 35 lessons; merges `b5b208e76`, `425c36b2e`, `b695071a7`, `fd8f1071a`, `dc96b31b1`, `c61b3c26d`): 60 to 76 files each, mostly lesson sources, their Spanish shadows and messages, the label golden fixtures, the freshness stamps and `tools/neutral-start-map.json`. Read for task meaning, answer text and held-row parity as above: no task changed; the readout hold is identical in both languages. #1068 changed `instructors/materials.*` and the manual PDF (the rebuild; 13.9).
- #1062 and #1063 (phone-width layout; 17 files, `css/components.css`, `css/chrome.css`, `js/ui.js`, `js/sandboxTools.js`, `js/bodyLabels.js`, the new `en/es.menuButton.js`): changes no task, no label meaning and no public claim. One new visible word, "Controls" / "Controles", under the menu button (`aria-hidden`; the accessible name stays "Open controls menu"); the toast moves above the lesson sheet at 767 px and below; the size note wraps; body labels keep clear of the page chrome under 560 px. The budgets raised by it are CI-67 to CI-69 (13.9). No test or e2e file was added: its evidence is the register's "looks at 375x812 and 1366x800, English and Spanish" and a recorder figure in D-R4-PHONE-03 (labels over chrome on Home in 8 of 12 frames before, 0 to 1 after). A look at Chromium 375x812 with emulated touch, English and Spanish, of Home, the first-visit overlay and the Spanish lesson panel (Kepler's Laws step 1) found no page error, no horizontal scroll, "Controls" visible under the menu button and Back and Next uncovered; one cosmetic item: the "1 paso = 18,4 h" chip sits on the lower edge of the sheet. That look is an internal read with an emulated touch device, not a recorded walk, and not a device run.

### 13.6 The first pass's public statements, one by one

| Statement (first pass section 5.4) | Now | Evidence |
| --- | --- | --- |
| "146 guided investigations (120 + 22)" in `CITATION.cff:21`, `.zenodo.json`, `paper.md:26` | CLOSED | now 142 (120 + 22) in all, with ADOPTION.md and ADOPTER_GUIDE (`f0cbb38b3`, `f9dc5b88f`, #1049) |
| tutorial "Fifty-three scenarios" / "Cincuenta y tres" | CLOSED | `js/i18n/en.js:733` "Sixty-one", `es.js:445` "Sesenta y un" (hard-coded; no test pins it to the catalog count) |
| "the 442 checks" in `PHYSICS_VALIDATION.md` | CLOSED | fact markers read 517 |
| README names `v2` as a CI branch | CLOSED | README:519 and 540 say `main` and `v3`; `ci.yml:107` `branches: [main, v3]` |
| adopt page "107 of 146 at three depths", 124 lessons | CLOSED | "87 of the 142 at three depths ... and 20 at two" |
| changelog "127 translated lesson files" | CLOSED | a `spanishShadows` fact marker, 124 (`ls js/data/investigations/es` gives 124) |
| adopter guide lab counts (4 and 17) | CLOSED | 10, 9 and 3 |
| `paper.md` "has never been raised" | CLOSED | "raised and lowered since it was first set" |
| conformance report stamped 3.0.0 | PARTLY | the stamp is unchanged; a Basis line says the report covers 3.0.0 and the changes on v4 since (`tools/conformance/product.json`) |
| README "what a 2019 Chromebook actually gets"; `OFFLINE_AND_LOW_END.md:202` frame rates "on the same Chromebook" | CLOSED | "an estimate (not a measurement)"; "one machine ... 4x CPU throttling on the desktop; no Chromebook was measured" |
| `ACCESSIBILITY.md` four resonance instruments with no Run control | CLOSED | six instruments each have Run and Pause |
| instructor summary 2.37 against 2.36 | CLOSED | `exoplanet-sequence.js:1752`, 2.36 (the encrypted bundle was not read) |
| the evidence scan covered three files | PARTLY | widened (above); still outside it: `paper.md`, `CITATION.cff`, `.zenodo.json`, `OFFLINE_AND_LOW_END.md`, `PHYSICS_VALIDATION.md`, the manual and the card strings in `js/i18n` |
| three `r4-*` register rows "planned, nothing run yet" (2026-11-13) | OPEN | `r4-sandbox-reference-cases`, `r4-sandbox-handling`, `r4-page-redesign` unchanged |
| the nine scenario cards the review contradicted | CLOSED in the card, the Library, the manual and the i18n catalogs; **PARTLY** for the Tidal Disruption Event | `tides.js:1359` still says the scenario is "built around a supermassive black hole with stars and planets falling past it" (and the two Spanish copies, `es/tides.js:497` and `lesson-text/es/tides.js:497`); the world is one star and a 2,000 solar-mass hole (S-2) |

New wrong statements: `paper.md:28` says "The 60 that run in the simulation have 1604 steps" where the lessons that run in the simulation are 120 (the sum of 1,604 is over 120 lessons; the fact marker regenerates only the step count; S-3, re-derived).

### 13.7 The first pass's defects R-1 to R-9

| Defect | Status | Evidence |
| --- | --- | --- |
| R-1 Record the retired step of What Is a Measurement? | **CLOSED** | `twenty-marks` in `measurement-claims.js:108` with successor `marks-to-a-target`; instructor text `depth/measurement-sequence.js:918`, `:949`, `:966` now describes the target step; `predict-the-marks` hint singular in both languages; `17aacd77c` (#1049) |
| R-2 Give four changed tasks new ids | **CLOSED** | the four new ids in 13.5; the rulings (a) to (d) stand and are not defects |
| R-3 Re-read the stale rows, and make the ledger able to see staleness | **PARTLY** | (a) the stamps and corrections of #1053 to #1060 (135 rows carry a dated `reread`); the 40 rows of 5.2 and the 11 VERIFIED rows were read; 5 rows are still stale by the history rule (S-1). (b) `--record` refuses a bare hash, `--reread` stamps, `tests/catalogLedgerReread.test.js` fails a branch that changes only a hash (`0593d0a0f`); `ledger:check` alone, on one tree, still cannot see a hash re-recorded before the tool existed (that needs a base ref and history; the five are such cases) |
| R-4 Close the 22 OPEN scenarios and the four with no reason | **CLOSED** | 0 OPEN of 69; 22 closed (13.4); the four 463 rows have reasons; the GPU captures stay NOT RUN. The Tidal Disruption Event wording in a lesson is S-2 |
| R-5 Stop prediction steps opening on their answers | **PARTLY** | 11 of 13 items CLOSED; `inside-a-star` / `predict-the-center` and `how-fast-does-it-spin` / `two-maxima-predict` PARTLY (13.5; S-5) |
| R-6 Correct the public counts and claims | **PARTLY** | 11 of 15 statements CLOSED, 3 PARTLY, 1 OPEN; one new (13.6; S-3) |
| R-7 Re-measure the surfaces | **PARTLY** | re-measured at `464601ab8` (`ec9ad7c5e`); #1056, #1063 (and #1062), #1065 and #1069 changed page files after it (S-7) |
| R-8 Ledger record gaps | **PARTLY** | the 19 empty reasons: CLOSED (0 empty); the `what-the-density-says` label: CLOSED (the row now says RETIRED, with the earlier rewording as history); the "(open item)" in `a-night-at-the-telescope`: CLOSED; the Spanish drift of `does-more-r-always-help`: OPEN (S-6) |
| R-9 Observations to confirm | **PARTLY** | the deferred-JavaScript reading is now 35 bytes under its ceiling on this machine (3,806,070 of 3,806,105; CI measured 3,806,052 on `5ee285217`), so the overrun is not reproduced; which Node build the ceiling is measured on is not recorded in the files (the notes name "Node 22.23.5 on Linux" for the route ceilings only); the crater-list fetch warning (`ERR_INVALID_URL` for `/frames/craters-regions.json`) is still printed by `catalog:check` and the authoring tools, which pass (S-12) |

### 13.8 The corpus, saved worlds and share links

Corpus, run on this tree (Jest, `NODE_OPTIONS=--experimental-vm-modules`, in groups):

| Group | Suites | Tests | Result |
| --- | ---: | ---: | --- |
| `tests/compat` (archived readers of 2.0.0 and 3.0: records, assignment link, submission, report, guide items, scenario and world-link revisions) | 11 | 345 | pass |
| the task-change contract (a 3.0 progress record, the retired step's shown-as-earlier text, the backup, the submission token, the report file), `retiredInvestigation` (every retired or merged investigation id through the retired-investigation record: the lesson route, progress, assignments, course pins, reports), `lessonStepPins`, the assignment, submission and report suites, `coursePack`, and the 3-D lab, mission lab and Observatory guide suites with their old-progress and old-report fixtures | 20 | 774 | pass |
| `catalogLedger`, `catalogLedgerReread`, `decisionRegister`, `surfaceLedger`, `introCourses`, `changeGuide` | 6 | 171 | pass |
| scenario catalog, ids, packs, pack revisions, geometry, review, numerics, legacy keys | 16 | 2,150 | pass |
| `predictionsHeld`, `predictionsHeldMore` | 2 | 71 | pass |

Every retired or merged investigation id resolves: 4 of 4 (`retiredInvestigation.test.js`); none resolves through `js/data/sequenceAliases.js`.

Share links (a sweep of my own over all 61 sandbox scenarios, with the tree of the `v3.0` tag unpacked next to the tip, both in plain Node; settings level, then body level):

| Direction | Result |
| --- | --- |
| A link made by the 3.0 writer (seeded, settings pinned), read by this tree | **61 of 61** rebuild the same settings (the 3.0 reader agrees on all 61); the only keys that differ are the two settings added since 3.0 (`body_labels`, `drawing_style`), which take their defaults; no default changed, none was removed |
| A link made by this tree for a scenario at revision 1, read by the 3.0 reader | 37 of 37 give the same settings |
| A link made by this tree for a scenario at revision 2, read by the 3.0 reader | 24 of 24 refused: "This link was made by a newer version of Gravitas. Reload the page and…" |
| The world built from a 3.0 link (this tree at the retained revision 1 against the 3.0 build, through the same `tests/scenarioDigest.js` logic; seeds 1 and 0x5ca1ab1e for equal against different, field by field at seed 1) | 61 of 61 have the same body count, positions, velocities and masses at seed 1; 45 are identical in every field but the clock (`creationTime`); 16 differ in a non-dynamical flag the tip adds or sets (`pulsarDeclared`, `isPulsar`, `isEarth`, `faceLocked`, `drawAs`, `giantType`) |

The 24 scenarios now at revision 2 (the first pass's 21 and `habitable-zone-lab`, `orbital-transfer-lab`, `galactic-collision`): `neutron-star-collision`, `white-dwarf-binary`, `stellar-graveyard`, `galactic-center`, `supernova-remnant`, `compact-object-zoo`, `intermediate-mass-bh`, `galactic-collision`, `micro-bh-swarm`, `supermassive-bh`, `sagittarius-a`, `binary-star-system`, `solar-system`, `slingshot`, `rogue-encounter`, `quasar-cannon`, `alien-dyson-swarm-collapse`, `hungry-hungry-holes`, `black-hole-billiards`, `stellar-nursery`, `habitable-zone-lab`, `coma-cluster`, `lagrange-point-lab`, `orbital-transfer-lab`. The 61 scenarios are the same ids as at 3.0; none was added or removed. This closes the first pass's "not done" for the 14 revised scenarios that the pack test does not name: they were built here at the retained revision 1 and compared body for body with the 3.0 build.

Saved worlds: the archive, collection and world-link records of `tests/compat` (3.0 and 2.0.0 readers against this tree's writer, and this tree's reader against their writers) pass; the share-link sweep above is the world part. The browser tests of saved worlds (`e2e/worldConstruction.spec.js`, the world golden) are NOT RUN. The documented migration is `SCENARIO_REVISIONS.md`. One observation (S-10): `tests/compat/harness.js` unpacks `f9277ff8e` as "3.0" (and `tests/referenceCases.test.js:381` says "f9277ff8 (tag v3.0)"), while the tag peels to `ce1d59561`, 298 commits later; the 28 files of `js/` and `sdk/` that differ are wording and constants (for example "Prompt 103" and "Carl" scrubbed from comments and instructor text), none a reader of a link, a record or a progress file, so the compat result holds, but the label is not the tag.

### 13.9 Budgets, ceilings, the register and the instructor closure

Measured here (Node 22.23.5, Linux; `node build.js` then the checks; nothing written to a tracked file):

| Item | Recorded | At the tip |
| --- | --- | --- |
| Initial download | 784.5 KB | 784.3 KB of 784.5 (ok) |
| Deferred JavaScript, gzipped | 3,716.9 KB (CI-70) | 3,806,070 bytes = 3716.9 KB of 3716.9 (ok; 35 bytes under the limit of 3,806,105; first pass: 3,800,631, 55 over a limit of 3711.5) |
| First-visit precache | 5,953,259 bytes | 5,953,227 (ok, 32 under) |
| Idle precache | 1,730,156 bytes | 1,728,474 (ok) |
| Packs, composition | | ok |
| Routes (`budget:routes`, built and sources; browser build 1243 linked as 1248) | measured at `34ade8fb1` | **every route within its ceiling** (for example front door 576.1 KB in 62 requests built, instructors 1,898.7 KB in 1) |
| `js/data/instructorContent.js`, `listening-to-spacetime.js`, `a-universe-of-stars.js` lines | 6,690, 1,541, 1,805 | 6,690, 1,541, 1,805 (ceilings equal) |
| `tools/module-size-ceilings.json`, `tools/number-ratchet.json` since the first pass | | not changed |
| Instructor closure | 345 files, cap 345 | 345 (the manifest holds 346 source entries) |

The standing-approval raises since the first pass, rows D-R4-T4-CI-60 to CI-70 of `DECISION_REGISTER.md` (all status DELEGATED, source "Maintainer decision, 2026-12-18 (standing approval: exact measured overrun)"; the standing approval is of 2026-10-10):

| Row | Limit | Raise | Source cell |
| --- | --- | --- | --- |
| CI-60 | deferred JavaScript | 3711.5 to 3712.4 KB (+0.9; cap 1725.7 to 1726.6) | `tools/bundle-budget.mjs` (5cabb1c10) |
| CI-61 | first-visit install | +668 bytes (5,948,488 to 5,949,156) | `tools/data-budget.json` (cfdbb8275) |
| CI-62 | deferred JavaScript | 3712.4 to 3716.0 KB (+3.6; cap to 1730.2) | `tools/bundle-budget.mjs` (1e93c7dbb) |
| CI-64 | first-visit install | +2,442 bytes (to 5,951,598) | `tools/data-budget.json` (2e609b84f) |
| CI-65 | nine route limits | to the measured figures: experiments 1172.0 and 323.1; studio 1045.3 and 238.0; composer 555.7 and 300.5; course-home 337.9 and 124.7; course-builder (built) 754.0 | `tools/route-budgets.json` (5df78024d) |
| CI-66 | first-visit install | +66 bytes (to 5,951,664) | `tools/data-budget.json` (5cb8b1285) |
| CI-67 | route requests and build sizes (phone-width label) | front door and sandbox 113 to 114; Kepler and transit 138 to 140 (tool requests 165 to 167); power-law 143 to 145 (151 to 153); largest lesson 152 to 154; figure 135 to 136; built front door, sandbox and figure 575.9, 575.9, 723.0 to 576.1, 576.1, 724.0 KB | `tools/route-budgets.json` (36526a19d) |
| CI-68 | first-visit install | +1,595 bytes (to 5,953,259) | `tools/data-budget.json` (b7e8541b4) |
| CI-69 | budget-policy copies of the route limits | equal to CI-67; nothing granted | `tools/budget-policy.json` (ec7d676d4) |
| CI-70 | deferred JavaScript | 3716.0 to 3716.9 KB (+0.9; cap 1730.2 to 1731.1) | `tools/bundle-budget.mjs` (687c636b5) |

Against the files: deferred JavaScript 3711.5 to 3716.9 (0.9 + 3.6 + 0.9 = 5.4 KB); first-visit precache 5,948,488 to 5,953,259 (668 + 2,442 + 66 + 1,595 = 4,771 bytes); the cumulative cap 1725.7 to 1731.1 KB (+5.4); 21 route values changed in `tools/route-budgets.json` (the 9 + 8 + 4 of CI-65 and CI-67); the budget-policy copies and `tools/data-budget.json` agree. Nothing else changed in the budget files, `tools/module-size-ceilings.json` or `.github/workflows/ci.yml` since the first pass. Row CI-63 does not exist: its raise (the library index size) was withdrawn when the scenario cards were shortened to fit (`a2bb5b197`), and the number was left unused (an observation, not a defect). No raise in this list is ratified.

Instructor closure: 322 of the 346 manifest source files changed since 3.0 and 87 since the first pass. The ciphertext was last committed in `5ee285217` (2026-12-18, "Rebuild the instructor bundle and counts for the measurement lesson repairs", one of five rebuild commits since the first pass's baseline: `4ce45cc8c`, `396345252`, `e48b811b8`, `070ffe757`, `5ee285217`); nothing in the closure changed after it (the nine files changed since are the register, the manual, the README, two browser tests and three budget files). Every recorded source hash of `instructors/materials.manifest.json` matches the file on disk (346 of 346), `npm run instructors:audit` passes (345 modules loaded, 345 in the digest) and `npm run instructors:validate` passes (1,185 documents rendered and nothing written). `instructors:check` was not run, the passphrase was not handled and the bundle was not built, so whether the ciphertext decrypts to the current documents is NOT RUN: that confirmation is the owner's, and it is the only open rebuild question. The first pass said no owner rebuild was owed; the train has rebuilt the bundle five times since, and the manifest agrees with the tree at this tip.

### 13.10 Checks run (automated) and what was not

All logs were written to files. Everything below ran on the exact tree `c61b3c26d`, before this section and the register row were added.

| Check | Result |
| --- | --- |
| `ledger:check`, `catalog:check`, `surface-ledger:check` | pass (173 rows and 69 scenarios; current; 93 rows) |
| `author:check`, `author:strict`, `author:standard` | pass (120 investigations, 1,604 steps; nothing to report) |
| `i18n:check`, `i18n:structure`, `instructors:validate`, `instructors:audit` | pass |
| `node tools/generate.mjs --check --only <member>`, 28 members (registries, capabilities, catalog, lesson-text, manifest, cards, compute, teaching, library, adoption, preload, thumbnails, scene, instruments, glossary, ledger, surface-ledger, irreversible, validation-data, tools-index, docs-map, conformance, sw, dynamics-runs, build, docs, manual) | **28 of 28 current** (`docs` took 653 s counting tests; `cards` needs a browser build the repository's Playwright wants (1248) and passes with the installed build (1243) linked under that name). No member is stale: not `sw-manifest`, not the documentation counts. `instructors` was not run |
| The quick tier of `tools/checks.mjs`, member by member, all but `instructors` | **43 of 43 exit 0** (format, lint, architecture, author:strict, i18n, links, test-policy, deps, ephemeris, mission, sw, capabilities, registries, catalog, catalog-review, sdk-extensions, docs, instructors-validate, instructors-digest, vendor, thumbnails, manual, teaching, library, adoption, activities, tripwire, tools-index, storage-matrix, budget-policy, lesson-golden, docs-map, cards, scene, ledger, surface-ledger, irreversible, engine-runs and the five structure checks) |
| `npm run budget:check`, `budget:data`, `budget:composition`, `budget:routes` | all four pass (13.9) |
| Jest, five groups | 55 suites, 3,511 tests, all pass (13.8) |
| `node tools/evidence-status.mjs --check` | current |

`npm run release:check -- --fast` was not run as one command on the tip: `tools/release-check.mjs` has no way to leave out its `instructors` member (`npm run instructors:check`, which needs the passphrase), so its quick tier was run one member at a time as above. Its slow tier (16 checks), provenance tier (6) and platform tier (2) are skipped by `--fast` by definition and were not run. The full unit suite is run by CI; it was not run here in one command.

### 13.11 Defects filed, as named repairs (none performed)

| Repair | Owner | What it must do | Evidence |
| --- | --- | --- | --- |
| **S-1** Stamp or re-read five stale rows | 395 (`architectures`, `why-we-cannot-see-earth`), 353 (`what-is-a-gravitational-wave`), 351 (`gravity-assist`), 381 (`populations-i-and-ii`) | Read the diffs of #945, #981 and #844 named in 13.3 and stamp each row (`--reread <id> --note`), or write the new sentence of `gravity-assist` into its row; `ledger:check` stays green and does not show them | computed (git history), diffs read |
| **S-2** Correct the tides lesson's description of the Tidal Disruption Event scenario | 348 (tides), card owner 465 | `tides.js:1359`, `es/tides.js:497`, `lesson-text/es/tides.js:497`: the scenario is one star and a 2,000 solar-mass (intermediate) hole, no planet; both languages | re-derived (source) |
| **S-3** Correct `paper.md:28` ("The 60 that run in the simulation have 1604 steps") | 490 | 120 lessons in the simulation; make the fact marker able to regenerate the lesson count | re-derived |
| **S-4** Bring two instructor statements to the lesson's rounding | 403 (`depth/measurement-sequence.js:999`, 95.6 to 95.5), 411 (`js/data/instructorContent.js:5598`, 0.78 to 0.77) | the first re-derived; the second is the read's finding and must be confirmed against `the-completeness-curve` / `when-it-cannot-help` first; the instructor bundle then needs the owner's rebuild | re-derived (first) |
| **S-5** Finish the held predictions and the objectives | 379 (`inside-a-star` / `predict-the-center`), 391 (`how-fast-does-it-spin` / `two-maxima-predict`: the "What is left out" row `en.smallbodies.js:142` and the fold caption), 411 (`the-correction` readout), and the objectives of five held lessons that state their predictions' answers | open the panel away from the derivable figures, or withhold them; remove "assumes two maxima" from the prediction's panel until after it | re-derived for the second; the first by arithmetic, not run |
| **S-6** Translation: the one drift and the widget text | 409 (`does-more-r-always-help`), 347 (`power-law-gravity`: `js/powerLawWidgets.js`, `js/powerLawLab.js`) | give the Spanish the same three values and meaning; route the table captions, column names, titles and canvas labels through `t()` with Spanish twins | re-derived (source) |
| **S-7** Re-measure the surfaces after the last page changes | 497 | `npm run surface-ledger:measure` in a browser on the tip: the measurements (`464601ab8`) predate #1056 (three teaching pages), #1063 (every page with the menu button and the canvas: Home and the sandbox at 375x812), #1065 (tides and cosmology readouts) and #1069 (lesson instrument panels) | git history |
| **S-8** Record a browser walk of the four phone-width screens | 497 | Home, the entry card, the lesson panel and instrument help at 375x812 after #1062 and #1063; the four VERIFIED walks and the seven lesson walks of 2026-12-18 predate them; real devices stay NOT RUN | the register's own evidence; the read's look is not a record |
| **S-9** Rule on an acceptance change under a kept sid | maintainer (306 contract); 406 | `signal-noise-and-exposure` / `test-the-pairs`: the read-limited bound 45 to above 50 percent and a new low band; a stored triple 77, 45, 40 no longer passes. Either a new sid with the old retired, or a recorded ruling that the stored index still reads right | re-derived by the reader (validator source) |
| **S-10** Name the commit the compat harness calls 3.0 | tests owner | `tests/compat/harness.js` and `tests/referenceCases.test.js:381` use `f9277ff8e` for "3.0"; the tag is `ce1d59561` (the 28 differing files are wording and constants); say so in the comment or archive the tag | re-derived (git) |
| **S-11** The three `r4-*` evidence rows and the claim scan | evidence owner | `r4-sandbox-reference-cases`, `r4-sandbox-handling`, `r4-page-redesign` still say "planned, nothing run yet" (2026-11-13); widen the scan to `paper.md`, `CITATION.cff`, `.zenodo.json`, `OFFLINE_AND_LOW_END.md`, `PHYSICS_VALIDATION.md`, the manual and the card strings; the conformance report stamp | unchanged since the first pass |
| **S-12** The crater-list fetch in headless tools | 392 | `catalog:check`, `author:check` and the other headless tools print `ERR_INVALID_URL` for `/frames/craters-regions.json`; confirm no authoring rule is skipped; record which Node build the budget ceilings are measured on | measured |

**S-7 and S-8 closed, 2026-12-19.** S-7: `docs/surface-measurements.json` was rebuilt on `26c28af6` with `npm run surface-ledger:measure` (commit `2594e3380`): 58 states, 232 rows, the same 8 states that cannot be set up at 375x812 as before. Twelve word counts and one scroll height differ from the record of `464601ab8`, none by more than 10 percent (largest 2.1 percent), within the run-to-run spread of the app pages' word counts; page lengths, headings, contents lists and Tab counts are unchanged; no page is new. `surface-ledger:check` and `surface:check` pass; no ceiling or threshold was edited (register row D-R4-SURFACE-MEASURE-01). S-8: the four phone-width screens were walked at 375x812 in an emulated touch phone, English and Spanish (commit `d004b0ba7`, `docs/captures/phone-walk/`, register row D-R4-PHONE-WALK-01). No horizontal scroll, no covered control and no failing touch target on any of them, and Tab reaches every control. Defects found and left open: in Spanish the three Pause at Event selects are cut at the right edge at lesson step 13 of Kepler's Laws and its title stays English; the lesson text has 23 to 43 px of height when an instrument is docked; Back and Next leave the window when it is cut to 500 px high; three Home links are 19 px high (pass by the spacing exception); two cosmetic items. A real device, a screen reader, a real on-screen keyboard and a fluent Spanish read are still NOT RUN.

### 13.12 Areas read

- Lessons (task meaning against the revision record): all 120 lessons, 3.0 against the tip, with the 126 steps changed since the first pass read one by one (4 with task-bearing fields; 84 tool set-ups; 13 validators).
- Leaks: the 307 authoring rules over everything (automated); every first-pass leak item read against the step's instrument set-up; the strings added by #1064 to #1069; the instructor texts the first pass named.
- New public claims: the evidence register and anchors (check run); the first pass's list of statements and every claim with a number or a "measured" verb added since.
- Translation drift: the structure diff (run), a skeleton comparison of held rows and a number comparison for the changed steps.
- After the first pass: #1062 to #1069 (phone-width layout, held answers), the ledger tool changes (#1051, #1052), the re-reads (#1053 to #1060), and the retired maps moved by #1051.
- Corpus, saved worlds and share links; budgets and the register rows; the instructor closure files.

### 13.13 NOT RUN

- `npm run instructors:check`, the instructor bundle build, any handling of the passphrase. Whether the ciphertext decrypts to the current documents is therefore not known.
- `npm run release:check -- --fast` as one command (it cannot leave out `instructors:check`); its slow, provenance and platform tiers; the full unit suite in one command (CI runs it).
- The fluent Spanish review, device runs (a real phone or tablet) and screen-reader runs: NOT RUN by maintainer decision, 2026-12-17. The emulated look at 375x812 is not a device run.
- `npm run surface-ledger:measure` (writes a tracked file; S-7); the browser suites, the world golden and `e2e/worldConstruction.spec.js`; the 13 scenario captures that need a real GPU; the phone-width walk of Home, the entry card, the lesson panel and instrument help after #1062 (S-8); the assist and binary-run sweep plots in a browser; canvas pixels for three held steps.
- A second full re-read of the 135 stamped rows (a spot read of eight); a read of the Spanish text beyond the diff and number comparisons above; the encrypted instructor documents.
- The five flake-watch browser tests of section 10 were not run.
