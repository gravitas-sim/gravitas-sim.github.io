# The consolidation gate for investigations

Roadmap IV Prompt 375. Where two lessons teach the same thing with the same
data, one of them may go, and nothing a student or a teacher saved or linked to
may break. This document says how that is decided, in writing, before any lesson
is judged and before any lesson is touched. It changes no lesson, alias, course
or generated file. The decision function is the one `SURFACE_RETIREMENT_GATE.md`
committed in Prompt 165 (register row D-R10-44), unchanged; what is new here is
only the unit it is applied to: one investigation id, not a surface.

The register row that records this function is D-R4-375-01. The groups judged
with it, and the decisions, come after this section in the same file and were
committed after it, so that no candidate was weighed against a rule written to
fit it.

## The function as it stands

Prompt 165's code is `tools/surface-gate.mjs` (`decide()`, `THRESHOLDS`,
`PERIODS`), its evidence is `tools/surface-gate.json`, and
`tests/surfaceGate.test.js` holds the two together. Nothing in them is edited by
this change. The function is restated here so that its terms can be mapped.

### The six questions, in order

1. **Place in the navigation model.** A destination's own first-action page; a
   menu entry that is not a destination; a section of a destination; a duplicate
   of one; or none of these.
2. **Unique task.** Does it support a task that nothing else on the site
   supports: `yes`, `partly` (another surface does most of it and the record says
   what is missing) or `no`, with the replacement named. An answer that cannot
   be given is `UNKNOWN`, and the surface is kept.
3. **Evidence of use.** Links from shipped investigations, courses, activities
   and Library entries, and the referrer data, which is UNKNOWN for every
   surface (Gravitas has no analytics, by design). Only the two counted kinds
   decide; UNKNOWN is never evidence of use or of disuse.
4. **Maintenance cost.** Six signals, each reached or not: source lines only the
   surface loads (1,500), test files that name it (3), generated artifacts that
   exist for it alone (2), catalog keys per language that only it uses (150),
   gzip kilobytes of its own files in the service worker's precache tiers (20),
   rows of the accessibility spec that open it (4). Cost is **material** when at
   least two are reached.
5. **Saved-state and link exposure.** Whether a person's record, a downloaded
   file or a shared link can point at it.
6. **What the archive keeps regardless.** Everything: the code stays in git (the
   `v2.0.0` and `v3.0` tags and every later commit) and in the Zenodo deposit.

### The rules, first match wins

| Rule | When | Verdict |
| --- | --- | --- |
| R0 | the unique-task test cannot be answered | KEEP |
| R1 | the surface is a destination's own first-action page | KEEP |
| R2 | the surface has a global-menu entry and is not a destination | GROUP |
| R3 | unique = yes | FREEZE (R3a) only if unused, nothing holds it or links to it, and cost is material; otherwise KEEP (R3b) |
| R4 | unique = no or partly, and no replacement is named | KEEP |
| R5 | unique = no, a replacement is named, nothing shipped uses it | RETIRE |
| R6 | unique = partly, a replacement is named, nothing shipped uses it | FREEZE (R6a) if cost is material; otherwise KEEP (R6b) |
| R7 | used, replaceable, and the merge into the named target is justified | CONSOLIDATE |
| R8 | used, replaceable, no justified merge | FREEZE (R8a) if cost is material; otherwise KEEP (R8b) |

A merge is **justified** when it names a target, removes at least one route from
the stamped set, does not raise any route's request ceiling, and measures at
least one gain: 5 KB of gzip off the precache or a route, one choice fewer on a
destination's default view, or one pair of duplicated modules named and removed.
A surface in use is never retired by the function (R5 needs "nothing shipped
uses it"); retiring a used surface is a decision with a register row of its own.

### The link-support policy (class R)

A saved record, a file a person can hold, or a link that carries state is class
R. Deprecated: at least **12 months and 2 minor releases**, with a notice that
names the replacement. Read-only: at least **12 months and 1 minor release**;
the record opens and can be read, exported and printed, and a write is refused
with an export path. Retired: a page at the old address with no script, which
says where the capability went, indefinitely. A phase ends when both its months
and its releases have passed, counted from the release that first carries the
notice and never from a merge into an undeployed train. The release floors are
`PERIODS.R` in the tool and the support period of `FORMATS.md` (D-R10-04).

## Mapping the terms to one investigation id

An investigation here is a lesson with an id in `js/data/investigations/manifest.js`.
Its steps are the core steps of the lesson and the steps of its depth layer
(`depth/<id>.js`), each named by a step id (`sid`), in English and in Spanish.

| Term of the function | What it means for one lesson id |
| --- | --- |
| Surface | the investigation id, as a `/#investigation=<id>` route, a Library entry `investigation:<id>`, a lesson-picker choice and a sitemap page `/teaching/investigation/<id>/` |
| Place (Q1) | a section of Learn, reached from the Learn catalog and its sequences. Never a first-action page and never a menu entry, so R1 and R2 cannot fire |
| Unique task (Q2) | the steps no other lesson teaches. A step is **repeated** when another lesson has a step with the same instrument, the same instrument values (or the same stage stars) and the same expected number or the same argument; a different bin, panel or data set is not a repeat even when the instrument is shared. `no`: every step is repeated; `partly`: some are, and the unique remainder is listed by step id; `yes`: none is |
| Used (Q3) | a link from a course item (`lesson:` in `js/data/courses/*.js`), an activity, or the lesson's Library entry. Membership of a sequence in `js/data/investigations/sequences.js` is not use: a sequence is the catalog's own ordering, the counterpart of the navigation's places blocks, which Q3 excludes for the same reason. A tree search is not student use; referrer data stays UNKNOWN |
| Cost (Q4) | the same six signals, counted for the lesson id: lines are the step span of the lesson in its sequence file plus its Spanish and depth shadows; test files are those that name the id; generated artifacts are the instructor guide, the key for each depth and the Spanish notes the build makes for it; catalog keys are the lesson's own words in `lesson-text/`; precache kilobytes and accessibility rows are as before. A figure gzipped here is not CI's and sets no ceiling (the merge queue's relay of CI's figures does) |
| Exposure (Q5) | always present, so the support class of any retirement is **R**: a saved lesson record keyed by lesson id and step id, an assignment link, a course pin (`pin: {fp, n}`), a submission token, a My work report and the `#investigation=<id>` link itself all name the id |
| Merge justified | the survivor is a real id in `manifest.js`; the retired id leaves the Learn listing (one choice fewer in every sequence that listed it, counted from `sequences.js`); no lesson route's request or size ceiling rises (the batch shows this with CI's figures, never with a local gzip); the survivor can hold the unique remainder as steps or depth steps |

