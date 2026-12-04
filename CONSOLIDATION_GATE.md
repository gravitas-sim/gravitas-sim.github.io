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
