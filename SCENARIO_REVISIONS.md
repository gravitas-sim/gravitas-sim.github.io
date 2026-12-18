# Scenario revisions: what an old link means after a correction

A world link, a lesson's setup, a captured world and an imported file each name
a scenario. When a scenario is corrected, the correction can change the preset
row, the declared geometry or the generator, and a corrected generator changes
the draws, so no setting recorded in a link can keep an old world. This file is
the one rule for which revision of a scenario a payload means, to this build and
to an older one. The rule is proven on a fixture the tests register; the
registered corrections are listed under "Registered corrections" below.

Tests: `tests/scenarioRevisions.test.js` (the rule, on a fixture, and the
byte-identity of every shipped link), `tests/scenarioRevisionsFiles.test.js`
(the three file formats), `tests/scenarioRevisionsSource.test.js` (the producer
table's closure) and `tests/compat/scenarioRevisions.test.js` (the 2.0.0 and 3.0
readers). The producer table is `tests/fixtures/scenarioLinkProducers.json`; the
table below is the same rows.

## The registry

`SCENARIO_REVISIONS` in `js/shareState.js`, beside the codec that reads it (the
codec imports `js/scenarios.js`, so the table cannot import the codec; the codec
is on the start route already, so no module is added to any route, and
`js/scenarios.js` stays at its line ceiling). A tool or a test registers a
fixture by assigning an entry; shipped code never does. One entry per corrected
id:

```js
'some-id': { revision: 2, earlier: { 1: 'retained' }, rows: { 1: { /* its old preset row */ } } }
'some-id': { revision: 3, earlier: { 1: { migrated: { en: '...', es: '...' } }, 2: 'retained' } }
```

- An id that is not in the registry has revision 1 only.
- `revision` is the current one (2 or more). Every earlier revision is listed,
  as `retained` or as `migrated` with a one-sentence reason in both languages.