**Not changed:** no threshold, no sixth-or-seventh signal, no rule, no period.
The mapping of "route" to "listing" and of "default view" to "a sequence's
lesson list" is a mapping and not a new test; the question whether it is the
right one is put to the maintainer in the pull request.

### What R5 can and cannot do here

R5 cannot fire for any candidate. Every lesson has its own Library entry, which
Q3 counts as use, and most are also named by a course item; a few (deep-or-wide,
two-telescopes-one-question, the-saturated-star, weighing-jupiter) are named by
no course and are used only through their Library entry. So the live outcomes
are R7 CONSOLIDATE or R8 KEEP or FREEZE. R8a (FREEZE) needs the cost to be
material, which is unmeasured here, so R8 returns R8b KEEP unless a batch
measures otherwise.

## The three outcomes of this gate

The gate decides one of three outcomes for a group of near-duplicate lessons.
The letters are used in the register and in the carrying batches.

- **A. Apply each proposal.** The survivor takes the unique remainder, and the
  duplicate's id is retired through the retired-investigation record (below)
  with the whole link and saved-work plan. The function's verdict is R7
  CONSOLIDATE.
- **B. Retire no id.** Trim the duplicated steps in place (a reword, a revision
  with the old step id retired under `CONTRIBUTING_CONTENT.md`, or a removal
  with `to: null`) and add a pointer between the lessons. The function's verdict
  is R8 (KEEP, or FREEZE if cost is material).
- **C. Keep all.** Nothing changes. R8 or R4.

A group's outcome is the decision; its proposed survivor is only a proposal. The
decided outcome of a group can be A while the action is held: a group whose
lessons share an instrument file with a lesson whose ledger row is still OPEN is
recorded now and carried out only when those rows close (register row
D-R4-374-01).

## The retired-investigation record

Prompt 306 (register row D-R4-306-01) made a retired *step* a record: a lesson's
`retired` map, `{old-sid: {to, release, was: {en, es}}}`, with its readers (the
saved progress, the assignment link, the course pin and the submission token).
It deliberately did not build the record for a whole retired *investigation*:
`CONTRIBUTING_CONTENT.md` says "No investigation has been retired, so there is no
record of one and no reader for it yet (a link to an old id, a course item and My
work); the gate that retires the first adds the record `{old-id: {to, release}}`
and those readers with it", and D-R4-306-01 item 6 defers "the retired-
investigation record with its readers" to Prompt 428. At the commit this gate
starts from (v4, 5936f3070) that record **does not exist**: there is no map of
retired investigation ids in the code, `js/data/sequenceAliases.js` holds
sequence ids only (its header, and `tests/sequenceAliases.test.js`, which requires
every destination to be a real sequence), and a search of `js/`, `tests/` and `tools/` finds no reader of a retired
lesson id.

Consequences, decided here:

1. An id is never retired through `sequenceAliases.js`.
2. **An outcome A is armed only when the record and its readers exist.** Until
   then the only permitted action of any group is its B part (trims and pointers
   that retire no id). The record is one structure, `{old-id: {to, release}}`,
   built once with its readers and with a test for each reader (a link, saved
   progress, an assignment, a course pin, a report), by the first batch that
   retires an id or by Prompt 428, whichever lands first; the two sources disagree
   about which, and that is put to the maintainer.
3. If a reader cannot carry an id, the group's outcome becomes B.

## What this gate does not do

It changes no lesson, alias, course, Library entry, sitemap line or generated
file. It does not retire an id, move a threshold, add a signal, adopt either of
Prompt 165's two recommended amendments (R6 sending a partly replaced, unused
surface with a justified merge to CONSOLIDATE; and, for `/history/original/`, a
seventh cost signal, "outside a site-wide guarantee", which the plain freeze
that was chosen made unnecessary), or treat a tree search as student use. Both
amendments are put to the maintainer in the pull request.

# The judgments

Everything above was committed before anything below. The evidence was read from
the tree at v4 `5936f3070` (the tip after #826; the tip's aggregate CI was still
pending when fetched, so the base is named by SHA and not claimed green; the
batches measure on their own base).

## How the groups were found

The groups were named by the audits. Each was checked against the tree, not
taken as written:

- every lesson's steps and depth steps were read from `js/data/investigations/<id>.js`
  and `depth/<id>.js`;
- a **repeated step** is the test of the mapping above: the same instrument with
  the same values (or the same stage stars) and the same expected number or
  argument. A tool shared with different values is a shared tool, not a repeat;
