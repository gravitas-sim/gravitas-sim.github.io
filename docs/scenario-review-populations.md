# The generated-population scenarios around one dominant mass, run

Twelve Library scenarios (family 7a of the scenario inventory) were each built
through the page's world builder and stepped for the time in their line, at 30,
60 and 120 frames a second, against claims and tolerances that were committed
before any run. This file is the run record's reading: what each scenario was
held to, what it did, the verdict it earns, the lessons a correction would move,
how the corrections divide into pull requests, and what this change did not run.
The first change (D-R4-482-01 and -02) changed no world, card, lesson, registry
row, golden or generator; each correction since flips its own ledger row in its
own change, and "Revised since" below lists them. The tables headed "as first
measured" are the reading before any correction; the record is rewritten
member by member as each is corrected.

| What | Where |
| --- | --- |
| Claims and tolerances (committed first, b3e239908) | `tests/fixtures/scenario-review/populations-claims.json` |
| Runner | `tools/scenario-review-populations.mjs` (`node tools/scenario-review-populations.mjs [--only a,b] [--rates 60] [--jobs 4] [--write]`; `--text-only` re-reads the card-wording claim from the catalogs without stepping) |
| Record (every claim at every rate and seed, with its committed bound; the run summary; steps per period) | `tests/fixtures/scenario-review/populations-record.json` |
| Test (the record follows the claims; no bound moved; every verdict follows from its rows; start overlaps rebuilt from the engine) | `tests/scenarioReviewPopulations.test.js` |
| Ledger rows | `docs/catalog-ledger.json`, `scenarios` sheet, owner 482 |

## How each scenario was run

- **Stepping.** From the member's own row (its `sim_speed`, `max_timestep`,
  integrator and G) for the time in its line (3,000 t for most, 4,000 t for the
  two galactic-centre scenes, 2,000 t for the quasar, the hungry holes and the
  billiards, 1,000 t for the supernova remnant), the way the page steps
  (`frameAdvance`, then `substepPlan`, one `updatePhysics` per piece), at 30,
  60 and 120 frames a second. The stepping and row helpers are those of
  `tools/scenario-review.mjs`.
- **Seeds.** `audit` and `audit-2` for every member: all twelve draw their
  population from the seeded generator.
- **Tolerances.** A card number is confirmed within 2% of its value, a count by
  equality at t = 0, "stable" means no body lost, merged or ejected, and a
  pattern claim by the measure written in its own line. No tolerance was
  widened after a run. A claim holds only when it holds at all three rates and
  both seeds.
- **Events** are read every 10 page frames (a sixth of a second of play at 60
  frames a second), so "within 60 s of play" is read to that granularity.
- **Overlap** is two bodies closer than the sum of their collision radii
  (`obj.radius`), counted over every list the engine steps.
- **The hole to swarm mass ratio** is the summed mass of the holes over the
  summed mass of every other body at t = 0.
