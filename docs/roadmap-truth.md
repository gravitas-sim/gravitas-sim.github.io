# What Roadmap IV claimed and what the tree shows

Prompt 444 (Roadmap IV), the last checkpoint. A record only: this pull request adds this file, one register row and one line of `INTEGRATION.md`. It changes no code, test, threshold, ceiling, setting, lesson or generated file, edits none of `tools/bundle-budget.mjs`, `tools/route-budgets.json`, `tools/data-budget.json`, `tools/budget-policy.json`, `tools/e2e-timings.json` or `.github/workflows/ci.yml`, ran neither `instructors:check` nor anything that needs the passphrase, and merges, tags, deploys, releases and starts nothing. It **authorizes nothing**: whether anything further is done is the maintainer's decision. No register row is marked ratified by it. Deferred and NOT RUN work is never counted as delivered anywhere below.

The sandbox stream (prompts 445 to 452, 458 to 486, 496 and 498), the page stream (453 to 456, 487 to 495 and 497) and the learning stream (every other prompt, 457 included, with the platform work) are **three separate lines in every table**. No table adds them into one total.

## 0. How this was read, and what the tree does not carry

- **Start SHA.** `a188dbde1492d5dbc3bc04c9b2185c7a55d27889` (Merge #1092, the tip of `v4` after the documentation train). `git fetch --unshallow` and `git fetch --tags` were run first; `origin/v4`, the branch start and the working tree agreed on that SHA, so `v4` had not moved when this record was started.
- **The tree against the third readiness run.** `git diff --name-only e90929ce7 a188dbde1` lists three files: `DECISION_REGISTER.md`, `INTEGRATION.md` and `docs/readiness-checkpoint.md`. The tree since the third run of the readiness check differs only by documents, so the third run's measurements of `e90929ce7` stand for the code of this tip; this record cites them as that run's and re-measured only what the baseline-to-target table needs (section 1.5).
- **Machine of this record.** One Linux container, 4 vCPUs (Intel Xeon at 2.30 GHz), 15 GiB, Linux 6.18, Node v22.23.5 (the major in `.nvmrc` is 22), Playwright 1.64.0 with headless Chromium 158.0.8127.88 (build 1243 reached through links at the 1248 path the pinned Playwright asks for, outside the repository), software rendering and no GPU, trace recording off; a fresh port for every browser run (4173 never used). This is not the machine the 15.0 s baseline was recorded on.
- **CI on exact SHAs.** On `e90929ce7` (the tip the third readiness run measured), dispatched by hand and read there with `gh run view`: the full class **50511138363** success (42 jobs: 36 success, 6 skipped), the tablet walk **50496481367** success (120 of 120), the navigation matrix **50500064369** success, the Observatory interaction budgets **50503563508** success, and the provenance run **50507096829** **failure** (the accepted red monitor, `D-R4-MAINT-05`). Those five are cited, not re-run. **On this record's start SHA `a188dbde1`, the release-gate full-class run is 50531718675** (dispatched by the queue): **the run is complete and its conclusion is `success`** (read with `gh run view 50531718675 --json status,conclusion,jobs`: head SHA `a188dbde1492d5dbc3bc04c9b2185c7a55d27889`, event `workflow_dispatch`, created 19:46:46 UTC, last job done 20:18:21 UTC, so 31.6 minutes; 42 jobs: 36 success, 6 skipped, 0 failed; the aggregate `CI` job, `Production build`, both `Engine compatibility` jobs (firefox and webkit), the 20 source browser shards and the production-build browser job among the successes; the six skipped jobs are the five scheduled-only jobs (`Lessons walked at tablet size`, `Navigation, the whole matrix`, `Observatory interaction budgets (report only)`, `Datasets against their pinned sources`, `Refresh the e2e timings`) and `Deploy to Pages`, as in every default dispatch). That is a CI record for this exact SHA; it is not a ratification, a release or an authorization.
- **What is outside the repository and so is NOT VERIFIABLE FROM THE TREE.** The roadmap file itself; the text of its section 12.2 (the table that fixes the criteria groups ST, SQ, PD, CC and CO and the consequence each names); the text of its section 7.4 (the shared execution contract) and 7.8 and 12.1, which the register rows quote only in part; the roadmap's own baseline-to-target table; the text of criteria I-1, I-2, I-7, I-9 and I-10 of the first checkpoint, which `D-R4-340-01` states only as PASS; and the roadmap's Appendix A (the evidence register's own records name "Roadmap III Appendix A" for the owner-led runs and say nothing of a Roadmap IV one). Where a target's text is not in the tree, the row says so and is marked NOT VERIFIABLE FROM THE TREE instead of being guessed. The section 7.4 contract was applied as the brief for this record states it: read-only apart from the one documentation pull request, no scientific gate, stop condition or prohibition overridden.
- **Evidence kinds are kept apart.** A register row says what a prompt recorded; a ledger row says what a person or a generator recorded; a CI run is CI's; a figure from this container is this container's and is labelled so. An automated walk or sweep is an **internal inspection**, never a student session: no student, instructor or class used any page, instrument or lesson for any figure here.
- **Register status words are used as the register uses them.** RATIFIED rows are the maintainer's; DELEGATED rows were decided on a recommendation while the maintainer was away and wait for ratification; PROPOSED rows are not adopted. A prompt that "landed" is one a register row or a checkpoint row records as on `v4`; that is a record, not a ratification of the prompt's decisions.

## 1. Delivered against claimed

### 1.1 Headline counts, three streams apart

Prompts of the roadmap, 296 to 443 and 445 to 498 (202 prompts; 444 is this record). "Landed" means a register row or a checkpoint row records the prompt as on `v4`. A landed prompt that records a part it did not build, deferred or did not run is counted in the last column as well, because the part is not delivered; the prompt is not hidden by it.

| Stream | Prompts | Landed | Landed, no row of its own | NOT RUN | No record in the tree | Checkpoint outcome recorded | Of the landed: a part recorded not built, deferred or not run |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sandbox (445 to 452, 458 to 486, 496, 498) | 39 | 37 | 0 | 2 (458, 486) | 0 | 0 | 6 |
| Page (453 to 456, 487 to 495, 497) | 14 | 14 | 0 | 0 | 0 | 0 | 3 |
| Learning (all other prompts, 457 included, with the platform work) | 149 | 137 | 3 (351, 372, 389) | 0 | 2 (423, 433) | 7 (340, 374, 393, 412, 429, 442, 443) | 18 |

Nothing in the table is a claim that a landed prompt was ratified: of the 1,657 `D-R4-*` rows on the base, 62 are RATIFIED, 1,489 DELEGATED, 105 PROPOSED and one SUPERSEDED (the whole register: 2,670 rows, 1,044 RATIFIED, 1,518 DELEGATED, 105 PROPOSED, 3 SUPERSEDED). The brief's figure of about 1,300 DELEGATED rows is the figure of an earlier tip; the base reads 1,518.

### 1.2 What the landing of each prompt rests on

| Prompts | Landing record |
| --- | --- |
| 296 to 339 and 445 to 457 | `D-R4-340-01` (1): all landed, each citing a commit in `v4` |
| 341 to 373, 459 to 468, 475 to 478, 481, 482, 496, 498 | `D-R4-374-01` (1): all 51 landed on its tip, 49 with rows of their own; 351 landed as #765 (size rows `D-R4-TRANSFER-01`, `-02`), 372 as #777 (`D-R4-SUMMARY-VERSIONS-01` to `-04`); **458 is NOT RUN** under verdict C of the step-policy gate (`D-R4-446-02`) |
| 375 to 392, 469 to 474, 479, 480, 483 to 488 | `D-R4-393-01` (1): 30 landed with rows citing their own number (470 as #850 and 487 as #849 with size rows only), 389 landed as #847 with no row of its own, and **486 is NOT RUN** (`D-R4-486-01`: no scene needs a different renderer) |
| 394 to 411 and 489 to 495 | `D-R4-412-01` (1): all 25 on the tip, none recorded NOT RUN as a whole; the parts recorded NOT BUILT or DEFERRED inside them are in the last column below |
| 413 to 428 and 497 | their own rows, under `D-R4-412V-01` and `D-R4-429V-02` (T5 authorized, at the narrowed scope) |
| 430 to 441 | `docs/catalog-reconciliation.md` section 2 (rows `D-R4-430P-01` and following); **433 has no register row and no record under `docs/`: nothing is claimed for it** |
| 442 | `D-R4-442P-01`, `-02` and `docs/catalog-reconciliation.md` (two passes) |
| 443 | `D-R4-443-01` to `-03` and `docs/readiness-checkpoint.md` (three runs) |
| 423 | no register row; the surface-ledger seed names it only as a supporting owner of `dialog:scenario-browser`. **No record in the tree: not counted as delivered.** |

I re-derived none of these landings from the commit history: the roadmap's prompt numbers were removed from the visible commit text (#604), so the register is the only per-prompt record the tree carries. What was checked is the other direction: each ledger and register count below was read from the files on the base.

### 1.3 The prompts, one table per stream

The "What the register records it delivered" column is the bold statement of the prompt's own first register row, shortened; it is the prompt's claim, not a finding of this record. The last column is where this record found, in a register row, a part that was not built, was deferred or was not run.


#### Sandbox stream (445 to 452, 458 to 486, 496, 498): 39 prompts

| Prompt | State | What the register records it delivered | Rows (R ratified, D delegated, P proposed) | Not built, deferred or not run inside it |
| ---: | --- | --- | --- | --- |
| 445 | LANDED | the sandbox's reference cases, their bounds and the conditions they are judged under | 3 (R0 D3 P0) |  |
| 446 | LANDED | the step-policy gate returns verdict C: the physics step keeps following the frame, and the dependence is stated ... | 2 (R0 D2 P0) |  |
| 447 | LANDED | the orbit geometry tolerances, committed before any code, and what the unmodified engine gave | 12 (R0 D12 P0) | matched captures exist but were never put to the maintainer at checkpoint I (D-R4-340-01); 467 to 474 narrowed until they are (D-R4-340-02), the narrowing read by D-R4-467-02, RATIFIED 2026-11-23 |
| 448 | LANDED | one light per body, held | 6 (R0 D6 P0) |  |
| 449 | LANDED | the barycenter, frame and source-rule tolerances, committed before any code, and what the engine gave | 8 (R0 D8 P0) | matched captures exist but were never put to the maintainer at checkpoint I (D-R4-340-01); 467 to 474 narrowed until they are (D-R4-340-02), the narrowing read by D-R4-467-02, RATIFIED 2026-11-23 |
| 450 | LANDED | the frame-time budget for a crowded scene, committed before the drawing changed | 7 (R0 D7 P0) |  |
| 451 | LANDED | one clock, a step you can take, Replay and Rewind to here in the sandbox | 3 (R0 D3 P0) |  |
| 452 | LANDED | the workspace hierarchy and its first application to the sandbox | 5 (R0 D4 P1) |  |
| 458 | NOT RUN | (no register row) | 0 | NOT RUN: conditional on the step-policy gate, which returned verdict C (D-R4-446-02, D-R4-374-01) |
| 459 | LANDED | the table first: every lesson scene and the gravity settings it runs with | 8 (R1 D5 P2) | "Only stars pull" Settings row not built (D-R4-459-04) |
| 460 | LANDED | the encounter, collision and merger rules, each with a class and a bound, written before any engine change | 6 (R1 D5 P0) |  |
| 461 | LANDED | inspector rows that agree with the state or say what they are | 5 (R0 D5 P0) |  |
| 462 | LANDED | the planetary-system review's claims and tolerances, committed before any run | 6 (R0 D6 P0) |  |
| 463 | LANDED | the binary, three-body, flyby and slingshot scenarios: claims and tolerances committed before any run | 26 (R23 D3 P0) |  |
| 464 | LANDED | the claims and tolerances of the moon, ring and resonance review, committed before any run | 5 (R0 D5 P0) | correct tidal-disruption alternative not built; its capture NOT RUN (D-R4-464-03) |
| 465 | LANDED | the compact-object review's claims and tolerances, committed before any run | 4 (R0 D4 P0) |  |
| 466 | LANDED | the galaxy, cluster and swarm review's claims and tolerances, committed before any run | 14 (R0 D14 P0) |  |
| 467 | LANDED | the frame and follow tolerances, committed before any code | 10 (R4 D6 P0) |  |
| 468 | LANDED | how checkpoint I's SQ-I narrowing is read for this prompt | 9 (R0 D9 P0) |  |
| 469 | LANDED | one lit-disc path for every rocky world, from 10 px | 11 (R0 D11 P0) |  |
| 470 | LANDED | gas giant drawing: landed as #850; the register holds size rows only (D-R4-470-CI-01 to 04) | 4 (R0 D4 P0) |  |
| 471 | LANDED | star colour is kept as modeled and labelled so; 449's star review is the evidence | 14 (R0 D14 P0) |  |
| 472 | LANDED | the tail gate is the length the code really draws, at least 6 px | 12 (R0 D12 P0) |  |
| 473 | LANDED | what each part of a black hole picture is, and one rule for the color shift near a hole | 1 (R0 D1 P0) |  |
| 474 | LANDED | two drawing styles for one world: drawing_style is auto, schematic or rich, one resolver feeds the existing tier ... | 7 (R0 D7 P0) |  |
| 475 | LANDED | selecting, following and comparing bodies | 5 (R0 D5 P0) |  |
| 476 | LANDED | editing a body: typed values with units, staged, checked, undone | 3 (R0 D3 P0) |  |
| 477 | LANDED | one launch rule | 7 (R0 D7 P0) |  |
| 478 | LANDED | reset, undo, recovery and a world you can get back | 5 (R0 D5 P0) |  |
| 479 | LANDED | initial download ceiling set to CI's figure for the bodies list (#779) | 11 (R0 D11 P0) |  |
| 480 | LANDED | the verdict path used and the shape of a kept reading | 11 (R0 D11 P0) | handles on the plot NOT BUILT (D-R4-480-04) |
| 481 | LANDED | the sandbox and the lessons, both ways | 2 (R0 D2 P0) |  |
| 482 | LANDED | the black-hole population review's claims and tolerances, committed before any run | 14 (R0 D14 P0) |  |
| 483 | LANDED | the workspace hierarchy applied to every sandbox panel | 10 (R0 D10 P0) |  |
| 484 | LANDED | the sandbox read as a table and used by keys alone | 5 (R0 D5 P0) |  |
| 485 | LANDED | the tier table is written down and held to the code | 1 (R0 D1 P0) |  |
| 486 | NOT RUN | NOT RUN | 1 (R0 D1 P0) | NOT RUN: the renderer gate; no trigger on v4 (D-R4-486-01) |
| 496 | LANDED | the camera never changes the world: the invariant, the branches, the candidate escape rule's numbers, the fixtures, ... | 3 (R1 D2 P0) | removedByEscape not built: no removal exists (D-R4-496-02) |
| 498 | LANDED | one scenario revision authority | 6 (R1 D5 P0) |  |

#### Page stream (453 to 456, 487 to 495, 497): 14 prompts

| Prompt | State | What the register records it delivered | Rows (R ratified, D delegated, P proposed) | Not built, deferred or not run inside it |
| ---: | --- | --- | --- | --- |
| 453 | LANDED | the surface ledger: its rows, its check, and the page measurements | 1 (R0 D0 P1) |  |
| 454 | LANDED | the model page is findable: an opening with three tasks, a contents list of all 48 sections, one order for the core ... | 3 (R0 D2 P1) |  |
| 455 | LANDED | the Library start cards and the item page show what the entry is, how long it takes and where it sits | 4 (R0 D3 P1) |  |
| 456 | LANDED | the opening rule, as tried on the five pilots | 6 (R0 D6 P0) |  |
| 487 | LANDED | Home start facts: landed as #849; the register holds size rows only (D-R4-487-CI-01, -02) | 2 (R0 D2 P0) |  |
| 488 | LANDED | Library browse rows, topic sections and the start note | 4 (R0 D4 P0) |  |
| 489 | LANDED | the course page and the sequence view are a path for following (maintainer decision 2026-12-10, go with the ... | 3 (R0 D3 P0) |  |
| 490 | LANDED | the generated teaching pages: one opening, one order | 1 (R0 D1 P0) |  |
| 491 | LANDED | the Teach page family follows one frame rule | 3 (R0 D3 P0) |  |
| 492 | LANDED | the checks line above the workspace is the chosen alternative | 12 (R0 D12 P0) |  |
| 493 | LANDED | the Observatory's panels are listed by job in one index | 3 (R0 D3 P0) |  |
| 494 | LANDED | the 3-D lab, the mission lab and the bench are composed as workspaces for doing | 3 (R0 D3 P0) | diagnostics pages not recomposed (DEFERRED); eight 3-D Library pictures priced, not built (D-R4-494-02, -03) |
| 495 | LANDED | the validation and glossary pages are findable | 9 (R0 D3 P6) | manual review DEFERRED to the maintainer (D-R4-495-03; D-R4-MAINT-01) |
| 497 | LANDED | the surface ledger is closed by a rule: an OPEN row fails the check, and each disposition has to show its proof | 7 (R0 D7 P0) | five lesson-family surface rows DEFERRED, FOUNDATIONS ONLY (D-R4-497-03); /compute/ linking and retirement DEFERRED (D-R4-497-04) |

#### Learning stream (296 to 443 and 457, with the platform work): 149 prompts

| Prompt | State | What the register records it delivered | Rows (R ratified, D delegated, P proposed) | Not built, deferred or not run inside it |
| ---: | --- | --- | --- | --- |
| 296 | LANDED | the integration model after 3.0 | 1 (R0 D1 P0) |  |
| 297 | LANDED | the catalog ledger's shape and its check | 1 (R0 D0 P1) |  |
| 298 | LANDED | the student's route is measured as its own workflow, over compressed transport, and the author's route keeps its ... | 1 (R0 D1 P0) |  |
| 299 | LANDED | an empty answer box shows no value: want holds the expected value, hint is words only | 1 (R0 D0 P1) |  |
| 300 | LANDED | butterfly-effect: reworded where its own readout contradicts it | 27 (R0 D27 P0) |  |
| 301 | LANDED | transit-photometry: reworded where its own readout or arithmetic contradicts it | 32 (R0 D32 P0) |  |
| 302 | LANDED | a seeing for Rubin in g and i, and the doubt about the stored Rubin seeing rows settled | 3 (R0 D0 P3) |  |
| 303 | LANDED | the reader's Settings, Motion choice reaches every page | 2 (R0 D0 P2) |  |
| 304 | LANDED | cause of the failed "SDSS spectra" leg | 5 (R0 D0 P5) |  |
| 305 | LANDED | a Spanish step is matched to its English step by sid in the source the person edits; the app keeps loading the ... | 1 (R0 D0 P1) |  |
| 306 | LANDED | the task-change contract: a shipped step is reworded in place, or revised under a new id with the old id retired | 10 (R0 D9 P1) |  |
| 307 | LANDED | the standard's rules live in a Node-only module, so the rules file does not grow | 5 (R0 D5 P0) |  |
| 308 | LANDED | the welcome gate lets every link shape past the introduction | 6 (R0 D6 P0) |  |
| 309 | LANDED | a page downloads the deferred message catalogue of the language in use, and a language switch fetches the other one ... | 1 (R0 D1 P0) |  |
| 310 | LANDED | opening a lesson no longer downloads the star model or the catalogue of all lessons | 3 (R0 D3 P0) |  |
| 311 | LANDED | three groups of the sandbox load at their first use instead of with every visit | 3 (R0 D3 P0) |  |
| 312 | LANDED | early module fetches, one rule, 166 pages | 3 (R0 D3 P0) |  |
| 313 | LANDED | a second visit in Spanish no longer refetches the translated lessons; what the warm measurement found | 3 (R0 D3 P0) |  |
| 314 | LANDED | a reading step holds the clock | 5 (R0 D5 P0) |  |
| 315 | LANDED | the workflow specs read the page, and which workflows can be judged on the build | 2 (R1 D1 P0) |  |
| 316 | LANDED | the Observatory, and only the Observatory, is prepared to be published from the build; the switch is not made | 1 (R1 D0 P0) |  |
| 317 | LANDED | 27 route ceilings lowered to the measurement plus the margin in force, none raised | 3 (R0 D2 P1) |  |
| 318 | LANDED | the plot panel, the ellipse explorer, the import row and the black-hole stage kinds leave the always-loaded code; the ... | 3 (R0 D2 P1) |  |
| 319 | LANDED | a measure step can take a reading by the student's press, and an interval of a series, through one capture path | 6 (R0 D6 P0) | chart handles and tap-two-points interval not built (D-R4-319-04) |
| 320 | LANDED | a step declares where its instrument opens, apart from what its check accepts | 3 (R0 D3 P0) |  |
| 321 | LANDED | a reveal step can name the student's own readings and one authored sentence; a prediction can be an estimate | 5 (R0 D5 P0) |  |
| 322 | LANDED | the lesson plot is the shared plot component; what is the same and what is not | 5 (R0 D5 P0) | time cursor (K4) not built (D-R4-322-03; D-R4-329-02) |
| 323 | LANDED | a lesson step may declare its time, arm its own event watch and replay the event | 4 (R0 D4 P0) |  |
| 324 | LANDED | a step may declare one controlled variation of its own scene | 5 (R0 D5 P0) |  |
| 325 | LANDED | the canvas declaration and what each kind does; no verdict is claimed, the pilots (330, 331) judge it | 1 (R0 D1 P0) |  |
| 326 | LANDED | a measure field can name the slips a reading invites, through the one matcher; a try on a measure step is counted; ... | 3 (R0 D3 P0) |  |
| 327 | LANDED | the Depth II gate returns verdict C: a deeper step does not run a controlled variation, and Q5 is applied analytically | 4 (R0 D4 P0) |  |
| 328 | LANDED | the lesson's new order and what is a revision | 7 (R0 D7 P0) |  |
| 329 | LANDED | the introductory course is no longer in the recorded schema run | 10 (R0 D10 P0) |  |
| 330 | LANDED | the start position of the Moon's measuring pair, and what its opening controls are | 11 (R0 D11 P0) |  |
| 331 | LANDED | Io's Fire is rebuilt around a prediction, a held-fixed comparison and a search | 6 (R0 D6 P0) |  |
| 332 | LANDED | Weighing the Stars uses K9 in form C (analytical) | 7 (R0 D7 P0) | five steps first revised in place; repaired to new ids by D-R4-340-02 |
| 333 | LANDED | the visual direction, the three kinds of reason and the cost statement are written down; no pixel changed | 4 (R0 D4 P0) |  |
| 334 | LANDED | the sheet handle on a phone and the step beside the scene on a tablet | 3 (R0 D3 P0) |  |
| 335 | LANDED | a quiet canvas on a laptop: the rail and the playback bar are in one More, and the instrument takes the width they ... | 7 (R0 D6 P0 S1) | framing a bound scene in the free region not built (D-R4-335-04) |
| 336 | LANDED | body names and the selected-body cue on the main canvas; kind: perception, criterion I-9 label and selection clauses | 3 (R0 D3 P0) |  |
| 337 | LANDED | an arrow's length is its magnitude, on one scale for the scene | 5 (R0 D5 P0) |  |
| 338 | LANDED | plots at reading size on the two pilot plots | 3 (R0 D3 P0) |  |
| 339 | LANDED | lesson body text is 14 px where the text column is 350 px or wider, 13 px below, in lines capped at 36em | 4 (R0 D3 P1) |  |
| 340 | CHECKPOINT RECORDED | continuation checkpoint I (closes T1); repeated as D-R4-340-02 | 2 (R1 D0 P1) |  |
| 341 | LANDED | every lesson scene is framed in the room the panels leave, and a generated check holds it at three sizes | 1 (R0 D1 P0) |  |
| 342 | LANDED | the pin and release contract: one path, one pin per owner | 6 (R0 D6 P0) |  |
| 343 | LANDED | the table first: every scene built at both tiers | 5 (R0 D5 P0) |  |
| 344 | LANDED | which radius each size-dependent check reads, with lines (v4 78e15afaf) | 8 (R0 D8 P0) |  |
| 345 | LANDED | the method, committed before any number: which scenes, at what step, for how long, and what is read | 10 (R0 D10 P0) | frame time NOT RUN on this machine (D-R4-374-01) |
| 346 | LANDED | Why Mars Goes Backwards: the student times the reversal themselves and sets it beside a predicted share of the cycle | 5 (R0 D3 P2) | item 9 (apparentReversal) NOT BUILT (D-R4-346-01) |
| 347 | LANDED | the student brackets the escape speed from a neutral start (orbital-energy) | 14 (R5 D9 P0) |  |
| 348 | LANDED | Tides: the student chooses the readings and hunts the Roche crossing | 5 (R0 D4 P1) |  |
| 349 | LANDED | the four resonance instruments get a Run and Pause control that follows the reader's Motion choice | 6 (R0 D5 P1) |  |
| 350 | LANDED | The Butterfly Effect: the readings are taken from the instrument; nothing else changes | 7 (R1 D6 P0) | K6 side-by-side saved runs not built (D-R4-350-02) |
| 351 | LANDED, NO OWN ROW | (no register row) | 0 | landed as #765 per D-R4-374-01 (size rows D-R4-TRANSFER-01, -02); counted as landed on that row, not independently re-derived |
| 352 | LANDED | Black Holes by the Numbers: the student chooses the masses, and the radius leaves the bodies | 11 (R6 D5 P0) |  |
| 353 | LANDED | What Is a Gravitational Wave? revised in place, no step retired | 9 (R3 D6 P0) |  |
| 354 | LANDED | Finding Planets by Their Tug: the student's own wobble, K and planet mass | 4 (R0 D3 P1) |  |
| 355 | LANDED | the alias chain: three lessons with one job each, and no step gives away the number it asks for | 2 (R0 D2 P0) |  |
| 356 | LANDED | The Goldilocks Question, first half: the student takes three readings of their own and finds the dim-star shift by ... | 13 (R3 D10 P0) | step 3 slip not built (D-R4-356-03, -06) |
| 357 | LANDED | Planets in Binary Stars: no run's outcome is written before the student's run | 3 (R0 D2 P1) |  |
| 358 | LANDED | The Missing Mass reworked as a speculative second-tranche draft | 10 (R0 D9 P1) |  |
| 359 | LANDED | A Universe of Stars: leak fixes and authored misconceptions on two steps | 3 (R0 D3 P0) |  |
| 360 | LANDED | Lives of Stars: the three read-a-number steps on the Sun's main sequence become one comparison the student designs, ... | 5 (R0 D5 P0) |  |
| 361 | LANDED | The Scale of the Solar System takes its distances from the instrument and states the light time as 8 min 19 s per AU | 8 (R0 D0 P8) |  |
| 362 | LANDED | the menu is a select field of its own step, and each choice's expected values are literals in the step | 22 (R0 D22 P0) |  |
| 363 | LANDED | the matrix of link kinds by visitor, walked in a browser before any change | 6 (R0 D6 P0) |  |
| 364 | LANDED | the order in which a version is chosen, as the code and DEPTH.md say it, as one function and a table | 26 (R2 D24 P0) |  |
| 365 | LANDED | what an investigation keeps, written from the code, and a test that is the list | 6 (R0 D6 P0) |  |
| 366 | LANDED | two actions named by what they touch, one key set in both languages | 5 (R0 D5 P0) |  |
| 367 | LANDED | resume against walking, measured before any change | 11 (R0 D11 P0) | next-item control not built (D-R4-367-06) |
| 368 | LANDED | what a written answer can cite, by step and field (the tray's list) | 7 (R0 D7 P0) |  |
| 369 | LANDED | the report's evidence rows are written once, in js/reportRows.js, and the token carries the record they are made ... | 9 (R0 D9 P0) |  |
| 370 | LANDED | My work after the redesign: rows for lesson readings, assignment links and earlier-version answers | 3 (R0 D3 P0) |  |
| 371 | LANDED | what each step assesses and whether it is marked, computed and printed in the builder and the key in the same words | 11 (R0 D10 P1) |  |
| 372 | LANDED, NO OWN ROW | (no register row) | 0 | landed as #777 per D-R4-374-01 (rows D-R4-SUMMARY-VERSIONS-01 to 04 carry it); counted as landed on that row |
| 373 | LANDED | a guide in progress is not offered by Home or the Library's Continue | 4 (R0 D4 P0) |  |
| 374 | CHECKPOINT RECORDED | continuation checkpoint II (closes T2) | 1 (R0 D1 P0) |  |
| 375 | LANDED | the decision function of Prompt 165 (D-R10-44) is applied unchanged to one investigation id, with its terms mapped, ... | 13 (R0 D13 P0) |  |
| 376 | LANDED | Sky I: The Turning Sky, The Sun Through the Year and Plan a Night run under D-R4-374-01 (REORDER, T3 narrowed to ... | 5 (R0 D5 P0) |  |
| 377 | LANDED | Sky II: Phases and Eclipses and Wanderers on the Sky run under D-R4-374-01 (REORDER, T3 narrowed to families whose ... | 8 (R0 D8 P0) |  |
| 378 | LANDED | Color and Temperature: the student chooses the temperatures and decides which of two readings to trust | 7 (R0 D7 P0) |  |
| 379 | LANDED | Inside a Star: the student predicts which centre is hotter, chooses four settings of mass and radius, and states how ... | 7 (R0 D7 P0) |  |
| 380 | LANDED | From Star to Remnant meets the odds as a range before it reads them as a chance | 7 (R0 D2 P5) |  |
| 381 | LANDED | Cluster Membership by Motion: leak fixes and polish only (audit STRONG) | 10 (R0 D3 P7) |  |
| 382 | LANDED | Reading the HR Diagram is consolidated into Two Clusters, Two Ages: outcome A of D-R4-375-03, class R, applied | 6 (R0 D2 P4) |  |
| 383 | LANDED | Two Stars Eclipsing: the student sets the surface brightness, the radius ratio and the tilt | 8 (R0 D8 P0) |  |
| 384 | LANDED | How Fast Does the Star Spin?: the student reads the period first, predicts the dips before opening the light curve, ... | 8 (R0 D8 P0) |  |
| 385 | LANDED | The Beat of a Star: the student predicts what a once-a-night observer sees, reads the whole run beside the nightly ... | 7 (R0 D7 P0) |  |
| 386 | LANDED | Which Kind of Variable and The Metallicity Term: leaks removed, canvas quiet, reworded only | 1 (R0 D1 P0) |  |
| 387 | LANDED | Why Venus Is Hot: the student finds the one-layer ceiling and the gray optical depth by moving the sliders, and keeps ... | 7 (R0 D7 P0) |  |
| 388 | LANDED | The Turning Sun: leak fixes and polish only; no step added, removed or renamed | 4 (R0 D4 P0) |  |
| 389 | LANDED, NO OWN ROW | (no register row) | 0 | landed as #847 per D-R4-393-01; its ledger rows carry its status; no D-R4-389 row |
| 390 | LANDED | Weighing Jupiter From Its Moons: leaks removed, prediction held beside the student's reading, canvas quiet | 4 (R0 D4 P0) |  |
| 391 | LANDED | The Gaps in the Belt and How Fast Does It Spin?: leaks removed, the depletion prediction returns beside the student's ... | 4 (R0 D4 P0) |  |
| 392 | LANDED | Which Surface Is Older?: leak fixes and polish only; no step inserted and no id changed | 5 (R0 D5 P0) | circle-on-crater check against the catalog not built (D-R4-392-03) |
| 393 | CHECKPOINT RECORDED | continuation checkpoint III (closes T3) | 1 (R0 D1 P0) |  |
| 394 | LANDED | Planet or Not?: the candidate bodies describe what was observed, not the verdicts; no step opens with the truth ... | 2 (R0 D2 P0) | dilution scene runs NOT BUILT (D-R4-394-02) |
| 395 | LANDED | Why We Cannot See Earth From Here: the student predicts, changes one setting at a time and reads the angle and the ... | 5 (R0 D5 P0) |  |
| 396 | LANDED | 375's decision for the census lesson, as applied: KEEP (D-R4-375-08, outcome B, R8b); no investigation id retires and ... | 6 (R0 D6 P0) |  |
| 397 | LANDED | How Many Earths?: STRONG, the repeated question merged into one held prediction with a reading beside it; leak fixes ... | 5 (R0 D5 P0) |  |
| 398 | LANDED | The Sun's Motion: the student reads the stars' mean and decides the sign, and takes the Sun's U, V and W from the ... | 10 (R0 D10 P0) |  |
| 399 | LANDED | How far, and how sure?: leak fixes and polish; one step revised, none moved | 4 (R0 D4 P0) |  |
| 400 | LANDED | the three lensing lessons: the student predicts first, sets the lens or the fit, and decides what the image or the ... | 5 (R0 D5 P0) |  |
| 401 | LANDED | the consolidation outcome for Standard Candles and The Shape of Expansion, as applied: KEEP (D-R4-375-09, outcome B, ... | 5 (R0 D5 P0) |  |
| 402 | LANDED | the consolidation outcome for The Shape of Expansion against Standard Candles, as applied: KEEP (D-R4-375-09, outcome ... | 7 (R0 D7 P0) | cut by true brightness DEFERRED (D-R4-402-02); interval proposal not built (D-R4-402-05) |
| 403 | LANDED | What Is a Measurement?: the marks stay generated, and the student's decisions are the number of marks, the width of ... | 5 (R0 D5 P0) |  |
| 404 | LANDED | How Far Is That Star?: the student finds the fewest epochs that give a parallax from a refusal, and the hints point ... | 13 (R0 D13 P0) | choice of which epochs DEFERRED to the maintainer (D-R4-404-05) |
| 405 | LANDED | 375's row for the saturated-star pair is applied as KEEP (D-R4-375-12, k1): the two lessons cross-refer by name and ... | 3 (R0 D3 P0) |  |
| 406 | LANDED | Signal, Noise and Exposure: the student predicts where a measurement is read-limited and tests three pairs of their ... | 2 (R0 D2 P0) |  |
| 407 | LANDED | Plan an Exposure: the frame is estimated, taken and judged, and two hints stop answering | 8 (R0 D8 P0) |  |
| 408 | LANDED | Coordinates and Time at Depth: the student works the crossing out before the panel's own is compared, and the deeper ... | 8 (R0 D8 P0) |  |
| 409 | LANDED | What a Telescope Resolves: the predictions are committed before the panel can answer them by trial, and the hand step ... | 6 (R0 D6 P0) | open item, not built: pair panel centre wavelength (D-R4-409-03) |
| 410 | LANDED | Why the Period Is Wrong: STRONG, leak fixes and polish plus two runs; its pattern is "a student-built cadence changes ... | 8 (R0 D8 P0) |  |
| 411 | LANDED | capabilities used in the form checkpoint I recorded | 5 (R0 D5 P0) | by-eye completeness fit not built (D-R4-411-04) |
| 412 | CHECKPOINT RECORDED | continuation checkpoint IV (closes T4), its repairs R-IV-1 to R-IV-11, and the repeat D-R4-412V-01 | 58 (R0 D50 P8) |  |
| 413 | LANDED | the star and search guides: a reader makes the choices the checks used to dictate, and a prediction comes back beside ... | 6 (R0 D6 P0) |  |
| 414 | LANDED | exo-dilution: leaks and polish, in place | 3 (R0 D3 P0) | vetting do step not built, injection contrast dropped (D-R4-414-02) |
| 415 | LANDED | the spectra, the ranking and the reader's own window | 3 (R0 D3 P0) |  |
| 416 | LANDED | the age guide: the reader chooses what to assume, makes three different comparisons and reports the spread of their ... | 5 (R0 D0 P5) |  |
| 417 | LANDED | the revision authority for 3-D guides: a guide revised under the task-change contract takes new step ids and a ... | 5 (R0 D5 P0) |  |
| 418 | LANDED | the seen, eclipse and mutual 3-D guides ask before they tell, and define their terms | 4 (R0 D4 P0) |  |
| 419 | LANDED | the tilts guide stops repeating the Kozai guide, and the Kozai and resonant guides stop stating their numbers up ... | 1 (R0 D1 P0) | libration width question recorded, not built (D-R4-419-01) |
| 420 | LANDED | the mission lab guides take the student's own choices, show the prediction beside its result, and revise two steps ... | 3 (R0 D3 P0) |  |
| 421 | LANDED | the built-in activity formats match their text, and what was decided on the way | 1 (R0 D1 P0) |  |
| 422 | LANDED | each of the four experiment labs opens on a question and a first run that works, and the reader can say what they ... | 3 (R0 D1 P2) |  |
| 423 | NO RECORD | (no register row) | 0 | no register row; the surface-ledger seed names it as a supporting owner of dialog:scenario-browser only; nothing is claimed for it |
| 424 | LANDED | no item names a retired or merged lesson, so no lesson is replaced; the readings, dataset items, time bands and ... | 3 (R0 D3 P0) |  |
| 425 | LANDED | Observatory guides as course items: outcome B, no format change, settled by the compatibility corpus | 5 (R0 D5 P0) |  |
| 426 | LANDED | the eleven sequences are ordered by prerequisite and no edge inside one is uncovered | 2 (R0 D0 P2) |  |
| 427 | LANDED | the key says what a revised step asks and what a marker should accept | 4 (R0 D0 P4) |  |
| 428 | LANDED | the instructor's change guide is a generated document of the bundle, written from a generated revision record | 1 (R0 D0 P1) |  |
| 429 | CHECKPOINT RECORDED | continuation checkpoint V (closes T5); repeated as D-R4-429V-02 | 2 (R0 D2 P0) |  |
| 430 | LANDED | instrument access I: every instrument family is walked, every chart an instrument draws is also a table, and what is ... | 2 (R0 D2 P0) |  |
| 431 | LANDED | instrument access II: the interactions of the captures, the reveal, the linked plot, the event window, controlled ... | 1 (R0 D1 P0) |  |
| 432 | LANDED | a docked instrument over a quiet canvas gets the room above the step on a phone and a tablet, and the Moon marking ... | 4 (R0 D4 P0) |  |
| 433 | NO RECORD | (no register row) | 0 | no register row and no record under docs/ names it (442, section 2); nothing is claimed for it |
| 434 | LANDED | Spanish structure checked step by step against the English, and the gaps it found closed or recorded | 1 (R0 D1 P0) |  |
| 435 | LANDED | Spanish II: numbers, units, the glossary and the instructor portal, closed at the foundations level; what was ... | 1 (R0 D1 P0) |  |
| 436 | LANDED | one vocabulary across the student interface: a table of eleven rows (keep a reading, save, reading, remove from a ... | 1 (R0 D1 P0) |  |
| 437 | LANDED | instrument canvases on the shared drawing authorities, at the foundations level: readings print to the precision ... | 1 (R0 D1 P0) |  |
| 438 | LANDED | the theme, motion and thumbnail sweep after the redesign found nothing to change in the tree, and records what was ... | 1 (R0 D1 P0) |  |
| 439 | LANDED | a lesson link holds the sandbox's frame loop (and offline start-up) until its first screen is up | 24 (R0 D21 P3) |  |
| 440 | LANDED | ceilings follow the savings: one instrument guide entry moves out of js/data/instructorContent.js (6,767 to 6,690 ... | 2 (R0 D2 P0) |  |
| 441 | LANDED | test cost II: no test is deleted; the axe halves are balanced by listing order, three Lives of Stars tests and the ... | 1 (R0 D1 P0) |  |
| 442 | CHECKPOINT RECORDED | full-catalog reconciliation (two passes): docs/catalog-reconciliation.md | 2 (R0 D2 P0) |  |
| 443 | CHECKPOINT RECORDED | readiness check of the release candidate, three runs: docs/readiness-checkpoint.md | 3 (R0 D3 P0) |  |
| 457 | LANDED | the model-figure tolerances, committed before any figure code, and what the unmodified engine and the figures gave | 4 (R0 D4 P0) | scene crop not built (D-R4-457-02) |


### 1.4 The ledgers, row by row by status

Read from `docs/catalog-ledger.json` (173 catalog rows and 69 scenario rows) and `docs/surface-ledger.json` (93 rows) on the base. `npm run ledger:check` and `npm run surface-ledger:check` ran here (section 8). A row's owner is the prompt that closed it, so each ledger is split by the stream of the owning prompt. REVIEWED CLEAR means a reading found nothing to change; REVISED means the row's text or surface changed and the row records what; CONSOLIDATED means the investigation was merged into another with the old id kept readable; DEFERRED rows are listed with their reasons below.

**Catalog ledger (173 rows): the learning stream.** Every row is owned by a lesson, guide, activity, course or sequence prompt (owners 328 to 426); the sandbox and page streams own none of them.

| Kind | Rows | Editorial | Redesign |
| --- | ---: | --- | --- |
| Investigation | 146 | REVISED 146 | REVISED 111, REVIEWED CLEAR 30, CONSOLIDATED 4, DEFERRED 1 |
| Activity | 6 | REVISED 6 | REVISED 4, REVIEWED CLEAR 2 |
| Bench lab | 4 | REVISED 4 | REVISED 4 |
| Course | 6 | REVISED 6 | REVISED 6 |
| Sequence | 11 | REVISED 7, REVIEWED CLEAR 4 | REVISED 7, REVIEWED CLEAR 4 |
| **All** | 173 | REVISED 169, REVIEWED CLEAR 4, OPEN 0 | REVISED 132, REVIEWED CLEAR 36, CONSOLIDATED 4, DEFERRED 1, OPEN 0 |

The `walk` column of the same file (a browser walk of the row, as the ledger records it) reads **VERIFIED 4, NOT VERIFIED 51, NOT RUN 118** of the 173 rows: most rows were never walked in a browser by their owner and the ledger says so. That column is not a criterion; it is listed so that "REVISED" is not read as "walked".

**Scenarios sheet (69 rows), split by the owning prompt's stream.**

| Stream | Rows | REVISED | REVIEWED CLEAR | DEFERRED | OPEN |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sandbox (owners 462, 463, 464, 465, 466, 482: the 61 sandbox scenarios) | 61 | 49 | 12 | 0 | 0 |
| Page (owner 494: the eight 3-D lab systems) | 8 | 0 | 7 | 1 | 0 |

**Surface ledger (93 rows), split by the owning prompt's stream.**

| Stream | Rows | REVISED (redesign LANDED) | REVIEWED CLEAR | DEFERRED (FOUNDATIONS ONLY) | NOT A SURFACE | OPEN |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sandbox (owner 483) | 9 | 6 | 3 | 0 | 0 | 0 |
| Page (owners 454, 456, 487 to 495, 497) | 79 | 39 | 27 | 9 | 4 | 0 |
| Learning (owners 370, 371: My work and the Teach page) | 5 | 2 | 3 | 0 | 0 | 0 |

**What is DEFERRED, with its reason and who decided.**

| Ledger | Row | Reason | Decision |
| --- | --- | --- | --- |
| Catalog (learning) | `where-galaxies-live` (redesign) | the cut of the survey by true brightness needs the pinned raw SDSS file, which is not in the local data cache, and no fetch was approved; the lesson keeps its fallback form and says in words that the strip holds no brightness | `D-R4-402-02`; counted as closed for the ledger criteria by `D-R4-MAINT-02` (RATIFIED, maintainer, 2026-12-19) |
| Scenarios (page, owner 494) | `scenario:3d-r4` | the lab runs only the particle at L4 while the card's summary names L1; a lab change, not a catalog edit, would answer it | counted as closed by `D-R4-MAINT-02`; the lab is unchanged |
| Surface (page) | `page:manual` | the manual is a PDF made from LaTeX and no engine is installed where the review was done | `D-R4-495-03` (the row's own `decision` field still cites it) and `D-R4-MAINT-01` (RATIFIED, 2026-12-19): stays DEFERRED, FOUNDATIONS ONLY, no direction chosen |
| Surface (page) | `route:author` | the preview bar is squeezed to 41 px of its 185 at 1366 by 800 | `D-R4-412-95` (the row's `decision` field) and `D-R4-MAINT-01`: the same |
| Surface (page) | `route:investigation`, `mode:lesson-panel`, `route:activity`, `route:lab3d-guide`, `route:mission-guide` | the lesson family has no chosen direction | `D-R4-497-03` (maintainer, 2026-12-12) |
| Surface (page) | `mode:instructor-materials` | the unlocked view was never measured with real materials (the owner holds the passphrase) | `D-R4-412M-07` (maintainer, 2026-12-11) |
| Surface (page) | `page:mission-diagnostics` | the verdict-first order was declined and reverted | `D-R4-412K-04` (maintainer, 2026-12-11) |

The nine DEFERRED surface rows are **not redesigned**; they are foundations only, and they are listed as not redesigned in section 6. The four CONSOLIDATED investigations are `populations-i-and-ii`, `reading-the-hr-diagram`, `a-stars-life-in-numbers` and `spectra-tell-temperature-and-gravity` (`js/data/retiredInvestigations.js`, release 3.1); each still opens through the lesson route, saved progress, an assignment, a course pin and a report (`tests/retiredInvestigation.test.js` and `tests/compat`).

A fact the ledgers cannot show: the 442 reconciliation found that `ledger:check` verifies each closed row's hash against its source but not that the row's text is current, and that 125 of 173 catalog rows were stale by that definition at its first pass; five stayed stale at its second pass and were stamped `reread` on 2026-12-18 (`D-R4-SECOND-01`). The sources of 21 rows changed again after that second pass and all 21 changed their row text or stamp too (third readiness run, R4). The recomputation of the history rule over every landing since 3.0 was not repeated after the second pass and is not repeated here.

### 1.5 The baseline-to-target measures: target, baseline, measured, met or missed

The roadmap's own baseline-to-target table is not in the tree (**NOT VERIFIABLE FROM THE TREE**). The rows below are the measures the repository's own copies state: `STUDENT_ROUTE_BASELINE.md` and `tools/student-route-baseline.json` (the route baseline, measured 2026-11-13 on the maintainer's Mac), the criteria the checkpoint rows quote, the readiness criteria R1 to R12 and the ceilings in the tool files. A row whose target text is not in the tree says so. Streams are kept apart by a column; the route measures are learning-stream (the lesson routes), the frame-time and reference measures sandbox-stream, the surface measures page-stream.

**What was measured for this record, on this container.** `node tools/route-harness.mjs --routes keplers-laws,ios-fire --runs 3` on the tree of the start SHA (the profile `mid-range-phone`, gzip transport, English, three runs, median; cold means the worker blocked and an empty cache; warm is the second visit with the worker installed). One Linux container, 4 vCPUs (Intel Xeon at 2.30 GHz), 15 GiB, Linux 6.18, Node v22.23.5 (the major in `.nvmrc` is 22), Playwright 1.64.0 with headless Chromium 158.0.8127.88 (build 1243 reached through links at the 1248 path the pinned Playwright asks for, outside the repository), software rendering and no GPU, trace recording off; a fresh port for every browser run (4173 never used). This is not the machine the 15.0 s baseline was recorded on. The harness ran alone. **The recorded machine is the maintainer's Mac** (Apple i5-10500, Chromium 156, the machine the 15.0 s baseline was taken on); its readings below (measured 2026-12-19 on #1082's head `606342cd2`, `keplers-laws` 7.7 s and `ios-fire` 8.0 s cold, warm 2.2 and 2.1 s, p95 input delay on `ios-fire` 253.7 ms) are cited from `D-R4-443-02`, `D-R4-443-03` and the readiness record as **the recorded machine's, not mine**; the start-up files between that head and this tip differ only by a CSS footer rule at tablet width and a deferred gallery chunk (readiness record, third run, R6). This container is slower than that Mac (the first readiness run measured about 1.21 times).

| Stream | Measure | Target | Baseline | Measured | Met or missed |
| --- | --- | --- | --- | --- | --- |
| Learning | Lesson route cold time to usable, `keplers-laws` | at most 9.0 s (60 percent of the recorded 15.0 s; the tree is still published, `D-R4-316-01`, RATIFIED; Readiness R6) | 15.0 s (14.8 to 15.1), recorded Mac, 2026-11-13 | recorded Mac **7.7 s** (51.3 percent); this container **8.5 s** (8.3 to 8.6) = 56.5 percent | **MET** on the recorded machine and on this container |
| Learning | the same, `ios-fire` | at most 9.0 s | 15.0 s (15.0 to 15.1) | recorded Mac **8.0 s** (53.3 percent); this container **8.6 s** (8.4 to 8.7) = 57.1 percent | **MET** on both |
| Learning | Warm second visit as a share of cold (R7) | at most 40 percent | 7.9 s of 15.0 s = 52.7 percent (`keplers-laws`); 7.8 s of 15.0 s = 52.0 percent (`ios-fire`) | recorded Mac 2.2 of 7.7 s = **28.6 percent** and 2.1 of 8.0 s = **26.3 percent**; this container `keplers-laws` 3.4 s of 8.5 s = **40.2 percent** (warm runs 3.4, 3.4 and 3.0 s), `ios-fire` 2.6 s of 8.6 s = **30.1 percent** | **MET** on the recorded machine; on this container `keplers-laws` is **0.2 point over the bar** (inside its own run spread; the third readiness run read 36.6 percent here). The bar is a figure of the recorded machine; this is reported, not offset |
| Learning | Requests at usable, lesson routes | 154 (the checkpoint-I planning figure; I-3); 142 and 143 (85 percent of the restated baseline, `D-R4-393-01`) | 167 (`keplers-laws`) and 169 (`ios-fire`) | **149** and **155** (this container; the count is the same in every run and in the readiness runs) | `keplers-laws` met against 154 and `ios-fire` **missed by 1**; **both missed against 142 and 143** (by 7 and 12). The gap against 142 and 143 was accepted by maintainer decision, 2026-12-10 (`D-R4-REQ-03`, DELEGATED); the Spanish route read 156 and 162 requests at checkpoint IV and was not re-measured |
| Learning | Bytes at usable, lesson routes | 1,120 kB (planning); 1,151 kB and 1,150 kB (80 percent of the restated baseline) | 1,439 kB and 1,438 kB | **1,089 kB** and **1,092 kB** (this container) | **MET** against both |
| Learning | Modules at usable | none stated in the tree | 149 and 151 | 136 and 142 | no target to judge |
| Learning | p95 input delay after load (a drag of 40 pointer moves) | **none committed** (not a budget; listed by the readiness record as "pointing the other way") | 23.4 ms (`keplers-laws`) and 25.9 ms (`ios-fire`), recorded Mac | recorded Mac, `ios-fire` **253.7 ms** (the register records 258); this container 46.8 ms and **392.2 ms** | **no target, so not met and not missed; about ten times the baseline on `ios-fire`**, found and listed here as it was in all three readiness runs |
| Learning | CI aggregate time, created to last job (`docs/CI_TRENDS.md`, `D-R10-292-11`, 2026-11-12) | at most 22 minutes, over 10 green runs | median 39.9 minutes, 389 runner-minutes (the 10 green runs before the 17-shard matrix) | 32.6 to 38.8 minutes on the readiness runs (50469320382, the five dispatched on `e90929ce7`: 34.4 to 38.1) and **31.6 minutes** on the release-gate run on this SHA (50531718675, 19:46:46 to 20:18:21 UTC); the page's own verdict "NOT YET MET" (4 of 10 runs counted, median 33.9 minutes) | **MISSED**; not scored by the readiness check |
| Learning | Lesson-standard ratchet (`tools/lesson-standard-ratchet.json`) | no lesson above its recorded count on any rule | 572 recorded findings at checkpoint II; 187 on the eight original rules at the seed | 291 recorded findings, none new (`node tools/lesson-standard.mjs`, this record); the eight original rules: 41 at the first readiness run | **MET** (the ratchet only lowers) |
| Learning | Catalog ledger: no row OPEN | 0 OPEN | at the first reconciliation: 5 investigation rows with an OPEN field | 0 OPEN of 173; 1 DEFERRED | **MET**, the DEFERRED row counted closed by `D-R4-MAINT-02` (a decision, not a measurement) |
| Learning | Spanish parity (R9) | keys at parity, 0 unexplained structure differences | n/a | English 15,972 messages, Spanish 16,301; 215 lessons, 2,074 steps, 138 differences, **0 unexplained** | **MET** for parity; fluency **UNKNOWN** (section 5) |
| Sandbox | Scenarios sheet: no row OPEN (R2, SQ) | 0 OPEN of 61 | 22 of 61 OPEN at checkpoint II | 0 OPEN; 49 REVISED, 12 REVIEWED CLEAR | **MET** |
| Sandbox | Reference cases (ST): a failing case is fixed or stated | none left unstated | 8 failing rows, none with a stated limit (first readiness run) | 120 judged rows: 112 pass, 8 fail, each failure with a stated `limit` in the record and the statement on the model page in both languages; 0 differences from the committed record (third readiness run; no code changed since) | **MET as a stated limit, not as a fix** (the physics step keeps following the frame, `D-R4-446-01`) |
| Sandbox | Frame time, full and automatic tiers | median at most 1.10 times the baseline `a32511b52`'s (1.00 where that is 16.7 ms or more); low tier not above the baseline's highest of five | at checkpoint I the low tier read 1.5 to 2.4 times the T1 base on five of six scenes | 1.002, 1.078 (15 paired rounds), 1.051 and 0.996 on four cells (third readiness run, this class of container; no render-path file changed since) | **MET** by the committed rule; 27 other cells not re-run; the advisory thresholds recorded on the Mac are not enforced |
| Sandbox | Before-and-after captures of corrected scenarios on real graphics hardware (SQ) | one pair per corrected member | none | 13 of the needed captures were never taken | **MISSED, WAIVED BY MAINTAINER DECISION** (`D-R4-MAINT-03`); sandbox appearance on real graphics hardware is **UNKNOWN** |
| Page | Surface ledger: no row OPEN (R3) | 0 OPEN of 93 | 24 of 41 rows of 489 to 495 OPEN at checkpoint IV | 0 OPEN; 9 DEFERRED, FOUNDATIONS ONLY | **MET**, the nine counted not redesigned and each resting on a maintainer decision |
| Page | Before-and-after figures for every REVISED surface row (PD) | 47 of 47 | 37 of 47 (first readiness run) | 47 of 47: 39 rows carry a `measures` field, 8 are measured in their owning prompt's record (`docs/workspace-states.md`, `docs/performance/page-family-measurements.md`) | **MET** |
| Page | Page families redesigned for their job (PD) | every family | foundations only for four families at checkpoint I; seven page families with OPEN rows at checkpoint IV | 47 rows REVISED (redesign LANDED); **five families, nine rows, not redesigned** (section 6) | **MISSED for those five families**, each by a recorded maintainer decision; PD passes only because the readiness criterion exempts a DEFERRED row that is the maintainer's recorded decision |
| Platform (cost) | Initial download | no ceiling raised outside the policy | 830 KB at the base of `v4` | 784.5 KB (803,179 bytes on CI, 784.4 of 784.5) | **net lowered 45.5 KB**, through 62 recorded steps, among them a lowering to 735 KB (section 4) |
| Platform (cost) | Deferred JavaScript | the policy's per-release cap of 20 KB, mode `exact` (non-binding) | 3125.5 KB | 3719.0 KB (3,808,190 bytes on CI at the third run; about 66 bytes of room) | **+593.5 KB** across 104 steps; two grants (+22.8 and +121.7 KB) exceeded the cap and the second's size is not confirmed; **no allocation was ever adopted** (`D-R4-317-03`, PROPOSED) |
| Platform (cost) | First-visit and idle precache | exact measured overrun with a row (standing approval of 2026-11-28) | 5,417,548 and 1,697,439 bytes | 5,957,014 (0 bytes of room) and 1,730,156 bytes | first-visit **+539,466 bytes**, idle **+32,717 bytes** (it was lowered once from 1,800,401) |
| all | Criteria I-1, I-2, I-7, I-9, I-10 of checkpoint I; the groups of section 12.2; the roadmap's baseline-to-target table | the text is not in the tree | n/a | the rows record I-1, I-2, I-9, I-10 as PASS | **NOT VERIFIABLE FROM THE TREE** |

The input-delay row is the one place where a measured figure points the wrong way and no criterion catches it. It is a harness sample on an emulated phone profile, taken once the network is quiet, so it is an internal measurement and not a student's experience; it is listed because the load-time work that was met did not bring it down, and because it is not a budget anywhere in the tree.

## 2. Every checkpoint's recorded outcome

Read from `INTEGRATION.md` and the register rows it names. Each line says what the row recorded, not what this record thinks of it. "Table" means the roadmap's section 12.2 table, whose text is **NOT VERIFIABLE FROM THE TREE**; where this section says what the table named it quotes the register's own words for it. All the checkpoint rows are DELEGATED unless the status column says otherwise. The criterion groups are ST (scientific trust), SQ (sandbox quality), PD (page design and length), CC (coverage and compatibility) and CO (cost), as the checkpoint rows and the readiness record name them.

### 2.1 Outcome, failed criteria, consequence named, consequence applied

| Checkpoint (row, date, tip) | Outcome | Criteria that failed | Consequence the table named | Applied as named, or softened, and who decided | Failed family: repaired, reverted, or left holding the candidate |
| --- | --- | --- | --- | --- | --- |
| **I** (340, `D-R4-340-01`, PROPOSED; 2026-11-20; `8c19d915d`) | REPAIR FIRST | I-3 (lesson route: 18.1 s, 1,201 kB, 160 requests on the phone proxy against 11.1 s, 1,120 kB, 154); I-4 (margins); I-5 (Weighing the Stars changed five tasks under their 3.0 ids); I-6 (b); I-8 (the Moon's image step at 375 and 412 px); CO-I (low tier 1.5 to 2.4 times on five of six scenes); SQ-I not met (447 and 449's captures never put to the maintainer); PD-I FOUNDATIONS ONLY (four families); pilots failed PC1, PC4, PC5, PC6, PC8 | REPAIR FIRST: T2 not authorized; 439-E before T2's content prompts; "lesson route byte-neutral"; 467 to 474 narrowed | Applied as named: T2 waited for the repeat; the repairs were made by their owning prompts | Repaired, none reverted: 332 (new ids), 328, 329, 331; CO-I by `D-R4-COI-01`, `-02` (a repair, adopted "under the maintainer's standing instruction to go with recommendations") |
| **I repeated** (340, `D-R4-340-02`, **RATIFIED**; 2026-11-21; `2a33b0102`) | CONTINUE WITH NARROWED SCOPE; T2 authorized | still failing: I-3 on bytes (1,165 and 1,169 kB against 1,120) and Io's Fire's requests (160 against 154); I-8; I-4 margins; SQ-I; PD-I | narrowed scope for T2 | Applied as named, with one reading: the narrowing of 467 to 474 "until 447 and 449 put their captures to the maintainer" was read as "adds no appearance of its own" (`D-R4-467-02`, RATIFIED: the maintainer ratified that reading on 2026-11-23); the captures themselves were never recorded as put to the maintainer | I-5, I-6, CO-I and the pilots' PC4 repaired (I-5 PASS, I-6 PASS, CO-I PASS: 0.76 to 1.11 times the T1 base) |
| **II** (374, `D-R4-374-01`; 2026-12-03; `ae1dda4dd`, CI run 47116113197) | REORDER | II-1 (12 lesson rows OPEN); II-4 (1,225 and 1,229 kB in 163 and 170 requests; time met at 10.4 and 10.8 s); SQ-II (22 of 61 sandbox scenarios OPEN); PD: the Teach page FOUNDATIONS ONLY | II-1: the open lessons held, T3 only for families not sharing their files; II-4: REORDER (439-E first); SQ-II: 469 to 474 only for closed families | Applied as named, with one softening: the guide fixture without a scene or hand-in file (F5) is read as a stage the product does not offer and is prioritized into T3 (the row: "maintainer decision, 2026-12-03 (coordinator)"); read the other way the consequence is REPAIR FIRST | 439-E landed (#826); eleven of the twelve rows were closed by the next checkpoint and `tides` later (`D-R4-OPENROWS-08`); no family reverted; no family or scene held the 3.2 candidate |
| **III** (393, `D-R4-393-01`; 2026-12-09; `e9fa7ca14`, CI run 48359422364) | REORDER | III-1 (nine ledger rows OPEN); III-3 (167 and 175 requests against 142 and 143, or 154); PD (FAIL for the sandbox workspace, Home and the Library: three sandbox rows OPEN, Home and the Library FOUNDATIONS ONLY); SQ NOT JUDGED for the look | III-1: candidate held until the rows are closed, repaired or reverted; III-3: REORDER, the request-count work before T4's lesson prompts | III-1 applied as named (held; the nine rows closed later). **III-3 softened:** the safe subset of the repair ran (`D-R4-REQ-01`, `-02`: 167 and 175 to 160 and 168 requests) and the targets of 142 and 143 were **not met**; `D-R4-REQ-03` (DELEGATED; "maintainer decision, 2026-12-10") accepted the gap and T4 ran on it | held until the nine rows closed (a repair, nothing reverted); the request gap was accepted, not repaired |
| **IV** (412, `D-R4-412-01` to `-03`; 2026-12-11; `652e4d77b`, CI run 48766858701) | REPAIR FIRST | IV-1 (five rows OPEN); IV-3 (160 and 168 requests, 1,129 and 1,131 kB against 154 and 1,120); IV-4 (the tranche's deferred ceiling rose 231.6 KB, two raises of 22.8 and 121.7 KB over the policy's 20 KB cap); IV-5 (one lesson over its ratchet count); PD (all seven page families kept OPEN rows, 24 of 41); CC (five investigations and 24 surfaces touched without a disposition). IV-2, IV-6, IV-7, ST and CO passed; SQ NOT JUDGED (no sandbox prompt) | REPAIR FIRST: T5 not authorized; eleven repair prompts R-IV-1 to R-IV-11 named | Applied as named: T5 waited for the repeat; the family walks and the page repairs ran | Repaired, nothing reverted |
| **IV repeated** (412, `D-R4-412V-01`; 2026-12-12; `5a8ca4df6`, CI run 48940141168) | CONTINUE WITH NARROWED SCOPE; T5 authorized | **IV-4 stayed FAIL**: the two raises outside the policy (22.8 and 121.7 KB) were still unconfirmed by the maintainer; IV-3 met on the table's figures in English (146 and 152 requests, 1,083 and 1,085 kB, 9.6 and 9.8 s) but not on the restated 142 and 143, and the Spanish route read 156 and 162 requests, a reading the row names for the maintainer | IV-4: narrowed scope for T5 prompts that add a control, a scene load or a drawing cost | Applied as named; the IV-3 and Spanish-route gaps were **carried, not repaired**; the grants stayed with the maintainer (`D-R4-T4-CI-01`: "maintainer decision, 2026-12-10", one release over the cap; `-26`: the exact figure under the standing approval, "the grant size awaits confirmation") | the four page deferrals counted as not redesigned; nothing held |
| **V** (429, `D-R4-429V-01`; 2026-12-16; `df13976aa`, CI run 49753579460) | REPAIR FIRST | V-1 (30 guide, activity, lab, course and sequence rows OPEN) and CC with it; PD records five FOUNDATIONS ONLY families as not redesigned; SQ NOT JUDGED (22 of 69 scenarios OPEN). V-2, V-3, V-4, ST and CO passed | REPAIR FIRST for CC; V-1 holds the candidate; T6 not authorized | Applied as named: R-V-2 (close the rows through the generator) landed (#996, #997) | repaired, nothing reverted |
| **V repeated** (429, `D-R4-429V-02`; 2026-12-16; `61df31aa2`, CI run 49773562268) | CONTINUE WITH NARROWED SCOPE; T6 authorized | PD is the one miss: the five FOUNDATIONS ONLY families (the lesson family, authoring, the instructor materials, the mission diagnostics page, the manual) | the row says the table names no outcome for a PD miss of this kind (it holds no merge and reverts nothing) | **Reading softened by the recorded outcome itself**: NARROWED SCOPE is the form the row chose ("the form 12.1 gives for exactly this"); the miss is released "by the maintainer's choice of direction ... not by a production prompt" | the five families were left not redesigned; later by maintainer decision (`D-R4-412K-04`, `D-R4-412M-07` 2026-12-11, `D-R4-497-03` 2026-12-12, `D-R4-MAINT-01` 2026-12-19) |
| **442** (`D-R4-442P-01`, `-02`, `docs/catalog-reconciliation.md`) | a read, not a gate: first pass `a75d66059`, second `c61b3c26d` | first pass: 5 investigation rows with an OPEN field, 22 of 69 scenarios OPEN, 125 of 173 catalog rows stale; second pass: 0 of 69 OPEN, 5 of 173 stale | none named (a record only) | nine repairs R-1 to R-9 and twelve S-1 to S-12 named and made by later changes | all closed or decided in the third readiness run's list; S-9 and S-11 by `D-R4-MAINT-04`; S-12 (the zlib the deferred ceiling is measured with) stays an open fact |
| **443 first run** (`D-R4-443-01`; `89ff35d37`) | HOLD | R1, R3, R6, R8 of 12; ST, SQ, PD, CC (CO passed) | HOLD | applied | repairs RP-1 to RP-5 landed |
| **443 second run** (`D-R4-443-02`; `b6e5fa571`) | HOLD | R1, R2, R3, SQ, PD, each for want of a maintainer decision only | HOLD until the decisions | applied | the decisions were taken 2026-12-19 |
| **443 third run** (`D-R4-443-03`; `e90929ce7`) | **READY**, for that tip only | none of 12 Readiness rows; SQ is FAIL, **WAIVED BY MAINTAINER DECISION** | HOLD while any group fails | **softened by the maintainer's decisions of 2026-12-19, all RATIFIED**: `D-R4-MAINT-01` (`page:manual`, `route:author` stay DEFERRED, FOUNDATIONS ONLY), `-02` (`where-galaxies-live` and `scenario:3d-r4` count as closed), `-03` (the 13 GPU captures waived), `-04` (`test-the-pairs` keeps its id; the conformance stamp accepted), `-05` (the release proceeds with the scheduled job "Datasets against their pinned sources" recorded red) | SQ left FAIL and waived, never counted as a pass; sandbox appearance on real graphics hardware stays UNKNOWN |

### 2.2 The five criterion groups over the whole horizon

Each cell is the group's recorded result at that checkpoint. A group is never given one total: the lines are the group's own.

| Checkpoint | ST | SQ | PD | CC | CO |
| --- | --- | --- | --- | --- | --- |
| I | PASS (25 bounds with reasons, 0 differences from the record) | NOT MET (447, 449) | FOUNDATIONS ONLY (workspace, reference, catalogue, lesson families) | PASS | **FAIL** (low tier) |
| I repeated | PASS | narrowed, not repeated | FOUNDATIONS ONLY | PASS | PASS |
| II | PASS | **FAIL** (22 of 61 OPEN) | My work PASS; Teach FOUNDATIONS ONLY | PASS | PASS (frame time against the Mac thresholds NOT RUN) |
| III | PASS (measured parts) | NOT JUDGED | **FAIL** (three families) | PASS (measured parts) | PASS with two accepted exceptions (small bodies, star cluster; maintainer decisions of 2026-12-09) |
| IV | PASS (measured parts) | NOT JUDGED | **FAIL** (seven families open) | **FAIL** | PASS (measured parts) |
| IV repeated | PASS | NOT JUDGED | PASS on its measured parts; four rows DEFERRED, never counted as redesigned | PASS | PASS (measured parts); IV-4 FAIL |
| V | PASS | NOT JUDGED | the five FOUNDATIONS ONLY families recorded as a miss | **FAIL** (V-1) | PASS |
| V repeated | PASS | NOT JUDGED | the one miss (five families) | PASS | PASS |
| 443, first run | **FAIL** (a failing reference case neither fixed nor stated) | **FAIL** | **FAIL** | **FAIL** | PASS |
| 443, second run | PASS | **FAIL**, pending a decision | **FAIL**, pending a decision | PASS | PASS |
| 443, third run | PASS (120 judged reference rows: 112 pass, 8 fail, each failure carries a stated limit; 0 differences from the record) | **FAIL, WAIVED BY MAINTAINER DECISION** | PASS (nine families' rows rest on maintainer decisions; not redesigned) | PASS | PASS |

What the horizon shows, stated plainly. **SQ never passed at any checkpoint**: it read NOT MET once (I), FAIL four times (II and the three readiness runs, the last as a waiver) and NOT JUDGED five times (III, IV, IV repeated, V, V repeated), and ended as a waiver; the sandbox's before-and-after captures that need a real graphics card were never taken. **PD passed only after the five foundations-only families were recorded as the maintainer's decisions and counted as not redesigned**; the pages those rows name were not redesigned. **ST passes by stating the limits of eight failing reference rows** (R4x energy and R5 position at 120, 60, 30 frames a second and the slow-frame clamp), not by fixing them: the step-policy gate returned verdict C (`D-R4-446-01`), the physics step keeps following the frame. **CO passes by the committed rule** with accepted exceptions (`D-R4-PERF-R-05`, `-06`).

### 2.3 What was softened, delegated or lowered, and by whom

| Item | What it is | Who decided | Status in the register |
| --- | --- | --- | --- |
| The request-count targets of the third checkpoint (142 and 143) | not met; the gap accepted | maintainer decision, 2026-12-10 (`D-R4-REQ-03`) | DELEGATED |
| The sandbox-quality group | recorded FAIL, waived; the 13 captures never taken | maintainer decision, 2026-12-19 (`D-R4-MAINT-03`) | RATIFIED |
| Two DEFERRED rows of the catalog and scenarios sheets counted as closed | `where-galaxies-live`, `scenario:3d-r4` | maintainer decision, 2026-12-19 (`D-R4-MAINT-02`) | RATIFIED |
| Two DEFERRED surface rows | `page:manual`, `route:author` | maintainer decision, 2026-12-19 (`D-R4-MAINT-01`) | RATIFIED |
| A red weekly job released | "Datasets against their pinned sources" (SDSS timeout, a 404 on `passband.dat`, a key order in one pack) | maintainer decision, 2026-12-19 (`D-R4-MAINT-05`) | RATIFIED |
| Real devices, assistive technology, a fluent Spanish reader, an accessibility practitioner | waived, never done | maintainer decisions, 2026-12-16 and 2026-12-17 | stated in the register and the readiness record; not a row of this record to re-decide |
| Rulings on lesson content | the four `missing-mass` steps moved from core to advanced; the two free-text sub-questions read as the same task (`black-holes` / `say-what-scales-with-what`, `the-rotating-disk` / `say-what-it-assumes`); the worlds of `triple-bh-system`, `pulsar-system`, `millisecond-pulsar` left as they are; `bending-light` / `predict-a-new-body` one step | maintainer rulings, 2026-12-18 | in the register |
| ~1,500 DELEGATED rows and 105 PROPOSED rows | decided on recommendation, awaiting ratification; none is ratified by this record | the coordinator, under the maintainer's standing instruction to go with recommendations | 1,489 `D-R4-*` rows DELEGATED and 105 PROPOSED on the base (1,518 DELEGATED in the whole register) |
| The first checkpoint's SQ-I narrowing of 467 to 474 | read as "adds no appearance of its own", so those prompts ran | maintainer, 2026-11-23 (`D-R4-467-02`) | RATIFIED |
| Test floors lowered to the measured counts | staged-scene floor 43 to 40 (`D-R4-T4-CI-14`); numeric steps 200 to 195 and staged steps 311 to 284 (`-17`); distinct stages 40 to 34, staged steps 284 to 207, numeric steps 195 to 186 (`-18`) | maintainer decision, 2026-12-10 ("go with the recommendation") | DELEGATED (the checkpoint-IV row lists `-07`, `-10`, `-12` as further floors or one-time grants that await the maintainer) |
| One release over the per-release cap | deferred ceiling +22.8 KB (`D-R4-T4-CI-01`); +121.7 KB for the Spanish check messages (`-26`, "the grant size awaits confirmation") | maintainer decision, 2026-12-10, and 2026-12-11 (exact figure only) | DELEGATED; the second grant's size is still unconfirmed in its row |
| The cumulative cap and the allocation | the budget policy stays in `exact` mode; the cumulative cap is non-binding; 317's allocation is a proposal | policy in force (Roadmap III); `D-R4-317-03` awaits the maintainer | PROPOSED |


## 3. The ten capabilities K1 to K10 in their final form

**The register has no one definition table for K1 to K10** (`D-R4-412-03` says so); the roadmap's own table is outside the tree. The names below are the ones `D-R4-412-03` gives them, and the prompt that built each is read from the register rows of 319 to 327 and 457. Where a form is "A, B, C or the fallback" the register's own letter is quoted. All rows named are DELEGATED. The pilots are the five lessons of 328 to 332 (Kepler's Laws, the transit lesson, the Moon's measuring pair, Io's Fire and tides, Weighing the Stars); their criteria PC1 to PC9 are quoted as the rows quote them, and the text of each criterion is **NOT VERIFIABLE FROM THE TREE**.

All of these are learning-stream work (the lesson platform); none belongs to the sandbox or the page stream.

| K | What it is (as the register names it) | Built by | Form at checkpoint I (`D-R4-340-01`) | Final form, where it shipped | Pilot criteria result |
| --- | --- | --- | --- | --- | --- |
| K1 | reading capture, `fields[].source` (a press takes a reading; an interval of a series) | 319 (`D-R4-319-01`); chart handles and tap-two-points interval **not built** (`D-R4-319-04`) | A | A. First consumers: 330 and 331. Form A in 14 prompts of 394 to 411 (395 to 398, 400 to 402, 405 to 411), narrower in 2 (403, 404), typed readings in 1 (399), not stated in 394 | the five pilots (below): PC1, PC2, PC4, PC5, PC6 PASS after the repairs |
| K2 | the neutral start, `tool.start` (where an instrument opens, apart from what the check accepts) | 320 (`D-R4-320-01`) | C (its first consumers' walks failed PC4) | **A** after the repairs (`D-R4-340-02`). Form A in 14 prompts of 394 to 411; narrower in 407 and 408 (the panel opens on its default); content-only in 400; not used in 409 | the five pilots (below): PC1, PC2, PC4, PC5, PC6 PASS after the repairs |
| K3 | prediction meets evidence (a held prediction revealed with `evidence` and `compare`; a prediction can be an estimate) | 321 (`D-R4-321-01`; maintainer decision 2026-11-17, recommendation adopted) | C | **A** after the repairs. Form A in 17 prompts (395 to 411); the existing verdict box as the fallback in 394; mixed in 409 and 411 | the five pilots (below): PC1, PC2, PC4, PC5, PC6 PASS after the repairs |
| K4 | linked plot views: the shared plot component | 322 (`D-R4-322-01`); **the time cursor (`plot.cursor: 'clock'`) was not built** (`D-R4-322-03`, `D-R4-329-02`) | A | the shared plot shipped in five lessons; the cursor part is **not delivered**, so K4 stands narrower than checkpoint I's A. Used by none of 394 to 411 | not stated separately by the checkpoint rows |
| K5 | the event window (a step declares its time, arms its own watch, replays the event) | 323 (`D-R4-323-01`); the K4 cursor following the replay not built | A | A. First consumer 329. Used by none of 394 to 411; 346's item 9 (`apparentReversal`) was **NOT BUILT** because K5 was not yet recorded as A (`D-R4-346-01`) | PC3, PC4, PC7, PC8 named as the acceptance route through 329 (`D-R4-323-01`) |
| K6 | controlled or saved runs (one controlled variation of a step's own scene) | 324 (`D-R4-324-01`) | A | A, at 331 (Io's Fire's held-fixed comparison). Used by none of 394 to 411; attempted in 394 and **not built** (`D-R4-394-02`: no companion setting to vary); side-by-side saved runs not built in 350 (`D-R4-350-02`) | the five pilots (below): PC1, PC2, PC4, PC5, PC6 PASS after the repairs |
| K7 | the quiet lesson canvas, `canvas: 'quiet'` | 325 (`D-R4-325-01`; "no verdict is claimed, the pilots judge it") | C | **A** after the repairs. Form A in all 18 prompts of 394 to 411 | the five pilots (below): PC1, PC2, PC4, PC5, PC6 PASS after the repairs; I-8 (the Moon's image step failed at 375x812 and 412x915 at checkpoint I) was repaired by 432-E (`D-R4-432-01`, `-02`: the row reports the picture whole in the dock at 375, 412 and 768 px in an automated walk); no phone verification claim is made, because that walk is an emulation (`D-R4-412-01`) |
| K8 | reading feedback, `fields[].misconceptions` (the slips a reading invites) | 326 (`D-R4-326-01`; maintainer decision 2026-11-17, recommendation adopted) | A | A. Form A in 3 prompts (398, 400, 409), the existing authored feedback as the fallback in 6 (399, 403, 405, 407, 408, 411), not used in 3 (401, 402, 406), not stated in 6 | the five pilots (below): PC1, PC2, PC4, PC5, PC6 PASS after the repairs |
| K9 | the deeper-step gate: a deeper step may run a controlled variation (Depth II) | 327 (`D-R4-327-01`, `DEPTH_II_GATE.md`): **verdict C** | C | **C (the fallback)**: a deeper step does not run a controlled variation and the quantitative question is applied analytically. Used so by 332 (`how-sure-is-the-total`, form C, `D-R4-332-01`); form A in none of 394 to 411; the `decides` fallback is explicit in 395, 401, 402, 410 and implied in 397, 409 | PC8 PASS for Weighing the Stars (`binary-pair` low tier 6.75 ms against 8) |
| K10 | figures (read here as 457's lesson figures, `js/lessonFigures.js`; the register does not say which prompt K10 is, so this reading is mine and **NOT VERIFIABLE FROM THE TREE**) | 457 (`D-R4-457-01` to `-04`) | A | verdict A for the SVG form (an orbit with its foci and apsides, a transit's geometry): equality tests pass in both languages; a scene crop was **not built** (`D-R4-457-02`). Used by none of 394 to 411 | the figures' own tolerances (`tests/fixtures/model-figure-tolerances.json`), committed before the code; not a pilot criterion |

**The pilots' criteria, as the register states them.** At checkpoint I: Kepler's Laws failed PC1 (one L4 leak) and PC6; the transit lesson failed PC4 on the phone (5 of 16 walks); the Moon passed but for PC2's acceptance entry; Io's Fire and tides failed PC4 (1.31 to 1.61 and median 1.26 times the 3.0 walk); Weighing the Stars failed PC4 (1.42), PC5, PC6 and PC8; PC9 passed for all. After the repairs (`D-R4-340-02`): PC1 PASS (no leak finding), PC2 PASS over core steps (both acceptance entries record the decision), PC4 PASS for all five, PC5 and PC6 PASS, PC8 PASS for Weighing the Stars, PC9 PASS. PC3 and PC7 are named by 323's row as the acceptance route through 329 and are not given a result in any checkpoint row: **NOT VERIFIABLE FROM THE TREE**. These are the results of an automated pilot walk and of the register's own tests, an internal inspection and not a student session.

**Summary.** At the end of the horizon K2, K3 and K7 are A (repaired from C); K1, K5, K6 and K8 are A as built; K4 is A for the shared plot with its cursor not built; K9 stays C by the Depth II gate's verdict; K10 is A in the SVG form. Of the ten, K4, K5, K6 and K10 were **used by none of the 18 lesson prompts of 394 to 411**, so their effect on later lessons was never exercised outside the pilots and 457's own figures.

## 4. Ceilings raised and lowered across the roadmap

Nothing in this record edits a ceiling, and none is raised to make a row pass. "Across the roadmap" is read as the stretch from the base of the train, `71a5ecfca364`, to this tip (`git diff 71a5ecfc HEAD` on the four ceiling files, and `git log` for the steps). The register rows are the ones whose source cell is a ceiling file or whose text the file's own dated notes cite; every raise and lowering of the four tracked ceilings is listed in 4.4 with the row that names it; a step for which no row names its figures says so there and is not hidden.

### 4.1 Net movement, base of the train to this tip

| Ceiling | File | At the base | At this tip | Net | Steps |
| --- | --- | ---: | ---: | ---: | --- |
| Initial download | `tools/bundle-budget.mjs` | 830 KB | 784.5 KB | **−45.5 KB** | lowered to 735 KB by `D-R4-311-01`, then raised step by step; lowered again by `D-R4-439P-02` (801.1 to 784.5); 62 steps named in 4.4 |
| Deferred JavaScript | `tools/bundle-budget.mjs` | 3125.5 KB | 3719.0 KB | **+593.5 KB** | 104 steps (4.4) |
| First-visit precache | `tools/data-budget.json` | 5,417,548 bytes | 5,957,014 bytes | **+539,466 bytes** | step table in 4.4 |
| Idle precache | `tools/data-budget.json` | 1,697,439 bytes | 1,730,156 bytes | **+32,717 bytes** | lowered once, 1,800,401 to 1,730,156 (`D-R4-463-20`, `D-R4-352-11`, `D-R4-352-12`, `D-R4-439P-08`) |
| Route ceilings | `tools/route-budgets.json` | n/a | n/a | **57 numeric entries up, 34 down, 39 unchanged** | 27 lowered together by `D-R4-317-01`; the lesson route ceilings lowered again by `D-R4-439-11` and `D-R4-439P-01`; the `instructors` ceilings by `D-R4-440P-02`; the others raised by exact overrun |
| Module line ceilings | `tools/module-size-ceilings.json` | n/a | n/a | lowered or recorded, one raised by 17 lines (`D-R4-462-06`) and a few by one line or the lesson's own growth | 25 rows |
| Budget policy mirror | `tools/budget-policy.json` | mode `exact` | mode `exact` | unchanged; the policy's route mirror kept level (`D-R4-T4-CI-69`, nothing granted) | 8 rows |

The budget policy is in `exact` mode ("switched off"): the cumulative cap is non-binding, the figures are facts, and 317's proposal to allocate the weight the start-up work saved (`D-R4-317-03`) was never adopted. The gate's figure for the deferred ceiling is CI's, because the local zlib differs by a few bytes; `tools/budget-environment.json` still records no zlib.

### 4.2 Raised under the standing approval, listed apart

The standing approval of 2026-10-10 lets a prompt raise a size ceiling by **exactly the measured overrun, rounded up to 0.1 KB, with a register row**; the approval of 2026-11-28 extends it to the first-visit and idle precache bytes. Read from the rows' text, **355 of the 403** `D-R4-*` rows whose source cell is a ceiling file cite one of them (4.5 gives the ids by file). Of the 74 rows `D-R4-T4-CI-01` to `-76` (CI-23 and CI-63 are unused), **70 cite it**; the four that do not are `-08` (ten catalog rows re-recorded, maintainer decision 2026-12-10), `-18` (four test floors set to the measured counts, 2026-12-10), `-38` (the eager composition record rewritten, 2026-12-12) and `-56` (the release check compares stored engine runs with the engine; no ceiling; 2026-12-18). The raises of the last stretch, after the second readiness run, are `D-R4-T4-CI-75` (deferred 3718.8 to **3719.0 KB**, +0.2 KB) and `D-R4-T4-CI-76` (first-visit 5,956,870 to **5,957,014**, +144 bytes), both under the standing approval. **All 74 `CI` rows are DELEGATED; none is ratified.**

### 4.3 Not under the standing approval, and lowered

| Group | Rows | What and who |
| --- | --- | --- |
| First-visit raises, each by a recorded maintainer decision for the measured overrun of the named change | `D-R4-347-15`, `D-R4-352-08`, `-10`, `D-R4-353-09`, `D-R4-356-11`, `D-R4-364-23`, `D-R4-350-07`, `D-R4-ORBITFIX-02`, `D-R4-463-09`, `-10`, `-11`, `-14`, `-18`, `D-R4-498-05`, `D-R4-PERF-STARFIELD-03`; and the retained-revision size rows `D-R4-463-07`, `-13`, `-17` | RATIFIED rows ("by maintainer decision", the ones read dated 2026-11-24) |
| One release over the per-release cap | `D-R4-T4-CI-01` (+22.8 KB), `D-R4-T4-CI-26` (+121.7 KB) | maintainer decision, 2026-12-10 and 2026-12-11; DELEGATED; the second grant's size awaits confirmation |
| Lowered, deliberately | `D-R4-311-02` (route and initial ceilings), `D-R4-317-01` (27 route ceilings; "none raised"), `D-R4-317-02`, `D-R4-439-11`, `D-R4-439P-01` (route ceilings), `D-R4-439P-02` (initial download 801.1 to 784.5 KB), `D-R4-439P-08` (idle tier and two mission-lab route ceilings), `D-R4-440P-02` (the two `instructors` ceilings), `D-R4-STARTUP-02` (initial download, 774.4 to 774.1 KB), `D-R4-471-CI-03` (initial download, 791.9 to 789.4 KB) | lowering needs no approval; DELEGATED |
| Test floors lowered to the measured counts | `D-R4-T4-CI-14`, `-17`, `-18` (`-07`, `-10`, `-12` also listed as awaiting the maintainer by checkpoint IV) | maintainer decision, 2026-12-10 ("go with the recommendation"); DELEGATED |
| Module line ceilings lowered | `D-R4-439-12`, `D-R4-440P-01`, and the sizes rows `D-R4-417-05`, `D-R4-418-04` (no ceiling edited) | DELEGATED |

### 4.4 Every step, with its register row


#### Ceiling steps, initial download (KB, `tools/bundle-budget.mjs`), from the file's own dated notes

| Direction | From | To | Register row |
| --- | ---: | ---: | --- |
| lowered | 830 | 735 | D-R4-311-01 |
| raised | 735 | 735.3 | D-R4-TRAIN-01 |
| raised | 735.3 | 735.8 | D-R4-450-07 |
| raised | 735.8 | 739.9 | D-R4-TRAIN-03 |
| raised | 739.9 | 740.2 | D-R4-447-07 |
| raised | 740.2 | 741.4 | D-R4-TRAIN-04 |
| raised | 741.4 | 741.5 | D-R4-456-06 |
| raised | 741.5 | 741.6 | D-R4-TRAIN-08 |
| raised | 741.6 | 741.9 | D-R4-COI-02 |
| raised | 741.9 | 743.5 | D-R4-TRAINA-03 |
| raised | 743.5 | 743.6 | D-R4-TRAINA-03 |
| raised | 743.6 | 744.4 | D-R4-459-07 |
| raised | 744.4 | 744.6 | D-R4-342-06 |
| raised | 744.6 | 744.7 | D-R4-343-05 |
| raised | 744.7 | 744.8 | D-R4-TRAINC1-05 |
| raised | 744.8 | 744.9 | D-R4-460-05 |
| raised | 744.9 | 746.9 | D-R4-461-03 |
| raised | 746.9 | 747.4 | D-R4-344-06 |
| raised | 744.8 | 745.7 | D-R4-PERF-STARFIELD-01 |
| raised | 747.4 | 748.3 | D-R4-PERF-STARFIELD-02 |
| raised | 746.9 | 748.6 | D-R4-498-02 |
| raised | 747.4 | 749.1 | D-R4-498-04 |
| raised | 748.3 | 750.0 | D-R4-498-06 |
| raised | 750.0 | 754.8 | D-R4-467-05 |
| raised | 750.0 | 750.8 | D-R4-463-05 |
| raised | 755.6 | 755.8 | D-R4-463-07 |
| raised | 755.8 | 755.9 | D-R4-463-15 |
| raised | 755.9 | 756.4 | D-R4-463-13 |
| raised | 756.4 | 756.6 | D-R4-463-17 |
| raised | 759.1 | 759.2 | D-R4-371-10 |
| raised | 759.2 | 762.2 | D-R4-475-02 |
| raised | 762.2 | 763.3 | D-R4-432-02 |
| raised | 763.3 | 765.4 | D-R4-468-08 |
| raised | 765.4 | 766.3 | D-R4-741-01 |
| raised | 766.3 | 766.5 | D-R4-368-07 |
| raised | 766.5 | 767.6 | D-R4-481-02 |
| raised | 767.6 | 768.4 | D-R4-477-06 |
| raised | 768.4 | 769.3 | D-R4-779-01 |
| raised | 769.3 | 770.1 | D-R4-778-01 |
| raised | 770.1 | 774.4 | D-R4-SUPERTRAIN-02 |
| lowered | 774.4 | 774.1 | D-R4-STARTUP-02 |
| raised | 774.1 | 775.3 | D-R4-476-02 |
| raised | 775.3 | 776.9 | D-R4-466-16 |
| raised | 776.9 | 777.5 | D-R4-482-CI-01 |
| raised | 777.5 | 780.3 | D-R4-482-CI-03 |
| raised | 780.3 | 781.4 | D-R4-469-CI-01 |
| raised | 781.4 | 781.6 | D-R4-487-CI-01 |
| raised | 781.6 | 784.3 | D-R4-470-CI-01 |
| raised | 784.3 | 786.1 | D-R4-483-CI-01 |
| raised | 786.1 | 791.9 | D-R4-471-CI-01 |
| lowered | 791.9 | 789.4 | D-R4-471-CI-03 |
| raised | 789.4 | 791.6 | D-R4-479-CI-01 |
| raised | 791.6 | 791.7 | D-R4-479-CI-02 |
| raised | 791.7 | 791.8 | D-R4-479-CI-04 |
| raised | 791.8 | 793.5 | D-R4-480-CI-01 |
| raised | 793.5 | 795.7 | D-R4-472-CI-01 |
| raised | 795.7 | 797.3 | D-R4-484-CI-01 |
| raised | 797.3 | 797.9 | D-R4-BHCONV-CI-01 |
| raised | 797.9 | 798.5 | D-R4-BHCONV-CI-04 |
| raised | 798.5 | 800.6 | D-R4-474-CI-01 |
| raised | 800.6 | 801.1 | D-R4-877-CI-01 |
| lowered | 801.1 | 784.5 | D-R4-439P-02 |

62 steps. These are the steps the file's notes name; they end at 784.5 KB (the base was 830).

#### Ceiling steps, deferred JavaScript (KB, `tools/bundle-budget.mjs`)

| Direction | From | To | Register row |
| --- | ---: | ---: | --- |
| raised | 3125.5 | 3125.9 | D-R4-300-27 |
| raised | 3125.9 | 3129.7 | D-R4-310-02 |
| raised | 3129.7 | 3156.8 | D-R4-311-03 |
| raised | 3156.8 | 3157.9 | D-R4-318-03 |
| raised | 3157.9 | 3161.7 | D-R4-319-06 |
| raised | 3161.7 | 3169.6 | D-R4-322-05 |
| raised | 3169.6 | 3169.9 | D-R4-336-02 |
| raised | 3169.9 | 3178.2 | D-R4-TRAIN-01 |
| raised | 3178.2 | 3183.7 | D-R4-TRAIN-02 |
| raised | 3183.7 | 3184.0 | D-R4-448-06 |
| raised | 3184.0 | 3184.3 | D-R4-450-07 |
| raised | 3184.3 | 3188.7 | D-R4-TRAIN-03 |
| raised | 3188.7 | 3199.6 | D-R4-447-07 |
| raised | 3199.6 | 3202.2 | D-R4-TRAIN-04 |
| raised | 3202.2 | 3206.9 | D-R4-TRAIN-04 |
| raised | 3206.9 | 3215.8 | D-R4-TRAIN-05 |
| raised | 3215.8 | 3225.7 | D-R4-TRAIN-06 |
| raised | 3225.8 | 3226.1 | D-R4-TRAIN-08 |
| raised | 3226.1 | 3226.2 | D-R4-COI-02 |
| raised | 3226.2 | 3226.3 | D-R4-439-04 |
| raised | 3226.3 | 3233.3 | D-R4-TRAINA-03 |
| raised | 3233.3 | 3234.5 | D-R4-459-07 |
| raised | 3234.5 | 3235.3 | D-R4-342-06 |
| raised | 3235.3 | 3251.0 | D-R4-TRAINB-08 |
| raised | 3235.3 | 3235.5 | D-R4-343-05 |
| raised | 3251.0 | 3258.4 | D-R4-TRAINC-03 |
| raised | 3258.4 | 3258.5 | D-R4-TRAINC-07 |
| raised | 3251.0 | 3258.0 | D-R4-TRAINC1-02 |
| raised | 3258.0 | 3258.2 | D-R4-TRAINC1-05 |
| raised | 3265.6 | 3266.1 | D-R4-367-11 |
| raised | 3266.1 | 3274.5 | D-R4-TRAINC2-03 |
| raised | 3265.6 | 3269.4 | D-R4-461-03 |
| raised | 3266.1 | 3270.1 | D-R4-461-04 |
| raised | 3265.6 | 3266.2 | D-R4-344-06 |
| raised | 3266.1 | 3266.8 | D-R4-344-07 |
| raised | 3266.1 | 3267.0 | D-R4-498-02 |
| raised | 3283.1 | 3283.2 | D-R4-ORBITFIX-01 |
| raised | 3283.2 | 3284.0 | D-R4-364-22 |
| raised | 3284.0 | 3286.1 | D-R4-353-08 |
| raised | 3286.1 | 3288.8 | D-R4-356-08 |
| raised | 3286.1 | 3288.0 | D-R4-467-05 |
| raised | 3286.1 | 3286.2 | D-R4-463-05 |
| raised | 3297.8 | 3298.0 | D-R4-463-07 |
| raised | 3298.0 | 3298.1 | D-R4-463-13 |
| raised | 3301.1 | 3304.3 | D-R4-371-08 |
| raised | 3304.3 | 3308.2 | D-R4-TRANSFER-01 |
| raised | 3308.2 | 3314.7 | D-R4-475-02 |
| raised | 3314.7 | 3324.9 | D-R4-468-08 |
| raised | 3324.9 | 3327.6 | D-R4-368-07 |
| raised | 3327.6 | 3330.7 | D-R4-369-10 |
| raised | 3330.7 | 3335.7 | D-R4-362-22 |
| raised | 3335.7 | 3339.0 | D-R4-481-02 |
| raised | 3339.0 | 3351.0 | D-R4-477-06 |
| raised | 3351.0 | 3351.4 | D-R4-778-01 |
| raised | 3351.4 | 3358.2 | D-R4-SUPERTRAIN-02 |
| raised | 3358.2 | 3358.3 | D-R4-800-01 |
| raised | 3358.3 | 3358.4 | D-R4-801-01 |
| raised | 3358.4 | 3364.4 | D-R4-476-02 |
| raised | 3364.4 | 3364.5 | D-R4-466-04 |
| raised | 3364.5 | 3364.7 | D-R4-345-09 |
| raised | 3364.7 | 3367.1 | D-R4-379-CI-02 |
| raised | 3367.1 | 3368.5 | D-R4-380-CI-02 |
| raised | 3368.5 | 3371.1 | D-R4-378-CI-01 |
| raised | 3371.1 | 3378.3 | D-R4-384-CI-01 |
| raised | 3378.3 | 3382.6 | D-R4-377-CI-01 |
| raised | 3382.6 | 3383.3 | D-R4-381-CI-01 |
| raised | 3383.3 | 3384.8 | D-R4-392-CI-01 |
| raised | 3384.8 | 3394.6 | D-R4-387-CI-01 |
| raised | 3394.6 | 3399.6 | D-R4-385-CI-01 |
| raised | 3399.6 | 3405.6 | D-R4-383-CI-01 |
| raised | 3405.6 | 3417.5 | D-R4-480-CI-03 |
| raised | 3417.5 | 3420.1 | D-R4-472-CI-02 |
| raised | 3420.1 | 3427.4 | D-R4-390-CI-01 |
| raised | 3427.4 | 3428.4 | D-R4-STOPWATCH-CI-01 |
| raised | 3428.4 | 3437.6 | D-R4-484-CI-02 |
| raised | 3437.6 | 3443.0 | D-R4-BHCONV-CI-02 |
| raised | 3443.0 | 3443.6 | D-R4-474-CI-02 |
| raised | 3443.6 | 3444.0 | D-R4-391-CI-01 |
| raised | 3444.0 | 3444.1 | D-R4-874-CI-01 |
| raised | 3444.1 | 3444.5 | D-R4-877-CI-02 |
| raised | 3444.5 | 3446.0 | D-R4-AUDIT-CI-01 |
| raised | 3446.0 | 3451.2 | D-R4-AUDIT-CI-03 |
| raised | 3451.2 | 3474.0 | D-R4-T4-CI-01 |
| raised | 3474.0 | 3484.6 | D-R4-T4-CI-03 |
| raised | 3484.6 | 3502.5 | D-R4-T4-CI-05 |
| raised | 3502.5 | 3519.7 | D-R4-T4-CI-09 |
| raised | 3519.7 | 3538.0 | D-R4-T4-CI-15 |
| raised | 3538.0 | 3551.3 | D-R4-T4-CI-19 |
| raised | 3551.3 | 3554.3 | D-R4-T4-CI-22 |
| raised | 3554.3 | 3676.0 | D-R4-T4-CI-26 |
| raised | 3676.0 | 3676.1 | D-R4-T4-CI-28 |
| raised | 3676.1 | 3685.2 | D-R4-T4-CI-36 |
| raised | 3685.2 | 3685.3 | D-R4-T4-CI-39 |
| raised | 3685.3 | 3693.0 | D-R4-T4-CI-42 |
| raised | 3693.0 | 3693.4 | D-R4-T4-CI-46 |
| raised | 3693.4 | 3707.2 | D-R4-T4-CI-52 |
| raised | 3707.2 | 3707.6 | D-R4-T4-CI-53 |
| raised | 3707.6 | 3709.2 | D-R4-T4-CI-54 |
| raised | 3709.2 | 3711.5 | D-R4-T4-CI-58 |
| raised | 3711.5 | 3712.4 | D-R4-T4-CI-60 |
| raised | 3712.4 | 3716.0 | D-R4-T4-CI-62 |
| raised | 3716.0 | 3716.9 | D-R4-T4-CI-70 |
| raised | 3716.9 | 3718.8 | D-R4-T4-CI-71 |
| raised | 3718.8 | 3719.0 | D-R4-T4-CI-75 |

104 steps, ending at 3719.0 KB (the base was 3125.5).

#### Ceiling steps, first-visit and idle precache (bytes, `tools/data-budget.json`), read from the file's git history

Each line is one commit that changed a ceiling; the register row is the row whose text holds both figures (a row is matched by its figures, not by an id the commit carries). A step shown with no row is one for which no row names both figures: it is not hidden.

| Tier | From | To | Direction | Register row |
| --- | ---: | ---: | --- | --- |
| first-visit | 5,417,548 | 5,419,438 | raised | D-R4-310-03 |
| first-visit | 5,419,438 | 5,423,572 | raised | D-R4-311-03 |
| idle | 1,697,439 | 1,697,529 | raised | D-R4-TRAINB-07 |
| idle | 1,697,529 | 1,697,591 | raised | D-R4-TRAINC-03, D-R4-TRAINC-05, D-R4-364-15 |
| idle | 1,697,529 | 1,697,645 | raised | D-R4-TRAINC1-01, D-R4-TRAINC1-03 |
| idle | 1,697,645 | 1,706,192 | raised | no row names both figures |
| first-visit | 5,423,572 | 5,425,738 | raised | D-R4-498-05 |
| first-visit | 5,423,572 | 5,424,693 | raised | D-R4-PERF-STARFIELD-03 |
| first-visit | 5,425,738 | 5,425,860 | raised | D-R4-498-05 |
| first-visit | 5,424,693 | 5,424,815 | raised | D-R4-PERF-STARFIELD-03 |
| first-visit | 5,427,598 | 5,432,277 | raised | D-R4-350-07 |
| first-visit | 5,432,277 | 5,432,341 | raised | D-R4-ORBITFIX-02 |
| first-visit | 5,432,341 | 5,434,295 | raised | D-R4-463-09, D-R4-364-23 |
| first-visit | 5,432,341 | 5,433,245 | raised | D-R4-463-09 |
| first-visit | 5,433,245 | 5,433,201 | lowered | D-R4-463-09 |
| first-visit | 5,434,295 | 5,434,774 | raised | D-R4-463-09, D-R4-347-18, D-R4-353-09 |
| first-visit | 5,434,295 | 5,435,203 | raised | D-R4-347-18 |
| first-visit | 5,434,295 | 5,439,374 | raised | D-R4-352-10 |
| first-visit | 5,434,295 | 5,436,663 | raised | D-R4-356-11 |
| first-visit | 5,434,774 | 5,441,941 | raised | D-R4-478-02 |
| first-visit | 5,437,142 | 5,437,149 | raised | D-R4-356-12 |
| first-visit | 5,434,774 | 5,441,056 | raised | D-R4-371-07 |
| first-visit | 5,438,057 | 5,438,059 | raised | D-R4-356-13 |
| first-visit | 5,454,066 | 5,454,273 | raised | D-R4-463-23 |
| first-visit | 5,454,273 | 5,454,385 | raised | D-R4-463-24 |
| first-visit | 5,454,385 | 5,454,576 | raised | D-R4-463-25 |
| first-visit | 5,454,576 | 5,454,780 | raised | D-R4-463-26 |
| first-visit | 5,468,229 | 5,468,345 | raised | no row names both figures |
| first-visit | 5,471,055 | 5,471,077 | raised | D-R4-TRANSFER-02 |
| idle | 1,709,666 | 1,709,834 | raised | D-R4-TRANSFER-02 |
| first-visit | 5,471,077 | 5,483,568 | raised | D-R4-475-02 |
| first-visit | 5,483,568 | 5,484,194 | raised | D-R4-432-02 |
| first-visit | 5,485,431 | 5,485,933 | raised | D-R4-741-01 |
| first-visit | 5,485,933 | 5,490,652 | raised | D-R4-368-07 |
| first-visit | 5,498,962 | 5,499,078 | raised | no row names both figures |
| first-visit | 5,508,058 | 5,508,064 | raised | no row names both figures |
| first-visit | 5,508,064 | 5,532,943 | raised | D-R4-477-06 |
| first-visit | 5,532,943 | 5,533,133 | raised | D-R4-SUMMARY-VERSIONS-04 |
| idle | 1,710,689 | 1,714,274 | raised | no row names both figures |
| idle | 1,714,274 | 1,714,278 | raised | no row names both figures |
| first-visit | 5,533,133 | 5,539,158 | raised | D-R4-475-05 |
| first-visit | 5,539,158 | 5,540,682 | raised | D-R4-779-02 |
| first-visit | 5,540,682 | 5,542,453 | raised | D-R4-778-01 |
| idle | 1,714,278 | 1,714,358 | raised | D-R4-778-01 |
| first-visit | 5,542,453 | 5,556,028 | raised | no row names both figures |
| idle | 1,714,358 | 1,716,432 | raised | D-R4-SUPERTRAIN-02 |
| first-visit | 5,556,028 | 5,556,426 | raised | no row names both figures |
| first-visit | 5,556,426 | 5,556,791 | raised | D-R4-800-01 |
| first-visit | 5,556,791 | 5,556,820 | raised | D-R4-801-01 |
| first-visit | 5,556,820 | 5,556,882 | raised | D-R4-FOLLOWUP-02 |
| first-visit | 5,556,882 | 5,568,782 | raised | D-R4-476-03 |
| idle | 1,716,432 | 1,727,034 | raised | D-R4-OFFLINE-02 |
| idle | 1,727,034 | 1,729,721 | raised | D-R4-OFFLINE-02 |
| first-visit | 5,568,782 | 5,568,797 | raised | D-R4-466-05 |
| first-visit | 5,568,797 | 5,571,590 | raised | D-R4-466-18 |
| first-visit | 5,571,590 | 5,572,303 | raised | D-R4-482-CI-02 |
| idle | 1,729,721 | 1,729,758 | raised | D-R4-482-CI-02 |
| first-visit | 5,572,303 | 5,574,852 | raised | D-R4-482-CI-04 |
| idle | 1,729,758 | 1,729,867 | raised | D-R4-482-CI-04 |
| first-visit | 5,574,852 | 5,574,862 | raised | D-R4-345-10 |
| idle | 1,729,867 | 1,730,129 | raised | D-R4-379-CI-01 |
| idle | 1,730,129 | 1,730,353 | raised | D-R4-378-CI-02 |
| idle | 1,730,353 | 1,730,384 | raised | D-R4-384-CI-03 |
| idle | 1,730,384 | 1,730,869 | raised | D-R4-377-CI-02 |
| idle | 1,730,869 | 1,731,028 | raised | D-R4-381-CI-02 |
| idle | 1,731,028 | 1,731,034 | raised | D-R4-387-CI-02 |
| idle | 1,731,034 | 1,731,225 | raised | D-R4-385-CI-02 |
| idle | 1,731,225 | 1,731,453 | raised | D-R4-383-CI-02 |
| first-visit | 5,574,862 | 5,582,658 | raised | D-R4-382-CI-01 |
| first-visit | 5,582,658 | 5,582,668 | raised | D-R4-388-CI-01 |
| first-visit | 5,582,668 | 5,584,210 | raised | D-R4-469-CI-02 |
| first-visit | 5,584,210 | 5,584,380 | raised | D-R4-487-CI-02 |
| first-visit | 5,584,380 | 5,587,410 | raised | D-R4-470-CI-02 |
| first-visit | 5,587,410 | 5,590,635 | raised | D-R4-483-CI-02 |
| first-visit | 5,590,635 | 5,590,823 | raised | D-R4-483-CI-04 |
| first-visit | 5,590,823 | 5,590,884 | raised | D-R4-488-CI-02 |
| idle | 1,731,453 | 1,732,941 | raised | D-R4-488-CI-02 |
| first-visit | 5,590,884 | 5,590,921 | raised | D-R4-488-CI-03 |
| first-visit | 5,590,921 | 5,595,272 | raised | D-R4-471-CI-02 |
| idle | 1,732,941 | 1,735,059 | raised | D-R4-471-CI-06 |
| first-visit | 5,595,272 | 5,605,054 | raised | D-R4-479-CI-03 |
| first-visit | 5,605,054 | 5,605,406 | raised | D-R4-479-CI-06 |
| first-visit | 5,605,406 | 5,617,641 | raised | D-R4-480-CI-02 |
| idle | 1,735,059 | 1,751,454 | raised | D-R4-480-CI-02 |
| first-visit | 5,617,641 | 5,622,479 | raised | no row names both figures |
| idle | 1,751,454 | 1,753,425 | raised | D-R4-472-CI-03 |
| first-visit | 5,622,479 | 5,622,499 | raised | no row names both figures |
| first-visit | 5,622,499 | 5,622,581 | raised | D-R4-390-CI-02 |
| idle | 1,753,425 | 1,753,476 | raised | D-R4-390-CI-02 |
| first-visit | 5,622,581 | 5,622,918 | raised | D-R4-STOPWATCH-CI-03 |
| first-visit | 5,622,918 | 5,638,233 | raised | D-R4-484-CI-03 |
| first-visit | 5,638,233 | 5,638,245 | raised | D-R4-484-CI-03 |
| first-visit | 5,638,245 | 5,650,204 | raised | D-R4-BHCONV-CI-06 |
| first-visit | 5,650,204 | 5,653,964 | raised | D-R4-474-CI-03 |
| idle | 1,753,476 | 1,753,487 | raised | D-R4-474-CI-03 |
| first-visit | 5,653,964 | 5,653,981 | raised | D-R4-391-CI-02 |
| first-visit | 5,653,981 | 5,655,080 | raised | D-R4-877-CI-03 |
| idle | 1,753,487 | 1,753,839 | raised | D-R4-877-CI-03 |
| first-visit | 5,655,080 | 5,658,797 | raised | D-R4-AUDIT-CI-02 |
| idle | 1,753,839 | 1,756,912 | raised | D-R4-AUDIT-CI-02 |
| first-visit | 5,658,797 | 5,659,393 | raised | D-R4-AUDIT-CI-03 |
| idle | 1,756,912 | 1,756,947 | raised | D-R4-AUDIT-CI-03 |
| first-visit | 5,659,393 | 5,694,471 | raised | D-R4-T4-CI-01 |
| idle | 1,756,947 | 1,757,255 | raised | D-R4-T4-CI-01 |
| first-visit | 5,694,471 | 5,707,261 | raised | D-R4-T4-CI-03 |
| idle | 1,757,255 | 1,759,370 | raised | D-R4-T4-CI-03 |
| first-visit | 5,707,261 | 5,707,279 | raised | D-R4-T4-CI-03 |
| first-visit | 5,707,279 | 5,720,122 | raised | D-R4-T4-CI-06 |
| idle | 1,759,370 | 1,760,495 | raised | D-R4-T4-CI-06 |
| first-visit | 5,720,122 | 5,725,529 | raised | D-R4-T4-CI-11 |
| idle | 1,760,495 | 1,760,580 | raised | D-R4-T4-CI-11 |
| first-visit | 5,725,529 | 5,725,688 | raised | D-R4-T4-CI-11 |
| first-visit | 5,725,688 | 5,743,018 | raised | D-R4-T4-CI-16 |
| idle | 1,760,580 | 1,760,875 | raised | D-R4-T4-CI-16 |
| first-visit | 5,743,018 | 5,749,910 | raised | D-R4-T4-CI-20 |
| idle | 1,760,875 | 1,761,158 | raised | D-R4-T4-CI-20 |
| first-visit | 5,749,910 | 5,754,137 | raised | D-R4-T4-CI-24 |
| idle | 1,761,158 | 1,761,302 | raised | D-R4-T4-CI-24 |
| first-visit | 5,754,137 | 5,890,443 | raised | D-R4-T4-CI-27, D-R4-AUD2-47 |
| first-visit | 5,890,443 | 5,890,444 | raised | D-R4-T4-CI-27 |
| first-visit | 5,890,444 | 5,890,507 | raised | D-R4-T4-CI-29 |
| first-visit | 5,890,507 | 5,890,533 | raised | D-R4-T4-CI-31, D-R4-412V-01 |
| first-visit | 5,890,533 | 5,891,158 | raised | D-R4-T4-CI-32, D-R4-412V-01 |
| idle | 1,761,302 | 1,761,368 | raised | D-R4-T4-CI-32, D-R4-412L-04, D-R4-412V-01 |
| first-visit | 5,891,158 | 5,895,417 | raised | D-R4-T4-CI-34, D-R4-412V-01 |
| idle | 1,761,368 | 1,765,510 | raised | D-R4-T4-CI-34, D-R4-412V-01 |
| first-visit | 5,895,417 | 5,902,038 | raised | D-R4-T4-CI-37, D-R4-412V-01 |
| idle | 1,765,510 | 1,765,511 | raised | D-R4-T4-CI-37, D-R4-412V-01 |
| first-visit | 5,902,038 | 5,902,462 | raised | D-R4-T4-CI-39, D-R4-412P-02, D-R4-412V-01 |
| first-visit | 5,902,462 | 5,909,431 | raised | D-R4-T4-CI-43 |
| idle | 1,765,511 | 1,785,345 | raised | D-R4-T4-CI-43 |
| first-visit | 5,909,431 | 5,909,437 | raised | D-R4-T4-CI-43 |
| idle | 1,785,345 | 1,785,458 | raised | D-R4-T4-CI-43 |
| idle | 1,785,458 | 1,785,511 | raised | D-R4-T4-CI-43 |
| first-visit | 5,909,437 | 5,920,052 | raised | D-R4-T4-CI-46 |
| idle | 1,785,511 | 1,786,809 | raised | D-R4-T4-CI-46 |
| first-visit | 5,920,052 | 5,924,345 | raised | D-R4-T4-CI-48 |
| idle | 1,786,809 | 1,787,808 | raised | D-R4-T4-CI-48 |
| first-visit | 5,924,345 | 5,924,968 | raised | D-R4-T4-CI-49 |
| idle | 1,787,808 | 1,788,154 | raised | D-R4-T4-CI-49 |
| first-visit | 5,924,968 | 5,925,564 | raised | D-R4-T4-CI-50 |
| idle | 1,788,154 | 1,791,341 | raised | D-R4-T4-CI-50 |
| first-visit | 5,925,564 | 5,926,252 | raised | D-R4-T4-CI-51 |
| first-visit | 5,926,252 | 5,946,382 | raised | D-R4-T4-CI-52 |
| idle | 1,791,341 | 1,800,401 | raised | D-R4-T4-CI-52 |
| idle | 1,800,401 | 1,730,156 | lowered | D-R4-439P-08 |
| first-visit | 5,946,382 | 5,948,488 | raised | D-R4-T4-CI-57 |
| first-visit | 5,948,488 | 5,949,156 | raised | D-R4-T4-CI-61 |
| first-visit | 5,949,156 | 5,951,902 | raised | no row names both figures |
| first-visit | 5,951,902 | 5,951,598 | lowered | no row names both figures |
| first-visit | 5,951,598 | 5,951,664 | raised | D-R4-T4-CI-66 |
| first-visit | 5,951,664 | 5,953,259 | raised | D-R4-T4-CI-68 |
| first-visit | 5,953,259 | 5,956,439 | raised | D-R4-T4-CI-73 |
| first-visit | 5,956,439 | 5,956,870 | raised | D-R4-T4-CI-74 |
| first-visit | 5,956,870 | 5,957,014 | raised | D-R4-T4-CI-76, D-R4-443-03 |

155 steps (152 raised, 3 lowered).


### 4.5 Every register row whose source is a ceiling file

(The rows above name the steps; the lists below name every row, by file, so a row cannot be missed.) The file-level counts: 403 rows in all, of which 43 are RATIFIED and 357 DELEGATED and 3 PROPOSED.

Standing-approval rows apart, by file:

A row is counted under the standing approval when its own text or its "ratified where and how" cell cites the standing approval of 2026-10-10 (size ceilings; the exact measured overrun rounded up to 0.1 KB, with a row) or of 2026-11-28 (first-visit and idle precache). This is a reading of the row text, not a ruling.

**`tools/module-size-ceilings.json`**: 25 rows (12 under the standing approval, 13 not).

Standing approval: D-R4-308-05, D-R4-326-03, D-R4-352-06, D-R4-GOLDILOCKS-01, D-R4-DEFECTS-01, D-R4-795-01, D-R4-797-01, D-R4-SUPERTRAIN-01, D-R4-STARTUP-01, D-R4-FOLLOWUP-01, D-R4-469-07, D-R4-391-CI-03.

Not citing it: D-R4-306-08, D-R4-314-05, D-R4-439-12, D-R4-462-06, D-R4-352-05, D-R4-344-05, D-R4-382-04, D-R4-BHCONV-01, D-R4-BHCONV-04, D-R4-474-02, D-R4-417-05, D-R4-418-04, D-R4-440P-01.

**`tools/route-budgets.json`**: 111 rows (102 under the standing approval, 9 not).

Standing approval: D-R4-451-03, D-R4-336-03, D-R4-335-07, D-R4-329-05, D-R4-TRAIN-10, D-R4-439-02, D-R4-TRAINB-01, D-R4-TRAINA-01, D-R4-TRAINA-04, D-R4-TRAINB-09, D-R4-348-03, D-R4-TRAINC1-04, D-R4-TRAINC-01, D-R4-TRAINC-06, D-R4-461-04, D-R4-461-05, D-R4-463-19, D-R4-463-21, D-R4-463-23, D-R4-463-24, D-R4-466-17, D-R4-TRAINC2-05, D-R4-347-09, D-R4-347-16, D-R4-347-17, D-R4-368-06, D-R4-369-08, D-R4-460-06, D-R4-344-06, D-R4-344-07, D-R4-344-08, D-R4-498-02, D-R4-498-03, D-R4-498-04, D-R4-498-06, D-R4-356-13, D-R4-364-11, D-R4-364-16, D-R4-364-17, D-R4-364-21, D-R4-364-24, D-R4-364-25, D-R4-467-10, D-R4-PERF-STARFIELD-02, D-R4-724-01, D-R4-468-09, D-R4-371-11, D-R4-475-03, D-R4-475-04, D-R4-484-CI-04, D-R4-TRANSFER-02, D-R4-477-07, D-R4-778-02, D-R4-779-02, D-R4-SUPERTRAIN-04, D-R4-800-02, D-R4-801-02, D-R4-STARTUP-02, D-R4-FOLLOWUP-03, D-R4-482-CI-05, D-R4-379-CI-03, D-R4-384-CI-02, D-R4-381-CI-03, D-R4-387-CI-03, D-R4-383-CI-04, D-R4-382-CI-02, D-R4-STOPWATCH-CI-02, D-R4-BHCONV-CI-05, D-R4-469-CI-03, D-R4-469-CI-04, D-R4-470-CI-03, D-R4-470-CI-04, D-R4-483-CI-03, D-R4-483-CI-04, D-R4-488-CI-01, D-R4-471-CI-05, D-R4-479-CI-05, D-R4-480-CI-04, D-R4-472-CI-04, D-R4-877-CI-04, D-R4-878-CI-01, D-R4-474-CI-04, D-R4-AUDIT-CI-04, D-R4-T4-CI-02, D-R4-T4-CI-04, D-R4-T4-CI-13, D-R4-T4-CI-21, D-R4-T4-CI-25, D-R4-T4-CI-30, D-R4-T4-CI-33, D-R4-T4-CI-35, D-R4-T4-CI-40, D-R4-T4-CI-44, D-R4-T4-CI-45, D-R4-T4-CI-47, D-R4-T4-CI-48, D-R4-T4-CI-49, D-R4-T4-CI-55, D-R4-T4-CI-59, D-R4-T4-CI-65, D-R4-T4-CI-67, D-R4-T4-CI-72.

Not citing it: D-R4-317-01, D-R4-449-08, D-R4-439-03, D-R4-439-11, D-R4-TRAINA-02, D-R4-459-08, D-R4-364-10, D-R4-439P-01, D-R4-440P-02.

**`tools/bundle-budget.mjs`**: 168 rows (160 under the standing approval, 8 not).

Standing approval: D-R4-300-27, D-R4-310-02, D-R4-311-03, D-R4-318-03, D-R4-319-05, D-R4-319-06, D-R4-336-02, D-R4-322-04, D-R4-322-05, D-R4-452-05, D-R4-448-06, D-R4-447-07, D-R4-449-06, D-R4-TRAIN-01, D-R4-450-07, D-R4-TRAIN-02, D-R4-TRAIN-03, D-R4-TRAIN-04, D-R4-TRAIN-05, D-R4-TRAIN-06, D-R4-TRAIN-07, D-R4-330-09, D-R4-331-05, D-R4-328-05, D-R4-332-08, D-R4-456-06, D-R4-357-03, D-R4-359-02, D-R4-TRAIN-08, D-R4-COI-02, D-R4-439-04, D-R4-360-05, D-R4-362-06, D-R4-362-15, D-R4-362-22, D-R4-363-04, D-R4-366-05, D-R4-365-06, D-R4-TRAINA-03, D-R4-TRAINB-05, D-R4-TRAINB-08, D-R4-459-07, D-R4-TRAINC1-02, D-R4-TRAINC1-05, D-R4-361-08, D-R4-TRAINC-03, D-R4-TRAINC-07, D-R4-461-03, D-R4-463-05, D-R4-463-22, D-R4-463-15, D-R4-463-25, D-R4-463-26, D-R4-466-04, D-R4-466-16, D-R4-346-05, D-R4-349-05, D-R4-TRAINC2-02, D-R4-TRAINC2-03, D-R4-TRAINC2-04, D-R4-TRAINC2-06, D-R4-342-06, D-R4-347-14, D-R4-343-05, D-R4-368-07, D-R4-352-07, D-R4-460-05, D-R4-367-11, D-R4-353-06, D-R4-353-07, D-R4-353-08, D-R4-356-08, D-R4-356-12, D-R4-364-09, D-R4-364-14, D-R4-364-15, D-R4-364-20, D-R4-364-22, D-R4-467-05, D-R4-467-06, D-R4-467-07, D-R4-467-08, D-R4-467-09, D-R4-350-05, D-R4-350-06, D-R4-ORBITFIX-01, D-R4-468-08, D-R4-432-02, D-R4-741-01, D-R4-478-02, D-R4-481-02, D-R4-371-08, D-R4-371-10, D-R4-475-02, D-R4-484-CI-01, D-R4-484-CI-02, D-R4-TRANSFER-01, D-R4-477-06, D-R4-369-10, D-R4-476-02, D-R4-482-CI-01, D-R4-482-CI-03, D-R4-345-09, D-R4-379-CI-02, D-R4-380-CI-02, D-R4-378-CI-01, D-R4-384-CI-01, D-R4-377-CI-01, D-R4-381-CI-01, D-R4-392-CI-01, D-R4-387-CI-01, D-R4-385-CI-01, D-R4-383-CI-01, D-R4-390-CI-01, D-R4-STOPWATCH-CI-01, D-R4-BHCONV-CI-01, D-R4-BHCONV-CI-02, D-R4-BHCONV-CI-04, D-R4-469-CI-01, D-R4-487-CI-01, D-R4-470-CI-01, D-R4-483-CI-01, D-R4-471-CI-01, D-R4-471-CI-03, D-R4-479-CI-01, D-R4-479-CI-02, D-R4-479-CI-04, D-R4-480-CI-01, D-R4-480-CI-03, D-R4-472-CI-01, D-R4-472-CI-02, D-R4-391-CI-01, D-R4-874-CI-01, D-R4-877-CI-01, D-R4-877-CI-02, D-R4-474-CI-01, D-R4-474-CI-02, D-R4-AUDIT-CI-01, D-R4-AUDIT-CI-03, D-R4-T4-CI-01, D-R4-T4-CI-03, D-R4-T4-CI-05, D-R4-T4-CI-09, D-R4-T4-CI-15, D-R4-T4-CI-19, D-R4-T4-CI-22, D-R4-T4-CI-26, D-R4-T4-CI-28, D-R4-T4-CI-36, D-R4-T4-CI-39, D-R4-T4-CI-42, D-R4-T4-CI-46, D-R4-T4-CI-53, D-R4-T4-CI-54, D-R4-T4-CI-58, D-R4-T4-CI-60, D-R4-T4-CI-62, D-R4-T4-CI-70, D-R4-T4-CI-71, D-R4-T4-CI-75.

Not citing it: D-R4-301-32, D-R4-311-02, D-R4-463-07, D-R4-463-13, D-R4-463-17, D-R4-496-03, D-R4-AUD2-32, D-R4-439P-02.

**`tools/data-budget.json`**: 91 rows (74 under the standing approval, 17 not).

Standing approval: D-R4-TRAINB-07, D-R4-TRAINC1-03, D-R4-TRAINC-05, D-R4-463-20, D-R4-466-05, D-R4-466-18, D-R4-347-18, D-R4-352-11, D-R4-352-12, D-R4-364-12, D-R4-371-07, D-R4-475-05, D-R4-484-CI-03, D-R4-SUMMARY-VERSIONS-04, D-R4-476-03, D-R4-FOLLOWUP-02, D-R4-OFFLINE-02, D-R4-482-CI-02, D-R4-482-CI-04, D-R4-345-10, D-R4-379-CI-01, D-R4-380-CI-01, D-R4-378-CI-02, D-R4-384-CI-03, D-R4-377-CI-02, D-R4-381-CI-02, D-R4-387-CI-02, D-R4-385-CI-02, D-R4-383-CI-02, D-R4-382-CI-01, D-R4-388-CI-01, D-R4-STOPWATCH-CI-03, D-R4-390-CI-02, D-R4-BHCONV-CI-06, D-R4-469-CI-02, D-R4-487-CI-02, D-R4-470-CI-02, D-R4-483-CI-02, D-R4-488-CI-02, D-R4-488-CI-03, D-R4-471-CI-02, D-R4-471-CI-04, D-R4-471-CI-06, D-R4-479-CI-03, D-R4-479-CI-06, D-R4-480-CI-02, D-R4-472-CI-03, D-R4-391-CI-02, D-R4-877-CI-03, D-R4-474-CI-03, D-R4-AUDIT-CI-02, D-R4-T4-CI-06, D-R4-T4-CI-11, D-R4-T4-CI-16, D-R4-T4-CI-20, D-R4-T4-CI-24, D-R4-T4-CI-27, D-R4-T4-CI-29, D-R4-T4-CI-31, D-R4-T4-CI-32, D-R4-T4-CI-34, D-R4-T4-CI-37, D-R4-T4-CI-43, D-R4-T4-CI-50, D-R4-T4-CI-51, D-R4-T4-CI-52, D-R4-T4-CI-57, D-R4-T4-CI-61, D-R4-T4-CI-64, D-R4-T4-CI-66, D-R4-T4-CI-68, D-R4-T4-CI-73, D-R4-T4-CI-74, D-R4-T4-CI-76.

Not citing it: D-R4-310-03, D-R4-463-09, D-R4-463-10, D-R4-463-11, D-R4-463-14, D-R4-463-18, D-R4-347-15, D-R4-352-08, D-R4-352-10, D-R4-498-05, D-R4-353-09, D-R4-356-11, D-R4-364-23, D-R4-PERF-STARFIELD-03, D-R4-350-07, D-R4-ORBITFIX-02, D-R4-439P-08.

**`tools/budget-policy.json`**: 8 rows (7 under the standing approval, 1 not).

Standing approval: D-R4-356-04, D-R4-779-01, D-R4-778-01, D-R4-SUPERTRAIN-02, D-R4-800-01, D-R4-801-01, D-R4-T4-CI-69.

Not citing it: D-R4-317-02.


### 4.6 The ceiling rows by the stream of the prompt that owns them

A row is placed by the number in its id when that number is a prompt of the roadmap; the train, integration, audit and tranche rows (`D-R4-T4-CI-*`, `D-R4-TRAIN-*`, `D-R4-AUDIT-*` and similar, and ids that carry a pull request number) belong to no single prompt and are a line of their own. The lines are not added.

| Stream | Rows under the standing approval | Rows not citing it |
| --- | ---: | ---: |
| Sandbox | 95 | 14 |
| Page | 6 | 0 |
| Learning | 112 | 23 |
| No single prompt (train, integration, audit, tranche and pull request ids) | 142 | 11 |

## 5. What stayed UNKNOWN

Every line below is UNKNOWN, NOT RUN or waived, and none is inferred or simulated. "Appendix A line" is the record's own pointer to where the owner-led work is listed: the evidence register names it as "Roadmap III Appendix A" for some records and as "owner-led" for the others; the **Roadmap IV Appendix A itself is not in the tree, so a line there is NOT VERIFIABLE FROM THE TREE**. The class column is the evidence register's: S software works, V-internal and V-external science valid, A adopted, L learning measured.

| Stream | What stayed UNKNOWN | Class and evidence record (`tools/evidence-status.json`) | What exists | What does not | Appendix A line |
| --- | --- | --- | --- | --- | --- |
| Learning (platform) | **Adoption** | A: `outside-adoption` UNKNOWN; `cartridge-lms-import` partial | the repository has no issue, discussion or external pull request from an adopter; a Thin Common Cartridge validates against the schemas | no named adopter; the adopter's guide claims none; a valid manifest is not an import | owner-led; the record's `method` is "none"; no Appendix A number is in the record |
| Learning | **Learning measured** | L: `learning-gain`, `evaluation-instrument`, `timing-estimates`, all UNKNOWN | `/evaluation/` supplies instruments; `LEARNING_STUDY.md` is a design with its preregistration text unfiled (its own Appendix A, "unfiled"); lesson times are estimates | no evaluation was run, no learning gain measured, no item analysis or reliability test, no class timed | `LEARNING_STUDY.md` Appendix A (preregistration text, unfiled); skipped under `D-PLAN-02`, `D-STUDY-03` |
| Sandbox, page and learning: none measured on a real device | **Real devices** | S: `touch-real-device`, `offline-phone-paths`, `low-end-profiles` UNKNOWN | Chromium emulation at 375x812 and 768x1024 with touch events; three throttled automated profiles | no real phone or tablet, no real share sheet or file chooser, no fingertip, no on-screen keyboard, no real low-end laptop; **waived by the maintainer (2026-12-16, 2026-12-17)** | `offline-phone-paths`: "owner-led (Roadmap III Appendix A)"; the other two: owner-led, no number in the record |
| Sandbox, page and learning: no assistive technology ran any of them | **Assistive-technology sessions** | V-external: `chart-descriptions-sonification` UNKNOWN; `accessibility-audit` UNKNOWN | the description suite, the held-prediction test, the sonification law; automated axe and keyboard sweeps (`a11ySweep`, 197 tests; `e2e/accessibility.spec.js`, 512 tests) | no screen reader and no listener ran anything; **waived by the maintainer (2026-12-16, 2026-12-17)** | `chart-descriptions-sonification`: "owner-led (Roadmap III Appendix A)" |
| Learning (lesson text) and page (the interface) | **A fluent Spanish reader** | V-external: `spanish-review` UNKNOWN | machine-checked key parity (English 15,972 messages, Spanish 16,301); structural diff of every lesson (215 lessons, 2,074 steps, 0 unexplained differences); the power-law catalogs are marked "not read by a fluent Spanish speaker" (`D-R4-WORDS-LAB-04`) | nobody fluent read any Spanish text; **waived by the maintainer (2026-12-17)** | owner-led; no number in the record |
| Page (and the whole interface) | **An accessibility practitioner** | V-external: `accessibility-audit` UNKNOWN | the project's own conformance report: 0 Supports, 39 Partially supports, 10 Not applicable, 7 Not evaluated of 56 criteria; it says it "does not claim conformance" | no external audit, no practitioner's review; **waived by the maintainer (2026-12-16, 2026-12-17)**; the report's stamp (3.0.0) is accepted as it stands (`D-R4-MAINT-04`) | owner-led (`OWNER_ACTIONS.md` lists the external work) |
| Learning | **Instructor use of the change guide** | none: no evidence record names it (the register's 91 records hold no claim about the change guide) | the guide is a generated document of the instructor bundle, written from a generated revision record (`docs/revision-record.json`, `D-R4-428-01`, PROPOSED); `instructors:validate` and `instructors:audit` pass | no instructor was observed or asked to use it; no record in the tree says anyone has; `instructors:check` (does the ciphertext decrypt to the current documents) was **not run**, the passphrase is the owner's | **NOT VERIFIABLE FROM THE TREE** (no line in any record) |
| Sandbox | **Sandbox appearance on real graphics hardware** | no claim record; `D-R4-MAINT-03` | matched captures on 18 scene records, software rendering | the 13 scenario GPU captures were never taken; **waived by the maintainer (2026-12-19)**; no public claim may rest on it | the owner-led list (`D-R4-MAINT-03`) |
| Sandbox (validation suites and reference cases) | **External science review** | V-external: `external-science-review` UNKNOWN | the project's own validation suites and reference cases | no external scientist reviewed them | "owner-led (Roadmap III Appendix A)" |

Other UNKNOWN records in the evidence register that Roadmap IV touched or left: `kernel-stellar-dynamics`, `kernel-sed`, `cosmology-gates-ii`, `supernova-likelihood-gate` and `compute-page-gate-ii` (V-internal UNKNOWN: the gates returned verdict C or FC, so nothing is claimed about those observables). The register holds 91 claim records on the base: S 3 established, 9 partial, 3 UNKNOWN; V-internal 17, 45, 5; V-external 0, 0, 4; A 0, 1, 1; L 0, 0, 3. **Sixteen are UNKNOWN.** Nothing in this record upgrades one.

Also NOT RUN by the readiness record and still NOT RUN: `instructors:check` and the passphrase (the owner's); `Refresh the e2e timings` and `Deploy to Pages` (jobs of a push to `main`, never run for this train); a second full recomputation of the history rule for stale rows over all landings since 3.0; the 61-of-61 share-link sweep of the second reconciliation (its scripts are outside the repository); cross-browser beyond CI's two `Engine compatibility` jobs.

## 6. The public claims

**No claim of learning gain, of adoption, of device support or of conformance is made or changed by Roadmap IV, and none is made here.** Read from the register: of the 68 `D-R4-*` rows that state a claim class, 66 say V-internal ("checked against the cited source or the app's own output by the project; no external reader has reviewed it") and 2 say S; none says A, L or V-external; no row of the 1,657 contains "learning gain" or "students learn"; none contains "device support". All 68 are DELEGATED. The classes A (adopted) and L (learning measured) stay UNKNOWN in `tools/evidence-status.json`. `ACCESSIBILITY_CONFORMANCE.md` reports 0 Supports, 39 Partially supports, 10 Not applicable, 7 Not evaluated of 56 criteria and says it "does not claim conformance"; its stamp (3.0.0, evaluated 2026-10-17, "a statement about the 3.0.0 release and the changes made on `v4` since it") was accepted as it stands by `D-R4-MAINT-04`.

### 6.1 The claims, their class, evidence and status

| Stream | Claim Roadmap IV made, changed or corrected | Class | Evidence cited | Status |
| --- | --- | --- | --- | --- |
| Sandbox | **r4-sandbox-reference-cases**: "The sandbox reproduces its stated reference cases within tolerances fixed before any run, independent of frame rate and camera." | V-internal | `tools/reference-cases.mjs`: 120 judged rows, 112 pass, 8 fail (R4x energy and R5 position at four steps), bounds committed before the runner existed, 0 differences from the committed record; camera and tier rows pass | `partial` (evidence register; rewritten 2026-12-18, `D-R4-SECOND-10`, from "planned, nothing run yet"). Limits: six scenarios of 61; eight rows fail and stay failing; no external reviewer. The sentence as written ("independent of frame rate") is **not met for the eight failing rows**: they are stated limits on the model page |
| Sandbox | **r4-sandbox-handling**: "Selecting, editing, placing, measuring, saving and recovering in the sandbox work with a mouse, a finger or a keyboard." | S | the browser specs under `e2e/` (117 of 117 in the readiness walks), keyboard and mouse in the desktop projects | `partial`. Emulation only: the phone profile is a Chromium emulation, sandbox editing by touch is not run in it, no real device, no observed student session |
| Page | **r4-page-redesign**: "Every published page family is redesigned for its job and measured against stated length and composition criteria." | S | `docs/surface-ledger.json` (93 rows: 47 revised with before-and-after measures, 33 reviewed clear, 9 deferred, 4 not surfaces); `tools/surface-measure.mjs` (232 rows, 58 states, one machine) | `partial`, and **the sentence is stronger than the evidence**: five families, nine rows, are not redesigned (section 6.3). The record's own limitation says so; a reader who stops at the claim sentence would be misled, so this record reports the claim as **not met as worded** |
| Learning (platform) | **data-rebuild-provenance**: "Every bundled dataset rebuilds byte for byte from its pinned raw source." | S | the six provenance checks; on 2026-11-13, five legs rebuilt on the runner and the observation-pack leg failed; 26 of 36 packs rebuilt on a maintainer machine | changed from UNKNOWN to `partial` (2026-11-13). The weekly job is red on `e90929ce7` for three recorded causes and **released red by maintainer decision, 2026-12-19** (`D-R4-MAINT-05`, RATIFIED) |
| Learning (platform) | The claim scan now reads 18 files and the teaching pages (`paper.md`, `CITATION.cff`, `.zenodo.json`, `OFFLINE_AND_LOW_END.md`, `PHYSICS_VALIDATION.md`, the manual source, the English card strings, and the earlier three) | none (a tool, not a claim) | `node tools/evidence-status.mjs --check`, `tests/evidenceStatus.test.js` | widened by `D-R4-SECOND-10`; DELEGATED. Still outside it: translated text and the instructor bundle |
| Learning | **Lesson corrections**: reworded where a lesson's own readout or arithmetic contradicted it (300, 301, 350, 353 and others), and revised steps under the task-change contract (`D-R4-306-01`) | V-internal (66 rows) | each row states its evidence (TOOL, ARITH, text check) and "no external reader has reviewed it" | DELEGATED; the numbers a student is asked for are recomputed from the project's own kernels by the lesson suites; no step id changed meaning without a `retired` entry (every one of the 233 step ids removed since 3.0 is in a `retired` map with a successor) |
| Sandbox | **Scenario cards corrected** (nine cards the review contradicted: Kuiper Belt, Tidal Disruption Event, GW150914, the two pulsar cards, TRAPPIST-1, Habitable Zone Lab, Exoplanet Characterization Lab, Triple BH, Binary BH) | V-internal, S (two rows) | the scenario reviews 462 to 466 and 482 (`docs/scenario-review-*.md`, tolerances committed before any run); `docs/catalog-reconciliation.md` 13.6 | closed in the card, the Library, the manual and the catalogs; the Tidal Disruption Event sentence in `tides.js` and two Spanish copies closed by `D-R4-SECOND-02`, `-03`. 24 scenarios are at revision 2: a link made by this tree is refused by a 3.0 reader in words (the documented migration, `SCENARIO_REVISIONS.md`) |
| Learning, page and sandbox statements, kept as the register lists them | **Public statements the reconciliation found wrong** (52 groups read: 25 OK, 10 OVERSTATED, 15 UNSUPPORTED, 1 NOT-RUN-CLAIMED at the first pass) | V-internal | `docs/catalog-reconciliation.md` 5.4 and 13.6 | of 15 statements the second pass re-read, 11 CLOSED, 2 PARTLY, 1 OPEN (the three `r4-*` rows, rewritten afterwards by `D-R4-SECOND-10`) and 1 closed except one sentence (`D-R4-SECOND-02`, `-03`); the 146-investigation count now reads 142 (120 + 22), the tutorial "fifty-three scenarios" now "sixty-one", the Chromebook statements now say no Chromebook was measured. A statement the 442 read found and later passes did not re-read is not claimed fixed |
| Sandbox | **Frame-rate dependence stated on the model page** (R4x energy and the tidal periapsis, 1.08 to 6.24 percent of the periapsis distance) | V-internal | `tests/fixtures/reference-cases/record.json` (`limit` on all 8 rows), `model/index.html` in both languages, `tests/modelFigureReference.test.js` | DELEGATED (`D-R4-REF-LIMITS-01`, `-02`) |
| Sandbox | **No public claim may rest on sandbox appearance on real graphics hardware** | n/a (a restriction) | `D-R4-MAINT-03` | RATIFIED |
| Learning and page (restriction) | **No phone verification claim for any lesson or page** | n/a (a restriction) | `D-R4-340-02`, `D-R4-412-01`: the phone walks are emulation | stands; DELEGATED and RATIFIED rows as cited |

### 6.2 Automated walks, reported as internal inspections

The following were found by an automated run and are reported as an internal inspection, **never as a student session**: the page-family keyboard walks (256 of 256 at the first readiness run, 288 of 288 at the second and third; four ways: 1366x800 and 375x812, English and Spanish), the sandbox browser specs (117 of 117), the keyboard sweep of every surface (197 of 197), the phone-width walk of four screens (`docs/captures/phone-walk/`, twelve screen and language pairs; its four items as found, none a student's report), the tablet lesson walk on CI (120 of 120; the earlier 119 of 120 exposed a real footer defect that a student would have met, repaired in #1088, found by the automated walk and not by a student), the lesson walks of the pilots, and the classroom journey record (`docs/CLASSROOM_JOURNEY.md`, 25 of 25 browser tests). The 118 of 173 catalog rows whose `walk` field reads NOT RUN were never walked in a browser by their owner.

### 6.3 The five families not redesigned (FOUNDATIONS ONLY), as the surface ledger lists them

| Family | Rows | Decision |
| --- | --- | --- |
| The lesson family | `route:investigation`, `mode:lesson-panel`, `route:activity`, `route:lab3d-guide`, `route:mission-guide` | `D-R4-497-03` (maintainer, 2026-12-12) |
| Authoring | `route:author` | `D-R4-412-95` and `D-R4-MAINT-01` (maintainer, 2026-12-19, RATIFIED) |
| The instructor materials | `mode:instructor-materials` | `D-R4-412M-07` (maintainer, 2026-12-11) |
| The mission diagnostics page | `page:mission-diagnostics` | `D-R4-412K-04` (maintainer, 2026-12-11) |
| The manual | `page:manual` | `D-R4-495-03` and `D-R4-MAINT-01` |

These are **not redesigned, not reverted**, and a direction for none of them is chosen. `D-R4-MAINT-01` says the truth report lists both of its rows as not redesigned: this table is that list.

## 7. Is anything further justified?

**Answer: maintenance only, with the three named items below; beyond them, stop.** Stop is a legitimate and complete answer for everything else. This record proposes no new subject, dataset, instrument family, page, format, account, server or AI feature, and **authorizes nothing**: the maintainer decides.

**What the evidence says.** The ledgers hold 0 OPEN rows (173 catalog rows, 69 scenarios, 93 surface rows); 12 of 12 Readiness rows passed on the third run for `e90929ce7`, and the code of this tip is that tree's code; the compatibility corpus, the language sweeps and the keyboard sweeps pass; the ceiling movements are listed with their rows (section 4.4; twelve first-visit and idle steps have no row that names their figures, and the table says so). What is not done is not a task Roadmap IV left half-finished that a further prompt would finish: it is (a) work for a person the maintainer waived or the owner holds (real devices, screen readers, a fluent Spanish reader, an accessibility practitioner, the 13 GPU captures, `instructors:check`), (b) five page families whose direction the maintainer has not chosen and a decision recorded as such, and (c) measurements that point the wrong way but have no committed budget (the input delay, section 1.5; the CI time against its 22-minute target). Items (a) and (b) are decisions or owner-led runs, not work to start; item (c) is a fact. None of them is licensed by evidence that a student was held back, because no student evidence exists (classes A and L are UNKNOWN).

**The three maintenance items, each named in the record, and whether it is maintenance only:**

| # | Item | Where the record names it | Maintenance only? | The check that clears it |
| --- | --- | --- | --- | --- |
| 1 | **The data repair of the three provenance causes**: (a) the SDSS archive's timeout; (b) the key order of `data-packs/ngc3198-synthetic-curve.json` against what its builder writes; (c) the upstream `passband.dat` that answers HTTP 404 | `D-R4-MAINT-05`; the readiness record T5.6 | **Yes for (a) and (b)**: (a) is a run that reaches the archive, no code change; (b) is one file committed in the generator's key order, or the generator's order fixed. **(c) is maintenance only if the maintainer finds the same file at another address and pins its hash** (the pack ships its committed copy, so no student sees a gap); it stops being maintenance if no copy of that file exists, and this record does not propose what then | `gh workflow run ci.yml --ref v4 -f scheduled=provenance` and the job `Datasets against their pinned sources` succeeds, with `git status` clean after the fetch |
| 2 | **The missing wait in `e2e/a11ySweepII.spec.js`** (`lesson.finish`): the spec reads the finish dialog's outline before the What next list has arrived, so one language reads the headings `3 4` and the other `3 4+` by timing | the second and third readiness runs (RP-7, C-4) | **Yes**: a test change only; no page, id, string or tolerance changes; no test is skipped, loosened or made conditional. It fails on this class of machine and passes on CI, and it clears no Readiness row | `GRAVITAS_E2E_PORT=<free port> node node_modules/.bin/playwright test e2e/a11ySweepII.spec.js --project=chromium --trace off` passes 251 of 251 |
| 3 | **The settle wait at `e2e/progressiveDisclosure.spec.js:130`**: the default-view tests count controls once `#investigationMore` is visible, without waiting for the instrument or the panel to finish drawing | the brief for this record (a known flake); **not named by any committed record**, so its existence as a flake is NOT VERIFIABLE FROM THE TREE; the spec was read, not re-run as a flake test | **Yes, if it is what the brief says**: a test-only wait, same conditions as item 2 | the spec passes repeatedly (for example 5 of 5 runs) on a machine of the class where it flaked |

Not maintenance, and not proposed: a direction for the five families not redesigned; a repair of the eight failing reference rows (the step-policy gate returned verdict C, and a change of the step policy is a new decision); the input-delay finding, which has no budget and so no licence here (**the evidence that would license a bounded proposal on the lesson routes' responsiveness would be a committed budget the route misses, or a measurement on a real device, and the second is waived**); the owner-led runs and the release steps of the readiness record (T8), which are the maintainer's and the owner's actions.

## 8. What was run, and what it read

Node v22.23.5 on the container named in section 0, the base tree plus this file, nothing written to a tracked file by any command except this file (`git status` after each). Jest was run as `NODE_OPTIONS=--experimental-vm-modules node node_modules/jest/bin/jest.js <paths>`, never `npx jest`; the browser harness with `PLAYWRIGHT_BROWSERS_PATH` pointing at a directory outside the repository that links the installed Chromium build to the path the pinned Playwright asks for; heavy runs one at a time; logs kept outside the transcript. No port 4173 was used. `npm ci` was run first because the container held no `node_modules`; it changed no tracked file.

| Command | Result |
| --- | --- |
| `git fetch --unshallow`, `git fetch --tags`, `git rev-parse origin/v4` | `a188dbde1492d5dbc3bc04c9b2185c7a55d27889`; `v4` had not moved |
| `gh run view 50531718675 --json status,conclusion,jobs` | run 50531718675 on `a188dbde1`, `workflow_dispatch`: **completed, `success`**; 42 jobs, 36 success, 6 skipped, 0 failed; 31.6 minutes (created 19:46:46, last job 20:18:21 UTC) |
| `node tools/route-harness.mjs --routes keplers-laws,ios-fire --runs 3` | section 1.5: `keplers-laws` 8.5 s cold, 3.4 s warm; `ios-fire` 8.6 s cold, 2.6 s warm; 149 and 155 requests; 1,089 and 1,092 kB (this container, about 11 minutes) |
| `node tools/reference-cases.mjs` | 120 rows, 112 pass, 8 fail, 0 differences from the record; exit 0 (about 2.5 minutes) |
| The quick tier of `tools/checks.mjs` (what `npm run release:check -- --fast` runs first), 43 of its 44 members one at a time by a driver kept outside the repository, `instructors` left out | **43 of 43 exit 0**: formatting, lint, module architecture, `author:strict`, i18n, links, test policy, deps, ephemeris, mission, service worker, capabilities, registries, catalog, catalog review, sdk and extensions, docs, `instructors:validate`, `instructors:audit` digest, vendor, thumbnails, manual, teaching, library, adoption, activities, tripwire, tools index, storage matrix, budget policy, lesson golden, docs map, cards, scene, ledger, surface ledger, irreversible, engine runs and the five structure checks (about 2.5 minutes). `release:check` cannot leave out its `instructors` member (`instructors:check`, which needs the passphrase), so it was not run as one command; its slow, provenance and platform tiers are skipped by `--fast` by definition |
| Release metadata (`validateCitationFiles`) | 0 problems; `package.json` and `tools/project-metadata.mjs` both read 3.0.0, dated 2026-11-12 |
| `npm run format:check` | exit 0, "All matched files use Prettier code style!" |
| Jest: `tests/decisionRegister.test.js`, `tests/docsMap.test.js`, `tests/docsFactsJestCount.test.js`, `tests/docsFactsScope.test.js`, `tests/accessibilityDocs.test.js` | 5 suites, 48 tests, all pass (run before this record's register row was added; the same five were run again with it, and that reading is in the pull request, not here) |
| `node tools/lesson-standard.mjs` | "Lesson standard holds: 291 recorded finding(s), none new" |
| `npm run ledger:check`, `npm run surface-ledger:check` (inside the quick tier) | pass (173 rows and 69 scenarios; 93 rows) |

**NOT RUN here, with the reason.** `npm run instructors:check` and anything that needs the passphrase (forbidden for this record; the owner's); `npm run release:check` as one command and its slow, provenance and platform tiers; the whole Jest suite (the third readiness run read 839 suites and 26,315 tests passing on the same code, and CI ran it in three shards); every browser spec other than the route harness (the keyboard sweeps, the page-family walks, the sandbox walkthroughs and the device profiles were run by the third readiness run on the same code, and CI ran them on the exact SHA); the frame-time probes; `tools/surface-measure.mjs`; the Firefox and WebKit jobs; `e2e/progressiveDisclosure.spec.js` and `e2e/a11ySweepII.spec.js` as flake checks; the four scheduled CI report jobs (CI ran them on `e90929ce7`); `Refresh the e2e timings` and `Deploy to Pages` (never run for this train). The known Mac-only failures of Node 24 (`offlineTiers` first-visit and idle tier, `budgetPolicy` "what the tree can measure") do not arise on this container's Node 22. **NOT VERIFIABLE FROM THE TREE**: everything listed in section 0 as outside the repository.