- to find candidates the audits missed, every pair of the 124 lessons was
  compared for steps with identical instrument values (two or more) and for
  distinctive numbers shared (five or more). The pass is noisy (an instrument's
  constants such as 150 or 6000 repeat in every step of a lesson, and the number
  of shared digits is not teaching), so each hit was read.

The pass confirmed every audit group except for the points under "What the tree
says against the audits" below, and found two pairs the audits did not name,
both **new** and both KEEP (groups N1 and N2).

### Where each lesson is named

Sequences and course items cite a lesson by id and no other way; a lesson is also
named by its Library entry and its sitemap page. The course lines are the `id:`
line of the item, which is the line the audits cite (167, 229, 437 and 491 of
`stellar-astrophysics.js`, 482 and 529 of `upper-level-modules.js` all exist and
name the lessons the audits say they name). Every lesson below has a Library
entry and a sitemap page. "none" in the course column means no course item names
it: those lessons are used only through their Library entry (the counted kind).

| Lesson | Ledger row (owner; editorial / redesign) | Sequences (position) | Course items (course:line of the `id:`) | Library entry | Sitemap page |
| --- | --- | --- | --- | --- | --- |
| `spectra-tell-temperature-and-gravity` | 382; OPEN / OPEN | light-and-stars (13) | stellar-astrophysics:167, upper-level-modules:529 | yes | yes |
| `a-universe-of-stars` | 359; REVISED / OPEN | light-and-stars (3) | astronomy-semester:461, intro-astronomy:240, stellar-astrophysics:219 | yes | yes |
| `what-a-spectrum-is-made-of` | 378; OPEN / OPEN | light-and-stars (2), observing-and-measuring (6) | astronomy-semester:340, observing-lab:328, stellar-astrophysics:156, upper-level-modules:517 | yes | yes |
| `reading-the-hr-diagram` | 382; OPEN / OPEN | light-and-stars (14) | stellar-astrophysics:229 | yes | yes |
| `two-clusters-two-ages` | 381; OPEN / OPEN | light-and-stars (12) | stellar-astrophysics:480 | yes | yes |
| `populations-i-and-ii` | 381; OPEN / OPEN | light-and-stars (18) | stellar-astrophysics:491 | yes | yes |
| `a-stars-life-in-numbers` | 382; OPEN / OPEN | light-and-stars (15) | stellar-astrophysics:437, upper-level-modules:482 | yes | yes |
| `lives-of-stars` | 360; REVISED / REVISED | light-and-stars (5) | astronomy-semester:482, intro-astronomy:264, observing-lab:521, stellar-astrophysics:427, upper-level-modules:436 | yes | yes |
| `two-greenhouse-models` | 387; OPEN / OPEN | planets-and-exoplanets (6), planets-and-the-sun (16) | solar-system-and-the-sun:207 | yes | yes |
| `why-venus-is-hot` | 387; OPEN / OPEN | planets-and-exoplanets (5), planets-and-the-sun (1) | astronomy-semester:389, solar-system-and-the-sun:186 | yes | yes |
| `the-transit-that-was-a-star` | 394; OPEN / OPEN | planets-and-exoplanets (28) | upper-level-modules:819 | yes | yes |
| `planet-or-not` | 394; OPEN / OPEN | planets-and-exoplanets (19) | upper-level-modules:771 | yes | yes |
| `what-kinds-of-planets-exist` | 396; OPEN / OPEN | planets-and-exoplanets (27) | upper-level-modules:807 | yes | yes |
| `how-many-earths` | 397; OPEN / OPEN | planets-and-exoplanets (26) | upper-level-modules:795 | yes | yes |
| `what-is-it-made-of` | 396; OPEN / OPEN | planets-and-exoplanets (22) | upper-level-modules:783 | yes | yes |
| `standard-candles` | 401; OPEN / OPEN | galaxies-and-the-universe (14) | astronomy-semester:671, upper-level-modules:933 | yes | yes |
| `the-shape-of-expansion` | 402; OPEN / OPEN | galaxies-and-the-universe (15) | upper-level-modules:945 | yes | yes |
| `from-photons-to-a-number` | 408; OPEN / OPEN | observing-and-instruments (18) | observing-lab:284 | yes | yes |
| `a-night-at-the-telescope` | 408; OPEN / OPEN | observing-and-instruments (16) | observing-lab:268 | yes | yes |
| `deep-or-wide` | 410; OPEN / OPEN | observing-and-measuring (26), observing-and-instruments (2) | none | yes | yes |
| `two-telescopes-one-question` | 410; OPEN / OPEN | observing-and-measuring (27), observing-and-instruments (3) | none | yes | yes |
| `which-instrument-for-which-question` | 407; OPEN / OPEN | observing-and-instruments (6) | observing-lab:235 | yes | yes |
| `what-a-ccd-records` | 405; OPEN / OPEN | observing-and-measuring (7), observing-and-instruments (0) | observing-lab:182 | yes | yes |
| `the-saturated-star` | 405; OPEN / OPEN | observing-and-measuring (34), observing-and-instruments (9) | none | yes | yes |
| `detect-this-planet` | 355; REVISED / REVIEWED CLEAR | planets-and-exoplanets (2) | observing-lab:394, upper-level-modules:738 | yes | yes |
| `design-the-schedule` | 355; REVISED / REVIEWED CLEAR | planets-and-exoplanets (3), observing-and-measuring (20), observing-and-instruments (13) | observing-lab:405, upper-level-modules:749 | yes | yes |
| `twelve-nights` | 355; REVISED / REVIEWED CLEAR | observing-and-measuring (4) | observing-lab:162 | yes | yes |
| `who-gets-counted` | 411; OPEN / OPEN | observing-and-measuring (29) | observing-lab:477, upper-level-modules:1055 | yes | yes |
| `why-the-bright-ones-win` | 411; OPEN / OPEN | observing-and-measuring (30) | observing-lab:487, upper-level-modules:1066 | yes | yes |
| `moons-of-the-giants` | 361; OPEN / OPEN | planets-and-the-sun (3) | astronomy-semester:409, solar-system-and-the-sun:271 | yes | yes |
| `weighing-jupiter` | 390; OPEN / OPEN | planets-and-the-sun (15), observing-and-measuring (15) | none | yes | yes |
| `the-first-rung` | 385; OPEN / OPEN | galaxies-and-the-universe (11) | stellar-astrophysics:364, upper-level-modules:900 | yes | yes |
| `the-metallicity-term` | 386; OPEN / OPEN | light-and-stars (23), galaxies-and-the-universe (12) | stellar-astrophysics:375 | yes | yes |
| `cluster-membership` | 381; OPEN / OPEN | light-and-stars (11) | observing-lab:531, stellar-astrophysics:470 | yes | yes |
| `what-gaia-does-not-see` | 399; OPEN / OPEN | galaxies-and-the-universe (3) | upper-level-modules:617 | yes | yes |

