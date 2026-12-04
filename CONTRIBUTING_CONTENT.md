# Contributing content

How an instructor or researcher outside the Gravitas team gets an
investigation, a scenario, a course or a dataset listed in the
[catalog](CATALOG.md). This is the path for content. For code, see
[CONTRIBUTING.md](CONTRIBUTING.md).

What you contribute is a **package**: a directory with a
`gravitas-extension.json` manifest, built with the [SDK](sdk/README.md). A
package is declarative, which means data and text and never script. An
instrument or anything else that runs code is a different path (the SDK's
"Vendoring"), and the catalog never serves it.

## The five steps

1. **Scaffold.** `npm run sdk -- init <investigation-pack|scenario-pack|course-pack|data-pack> <id>`
   writes `extensions/<id>/`. The Studio's composers (`/studio/`,
   `/studio/lesson/`, `/studio/course/`) write the files for you.
2. **Write it, validate and test it.**
   `npm run sdk -- validate extensions/<id>` and `npm run sdk -- test extensions/<id>`.
   Made it in the Composer, the course builder or the Scenario Studio? Do not
   copy the file by hand: `npm run sdk -- init investigation-pack <id> --from
<your-file>.json --author "<name>"` writes the package, manifest and README
   for you (also `course-pack` and `scenario-pack`; sdk/README.md, "Make a
   Package from a pack").
3. **Run the review yourself.** `npm run sdk -- review extensions/<id>`
   runs the checks a maintainer's tooling will run and prints the questions a
   person will answer. A package that fails here is not ready.
4. **Open a pull request** with `extensions/<id>/` and nothing else, and say
   in it where the content came from, who should be credited and how, and
   whether you agree to the terms under "What acceptance means".
5. **A maintainer reviews it,** accepts it by adding it to
   `catalog/curation.json` and running `npm run catalog`, which packs the
   archive and records the review. You are credited under Contributed on
   [/catalog/](catalog/index.html).

## Requirements

**License.**

- Text you wrote (an investigation, a scenario's words, a course's notes) is
  **CC BY 4.0**, the license of Gravitas's own teaching material. A package
  declares it in `licenses`, for every file.
- Data is under a license the catalog accepts: CC BY 4.0, CC0 1.0, MIT, or
  public domain for NASA mission data. Anything else is refused until
  CATALOG.md says why it belongs.
- You hold the rights to everything in the package, or each third-party item
  states the license that lets it be here. Do not include a figure, a table or
  a passage from a textbook or a paper.

**Provenance.**

- A data package pins its raw source by URL, size and SHA-256, cites it, and
  states a scientific check `sdk test` runs against a published value.
- Every other package has a `README.md` with an **Author** line (who wrote it,
  in the words you want printed) and a **Sources** line (what it is based on;
  "original work" is a complete answer).

**No personal data.** No student, class, school or other person is
identifiable. No email address, phone number, identifier or secret appears in
any file, in the README either. The only name is the attribution you chose.

**Languages.** English and Spanish both, in every string, or one language
declared in the package's `locales` and said in its README. A package that
declares both has both in its title. Gravitas never machine-translates a
package.

**Accessibility notes.** Meaning is never carried by color alone; every figure
and table is described in words; the text is plain at the level it states.

**Scientific claims** are checked against the [model page](model/index.html)
and the sources you cite. A claim Gravitas's model does not support is removed
or said to be outside it.

## Adding, moving or removing a step in a shipped lesson

A lesson's Spanish is written keyed by step id (`sid`), in `lesson-text/`:

- `lesson-text/es/<id>.js`: the lesson's Spanish;
- `lesson-text/depth-es/<id>.js`: its deeper steps;
- `lesson-text/sequences/<name>-sequence.js`: the `*_ES` constants of a
  sequence module, whose Spanish sits beside its English.

In each, `steps` is an object with one entry for each step, filed under that
step's sid:

```js
steps: {
  'eight-minutes-of-arc': { title: '...', body: '...' },
}
```

The app does not read these files. `npm run lesson-text` writes the files it
does load (`js/data/investigations/es/<id>.js`, `depth/es/<id>.js` and the
`*_ES` statements of the sequence modules) with each `steps` list in the
English order and a `null` for a step with no Spanish yet. Never edit the
written files by hand: `npm run lesson-text:check` (part of `npm run
generate:check`) fails when one is stale.

- **Insert** a step: add one Spanish entry under the new step's sid, with the
  words and nothing else (no sid inside it, no numbers, no machinery), then run
  `npm run lesson-text`. No other Spanish entry moves and nothing is renumbered.
  Until the entry exists `npm run author:check` fails (`i18n/steps`).
- **Move** a step: change the English, then run `npm run lesson-text`.
- **Remove** a step: delete its entry; `author:check` names an entry whose sid
  the lesson no longer has.

Arrays that carry no sid (options, objectives, hints, rows) still line up by
index with the English, inside the entry. A step id never changes in a
shipped lesson; changing what a step asks is a revision, below.

## Changing a shipped step: reword, revise, insert, remove, retire

Saved work, assignments, course pins and submission tokens name a step by its
id, so an id is a promise that the task is the same. Four edits, and only these:

- **Reword** (same task, same evidence, same answer): edit in place. Nothing
  else changes.
- **Revise** (the task, the expected answer, the evidence or the meaning of a
  saved answer changes): the step gets a **new id**, and the old id is written
  into the lesson's `retired` map with its successor and the release:

  ```js
  retired: {
    'old-id': { to: 'new-id', release: '3.1',
      was: { en: 'What the step asked.', es: 'Lo que preguntaba el paso.' } },
  },
  ```

  `to` is a step the lesson has now (when a successor is itself revised later,
  point every older entry at the final one), or `null` when the step was
  removed. `was` says what it asked in both languages: an answer needs its
  question. A retired id is never reused.

- **Insert, reorder or remove**: allowed (the Spanish follows by sid). A removal
  is a retirement with `to: null`.
- **Merge or retire a whole investigation**: only by the consolidation gate
  (`docs/consolidation-gate.md`), which writes the id into the retired-
  investigation record, `js/data/retiredInvestigations.js`, as
  `{old-id: {to, release}}` (never into `js/data/sequenceAliases.js`, which holds
  sequence ids only), adds its title and Library line to
  `js/data/retiredInvestigationWords.js`, and writes each of its step ids into
  the `retired` map of the lesson it moved into, so that the answers under them
  read as earlier ones. The readers carry it: `npm run registries` writes a
  loader for the old id that loads the lesson it moved into, so the lesson route
  opens that lesson with a line saying so; saved progress, an
  assignment's progress and a backup are re-keyed to it; an assignment link, a
  course pin and a report made under the old id still read, and the instructor
  is told in words that the lesson moved; the Library entry and its teaching
  page stay for the period, marked as moved. `tests/retiredInvestigation.test.js`
  and `e2e/retiredLesson.spec.js` hold a test for each reader.

What a reader does: saved answers under a retired id stay readable and are shown
as "answered in an earlier version", never marked against the new step (lesson
panel, the submission results); an assignment, an
activity format or a course pin that names the retired step offers the successor
(re-pin, reviewed course upgrade). A backup file carries the earlier answers
and a restore keeps them; Restart clears them with the rest.

The same `retired` map sits on a guide of the 3-D lab, the mission lab or the
Observatory (the 3-D lab's report lists the old answer marked with its release;
the other two keep it in the saved record).
Other families: **bench labs** use the store version (`SCHEMA_VERSION`): a
changed built-in setup is a version bump whose `migrate()` step keeps the old
runs and says what it withdrew, as version 3 did; **activities** resolve a
retired id through the lesson's `retired` map.

A step's fingerprint does not cover its prompt: the corpus
(`tests/compat/revisions.test.js`) found no silent misread that a prompt digest
would catch, because a changed meaning is a revision and so a new id.

## A figure drawn from the model

A step can show a picture that is drawn from the numbers the task uses, so it
cannot disagree with what the student measures. Beside the photograph form of
`step.figure` (`src`, `alt`, `caption`, credit), a step may declare
`figure: { from, params, lengthUnit?, withhold? }`, where `from` is `orbit` (the
ellipse with its foci and apsides) or `transit` (two discs and the impact
parameter). `params` are the lesson's own constants (`{a, e}` or `{k, b}`) or a
recorded state with the `scenarioId` it came from; the state is what the
integrator held at one moment (positions and velocities and the G in force for
an orbit; the bodies' positions and radii and the observer's two angles for a
transit). The picture, its text alternative and its caption come from the same
numbers, in English and Spanish, and say what is modelled, what is schematic
and that the drawing is an illustration; do not write them yourself.

`withhold` lists the quantities a step asks the student to find. The words then
name at most one number of the figure (any two fix the rest), but the shape is
still drawn, so choose a figure that does not hand over the answer. `npm run
author:check` rule `ref/figure` names an unknown figure, a missing or out-of-range
parameter, a state with no scenario and a withheld name the figure lacks.
`tests/modelFigures.test.js` compares a figure's numbers with values derived
from the integrator at the bounds in `tests/fixtures/model-figure-tolerances.json`;
a lesson that adopts a figure adds its own case to that test. A lesson that
adopts one also adds `from`, `scenarioId` and `withhold` to `STRUCTURAL` in
`js/data/investigations/i18n.js`, so the Spanish coverage count does not treat
them as words.

## The review checklist

`sdk review` runs the first six and prints the rest. The same function runs in
`npm run catalog` and in CI, so the answer is the same everywhere.

| Check         | Mechanical | What it holds                                                                                                                                  |
| ------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `validate`    | yes        | the SDK's validation, with no errors                                                                                                           |
| `tests`       | yes        | `sdk test` passes                                                                                                                              |
| `licenses`    | yes        | every license is accepted, authored text is CC-BY-4.0, every declared file is covered; the inventory is printed                                |
| `provenance`  | yes        | a data package cites its sources; any other has the README's Author and Sources                                                                |
| `locales`     | yes        | both languages in the title and the content, or one declared                                                                                   |
| `content`     | yes        | no email, phone, national identifier, secret, script or code file; the archive fits the install limits (4 MB packed, 16 MB unpacked, 64 files) |
| claims        | person     | scientific claims checked against the model page and the cited sources                                                                         |
| rights        | person     | the author holds the rights, or each third-party item is covered                                                                               |
| personal      | person     | nobody is identifiable beyond the stated attribution                                                                                           |
| accessibility | person     | the notes above                                                                                                                                |
| Spanish       | person     | read by someone who reads Spanish, or one language declared and accepted                                                                       |
| interest      | person     | the reviewer's conflict of interest, stated                                                                                                    |
| attribution   | person     | the credit is the author's own words and they agree to it being archived                                                                       |
| versioning    | person     | a changed package has a new version; a breaking change a new major                                                                             |

## The acceptance record

The maintainer's acceptance is an entry in `catalog/curation.json`. For a
contributed package `npm run catalog` refuses the entry unless it holds:

- `origin: "contributed"` and `attribution`: the author's own words, in
  English and, if they gave it, Spanish;
- `review.date`, `review.checks`, `review.reviewer`, and `review.interest`
  (`"none"`, or what the interest is);
- `review.confirmed`: the id of every human item above, each answered;
- `history`: an entry for every version listed, `{ version, date, change: { en, es? } }`.

The generator adds `review.mechanical`, the checks the package passed. Nothing
else is written by hand. A pull request that edits only the curation cannot
skip a rule: the same refusal is in `npm run catalog:check`.

## What CI does

On every run, `npm run catalog:check` holds each entry to the repository and
`npm run catalog:review` reviews each archive in `catalog/packages/`. On a
pull request, `catalog:review` is given the base and names the archives the
branch adds, writing the checklist, human items included, to the job summary.
An archive no catalog entry names fails `catalog:check`.

## Versioning and deprecation

- A change to an accepted package is a **new version**, with a `history`
  entry. A change that breaks what names it (an investigation id an
  assignment pins, a data package's columns) is a **new major version** and
  says so in its migrations.
- Assignments pin the package and its version, so an older link says what
  changed (CATALOG.md, "Updates, migrations and old assignments").
- A package may be marked deprecated in its README and the next version's
  `history` for at least one minor version before it is withdrawn, unless it
  must go at once (below).

## Withdrawing a package

An author may ask to withdraw a package at any time, and a maintainer may
withdraw one for a license, privacy or accuracy problem. Withdrawing:

1. moves its entry from `extensions` to `withdrawn` in `catalog/curation.json`
   with `id`, `version`, `type`, `title`, `origin`, `attribution`, the
   `history`, and `withdrawn: { date, reason: { en, es? } }`;
2. deletes `extensions/<id>/`;
3. runs `npm run catalog`, which keeps a tombstone entry, removes the archive,
   and bumps nothing else.

Nobody can install a withdrawn package. A reader who already installed it
sees it on /catalog/ with the date and the reason, keeps a copy that works,
and can remove it; it will not be updated. A reader who never installed it
does not see it. The history stays in the repository and in the archives it
was already part of (below).

## What acceptance means

- Your package is listed in the catalog with a **Contributed** badge, the
  attribution you gave, the review date and its history.
- It is served from this site, under the license you declared.
- It enters the **Zenodo archive** with the release that follows, so it is
  cited and preserved with Gravitas. An archived release is permanent:
  withdrawing a package removes it from the site and the catalog, not from a
  version already archived. Say no in the pull request if you do not agree.
- Accepting it implies no endorsement of its conclusions beyond what the
  review checked. It may be corrected, or withdrawn, when the model changes.

[OWNER_ACTIONS.md](OWNER_ACTIONS.md) has the maintainers' side: who may
accept, how long review takes, conflicts of interest and attribution.

<!-- Listed in DOCUMENTS.md. -->