- **The scene at open** (the bodies the card names findable at 1366×800 and
  375×812, on 445's scene record) is NOT RUN here: it needs a browser, and each
  correcting change makes its own matched captures.
- **A student's discovery run** (the control that exists today) is written as
  one sentence per member in the claims file and is NOT RUN here; the controls
  named (Settings, the inspector) exist, and the controls that would make a
  discovery measurable are for 476 and 477.

## What the run found, across the twelve

- **Every body in the generic population starts on a circular orbit, in rings.**
  In Sagittarius A* all 335 bodies have an eccentricity under 0.0005 and the 100
  planets share a few radii (241 to 549 units); in the Galactic Center the 30
  planets share one radius (241 units). That is why the start overlaps and why
  no scene has an eccentric orbit to show.
- **Black holes are Static unless a row says Orbiting.** The three scenes whose
  card says holes move (`stellar-graveyard`, `black-hole-billiards`,
  `compact-object-zoo`) have holes that stay where they start; 459 states
  Static as a teaching model, so a card that promises motion is the wrong claim
  or the row needs `bh_behavior: 'Orbiting'`.
- **The engine is Newtonian.** No scene shows relativistic precession: the
  claim is NOT RUN under its committed measure (no body has an eccentricity above
  0.05 to read), and a supplementary probe (the innermost body at 0.8 of
  circular speed, alone with the hole) turns its periapsis 0.35 and 0.46 degrees
  an orbit, which is the integrator's own drift at 200 steps a period, under the
  0.5 degree bound. "Relativistic effects" is on two cards and nothing in the
  force law gives them.
- **Most of these worlds empty in a few seconds of play.** Stellar Graveyard
  falls from 226 bodies to 4 in 3,000 t, Hungry Hungry Holes from 77 to 0, the
  Compact Object Zoo from 63 to 0.

## The result, member by member (as first measured)

Proposed verdicts: KEEP is REVIEWED CLEAR; REFRAME (card text in both
languages, zoom, speed, cap) and CORRECT (initial conditions, population,
generator, settings) are REVISED. A person decides; the record's
`verdictSuggested` is mechanical. Failing claims are listed with the measured
figure at 60 frames a second under the seeds `audit` and `audit-2`.

| Scenario | Proposed | Failing claims, and what was measured |
| --- | --- | --- |
| `supermassive-bh` | CORRECT (the start) and REFRAME (the scale) | 3 and 4 start overlaps. Debris is made in every run (61 to 151 Debris bodies at most at once, the first within 0.1 to 0.17 s of play), so the committed claim holds as measured; that first Debris comes as the start overlaps resolve, so it is not shown to be tidal, and the correction re-reads it with nothing in contact. The hole is 1,738 times the swarm's mass. No scale statement in either language for a hole of 80 solar masses on a card titled "Supermassive". |
| `intermediate-mass-bh` | CORRECT and REFRAME | No Star body (30 planets, 5 gas giants, 60 asteroids, 2 neutron stars, 8 dwarfs): "dense stellar populations" has no stars. The hole holds 97.6% of the mass, against 5% (a hole near 1% is the observed scale for a globular cluster). 202 steps a period. |
| `sagittarius-a` | CORRECT and REFRAME | No Star body, so no S-star name lands (the naming renames `stars`); no star has an orbit, and all 335 bodies are circular (largest e 0.0005), so "extreme orbits" is nothing; the Spanish card has no scale statement (the English has one); "relativistic effects" cannot be read (NOT RUN, the probe above). 199 steps a period, a finding. The run takes 335 bodies to 25. |
| `galactic-center` | CORRECT and REFRAME | No Star body; ten planets carry circumbinary names (Kepler-16b and the rest) about a hole with no binary in the world; no scale statement in either language; "relativistic effects" as above. 175 steps a period, a finding. 161 bodies fall to 6. |
| `quasar-cannon` | CORRECT and REFRAME | The stars start on circular orbits (speed 1.00 of circular, e under 0.005), so none spirals in: the surviving stars' median distance is 1.19 and 1.24 of its start while 29 to 35 stars are absorbed, none before a quarter turn. The jet's intensity is 0 under seed `audit` and 0.11 at some rates under `audit-2`: it follows the mass gained, 3e-9 of a 1e9 solar mass hole a star, so a beam that "forms" is the renderer's, not the engine's. No scale statement. 79 steps a period, a finding. |
| `stellar-graveyard` | CORRECT and REFRAME | 14 and 6 start overlaps. None of the 13 planets and giants and 2 to 4 of 200 asteroids survive 3,000 t (the card promises surviving planets and extensive debris fields). The three holes move 0 of their radii (Static). 170 steps a period, a finding. |
| `compact-object-zoo` | CORRECT | All three holes are 10 solar masses ("various masses"), under both seeds, though their positions and the neutron-star masses differ; 2 and 0 start overlaps. 307 steps a period. The population is gone by 3,000 t. |
| `supernova-remnant` | CORRECT | 50.5% and 47.5% of the debris moves away from the neutron star at t = 0 (committed bar 90%): the velocities are random, not an explosion. The median distance grows 16 to 18 times by t = 1,000 because the random velocities scatter it, which holds the "expands" claim without an expansion. 7 and 12 start overlaps. 26 steps a period, a finding. |
| `micro-bh-swarm` | REFRAME and CORRECT | The holes weigh 0.6 to 1.8 solar masses, under what a stellar collapse leaves (committed bar 2.5, above the heaviest neutron star); 10 and 22 start overlaps. 186 steps a period, a finding. 12 holes merge to 1 in 3,000 t. |
| `hungry-hungry-holes` | CORRECT | The holes are not at the corners of a square (six distances 126 to 712 u under `audit`, 142 to 333 under `audit-2`) and the stars are no cluster (median 1.2 and 1.1 of the holes' mean distance from the origin); 13 and 24 start overlaps. The comment "handled in initialization" is not handled by anything. 593 steps a period. |
| `black-hole-billiards` | CORRECT | The three small holes turn 0 radians about the heavy one and change their radius by 0%: Static holes cannot perturb one another. 162 steps a period at the row's step (0.075; the period is 12.1 t), a finding. |
| `exoplanet-lab` | REFRAME | No Star body: the card's "various stellar hosts" has none (all 145 planets and giants are bound to the neutron star and the two white dwarfs, so the bound-to-hosts claim passes). 120 planets and 25 giants hold the card's "120+"; no start overlap. One step takes 6.0 ms with 447 bodies on this machine (Node 22). |
| `intermediate-mass-bh` | revision 2: 90 stars replace the planets and asteroids, nothing in contact; the card says the hole holds about 70% of the mass, against 1% in a real cluster | D-R4-482-07 | 90 Star bodies, 0 start overlaps; the hole holds 69.6% and 69.9% of the mass (`proportions`, a committed bar of 5%, still fails as measured and the card no longer claims it); the innermost bound body has 71 steps a period at the row's step, a finding the cap would fix |
| `sagittarius-a` | revision 2: 20 stars (the S-star names land), S2 on its published orbit with its distances scaled by 0.098, nothing in contact; the card states the scale and S2's period and eccentricity and no longer says 'relativistic effects' | D-R4-482-08 | 20 Star bodies named S2, S12 ...; S2 at e 0.883 and 0.881 (published 0.8839) with a period of 16.07 and 15.72 years (published 16.00); 0 start overlaps; the committed claims pass except `relativistic`: S2 turns its periapsis 0.014 degrees an orbit, the integrator's drift, so the engine has no relativistic term and the card no longer claims one; 198 steps a period for the innermost body, a finding; a step costs about 5.8 ms against 5.2 to 5.8 ms (356 bodies against 336, Node, first 60 time units) |
| `galactic-center` | revision 2: 20 stars, no circumbinary names, nothing in contact; the card says it is the same scaled-down hole as Sagittarius A*, feeding, with a jet | D-R4-482-08 | 20 Star bodies, 0 planets named for circumbinary planets, 0 start overlaps; every committed claim passes except `relativistic`, NOT RUN (no body has an eccentricity above 0.05) and no longer claimed; 175 steps a period, a finding; a step costs 2.9 to 3.3 ms against 2.4 to 2.6 ms (182 bodies against 162) |
| `quasar-cannon` | revision 2: the stars start at 0.7 of the circular speed (`slow-orbits`); the card says so, that the jet is drawn and not driven by the infall, and that the model is Newtonian at model scale | D-R4-482-09 | 56 and 55 bodies absorbed, the first within 0.3 s of play, no star before a quarter turn; all 50 stars gone by t = 563 (about 160 s of play), so `spiral-in` reads no survivors and still fails as measured (its median is over survivors); `jet` still fails: the engine's jet intensity is 0 (it follows the mass gained, 3e-9 of the hole a star); 43 steps a period for the innermost body, a finding |

Every claim holds or fails identically at all three rates and both seeds except
two: the quasar's jet (0 under seed `audit`; 0.11 at some rates under
`audit-2`) and the zoo's start overlaps (2 under `audit`, 0 under `audit-2`).
The overlap counts of the other members differ by seed in size, not in verdict.

## Revised since

| Scenario | Change | Register | Re-measured (30, 60 and 120 frames a second, both seeds) |
| --- | --- | --- | --- |
| `supermassive-bh` | revision 2: nothing starts in contact; the card says 80 solar masses is a scaled-down stand-in | D-R4-482-03 | 0 start overlaps; every claim passes; bodies stripped of mass by the hole: 7 and 13 of 55 by 3,000 t; 191 steps a period, a finding |
| `stellar-graveyard` | revision 2: nothing starts in contact; the card says what the run does | D-R4-482-03 | 0 start overlaps; three claims still fail as measured and the card no longer makes them: 0 of 13 planets and 2 to 7 of 200 asteroids survive, the Static holes move 0 of their radii; 90% of the bodies are gone in 10 s (`audit`) and 20 s (`audit-2`) of play |
| `compact-object-zoo` | revision 2: nothing starts in contact; the holes are 6, 12 and 24 solar masses on every load | D-R4-482-03 | 0 start overlaps; every claim passes, including the same three hole masses under both seeds |
| `micro-bh-swarm` | revision 2: nothing starts in contact; the card says the holes are hypothetical, lighter than a collapse leaves | D-R4-482-03 | 0 start overlaps; `stellar-mass` still fails as measured (0.6 to 1.8 solar masses) and the card no longer claims it |
| `hungry-hungry-holes` | revision 2: `bh_layout: 'square-corners'`, the four holes at the corners of a square 600 units across and the stars in a cluster at its centre, nothing in contact | D-R4-482-04 | 0 start overlaps; every claim passes under both seeds at all three rates; 50 of 50 stars gone by 2,000 t, the first within 0.2 s of play; 381 steps a period |
| `supernova-remnant` | revision 2: `bh_layout: 'expanding-shell'`, the 207 planets, giants and asteroids on an annulus 60 to 240 units about the neutron star moving straight out in proportion to their distance, nothing in contact | D-R4-482-04 | 0 start overlaps; every claim passes: 100% of the debris moves outward, and its median distance is 277 times its start by t = 1,000 (277 under both seeds); no body is bound, so there is no period to step (recorded as a finding) |
| `black-hole-billiards` | revision 2: the small holes are Orbiting and the step is bounded at 0.05 | D-R4-482-05 | every claim passes under both seeds at all three rates: each small hole sweeps 8.5 to 92 radians about the heavy one, its distance from it changes by 28% to 85% at some time (that includes the default inspiral, `orbit_decay_rate` 0.005), and all three merge into the heavy hole by t = 165 (36.7 s of play); 324 steps an orbit |
| `exoplanet-lab` | REFRAME: the card says the planets go round a pulsar with two white dwarfs among them and that there is no ordinary star; no world change | D-R4-482-06 | the world is unchanged, so `hosts` (at least 2 Star bodies) still fails as measured and the card no longer claims it; the other six claims pass; a step takes 4.3, 6.0 and 9.2 ms on average over the whole run at 30, 60 and 120 frames a second (448 bodies at the start, about 240 at the end), in Node on this machine; a figure for the record, not 445's instrument |

## How the corrections divide

- **PR 1 (this one)**: the claims, tolerances and the run record, the ledger
  and register rows. No world, card or lesson changes.
- **Start apart** (`supernova-remnant` and the overlap-only members `supermassive-bh`,
  `stellar-graveyard`, `compact-object-zoo`, `micro-bh-swarm`): the nursery's
  `separate-overlaps` place step at revision 2, the zoo's pinned hole masses,
  the card sentences.
- **Layouts** (`hungry-hungry-holes`, `supernova-remnant`): a `square-corners`
  and an `expanding-shell` value of `bh_layout`, built after the bodies exist as
  `parabolic-flyby` is.
- **The galactic-centre pair** (`sagittarius-a`, `galactic-center`): stars and
  an S2 orbit from published elements; the only two corrections that add bodies.
- **`intermediate-mass-bh`**, **`quasar-cannon`**, **`black-hole-billiards`**:
  one change each (stars; stars at a stated fraction of circular speed; Orbiting
  holes with a bounded step).
- **`exoplanet-lab`** is a REFRAME (its card says there are no stars).

## Lessons

No lesson, investigation or course names any of the twelve (searched under
`js/`, `course/`, `library/`, `e2e/`, `tools/` and `tests/`: the hits are the
scenario table, the card info, the pack list, thumbnails and tools that sweep
every scenario). The lesson bill is empty, so the tables for 345 are the world
facts above and each correction's own before and after.

## What was not run

- The scene at open at 1366×800 and 375×812 and any browser look, in either
  language (each correcting change makes its own).
- A student's control run for each discovery sentence (for 476 and 477).
- Frame time on 445's instrument; the one figure here is milliseconds a step in
  Node on this machine (exoplanet-lab 6.0 ms, sagittarius-a 5.4 ms with 335
  bodies, the rest under 3 ms), not a browser frame.
- The manual's PDF.
- Size ceilings: nothing here changes a shipped file's size; the merge queue
  relays CI's figures.