The ledger rows are the catalog ledger (`docs/catalog-ledger.json`) at v4. Of the
lessons that could be retired in a group (A), a-universe-of-stars (359) and
moons-of-the-giants (361) are the lessons whose rows are OPEN and held; the rest
have OPEN rows of their own owner, which the carrying batch closes as part of its
work. Only lives-of-stars (360), detect-this-planet, design-the-schedule and
twelve-nights (355) are closed (REVISED or REVIEWED CLEAR), plus the editorial
of a-universe-of-stars.

### What the tree says against the audits

- **"Star D in three"**: star D (25,000 K, 0.01 solar luminosities) is in
  a-universe-of-stars (steps 20 to 22, and its stage of four stars A, B, C, D)
  and reading-the-hr-diagram (step 2 and its depth step 1). Its third home in the
  tree is what-a-ccd-records and the-saturated-star, where "star D" is a
  different star (a saturated one); that is group k, not group b.
- **what-a-spectrum-is-made-of "10 and 11"**: that lesson has ten core steps and
  seven depth steps, so there is no step 11. The steps that use the same SDSS
  spectra are step 8 (the G star, `spectrum-viewer`) and its depth steps 6 and 7
  (the A and G stars, H-alpha). The group row records that mismatch.
- **populations-i-and-ii "7 to 10"** and **"a-universe-of-stars 30 to 35"**: the
  second is exact (the six spectra steps 30 to 35). The first counts the depth
  steps after the core ones; this record names steps by id so the count does not
  matter.
