# Translation freshness and the glossary (Prompt 156)

Parity of the two languages is complete and its quality is not reviewed: the
Spanish is a draft, and `docs/evidence-status.md` records that no fluent reader
has read it. What engineering can do before the content grows is find a
translation whose English has moved, hold the labels to one set of words, and say
which surfaces are English only on purpose. Nothing here translates anything and
nothing here changes an English string.

## One freshness mechanism per content type

A translation is stale when the English it was written against is not the English
that stands beside it. Every content type has exactly one way to know.

| Content type | Where | The mechanism |
|---|---|---|
| Pack texts (investigation, course, activity packs, the SDK's examples) | `{en, es, esOf}` in the file | `esOf`, the digest of the English the Spanish was written from. Already in the formats (`js/course/review.js` `translationState`, `js/composer/compile.js` `digest`); the tool only reports it. A `/1` course pack has no such field (its schema has none); migrating it to `/2` adds it |
| Message catalogs | `js/i18n/*.js`, five or more fragments per locale | the ledger, keyed by message id |
| Lesson shadows | `lesson-text/es/<id>.js` (keyed by step id), written to `js/data/investigations/es/<id>.js` by `npm run lesson-text` | the ledger, keyed by lesson id and the path to the string (a step by its sid, other arrays by index) |
| Deeper-step shadows | `lesson-text/depth-es/<id>.js`, written to `js/data/investigations/depth/es/<id>.js` | the same |
| Instructor prose and expectations | `js/data/instructorContent.es.js`, `instructorExpectations.es.js` | the same; empty in Spanish today |
| Lesson cards' summaries, the "what am I looking at" explainers, the distribution kit's words, the instructor guides' labels, the SDK example's strings | one twin table each | the same, keyed by table and path |
| Document pages | an English span with a Spanish span beside it | the ledger, keyed by the digest of the Spanish, so an insertion elsewhere on a page moves nothing |
| A document that exists twice (`DATA_PROTECTION.md`, `.es.md`) | the two files | the ledger, whole file |
| Computed lesson messages | `lessonFn.*` ids | none needed: the id is a slug of the English, so a reworded sentence has a new id and loses its translation by construction (`js/i18n/lesson.js`) |

The ledger is `tools/i18n-freshness/<source>.json`, one file per source, and it
uses the pack formats' digest function. A row reads

```text
<English digest>:<translation digest>[@date]
```

The English digest is the English the translation stood against when it was last
written or confirmed. The translation digest says which translation that was.
They are in `tools/` and not in the catalogs on purpose: the catalogs and the
lesson shadows are inputs of the instructor bundle's source digest, so a field
added to them is a rebuild by the owner, and the ledger is a tool's output
rather than something to edit by hand.

The first ledger took every translation then present as written against its
English (the `baseline` in each file). That records no review, and it is the only
time the ledger was written without a person changing a translation. Git does
remember what the catalogs' English was: `node tools/i18n-history.mjs` walks the
history of `js/i18n` and lists the entries whose English last changed after their
Spanish did. It is a triage list for a reader, indicative (a later English change
may be a typo), and it never fails.

### What the tool does

`npm run i18n:check` runs the freshness check beside the id audit. It prints, per
source, how many entries are fresh, stale inside the grace period, stale past it,
new, and removed.

- **English changed, translation did not**: stale. `node tools/i18n-freshness.mjs
  --write` records the day it was first seen (`@date`) and leaves both digests
  alone. Writing cannot clear a stale entry.
- **Translation changed**: the translator has read the new English, so `--write`
  stamps the entry against it.
- **English changed and the meaning did not** (punctuation, a typo, a markup
  fix): `node tools/i18n-freshness.mjs --write --confirm 'catalog:es/lib.*'`
  re-stamps the English digest for the keys named (`source/key`, a trailing `*`
  for a prefix). It is a diff in the ledger that a reviewer reads.
- **A new or removed entry** reaches the ledger by `--write` in the same change.

### What gates and what only reports

Required CI runs `npm run i18n:check`. It fails only on what a change itself
causes and can fix, and never on age:

| State | `npm run i18n:check` (required CI) | `npm run i18n:freshness` | `npm run i18n:freshness -- --fail-on-age` |
|---|---|---|---|
| Stale and not recorded (the change moved English under an unchanged translation and the ledger was not written) | fails | fails | fails |
| New, removed or retranslated entry the ledger does not hold; any ledger that is not what `--write` would leave | fails | fails | fails |
| Stale and recorded (`@date` in the ledger), inside the 14-day grace period | reports | reports | reports |
| Stale and recorded, older than the 14-day grace period (`GRACE_DAYS`, `tools/i18n-ledger.mjs`) | reports | reports | **fails** |
| A label that disagrees with the glossary beyond the `known` list; a page with no Spanish and no declaration; a stale pack text; a pack Spanish text with no `esOf` | fails | fails | fails |
| Terminology and accent lists | reports | reports | reports |

The first row needs no history: `--write` is what records a stale entry and its
date, so "stale and not recorded" is a state only a change can create, and CI can
see it without git (a shallow checkout is enough). An entry that was fresh in the
base and is stale in a change is exactly that state until the change runs
`--write`, so the check fails on what the pull request introduced and on nothing
that was already recorded. Age is a function of the calendar: a commit that was
green must not turn red with no change in it, so required CI never fails on it.

The age rule is `npm run i18n:freshness -- --fail-on-age`. It is the registry
entry `i18n-age` in `tools/checks.mjs`, gate-only (`ci: null`), so the full
`npm run release:check` runs it and required CI does not;
`tests/releaseGate.test.js` fails if a gate-only entry appears in `ci.yml`, and
`tests/i18nFreshness.test.js` checks that `ci.yml` has neither the flag nor the
script. Whether required CI should ever fail on age is a decision for Carl
(D-R10-34); it is not wired.

Acceptance for a pull request that touches English text: `npm run i18n:check`
passes, and every entry the change made stale is either translated or recorded
with `--write` and listed in the pull request with the day its grace period ends.

### Inserting a lesson step

The app matches a lesson's Spanish to its English by index, which is the
smallest form to ship, so the text a person edits is keyed by step id instead
(`lesson-text/`, see CONTRIBUTING_CONTENT.md) and `npm run lesson-text` writes
the index-aligned files the app loads. An insert, a move or a removal in the
English moves no other Spanish: an insert needs one Spanish step under the new
sid and a run of the generator. `npm run author:check` fails until the step is
there and fails on a Spanish step whose sid the lesson no longer has, and
`npm run lesson-text:check` fails on a written file that is out of date. A
ledger row names a step by its sid (`steps[<sid>].title`), so an insert adds a
row for the new step and does not turn the rows after it stale. Arrays with no
sid (options, hints, rows) still line up by index.

## The glossary: identifiers and labels

`tools/glossary.mjs` is the table. It writes the glossary page (the eight nouns,
the retired words) and, since Prompt 156, holds `LABELS`: navigation, Library
labels, instrument names, quantity names and unit names, each with its English
and its Spanish. `tools/i18n-labels.mjs` holds the catalogs to it, and the check
fails when:

- an id the table names does not carry the table's English and Spanish exactly;
- any other catalog entry whose English is exactly a table label carries a
  different Spanish (a necessary synonym is listed in `allow`);
- a label's English changed and the glossary did not follow.

Divergences that exist today are recorded on the label as `known`, with the id
and the text it carries. They are `js/i18n` edits, which this work does not make.
The list is a ratchet: a fixed entry has to be removed from it and a new
divergence fails. Two are recorded: the 3-D lab's scalar `Speed` column reads
`Velocidad` where speed is `rapidez`, and one `Inclination` label lacks its
accent mark.

Prose is not checked. `tools/glossary.mjs` `TERMINOLOGY` lists forms the
Spanish uses beside the preferred one (`laboratorio 3-D` and `laboratorio 3D`,
`Sistema Solar` and `sistema solar`), and `npm run i18n:check` prints how often
each occurs. So does a list of words spelled both with and without an accent
mark. Both are for a reader and neither fails. Scientific symbols and necessary
synonyms are allowed.

## Surfaces that are English only by decision

`tools/i18n-surfaces.json` is the list. The check holds the pages to it: every
page (a directory's `index.html`, and the front door) carries Spanish (a
`gs-en` span with a `gs-es` span after it, or message ids) or is declared; a page
declared English only carries none; every declaration names a path that exists, a
reason and where it was decided.

Declared today: the sandboxed compute frame; the general instructor documents
(adopter's guide, curriculum map, change guide, the observatory, 3-D and mission guides, the
activity guides and worksheets); the printed user manual; the SDK documentation;
the repository's Markdown documents (except a `.es.md` twin); and the messages
the validation groups compute. The model and validation pages are not declared:
they carry their Spanish in pairs and the pair check applies. Since Prompt 282
every page that carries its Spanish also reads the stored language choice as it
opens (the instructor portal, the evidence kit, the model, the validation page
and the glossary did not), and `tools/interaction-contract.json` records which
pages the walks run in Spanish: all but the preserved original-version page.

To declare a new one, add an entry to `tools/i18n-surfaces.json` with its `id`,
`kind` (`page`, `document` or `code`), `path`, `reason` and `decided` (the
document or register row where the decision is written), and add a decision row
if it is a decision. A new page with no Spanish and no declaration fails
`npm run i18n:check`, which is the point.

## The numbers

Spanish shows the decimal comma and, from five digits, a narrow no-break space
between thousands; `js/format.js` follows the page's `lang` when a caller names
no locale (NUMBER_TYPOGRAPHY.md, register row D-R10-282-01). The science terms
of the later investigations are in `LABELS` with kind `science`, and the
translations of the glossary page and the label check cover them. The generated Spanish
notes' sources (`js/instructorNotes.js`, `js/instructorLocale.js`,
the catalogs) are inputs of the `instructors` node of the generate graph, so a
change to one makes the notes owed at the next instructor build.

## New vocabulary

A change that adds a term adds both languages at once, from the glossary's entry
if the term has one, and adds the term to `LABELS` if it is a label. Nothing is
machine-translated. A Spanish string that the author cannot write is left absent
(the audit lists it as not yet translated), never copied from the English and
never invented.

## What is not covered

- **Flow table.** `js/data/instructorFlow.es.js` is empty and is keyed by step id
  rather than by index; it is not read until it holds something.
- **Unit names in `js/units/registry.js`** (`es: 'año'`) are held by their own
  tests, not by `LABELS`; `tests/localization2.test.js` holds that every Spanish
  symbol is read back when typed.
- **Fluency.** A digest says the Spanish was written against this English. It
  does not say the Spanish is good.
- **Edits to `js/i18n` or the lesson shadows.** Fixing a recorded divergence, a
  missing accent mark or a stale entry is a change to a bundle source, and the
  owner rebuilds the instructor bundle afterwards.

<!-- Listed in DOCUMENTS.md. -->