- A `retained` revision keeps its preset row (`rows[revision]` in the entry,
  otherwise the table's row, which `applyPreset` takes as its fourth argument)
  and, where the correction moved its declaration, that declaration
  (`geometry[revision]`, read by `geometryFor` and handed to the build as
  `ctx.geometryFor`, since `js/world/build.js` may not import the codec),
  its `ENGINE_GEOMETRY` entry and its builder step. The build is handed the
  revision (`ctx.revision`, absent meaning the latest), and each corrected site in
  `js/world/build.js` gates on it. The world builds the row, geometry and
  generator of the revision it is asked for.
- A revision is **retained** when the correction is confined to that scenario's
  own row, geometry entry and builder step. It is **migrated** when keeping the
  old revision would need a branch inside a generator other scenarios share, or a
  second copy of a generator longer than 40 lines. The 40 is a proposal; the
  register row of the first correction that registers an id gives the count
  it measured: `binary-star-system` (D-R4-463-04) copied no generator lines,
  so it is retained.
- A migrated revision opens the corrected world under a notice, in words: "This
  link was made for an earlier version of this scenario. It now opens the
  corrected one: <reason>." The notice is announced and stays until dismissed.
  No silent rebuild, in either direction. Migrate with the notice, not refuse, is
  the maintainer's decision of 2026-11-12; each correction lists its migrated
  ids for him.

## The wire form and the one writer rule

World share link **version 3** carries a required integer `r`, the revision, 2 or
more. The highest version read is 3; the version written is chosen per payload by
one function (`linkVersionOf` in `js/shareState.js`; `withRevision` stamps a payload): 3 with `r` for a registry id
at revision 2 or more, otherwise exactly what that producer writes today (prefix
2 for the dialog, the figure builder, the Studio, the course and the generated
pages' demos; prefix 1 for the build tools' raw links, whose payload says `v: 1`).
A link for an id at revision 1, for scenario `None`, and for every one of the 61
shipped ids is therefore byte-identical to the base.

An older build refuses a version 3 fragment with its existing "This link was
made by a newer version of Gravitas" message. It never rebuilds another world
silently. `r` is a payload key, not link extras and not `d`: extras are read by
a build that ignores what it does not know, which is the silent misreading this
exists to prevent.

## Producers: one committed table, closed by a source test

Every call under `js/` and `tools/` of `encodePayload`, of `encodeTagged` with
the world tag, of `buildPayload`, `captureShareState`, `payloadFromSetup` and
`compileScenarioPack`, and every raw `1r` writer, is a row of
`tests/fixtures/scenarioLinkProducers.json` or the test fails. A row names the
file, the calls it holds (the test counts them), the origin of what is encoded
and the version rule. The table, not this list, is the authority.

| Site | Origin of what it encodes | Version rule |
|---|---|---|
| The share dialog (`js/share.js`) | capture of the live world | the world's revision: 3 with `r` at revision 2 or more, else prefix 2 |
| The lesson's help link (`js/investigations.js`) | setup | `payloadFromSetup` stamps the current revision; else prefix 2 |
| The lesson's step setup (`js/investigations.js`, not encoded) | setup, or declaration when the compiler stated a revision | read, not written |
| The lesson's entry capture (`js/lessonScene.js`), exit restore and exploration copy | capture, kept in memory | the world's revision; never written to storage |
| The report's links (`js/investigations/finish.js`) | setup | as the help link |
| The lesson's runs (`js/lesson/runs.js`) | capture (kept in memory) and setup | as above |
| The course's scenario item (`js/course/links.js`) | declaration: the item's `revision`, 1 if none | 3 with `r` when the item states 2 or more, else prefix 2 |
| The Library's scenario cards (`tools/build-library.mjs`) | setup (the current revision), no browser | the registry's revision: prefix 3 with `r`, else prefix 1 as today |
| The teaching pages' embeds (`tools/build-adoption-pages.mjs`) | setup | as the cards |
| The teaching demos (`tools/build-teaching-demos.mjs`) | setup | as the share dialog |
| The figure builder (`js/figureBuilder.js`), a pasted link | link, decoded and re-encoded: keeps the revision it carried | the carried revision |
| The figure builder, a scenario chosen on the page | setup (the current revision) | as the share dialog |
| The Scenario Studio (`js/studioPage.js`) | declaration: the pack's `scenarioRevision`, 1 if none | 3 with `r` for 2 or more |
| The Orbital System Builder (`js/systemBuilder.js`) | scenario `None`: no revision | prefix 2, bytes unchanged |
| The pack world (`js/scenarioPackWorld.js`) | declaration; builds, writes no link | read, not written |
| The experiment bench (`js/experiments/bench.js`) | capture, stored in an experiment record | the world's revision, and form (i) below |
| The maneuver planner's undo (`js/maneuverPlanner.js`) | capture, kept in memory | the world's revision |
| The timeline's held moment (`js/timeline.js`) | capture, kept in memory | the world's revision |
| The world (`js/world.js`) | `captureShareState`, the one capture, and the saved world's own call of it (without bodies) | stamps the world's revision |
| The codec (`js/shareState.js`) | the writer (`encodePayload`) and the reader | the one function above |

## The reader, by origin and never by `v`

Four origins. The caller states the origin: `decodePayload` marks what it
returns as a link; `payloadFromSetup` (now in `js/shareState.js`, where the
codec is) marks a build's own setup `setup` and a compiled declaration `link`;
`applyShareState(payload, origin)` takes it as an argument (passed through
`applySharePayload` in `js/share.js`), and a payload with no mark and no
argument is read as text. A capture is read by the same rule as text (`r` at
version 3, else 1), so an unmarked capture is read correctly by default. Stored
text can supply a revision but never the origin `setup`: a payload marked as text
stays text when asked to be read as a setup.

- **link**: a payload decoded from text (an address, a pasted link, a link kept
  in a report, a pack or My work) means the revision it carries: `r` at version
  3; revision 1 at version 1 or 2, which is right only because the table leaves
  no producer writing an unrevisioned link for a corrected id. An `r` above the
  registry's revision is refused as a newer link.
- **setup**: a declarative setup the running build itself ships (a built-in
  lesson step's `setup`, a card, a demo, an experiment's definition) means the
  current revision.
- **capture**: a payload made from a world already loaded means the revision of
  the world it was made from. `buildPayload` stamps it (3 with `r` at revision 2
  or more), and the stamp survives a JSON clone, storage, export and import. A
  stored or imported record with no stamp was made before any correction and
  means revision 1. A capture is never read against the current row.
- **imported declaration**: a scenario named by a file from outside the build (an
  imported or remixed investigation's `setup`, a scenario pack, an imported
  course pack's scenario item) is stored text, like a link: it means the revision
  it states, and revision 1 if it states none. Passing through the compiler does
  not make it a setup: the compiler sets `setup.revision` explicitly (1 if the
  file stated none) and `applySetup` reads that as the origin. A built-in lesson
  never carries `revision` in a setup (a test holds every lesson to it).

Keys the three formats gain, written only for a registry id at revision 2 or
more, so a file for an uncorrected id keeps its bytes:

| Format | Key | An older reader |
|---|---|---|
| gravitas.scenario-pack | `scenarioRevision` | refuses it: "is not a scenario-pack field" |
| gravitas.investigation-pack (a step's `setup`) | `revision` | refuses it: the setup validator knows four keys |
| gravitas.course-pack (builder form), a scenario item | `revision` | refuses it: an item field it does not know |

The three refusals are run against the 2.0.0 and 3.0 readers in
`tests/compat/scenarioRevisions.test.js`. A format whose old reader would have
ignored the key would use form (ii) below; none does.

The resolver (`resolveRevision` in `js/shareState.js`) turns an origin and a
payload into the revision to build and, for a migrated earlier revision, the
notice. `initialize_simulation` takes the revision; a plain rebuild (a new
scenario, Refresh) builds the current one, and a rebuild with the same seed
(Reset) keeps the world's. The world remembers its revision beside
`current_scenario_name` (`current_scenario_revision`, `js/appState.js`), so a link
made from a revision 1 world is written as version 2 and means revision 1.

## Records that enclose a capture: the form chosen for each

An inner stamp or an inner version 3 is neither form: the 3.0 experiment store
and manifest import check the outer version only and apply the inner payload
unread. For each record kind that encloses a capture, one form:

- **(i) old-reader-safe**: the capture of a world at revision 2 or more is written
  so that the 3.0 (and 2.0.0) reader rebuilds the same settings and bodies: the
  capture is always **full** (the bodies travel, so no generator reruns) and `d`
  holds **every setting**, not the difference from a row. The old reader's row
  plus `d` is then the world's settings whichever row it holds, and the current
  reader's row plus `d` is the same. It is proven by running that reader in
  `tests/compat`.
- **(ii) refused**: the enclosing record's own version is raised, only for a
  record that holds such a capture, so the old reader's "from a newer version"
  refusal fires; a record of a revision 1 world keeps its bytes. A raised version
  is a possible major-version boundary (RELEASING.md), named in the
  handoff.

| Record | Holds | Form |
|---|---|---|
| Experiment store record (`localStorage`, store v3: `initialState`, a run's `setup`) | a capture, persisted | **(i)**; no version raised |
| Experiment manifest (`gravitas.experiment`/1: `initialState`) | a capture, in a file | **(i)**; no version raised |
| The lesson's entry capture and exit restore | a capture, memory only | none needed: never written; the stamp is kept for the restore |
| The bench's saved world, the timeline's held moment, the maneuver planner's undo | captures, memory only | none needed |
| A My work record (`gravitas.made`) | a link (text), not a capture | none needed: an older build opens the record and refuses the link (version 3) in words |
| A link kept in a report, a pack or a course | a link (text) | the link's own refusal |

Form (i) is chosen over (ii) because it needs no raised version and costs bytes
only for a capture of a corrected world, which no shipped scenario is. It
applies to every capture asked for with `forExperiment` (all of the records
above and the memory captures alike, so one rule). If a later scenario's
settings cannot be written out as `d` (none today), that record kind moves to
form (ii) by its own register row. No record's version is raised by this change.

## Retained or migrated, and what each correction proves

Per corrected id (each correction applies these; the registry's own tests prove
them on a test-only id):

- **Retained**: committed v3.0 seeded links (one of version 1, one of version 2)
  rebuild the v3.0 digest of `e2e/worldConstruction.spec.js`.
- **Migrated**: the same links open the current digest and show the notice.
- **Both**: a new link round-trips `r`, and the 2.0.0 and 3.0 readers of
  `tests/compat` refuse it in words.

## The settings as built: preset drift

A revision is generation drift: the draws and the placement. The preset row has a
drift of its own: a link records `d`, the difference from the scenario's row *as
it was when the link was made*, and applies it over whatever the row is when the
link is opened, so a correction to a row value the link did not record (or a key
the correction adds to the row) changes what an old link rebuilds. A link made
before this section is read as it always was (a delta over the row of the
revision it names), and so can still drift; that is the fallback, tested in
`tests/worldShareLink.test.js`.

A link from the share dialog now also carries **`k`**, the physics settings as the
world was built (`pinnedSettings` in `js/shareState.js`): every setting the A/B
bench counts as a variable (`isVariableKey`), every key the scenario's row sets,
and nothing of the reader's own screen or device (`quality_tier`, `target_fps`,
`adaptive_detail`, `chart_update_hz`, and the view preferences `body_labels`,
`follow_mode` and the placement snaps unless the row sets them), each exactly as
the world holds it (not rounded: a rounded 1/30 would change the world in the
thirteenth digit). `d` stays what the author changed, so `d` is byte-for-byte
what it was; `k` holds no key `d` holds.

**Why `k` and not more in `d`.** The first plan was to record these in `d`: an
older reader applies `d` over its row, so it needs no new key. Measured against
this contract that is wrong for a migrated revision: the corrected world opens
under the notice, and a `d` that pins the old row's settings would force them onto
the corrected generator (a hybrid the notice does not describe: the Black Hole
Billiards correction, for one, adds `bh_behavior` and `max_timestep` to its row).
Apart from `d`, the reader can leave the settings as built out for a migrated
revision and still apply the author's own changes. An older build ignores `k`
(like any key it does not know), so it is not a new version and not a field an
older build misreads: it rebuilds what it rebuilt before. The reader's rule, in
`applyShareState`:

| The revision the link means | Applied over the scenario's row |
|---|---|
| the current one, or an earlier one that is retained | `k`, then `d` |
| an earlier one that is migrated (the notice is shown) | `d` only |
| a link with no `k` (made before this) | `d` only, as before |

The length it costs, measured on the 61 scenarios' seeded links (one sample each,
Node 24 zlib on the machine that ran it; CI's deflate may differ by a few
characters), is in the register row D-R4-479-01: 68 to 129 characters before and
1,121 to 1,352 after, well under `COMFORTABLE_URL_LENGTH` (8,000, unchanged).

## What a link carries, and what a saved world names

The share dialog says what the link in front of it carries, written from the
payload (`carriedLines` in `js/worldShare.js`, both languages): the scenario and
its revision (and, for a world at an earlier revision, that the link still opens
that one and that Pinned sends the objects themselves); the seed, or the objects
with position, velocity and mass to 12 digits; the settings as built, written in
full, and how many changed since; the view; the clock and the pause when they are
there; the frame; the observing choices and the measurement tools when set. It
says in the same place what is not carried: trails, history, the selected object,
open panels, measurement tools (unless an experiment link names them) and Undo.

- **Include the time** puts the clock in `x.clock` (link extras version 1, which
  already carried it for the bench). Only a link that carries the bodies can say
  what time they are at, so a starting setup never has it and the box says so.
  The clock rides under a key an older build reads (2.0.0 reads `x.clock` too).
- **Pinned** is the full kind with `k`, the clock and `p: 1`: the objects where
  they stand, every physics setting, opening paused at that moment. Nothing is
  regenerated, so no later correction to the scenario, retained or migrated,
  can change it.
- **The frames.** A link carries the world, barycenter and object frames, as it
  always did. The pair and rotating frames (Frames and following,
  `SANDBOX_INSTRUMENTS.md`) are written as the world frame, which every build
  opens. They are carried only when link extras version 2 defines them: a frame
  mode an older build does not know cannot be ignored (it would reopen in the
  wrong frame), so it is a new version of `x`, with its own register row and
  schema, and none is defined here. The dialog says so while a pair or rotating
  frame is on.
- **An empty world.** A world with no bodies (after Clear All Bodies, which now
  marks the world touched, as deleting a body does) is a full world of none:
  `b: []`. 2.0.0 and 3.0 read an empty list as a seeded link and build the
  scenario, as they always did for this world; this build opens it empty.
- **Past 8,000 characters** the dialog already says the link may be broken by mail
  and course tools; it now also says the file carries the same world with no
  length limit, and for the worlds too large for any link (the inflated payload
  past 64,000 bytes) it is the only way out.

### The saved world

`gravitas_simulation_save` keeps `settings`, `view` and `objects`, which every
build has read since saving began, so an older build opens a new save as it always
did. It gains one key, `world`: the world share link's own payload without its
bodies (`v`, `s` the scenario by id, `seed`, `r` at revision 2 or more, `d`, `k`,
`a`, `p` and `x` with the clock and the frame), made by the one capture
(`captureShareState({identityOnly: true})`). Its version is that payload's own
(`v` 2 or 3, by `linkVersionOf`), so the saved world adds no format and no version
number: the envelope is the world share link's, in a place that outlives a page.
Opening a save gives the world its scenario, seed, revision, clock and frame
back, so a link made from it is about the scenario it came from. A save with no
`world` (made before) opens as it did and says its scenario, seed and clock were
not recorded. A `world` with a version above 3, or a revision above the
registry's, is refused whole before anything changes, in words with a way out: the
file is unchanged, and the newer version can share it or save it. Save to file and
Open a saved file (in the share dialog) write and read the same record as a
download; nothing leaves the browser except by that press.

## FORMATS.md row

World share link (with a scenario revision), version 3: fields `v` (link prefix
3) and `r`; reads version 1 and 2 as they are; written only for an id at revision
2 or more; an older build refuses it, in words ("newer version"). Schema
`sdk/schemas/world-link-3.schema.json`. `tools/formats.mjs` is the source and
`node tools/formats.mjs --write` writes FORMATS.md; the row lands in the commit
that adds the constant it names.

## Registered corrections

| Id | Revision | Earlier | What changed | Register |
|---|---|---|---|---|
| `binary-star-system` | 2 | 1 retained (`rows[1]`, `geometry[1]`) | Planets, giants and asteroids start past Holman and Wiegert's critical distance (2.43 separations); only the stars pull; zoom 1.5 to 0.55 | D-R4-463-04 |
| `lagrange-point-lab` | 2 | 1 retained (`rows[1]`) | RK4 instead of Velocity Verlet at the same step, so the tracer's Jacobi constant holds to 1e-6; tracer 1e-12 of the pair's mass instead of 1e-9; the tracer's start is unchanged | D-R4-463-06 |
| `rogue-encounter` | 2 | 1 retained (`rows[1]`, `geometry[1]`) | 40 asteroids over 350 to 600 units instead of 80 over 350 to 450, so nothing starts overlapping under either review seed | D-R4-463-12 |
| `slingshot` | 2 | 1 retained (`rows[1]`, `geometry[1]`) | The pair keeps orbiting (`orbit_decay_rate` 0 instead of the default 0.005, which merged it by about t = 80); planets on circular orbits about it from 80 to 320 units, giants from 380 units 60 apart, asteroids beyond, instead of the random layout | D-R4-463-16 |
| `solar-system` | 2 | 1 retained (`rows[1]`; the comet start gates on `ctx.revision`) | The famous comets start on the ellipse of their table period with their table perihelion (Halley a year short of perihelion), at perihelion directions spaced evenly; ISON and Lovejoy kept 0.2 AU out; `max_timestep` 0.05 | D-R4-462-04 |
| `neutron-star-collision` | 2 | 1 retained (`geometry[1]`, and the mass step in `js/world/build.js` behind `ctx.revision === 1`) | 1.4 solar masses a star instead of 1,400 (the row's mass was multiplied twice); the pair starts 100 units apart at 0.75 units a time unit each, a bound orbit with periapsis 2.7 units inside contact (6 units), instead of 15 (unbound) | D-R4-465-03 |
| `white-dwarf-binary` | 2 | 1 retained (`geometry[1]`) | The pair starts at 1 relative speed instead of 40 (escape speed near 5, so it left at once): bound for every drawn mass, periapsis inside contact, merging on its first pass | D-R4-465-04 |
| `coma-cluster` | 2 | 1 retained (`geometry[1]`) | No two members start within 300 units of each other (two drawn radii of 150), so none starts in contact; revision 1 drew three or four such pairs under the two review seeds; the draws are the same | D-R4-466-10 |
| `alien-dyson-swarm-collapse` | 2 | 1 retained (`rows[1]`) | 150 satellites of 0.001 solar masses from the micro-star generator about a 2,000 solar mass hole (the planets, gas giants and asteroids are gone, so the small-body scenario count drops from 31 to 30), none overlapping, all bound, about half falling in within 100 time units; revision 1 had 100 stars, 15 planets, 2 giants and 10 asteroids about a 1 solar mass hole with 150 pairs overlapping | D-R4-466-12 |
| `stellar-nursery` | 2 | 1 retained (`geometry[1]`, an empty `place`) | Every body that starts in contact with another is moved out of it (`separate-overlaps`, 10 units clear), changing no speed and drawing nothing more; revision 1 started 94 pairs overlapping under the review seeds | D-R4-466-13 |
| `supermassive-bh` | 2 | 1 retained (`geometry[1]`, an empty `place`) | Every body that starts in contact with another is moved out of it (`separate-overlaps`, 10 units clear), changing no speed and drawing nothing more; revision 1 started 3 and 4 pairs overlapping under the two review seeds | D-R4-482-03 |
| `stellar-graveyard` | 2 | 1 retained (`geometry[1]`, an empty `place`) | As the Supermassive Core: revision 1 started 14 and 6 pairs overlapping | D-R4-482-03 |
| `micro-bh-swarm` | 2 | 1 retained (`geometry[1]`, an empty `place`) | As the Supermassive Core: revision 1 started 10 and 22 pairs overlapping | D-R4-482-03 |
| `compact-object-zoo` | 2 | 1 retained (`rows[1]`, `geometry[1]`) | As the Supermassive Core (2 pairs under one seed), and the three holes are pinned at 6, 12 and 24 solar masses on every load; revision 1 drew all three at the default 10 | D-R4-482-03 |
| `hungry-hungry-holes` | 2 | 1 retained (`rows[1]`: the row without `bh_layout`) | `bh_layout: 'square-corners'`: the four holes at the corners of a square 600 units across, the 50 stars in a cluster at its centre, nothing in contact; revision 1 drew the holes at random with 13 and 24 pairs overlapping under the review seeds | D-R4-482-04 |
| `supernova-remnant` | 2 | 1 retained (`rows[1]`: the row without `bh_layout`) | `bh_layout: 'expanding-shell'`: the 207 planets, giants and asteroids on an annulus 60 to 240 units about the neutron star, each moving straight out at a speed in proportion to its distance (50 at 180 units), nothing in contact; revision 1 drew them at random at circular speed (half moved outward; 7 and 12 pairs overlapping) | D-R4-482-04 |
| `black-hole-billiards` | 2 | 1 retained (`rows[1]`: the row without `bh_behavior` and `max_timestep`) | The three small holes move (`bh_behavior: 'Orbiting'`) and the step is bounded at 0.05 (324 steps an orbit of the innermost small hole at the page's step, 162 before); they perturb one another and merge into the heavy hole one by one within about 37 s of play; revision 1's Static holes never moved | D-R4-482-05 |
| `intermediate-mass-bh` | 2 | 1 retained (`rows[1]`, `geometry[1]`, an empty `place`) | 90 stars replace the 30 planets and 60 asteroids (the 5 gas giants, 2 neutron stars and 8 white dwarfs stay), and every body that starts in contact is moved out of it (6, 14 and 11 pairs under the review seeds and seed 1); the hole holds about 70% of the mass instead of 97.7% | D-R4-482-07 |
| `sagittarius-a` | 2 | 1 retained (`rows[1]`, `geometry[1]`, an empty `place`) | 20 stars, so the S-star names land; S2 on the orbit of Gillessen et al. (2017: a = 0.1255 arcsec at 8.32 kpc, e = 0.8839, P = 16.00 years) with its distances scaled by 0.098, (4000 / 4.28e6) ** (1/3), so the 4000 solar mass hole keeps the 16-year period (periapsis 1,185 units from the hole at open); every body moved out of contact; revision 1 had no star and only circular orbits | D-R4-482-08 |
| `galactic-center` | 2 | 1 retained (`rows[1]`, `geometry[1]`, an empty `place`; the circumbinary names behind `ctx.revision === 1` in `js/world/build.js`) | 20 stars; the ten circumbinary planet names and the two binary-star names are gone (a lone hole has no binary); every body moved out of contact | D-R4-482-08 |
| `quasar-cannon` | 2 | 1 retained (`geometry[1]`, an empty `place`) | The 50 stars start where they were at 0.7 of the circular speed about the hole (the `slow-orbits` rule) instead of at it, so they fall in: all absorbed by t = 563; revision 1's stars were circular and none spiralled in | D-R4-482-09 |
| `orbital-transfer-lab` | 2 | 1 retained (`rows[1]`) | Opens at `sim_speed` 5 instead of 60: one transfer was 0.54 s of play at 60 frames a second, too fast to plan a burn by hand; the world, the settings other than the speed and the Hohmann lesson (which sets its own speed) are unchanged | D-R4-REPAIR-04-02 |
| `habitable-zone-lab` | 2 | 1 retained (`geometry[1]`) | Venus, Mars and Ceres carry their published masses, 0.815, 0.107 and 1.6e-4 Earth masses, instead of one Earth mass each; star-only gravity ignores them, so no orbit differs | D-R4-REPAIR-04-02 |
| `galactic-collision` | 2 | 1 retained (`geometry[1]`, an empty `place`) | Every body that starts in contact is moved out of it, the heavier body staying put (`separate-overlaps` with `order: 'heaviest-first'`, 10 units clear): the three planets that began inside the second hole's drawn disc move 17 to 30 units, no speed changes and nothing more is drawn; revision 1 started 3 pairs in contact under every seed tried | D-R4-REPAIR-04-02 |