- **"49 times field, 42 times area"**: `observing-sequence.js` line 410 gives a hint
  of the depth step `survey-speed` of which-instrument-for-which-question ("Rubin
  is 42 times the area and 49 times the field"), and `survey-sequence.js` line 517
  is the depth step `the-field-ratio` of two-telescopes-one-question (answer
  49.2, from 9.6 / 0.195 square degrees). The same ratio is taught twice. It is
  not in deep-or-wide.
- **"every candidate is used by a course"** (the premise of "R5 cannot fire"):
  four candidates (deep-or-wide, two-telescopes-one-question, the-saturated-star,
  weighing-jupiter) are named by no course. R5 still cannot fire, because each has
  a Library entry, which is a counted kind of use; no retire proposed below is for
  one of these four.

## The groups and their decisions

Outcomes: A applies the proposal, B retires no id, C keeps all (see above). "Held"
means the outcome is recorded and the action waits for the ledger rows named. "Armed"
means the action may start only when the retired-investigation record exists.
The carrying batch is the one the run condition names.

| Group | Lessons | Rule | Outcome | Survivor (a proposal) | Carrying batch | Held or armed |
| --- | --- | --- | --- | --- | --- | --- |
| a | spectra-tell-temperature-and-gravity | R7 | **A** | a-universe-of-stars | 382 | held (rows 359 and 382 OPEN; shares `js/stellarSpectraWidgets.js` with a-universe-of-stars); armed |
| b | reading-the-hr-diagram | R7 | **A** | two-clusters-two-ages (cluster half); a-universe-of-stars already holds the star D half | 382 | held (rows 359 and 382 OPEN; shares `js/stellarWidgets.js`); armed |
| c | populations-i-and-ii | R7 | **A** | two-clusters-two-ages | 381 | armed (row 381 OPEN, closed by the batch) |
| d | a-stars-life-in-numbers | R7 | **A** | lives-of-stars (row 360 closed; reopened by the batch) | 382 | armed |
| e | two-greenhouse-models, why-venus-is-hot | R8b | **B** | none (both stay) | 387 | none |
| f | the-transit-that-was-a-star, planet-or-not | R8b | **B** (pointer only) | none (both stay) | 394 | none |
| g | what-kinds-of-planets-exist, what-is-it-made-of (how-many-earths: cross-link) | R8b | **B** | none (all stay) | 396 (how-many-earths is 397's) | none |
| h | standard-candles, the-shape-of-expansion | R8b | **B** | none (both stay) | 401, 402 | none |
| i | from-photons-to-a-number, a-night-at-the-telescope | R8b | **B** | none (both stay) | 408 | none |
| j1 | two-telescopes-one-question, which-instrument-for-which-question | R8b | **B** | none (both stay) | 410 | none |
| j2 | deep-or-wide | R3b | **C** | n/a | 410 | none |
| k1 | what-a-ccd-records, the-saturated-star | R8b | **B** (pointer only) | none | 405 does not list 375: nothing applied until its run condition is amended | not applicable yet |
| k2 | detect-this-planet, design-the-schedule, twelve-nights | R8b | **B** (pointer only) | none | 355 differentiates (rows closed) | none |
| k3 | who-gets-counted, why-the-bright-ones-win | R8b | **B** (pointer only) | none | 411 (not in the run condition) | none |
| k4 | moons-of-the-giants, weighing-jupiter | R8b | **B** (pointer only) | none | 361 and 390 (not in the run condition) | held (row 361 OPEN; weighing-jupiter shares `js/jovianWidgets.js`) |
| N1 (new) | the-first-rung, the-metallicity-term | R3b | **C** | n/a | none | none |
| N2 (new) | cluster-membership, what-gaia-does-not-see | R3b | **C** | n/a | none | none |

Cost is not measured in this gate (the figures that set a ceiling are CI's, and
a local gzip is not), so no group reaches R8a: the rows whose lessons are partly
repeated are R8b by the function's default for an unmeasured cost, and the three
whose lessons teach a task nothing else does (j2, N1, N2: unique = yes) are R3b.
A batch that measures a material cost may move an R8b row to FREEZE by a register
row of its own.

### Group a: spectra-tell-temperature-and-gravity

- **Overlap.** The instrument `spectra-compare` is used by these two lessons and
  no other. Steps 1, 2, 3, 4 and 6 of spectra-tell-temperature-and-gravity
  (`a-thermometer-and-a-scale`, `the-deepest-balmer`, `read-the-depths`,
  `the-opposite-orderings`, `the-pack-has-no-giant`) show the same four SDSS DR18
  spectra (`js/data/spectra/sdssSpectra.js`, one star each of type A, G, K, M) with
  the same windows and the same H-beta depths as a-universe-of-stars steps 30 to
  35 (`spectra-the-light-itself` to `spectra-four-is-four`). what-a-spectrum-is-made-of
  step 8 (`the-sun-is-the-cloud`) and its depth steps `real-balmer-ratio` and
  `model-misses` read the same G and A spectra again.
- **Unique remainder.** Step 5 `what-gravity-does` (the `stellar-evolution`
  instrument, no spectrum), and depth steps `the-peak-of-the-a-star`,
  `samples-across-the-doublet`, `gravity-in-numbers`, `resolved-or-not`. The
  lesson's own step 6 says "what the four cannot show": there is no giant
  spectrum, so its gravity half rests on a model, not on data.
- **Named by.** Courses: stellar-astrophysics:167 (core, needs
  what-a-spectrum-is-made-of), upper-level-modules:529 (advanced). Sequence
  light-and-stars (13). No `needs:` item names it.
- **Decision.** A, R7. The survivor holds the unique remainder as depth steps;
  a-universe-of-stars has no depth layer today (37 core steps), so the batch
  creates one. **What would reverse it:** a giant spectrum entering the pack, which
  would make the gravity half unique data; or the maintainer preferring that the
  37-step survivor not grow.

### Group b: reading-the-hr-diagram

- **Overlap.** Step 2 `which-region` (stage stars A, B, C, D with D at 25,000 K
  and 0.01 solar luminosities) and depth `the-size-of-a-white-dwarf` repeat
  a-universe-of-stars steps 7 to 11 and 20 to 22. Steps 3 to 5 use `cluster-fit`
  on cluster A at metallicity -0.25, which two-clusters-two-ages reads at steps 3
  to 5 (the same fitted distance modulus 12.10); step 4 `a-band-not-a-line` and
  depth `what-binaries-do-to-the-fit` repeat its depth step `add-binaries`.
- **Unique remainder.** Step 3 `distance-puts-it-there` (the explanation of
  apparent against absolute magnitude: only this lesson says "apparent
  magnitudes"; the audit's one step) and depth step `the-distance-in-parsecs`.
  The audit counts one; the tree finds two, the second a conversion of the same
  distance.
- **Named by.** stellar-astrophysics:229 (needs a-universe-of-stars). Sequence
  light-and-stars (14).
- **Decision.** A, R7. Survivor for the cluster half: two-clusters-two-ages; the
  star D half needs none (its survivor, a-universe-of-stars, already teaches it).
  Held: both lessons' rows are OPEN and the lesson shares `js/stellarWidgets.js`
  with a-universe-of-stars (row 359 OPEN). **Reversal:** the maintainer wanting the
  H-R introduction to stay a short standalone lesson.

### Group c: populations-i-and-ii

- **Overlap.** Step 3 `the-same-stars-three-ways` fits cluster A at metallicity
  -0.5, which two-clusters-two-ages reads at its depth step
  `change-the-metallicity` (the same stars, the same assumption); its second
  reading, at metallicity 0, is on cluster B in `the-difference-holds`, so that half
  is the same argument on other stars and not a repeat. Step 1 and the closing
  step use the same `cluster-fit` panel as two-clusters-two-ages steps 1 and 7.
- **Unique remainder.** Steps 2 `what-minus-half-means` (the definition of
  [Fe/H]), 4 `why-older-when-poor` (the two model curves), 5 `who-is-left` (the
  turnoff: 9.9 Gyr and 1.05 Gyr), and depth `the-turnoff-of-an-old-population`,
  `the-distance-moves-too`. The title promises two populations; there is no
  motion evidence in it (no proper motions or velocities), so it teaches
  metallicity and age, which two-clusters-two-ages already carries. Step 5 also
  overlaps group d's `the-turnoff-as-a-clock`.
- **Named by.** stellar-astrophysics:491 (needs two-clusters-two-ages). Sequence
  light-and-stars (18).
- **Decision.** A, R7. The remainder goes to two-clusters-two-ages as depth
  steps; the turnoff pair is written once and shared with group d's survivor by
  a pointer. **Reversal:** motion evidence (a Gaia proper-motion step) being added,
  which would make "Populations I and II" a different lesson.

### Group d: a-stars-life-in-numbers

- **Overlap.** Steps 2 to 4 (`which-lives-longer`, `a-sun-like-life`,
  `a-heavy-life`: the 1 and the 20 solar-mass stars, their main-sequence times
  read from the `stellar-evolution` "This phase" row) are the pair that
  lives-of-stars steps 22 and 23 (`predict-massive-lifetime`,
  `massive-versus-sun`) predict and read from the same row.
- **Unique remainder.** Depth steps `the-slope-changes` (the exponent is not
  constant) and `the-turnoff-as-a-clock` (the `cluster-fit` turnoff); the audit's
  two steps, confirmed. `the-ratio` is the lifetime ratio the survivor already
  computes.
- **Named by.** stellar-astrophysics:437 (needs lives-of-stars),
  upper-level-modules:482 (advanced, needs lives-of-stars). Sequence
  light-and-stars (15).
- **Decision.** A, R7. The two steps go into lives-of-stars as a depth layer
  (lives-of-stars has none, 33 core steps). Its row (360) is closed, so the batch
  reopens and re-closes it. Not held by 359 or 361: neither lesson shares an
  instrument file with a-universe-of-stars or moons-of-the-giants.
  **Reversal:** the survivor's owner declining a depth layer.

### Group e: two-greenhouse-models and why-venus-is-hot

- **Overlap.** The same `atmosphere-greenhouse` instrument on Venus at optical
  depth 141.6 and emissivity 1: two-greenhouse-models steps 5 and 6
  (`venus-both`, `venus-both-try`) and why-venus-is-hot steps 7 and 8
  (`one-layer-for-venus`, `gray-depth-for-venus`).
- **Unique.** two-greenhouse-models: Earth in both models (steps 2 to 4, optical
  depth 0.87). why-venus-is-hot: the sunlight-alone balance and the six bodies
  (`atmosphere-balance`, steps 2 to 6). Each lesson has a unique argument, so
  neither is replaceable.
- **Named by.** solar-system-and-the-sun:207 and :186; astronomy-semester:389
  (why-venus-is-hot only). Sequences planets-and-exoplanets and
  planets-and-the-sun for both.
- **Decision.** B (R8b). One of the two Venus step pairs is kept and the other
  becomes a pointer; the batch chooses which, by revision under the task-change
  contract. **Reversal:** a measured cost that makes it material (then FREEZE).

### Group f: the-transit-that-was-a-star and planet-or-not

- **Overlap.** Both use the `vetting-checklist` with candidates B and D (the
  alternating pair, and the clean one with no frames): the-transit steps 2 and 3
  against planet-or-not steps 3, 4 and 6.
- **Unique.** the-transit: candidates E and G, `the-frames`,
  `too-close-to-see`, and the `dilution` arc (step 6), which transit-photometry
  also uses. planet-or-not: candidates 0, 2 and 5 of the panel (a clean one, a
  binary on the target, an inconclusive one) and its quantitative layer. Four of the-transit's six steps are unique.
- **Named by.** upper-level-modules:819 and :771; the-transit-that-was-a-star
  needs planet-or-not (upper-level-modules:824), so they already chain. Sequence
  planets-and-exoplanets (28 and 19).
- **Decision.** B, pointer only. Trimming the two repeated steps would revise two
  shipped steps for no measured gain; a pointer states the relationship.

### Group g: what-kinds-of-planets-exist, how-many-earths, what-is-it-made-of

- **Overlap.** what-kinds-of-planets-exist steps 1, 2 and 6 and what-is-it-made-of
  steps 5 to 7 are the same `mass-radius` diagram at the same planet (4 and 3
  per cent) with a step of the same title, `what-the-density-says`. The
  occurrence instruments in what-kinds (steps 3 to 5) and how-many-earths (all
  steps) are shared tools on different bins (0.5 to 1 Earth radii at 32 to 64
  days, against 8 to 16 days): not a repeat.
- **Decision.** B: the duplicated `what-the-density-says` pair is written once and
  the other becomes a pointer; the occurrence pair is cross-linked. how-many-earths
  is carried by 397, not 396, and 397 does not list 375.

### Group h: standard-candles and the-shape-of-expansion

- **Overlap.** The degeneracy between the candle calibration and the scale:
  standard-candles step 5 `the-degeneracy` (0.1 magnitude off) and
  the-shape-of-expansion steps 7 and 8 (`predict-the-degeneracy`,
  `the-degeneracy-check`, 0.15 magnitude) on the same `hubble-diagram` instrument.
- **Unique.** standard-candles: the sample, the calibration error, the rung below.
  the-shape: matter alone, the best fit, the usual value.
- **Named by.** astronomy-semester:671 and upper-level-modules:933 and :945.
  Of all the lessons named in this record, standard-candles is the one whose id a
  search finds in the instructor source tables
  (`js/data/instructor{Content,Expectations,Flow,TimeBands}.js`); the retire
  proposals of groups a to d are named in none of them.
- **Decision.** B: the degeneracy is taught once, at the shape-of-expansion, and
  standard-candles points to it (or the reverse; the batches 401 and 402 choose).

### Group i: from-photons-to-a-number and a-night-at-the-telescope

- **Overlap.** The same `exposure-planner` setup (setup 1, magnitude 19, aperture
  1.5, 3 pixels) and the same calibration (`photometric-calibration`, night 0,
  airmass 1.1): from-photons steps 2 to 8 against a-night stations 2 to 5 and 7 to 9.
- **Unique.** from-photons: the uncertainty algebra (steps 3, 4, 6). a-night:
  when the target is up (`sky-plan`), the weather, what could go wrong.
- **Named by.** observing-lab:284 and :268 (the same course); from-photons-to-a-number
  needs a-night-at-the-telescope (observing-lab:289), so they already chain.
- **Decision.** B: the lessons do different jobs (a derivation, an end-to-end
  night). The repeated stations are trimmed in a-night in place and a pointer added.

### Group j: deep-or-wide, two-telescopes-one-question, which-instrument

- **Overlap.** The field ratio: which-instrument-for-which-question step 6
  (`the-field`) and depth `survey-speed` (42 and 49 times) against
  two-telescopes-one-question step 2 (about 50 times the sky) and depth
  `the-field-ratio` (49.2).
- **Unique.** deep-or-wide is about counts and depth (slope 0.6 against 1.0) and
  repeats neither.
- **Named by.** which-instrument: observing-lab:235. The other two lessons are
  named by no course.
- **Decision.** j1 B (the field ratio is argued once; the other lesson points to
  it); j2 C.

### Group k: step-level overlaps, cross-links

- **k1 what-a-ccd-records and the-saturated-star.** Star D of the CCD lesson (steps
  9 and 10) is the saturated star the second lesson is about; the instruments
  differ (`ccd-frames`, `detector-effects`). B, a pointer. The owner of both rows
  is 405, whose run condition does not list 375: **nothing is applied until it is
  amended.**
- **k2 aliasing.** `predict-the-comb` is a step id in both design-the-schedule (step
  3) and twelve-nights (step 4); detect-this-planet teaches the same aliasing on
  its schedule instrument. 355 differentiates them and their rows are closed. B,
  pointers.
- **k3 who-gets-counted and why-the-bright-ones-win.** `survey-counts` against
  `malmquist` on different questions. B, pointer.
- **k4 moons-of-the-giants and weighing-jupiter.** Both use `moon-fit` for Io's
  period; the first is about resonance (Laplace) and the second about weighing
  Jupiter. B, pointer; row 361 is OPEN and weighing-jupiter shares
  `js/jovianWidgets.js`, so held.

### New groups

- **N1: the-first-rung and the-metallicity-term** (the distance ladder, both on
  NGC 4258: modulus 29.40, 7.59 Mpc). The second adds a term the first lacks;
  they already chain. C.
- **N2: cluster-membership and what-gaia-does-not-see.** The numbers they share
  are the panel's cut constants; the tasks (members by motion; a sample after its
  cuts) differ. C.
- Standard-candles with the-first-rung (distance ladder) was checked and is C.
- The pair radial-velocity and transit-photometry both read the system numbered 209458
  (HD 209458) by two different methods; C.


## The plan for each CONSOLIDATE (groups a, b, c and d)

Every outcome A has the same six answers, then the particulars of the four
retired ids. The batch applies them; this gate changes nothing. All six rest on
the retired-investigation record of Prompt 306 (`{old-id: {to, release}}`, above),
which must exist and carry the id, with its readers, before an id retires. If a
reader cannot carry the id, the group's outcome is B and nothing retires.

1. **Links.** `/#investigation=<old-id>` still opens, on the survivor, with a
   line naming where it went and the release, in English and in Spanish, for the
   class R period (12 months and 2 minor releases deprecated, then 12 months and 1
   minor release read-only), through the retired-investigation record and **never**
   through `js/data/sequenceAliases.js` (sequence ids only). The same record
   resolves saved progress, assignments, course pins and reports, and the batch
   adds a test for each in the compatibility corpus (`tests/compat/`, the pattern of
   `revisions.test.js`): a link, a saved record, an assignment link, a course pin
   and a submission token that name the retired id.
2. **Saved progress.** Answers under the retired id's step ids stay readable and
   are shown as "answered in an earlier version", never marked against a step of
   the survivor, as for a revised step (`CONTRIBUTING_CONTENT.md`). A backup file
   carries them and a restore keeps them. Restart clears them with the rest.
3. **Assignments and course pins.** An assignment link or a course pin that names
   the retired id tells the instructor in words that the lesson moved and offers the
   survivor (a re-pin, a reviewed course upgrade); the issued link is read as it was
   made. The words exist in both languages.
4. **Course items.** Each item is re-pointed to the survivor at a stated depth, or
   withdrawn when the survivor is already an item of the same course (a duplicate
   item is not left). 424 or 425 carries it. The table below states each.
5. **Library entry and adoption page.** The Library entry `investigation:<old-id>`
   stays for the period, marked as moved, generated by `npm run catalog`; the
   sitemap line `/teaching/investigation/<old-id>/` stays (a sitemap line for a
   page that still exists); the service-worker manifest follows the batch.
6. **Instructor documents.** The build writes for each lesson a guide, a key for
   every depth and the Spanish notes (`<id>`, `<id>-key`, `<id>-key-<depth>`,
   `<id>-notes-es`; `INSTRUCTOR_MATERIALS.md`), keyed by lesson id. A search of
   the instructor source tables (`js/data/instructor{Content,Expectations,Flow,
   TimeBands,Labels}.js`, `teachLedger.js`, the answer keys) finds none of the four
   retired ids; the generated documents are in the ciphertext, which was not
   searched. The batch lists the documents named for the retired id, and
   instructors keep the retired id's key and notes for the period. Every file
   under `js/data/investigations/` is in the instructor build's closure, so the
   batch is `instructional`, and **the owner rebuilds the instructor bundle (the
   passphrase is the owner's, and is not handled here).** The change-guide row for
   428 is "Retired lesson `<old-id>` moved into `<survivor>`".

| Group | Retired id | Survivor and what it takes | Course items: re-pointed or withdrawn | Sequence listing |
| --- | --- | --- | --- | --- |
| a | spectra-tell-temperature-and-gravity | a-universe-of-stars takes step 5 `what-gravity-does` and depth steps `the-peak-of-the-a-star`, `samples-across-the-doublet`, `gravity-in-numbers`, `resolved-or-not` as a new depth layer | stellar-astrophysics:167 withdrawn (a-universe-of-stars is item 219 of the same course); upper-level-modules:529 (advanced) re-pointed to a-universe-of-stars at the core steps 30 to 35 and the new depth layer | leaves light-and-stars (13) |
| b | reading-the-hr-diagram | two-clusters-two-ages takes step 3 `distance-puts-it-there` and depth step `the-distance-in-parsecs`; the star D steps need no home | stellar-astrophysics:229 withdrawn (two-clusters-two-ages is item 480; a-universe-of-stars item 219) | leaves light-and-stars (14) |
| c | populations-i-and-ii | two-clusters-two-ages takes steps 2, 4, 5 and depth steps `the-turnoff-of-an-old-population` and `the-distance-moves-too` as depth steps | stellar-astrophysics:491 withdrawn (item 480 of the same course) | leaves light-and-stars (18) |
| d | a-stars-life-in-numbers | lives-of-stars takes depth steps `the-slope-changes` and `the-turnoff-as-a-clock` as a new depth layer | stellar-astrophysics:437 withdrawn (item 427); upper-level-modules:482 (advanced) withdrawn (item 436 of that course) | leaves light-and-stars (15) |

Nothing in the `needs:` lists of any course names a retired id (a search of
`js/data/courses/` finds none for a to d), so no prerequisite chain is broken. A
lesson that needs a survivor keeps that edge.

## Checks run

- `node tools/surface-gate.mjs check` was run on the unchanged record and passes. It accepts
  only surface records (a page, an activity format, a stored format) and its test
  requires every surface of the navigation inventory to be judged, so adding
  investigation rows would change the generated tables of
  `SURFACE_RETIREMENT_GATE.md` and fail that test. The tool was therefore **not
  adapted**: `decide()` was called directly on one record per group, built from the
  mapping above (unique, replacement, the Library and course links counted as
  use, `merge` with a named survivor and one choice removed for a to d and none
  for the rest), and returned CONSOLIDATE (R7) for groups a to d, KEEP (R8b) for
  e to i, j1 and k, and KEEP (R3b) for j2, N1 and N2, as recorded. Those calls are in the
  pull request description, not in the tree.
- Every survivor named (a-universe-of-stars, two-clusters-two-ages, lives-of-stars)
  and every lesson named in a group is a real id in
  `js/data/investigations/manifest.js`; every cited course line is the `id:`
  line of an item naming the lesson it is cited for (the six lines the audits
  cite, and every line above).
- `tests/decisionRegister.test.js` and the documentation index test pass with the
  new rows and the new document.

## Not run

The cost signals (gzip, precache, test-file counts, accessibility rows) were
not measured. No participant, instructor or device result was collected; no
student use is claimed. Prompt 306's record is described from the repository's own
text, not from a roadmap section, which was not available (section 7.2, sections
7.5 to 7.9, section 13 and Appendix C were not read; the repository's own
documents were used instead).

## Questions for the maintainer

1. **Prompt 165's two recommended amendments.** Not adopted. (a) R6 sending a
   partly replaced, unused surface with a justified merge to CONSOLIDATE;
   (b) a seventh cost signal. Neither changes a verdict here. Adopt either?
2. **Who builds the retired-investigation record?** `CONTRIBUTING_CONTENT.md` says
   the gate that retires the first id adds it; D-R4-306-01 item 6 defers it to
   Prompt 428. Recommendation: one batch builds it, with a test for each reader,
   before any A is armed (the first of 381 or 428); the B parts do not wait.
3. **Is "one choice fewer in a sequence's lesson list" the measured gain?** It is
   the only gain the tree can count here and every A has it, which makes it a
   weak test. The alternative is the CI-measured 5 KB. Recommendation: keep both
   and require the CI figure to show no ceiling rise.
4. **Group a.** a-universe-of-stars has 37 core steps and no depth layer. The
   merge grows it. Recommendation: A as decided, with the unique steps as a depth
   layer; or keep spectra-tell-temperature-and-gravity until a giant spectrum exists.
5. **Run conditions** that need amending are listed below.

## Run conditions that need amending

- **381, 382**: the A parts (groups a to d) also wait for the retired-investigation
  record to exist; groups a and b also wait for rows 359 and 382 to close.
- **405**: lists neither 375 nor group k1; apply the pointer only after amendment.
- **396 and 397**: how-many-earths (397) takes a cross-link in group g; 397 does
  not list 375.
- **411, 361, 390**: groups k3 and k4 name their lessons; none lists 375.
- **428**: the record and its readers, if it builds them; the change-guide rows.
- **424, 425**: re-point or withdraw the course items in the table above.
- **426**: its run condition names this gate; this gate assigns it nothing.
