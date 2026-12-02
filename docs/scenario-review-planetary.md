# The planetary-system and exoplanet-detection scenarios, run

Eleven Library scenarios (families 1 and 2 of the scenario inventory) were each
built through the page's world builder and stepped to the event their card
describes, at 30, 60 and 120 frames a second, against claims and tolerances
that were committed before any run. This file is the run record's reading: what
each scenario was held to, what it did, the verdict it earns, the lessons a
correction would move, how the corrections divide into pull requests, and what
this change did not run. It changes no world, card, lesson, registry row, golden
or generator. Each correction flips its own ledger row in its own change.

| What | Where |
| --- | --- |
| Claims and tolerances (committed first, 9fb6b57bc; one dip count corrected before any run, 99261bd43) | `tests/fixtures/scenario-review/planetary-claims.json` |
| Runner | `tools/scenario-review-planetary.mjs` (`node tools/scenario-review-planetary.mjs [--only a,b] [--rates 60] [--write]`) |
| Record (every claim at every rate and seed, with its committed bound; the scene at open; the discovery control) | `tests/fixtures/scenario-review/planetary-record.json` |
| Test (the record follows the claims; no bound moved; every verdict follows from its rows) | `tests/scenarioReviewPlanetary.test.js` |
| Ledger rows | `docs/catalog-ledger.json`, `scenarios` sheet, owner 462 |

## How each scenario was run

- **Stepping.** From the member's own row (its `sim_speed`, `max_timestep` and
  integrator) for the time in its claim line, the way the page steps
  (`frameAdvance`, then `substepPlan`, one `updatePhysics` per piece), at 30, 60
  and 120 frames a second. The stepping and row helpers are those of
  `tools/scenario-review.mjs`, which the binary and compact-object reviews use.
- **Seeds.** Seed 1 where the world draws nothing; `audit` and `audit-2` where
  it does (the Solar System and the Kuiper Belt: asteroids and comets are drawn).
- **Tolerances.** A card number is confirmed within 2% of its value, a count by
  equality at t = 0, "stable" means no body lost, merged or ejected, and a
  pattern claim by the measure written in its own line. No tolerance was widened
  after a run. A claim holds only when it holds at all three rates.
- **Units.** A year is the Kepler year at the row's G (199 t at G = 1, 140 t at
  G = 2); a day is a 365.25th of it; a metre a second is read at the page's time
  unit.
- **The Light Curve** is the page's own model (`js/lightCurve.js`
  `currentBrightness`), loaded in Node with a document that has nothing in it,
  since only its arithmetic is read.
- **The scene at open** is computed from the row's zoom, not drawn (see "What
  was not run").

## The result, member by member

Proposed verdicts: KEEP is REVIEWED CLEAR; REFRAME (card text in both
languages, zoom, speed, cap) and CORRECT (initial conditions, population,
generator, settings) are REVISED. A person decides; the record's
`verdictSuggested` is mechanical.

| Scenario | Proposed | Reason, in one line |
| --- | --- | --- |
| `solar-system` | CORRECT (the comets; and a step cap) | The ten comets all start at the table's semi-major axis at 0.7 of circular speed: every one has e = 0.51, Halley's period is 40.6 years against 76, its perihelion 5.79 AU against 0.586. The planets hold. |
| `retrograde-mars` | KEEP | Mars's apparent longitude reverses twice per episode (three episodes of 72.6 days in 5.03 years); the card's control words match both languages. |
| `keplers-2nd-law` | KEEP | Equal areas to 0.16%; the eccentric body (e = 0.65) clears the star at 3.57 radii. One claim (the overlay starts on its own) is NOT RUN. |
| `habitable-zone-lab` | CORRECT (masses) and REFRAME (one card sentence) | All four planets are 1 Earth mass (Venus 0.815, Mars 0.107, Ceres 1.6e-4 published); and Mars lies inside the conservative zone (outer edge 1.69 AU, Mars 1.52), not outside it as the card says. |
| `interstellar-visitor` | KEEP | Perihelion 0.256 AU, 87.3 km/s, e = 1.201, energy positive throughout; all within 0.5%. |
| `trappist-1-system` | REFRAME | The card's stability question has a fixed answer: planets do not pull each other as shipped (a changes by 6.5e-6), and with mutual gravity on the chain holds for 1,000 orbits of b (a changes by 0.12%). |
| `kuiper-belt` | REFRAME (a schematic statement); the world is not corrected unless the maintainer prefers it | The card says "accurate" of a schematic world: the eight sit on a 2.0 to 3.4 AU ladder (real 39 to 507 AU), circular (e about 2e-5; real 0.04 to 0.85), Pluto goes round in 3.3 years (real 248), and the 300 small bodies lie at 1.5 to 9.9 AU, none in the real belt. No zoom shows the eight apart. |
| `orbital-transfer-lab` | REFRAME (`sim_speed` only) | A hand-planned burn arrives 0.018 AU from the station (0.7% of the outer radius) at the planned time; one transfer takes 0.54 s of play. |
| `transit-lab` | KEEP with one card fix | The Light Curve prints a 1.83% dip against the card's 1.8%; the card's "12%" radius ratio is 12.28% (2.3% off, over the 2% bound), so one figure is corrected to 12.3%. |
| `exoplanet-characterization-lab` | REFRAME (one card figure) | The star's orbit radius is 2.72e-5 AU, ten times the card's "2.7 millionths"; the 84 m/s, the shared centre of mass and the period (0.03% from the Transit Lab's) hold. |
| `blended-binary` | KEEP | The panel's depth is 0.613 of the Transit Lab's, which is host flux over total flux for a companion half a magnitude fainter; the panel does not ignore the second star. |

## The Kuiper Belt: correct the world or say it is schematic

The card says "an accurate simulation" with "realistic masses and orbital
properties". The masses are the published ones (they hold). The world is a
schematic ladder (the builder's own comment says so, and each body carries its
real `semi_major_axis_au`): the eight lie on circular orbits at 2.0, 2.2, 2.4,
2.6, 2.8, 3.0, 3.2 and 3.4 AU, ordered by real semi-major axis (39.17 to 506.8 AU);
their eccentricities are about 2e-5 (real 0.04 to 0.85); Pluto's period is 3.3
years, the period the page shows at any G (real 247.9); and the 300 small bodies lie at 1.5 to
9.9 AU, none between 30 and 55 AU. Five of the card's claims fail (the eight's distances and eccentricities, Pluto's period, the small bodies' places, and the missing schematic statement), and the card
does not say the spacing is schematic in either language.

Whether to correct the world was tested on geometry first. The prompt prefers
correcting the world (the eight at their real a and e, small bodies in the real
belt, speed and cap set for those periods) and falls back to REFRAME "if no zoom
shows the eight apart at 1366 and 375". None does. The real semi-major axes
differ by as little as 0.21 AU (Varuna 42.92 and Haumea 43.13) and run to
506.8 AU. With Sedna on the canvas the 0.21 AU gap is 0.17 px on a 1366x800
canvas and 0.08 px on 375x812 (half the shorter side as the radius); without
Sedna (Eris, 67.8 AU, as the edge) it is 1.2 px and 0.6 px. The review's
findability rule needs 4 px. So the eight cannot all be shown apart on one canvas
at any zoom, and the proposal is the REFRAME. This change proposes only and
changes no world.

Alternatives, for the maintainer (the recommendation stands unless they choose
another): (1) REFRAME, recommended: keep the ladder, say in both languages that
the spacing is schematic and in order of real distance, drop "accurate" and
"realistic orbital properties", and keep each body's real distance on its
inspector; (2) CORRECT the belt: real a and e for the eight, the 300 small bodies
in the real belt (30 to 55 AU), opening at a zoom that holds the classical belt
with Sedna and Eris off the canvas and named as beyond it, a speed and cap chosen
for a 248-year Pluto (50,000 t at G = 1.1 is one Pluto period); the cost is a
changed world, declared geometry, world golden and Library thumbnail, and the
loss of the side-by-side ladder; (3) both: the ladder stays as a second,
labelled view.

The stability claim (no body lost, merged or ejected over 50,000 t, one Pluto
period at the row's G, with mutual gravity on) holds at 30 and 60 frames a
second under both seeds. It is NOT RUN at 120 frames a second: a 50,000 t run is
1.33 million steps of 308 mutually pulling bodies, and those two runs were
stopped at 60,000 steps (2,250 t) when the time budget ran out; the claims that
are read at t = 0 hold identically at all three rates.

## The claims that failed, with their numbers

Numbers are at 60 frames a second; a claim that differs by rate or seed says so.

- **`solar-system`** (80 years, 16,000 t).
  Passes: eight planets; masses within 0.54% of the published values; distances
  within 0.27%; years within 0.71% (Saturn's table distance of 9.583 AU against
  9.555); named asteroids and comets present; all ten comets alive at the end
  (496 removed the camera cull, so the three comets the camera used to delete on
  the first step are kept); stable over 80.5 years.
  Fails: the comets. `comet-periods`: Halley 40.6 against 76 years, Hale-Bopp
  1,366 against 2,533, Hyakutake 61,376 against 113,783 (worst departure 8.4 times
  the value, for Comet ISON: 3.76 million years against 400,000). `comet-perihelion`:
  Halley 5.79 AU against 0.586, Hale-Bopp 60.3 against 0.914; the worst is 8,650
  times (Pan-STARRS, 2,596 AU against 0.3). `halley-return`: one full turn at 40.6
  years. `event`: Halley's first perihelion is 807 s of play away at the row's
  speed of 1. `planets-circular` (bound 0.02 for the largest eccentricity of the
  eight over 80 years) fails at 30 frames a second only (0.0213; 0.0109 at 60 and
  0.0055 at 120): Mercury takes 287 steps a period at 30 frames a second and the
  integrator pumps its eccentricity. The Sun's drawn radius is 0.15 AU; no comet
  starts inside it (the world's smallest perihelion is 14.3 radii), so the
  committed `comets-clear-sun` holds today and the correction must keep it holding
  while it brings Comet ISON (table perihelion 0.012 AU) and Lovejoy (0.005 AU)
  to the table periods with the eccentricity capped.
  The real planets' eccentricities are recorded, not judged: the world's are 0 to
  0.001 against 0.206 (Mercury), 0.093 (Mars) and others.
- **`habitable-zone-lab`**. `masses`: all four 1 Earth mass; the published values
  are Venus 0.815, Mars 0.107 and Ceres 1.57e-4 (NASA planetary and dwarf-planet
  fact sheets; cite them in the correcting change). Star-only gravity keeps the
  planets inert (a changes by 2.0e-6 over 1,000 t), so no number the lesson prints
  moves. `mars-outside`: the conservative outer edge `js/habitability.js` gives
  for the Sun is 1.69 AU; Mars at 1.52 AU is inside it, as the Goldilocks lesson
  itself says ("Mars was already inside the conservative zone"). The card says the
  opposite. Venus (0.72 AU, inner edge 0.98) is outside the inner edge, and the
  optimistic outer edge (1.77 AU) lies past Mars, as the card says.
- **`trappist-1-system`**. `planets-pull` (the shipped row lets the planets move
  by more than 0.1% of a) fails: 6.5e-6. The shipped row has `star_only_gravity`,
  so no student's change can disturb the system and the card's question "Can you
  keep this delicate system stable?" has the answer yes, always. With mutual gravity
  on and star-only off (the step unchanged) 1,000 orbits of b (818 t, 1.96 million
  steps at 60 frames a second) lose, merge and eject nothing and move no semi-major
  axis by more than 0.12%: the chain holds. Planet b's period is 1.503 days (0.8177
  t) against the published 1.5109 (0.5%); the seven axes and masses match
  `js/data/trappist1.js` to 0.005%. Three planets (e, f, g) lie inside the
  conservative zone the page computes for the star (its temperature is below the
  fit's range, so the edge is held at the fit's floor, as the page says).
- **`orbital-transfer-lab`**. `watchable`: one transfer is 162.6 t, and at the row's
  speed of 60 and cap of 0.4 that is 0.54 s of play at every frame rate (the
  prompt's "about half a second"). The 2% arrival claim holds: with the planned
  burn (1.195 of circular speed, the station started 74.6 degrees ahead) the
  probe is 0.018 AU from the station at the transfer time (0.7% of the outer
  radius; the closest approach is 0.014 AU), and the probe's own ellipse reaches
  apoapsis at 1.0004 of the closed-form transfer time. The 365 steps a period at
  the row's cap is above 200. The lesson overrides the row's speed: see the
  lesson table.
- **`transit-lab`**. `radius-ratio`: 12.28% against the card's 12%. The depth
  claim passes: the Light Curve's smallest flux is 0.98173, a 1.83% dip against
  the card's 1.8% and the radius ratio squared, 1.51%: the panel applies limb
  darkening, and the card does not say so. The period is 1.918 t = 3.526 days; 11
  dips fall in 20 t; the first dip comes after 3.0 s of play.
- **`exoplanet-characterization-lab`**. `star-orbit-radius`: 2.72e-5 AU = 10.08
  times the card's 2.7e-6. The star's greatest speed is 84.4 m/s (0.4% over 84);
  the pair's centre moves by 8e-16 of the star's orbit; the planet's period is
  within 0.034% of the Transit Lab's at 12.5 times the step; one full orbit is 12.8
  s of play; 767 steps a period.
- **`keplers-2nd-law`, `retrograde-mars`, `interstellar-visitor`,
  `blended-binary`** pass every claim that was run. The Kepler overlay's own start
  (`sweep-starts`) is NOT RUN here: it starts in a timer in the page, not in the
  world build.

## The scene at open, from geometry

At the row's zoom with the camera on the origin, a body is findable when its
distance from the canvas centre at t = 0 is at most half the shorter side of the
viewport (so a circular orbit stays on the canvas) and no other named body is
within 4 px of it. The canvas is taken as the whole viewport, the most generous
reading. This is geometry, not a capture: labels, drawn sizes and the interface
over the canvas are NOT RUN here (see below).

| Scenario | Zoom | 1366x800: findable | Off the canvas or unresolved | 375x812: findable | Off the canvas or unresolved |
| --- | --- | --- | --- | --- | --- |
| `solar-system` | 0.25 | 7 of 14 | Uranus, Neptune, Halley, Hale-Bopp, Hyakutake, Ceres (unresolved), Pallas (unresolved) | 6 of 14 | Saturn, Uranus, Neptune, Halley, Hale-Bopp, Hyakutake, Ceres (unresolved), Pallas (unresolved) |
| `retrograde-mars` | 1.6 | 3 of 3 | none | 2 of 3 | Mars |
| `keplers-2nd-law` | 0.9 | 3 of 3 | none | 2 of 3 | Circular Orbiter |
| `habitable-zone-lab` | 1.9 | 4 of 5 | Ceres | 2 of 5 | Earth, Mars, Ceres |
| `interstellar-visitor` | 1.1 | 2 of 3 | 1I/'Oumuamua | 2 of 3 | 1I/'Oumuamua |
| `trappist-1-system` | 55 | 8 of 8 | none | 5 of 8 | TRAPPIST-1f, TRAPPIST-1g, TRAPPIST-1h |
| `kuiper-belt` | 1.5 | 7 of 11 | Quaoar, Makemake, Eris, Sedna | 0 of 11 | Orcus, Pluto, Varuna, Haumea, Quaoar, Makemake, Eris, Sedna, Ixion, Huya, 2002 AW197 |
| `orbital-transfer-lab` | 0.55 | 3 of 3 | none | 3 of 3 | none |
| `transit-lab` | 60 | 2 of 2 | none | 1 of 2 | HD 209458 b |
| `exoplanet-characterization-lab` | 55 | 2 of 2 | none | 1 of 2 | HD 209458 b |
| `blended-binary` | 60 | 2 of 3 | HD 209458 B (companion) | 1 of 3 | HD 209458 B (companion), HD 209458 b |

## One discovery sentence each, with its control

A control "exists today" when a student can run it with the page's own
controls; the record holds each result.

| Scenario | Sentence | Control | Exists today | Result |
| --- | --- | --- | --- | --- |
| `solar-system` | A comet moves fastest when it is nearest the Sun. | select Halley and read its speed near the Sun and far from it (the inspector's speed readout) | yes | holds: Halley's speed ranged from 0.524 to 1.615 u/t over the run, a ratio of 3.082 (as the world is built; its orbit is not the real one) |
| `retrograde-mars` | Mars goes backwards against the stars only when it is seen from Earth. | switch the reference frame to Earth in Tools, and back to the Sun | yes | holds: in the Earth frame Mars's apparent longitude changed direction 6 times in 5.033 yr; in the Sun's frame both angles only grew |
| `keplers-2nd-law` | A body sweeps out equal areas in equal times, so it moves faster when it is nearer the star. | the area sweep overlay and the speed readout of the eccentric orbiter | yes | holds: equal areas in equal times to 0.00158; the speed ranged 1.219 to 5.745 u/t |
| `habitable-zone-lab` | Switching the Habitable Zone Model to optimistic moves the outer edge past Mars. | the Habitable Zone Model setting, conservative then optimistic | yes | holds: the outer edge moves from 1.69 to 1.767 AU; Mars is at 1.524 AU |
| `interstellar-visitor` | The visitor's total energy is positive, so it is not bound to the Sun and leaves. | select the visitor and Earth and read the sign of each one's total energy | yes | holds: the visitor's specific energy never fell below 3.906; Earth's was -5 |
| `trappist-1-system` | The innermost planet goes round in a day and a half while the outermost takes about 19 days. | select b and h and read their periods in the inspector | yes | holds: b goes round in 1.503 d and h in 18.77 d |
| `kuiper-belt` | Eris and Sedna sit far beyond Pluto, and Sedna's orbit is the most eccentric. | select Sedna and Pluto and read their distances and eccentricities | no: marked for the later helper prompts | does not hold: as built every one of the eight is circular (Sedna e 0.0000366, Eris 0.000048) at 3.4 and 3.2 AU: the sentence cannot be shown by this world and needs the correction |
| `orbital-transfer-lab` | A transfer takes half a circuit of the transfer ellipse, longer than either orbit's quarter. | plan the burn by hand and watch the probe arrive | yes | holds: the probe reached apoapsis at 0.5002 of the transfer ellipse's period |
| `transit-lab` | The dip is a little deeper than the radius ratio squared, because the star is darker toward its edge. | the Light Curve panel against the radius ratio squared | yes | holds: the panel's dip is 1.827 percent against 1.508 percent for a uniform disc |
| `exoplanet-characterization-lab` | The star moves back and forth by about 84 meters a second while the planet is far larger in its orbit. | Radial Velocity panel: the star against the planet | yes | holds: the star's greatest speed is 84.38 m/s, 0.000574 of the planet's |
| `blended-binary` | The same planet makes a shallower dip when a second star shares the light. | the Light Curve beside the Transit Lab, and the companion taken out of the light | yes | holds: the blended depth is 0.6131 of the Transit Lab's; without the companion it is the same as the Transit Lab's |

## The lessons whose setup names these scenarios

Found by walking every investigation's steps for a `setup.scenario` that names
one of the eleven (`js/data/investigations.js`), and the investigations the
inventory lists (the Observatory guides and the Library entries that open a
scenario by another route are listed in the inventory, not here). A step's own
`time.speed` overrides the row's, so a `sim_speed` change to a row reaches no
lesson that sets its own. The headless grading path on the base:
`tests/goldilocksLesson`, `retrogradeMotion`, `energyPowerLawLessons`,
`keplersLawsPilot`, `lessonGolden`, `missingMassFits`, `powerLawGravity` and
`cometRendering` pass on the base (8 suites, 213 tests); no lesson was changed.

| Scenario | Lesson (steps that open it) | Taught or graded numbers a correction would move |
| --- | --- | --- |
| `solar-system` (CORRECT comets) | `comets-and-the-sun` (`a-dirty-snowball`, with 12 comets) | **Moves.** The lesson teaches the model comet's orbit and grades readings of it: the model Halley at perihelion 5.79 AU and 114 K ("stays beyond 5.8 AU"), the ratio of aphelion to perihelion read live from the selected comet, the temperature at each end, and a contrast step that says "the comet the sandbox calls Halley is not on Halley's orbit" and gives the real 0.586 AU and 360 K. A table-faithful orbit changes every one of these and retires the contrast; this is the one lesson that needs rewriting with the correction. |
| | `keplers-laws` (`kepler-s-third-law`), `the-scale-of-the-solar-system` (`a-picture-you-have-seen`) | None: both set `num_comets: 0`. |
| | `goldilocks-question` (`what-does-earth-get-from`), `missing-mass` (`two-ways-to-weigh-a`), `power-law-gravity` (`the-exactly`) | None found: they keep the default ten comets in the scene, and no number they teach or grade names a comet. A step cap would change only the step. |
| | `intro-astronomy` (course item) and `moons-of-the-giants` | Listed by the inventory; no step setup in the investigations names the scenario, so they are not walked here. |
| `retrograde-mars` (KEEP) | `retrograde-motion` (`the-wandering-stars`) | None. |
| `keplers-2nd-law` (KEEP) | `keplers-laws` (`eight-minutes-of-arc`), `orbital-energy` (`how-hard-would-you-have`, `around-a-real-orbit`); the `orbital-speed` activity | None. |
| `habitable-zone-lab` (CORRECT masses, REFRAME one sentence) | `goldilocks-question` (`now-put-it-round-the`, `the-wider-definition-on-the`) | None. The lesson prints no planet mass, the planets are inert under star-only gravity, and the lesson already says Mars lies inside the conservative zone (the card is the one that is wrong). |
| `interstellar-visitor` (KEEP) | `orbital-energy` (`something-that-came-from-outside`) | None. |
| `trappist-1-system` (REFRAME) | `goldilocks-question` (`a-real-system-forty-light`, `all-seven-planets`, `watch-it-run`), `keplers-laws` (`what-newton-added`); `when-orbits-lock` names it outside a step setup | None, if the row is kept as shipped (the card changes). Turning mutual gravity on would move the planets' periods by up to 0.12% over 1,000 orbits of b; not proposed. |
| `kuiper-belt` (REFRAME) | None names it | None. A world correction would move only the declared geometry, the world golden and the Library thumbnail. |
| `orbital-transfer-lab` (REFRAME speed) | `hohmann-transfer` (`the-problem`) | None by value: its numbers are in t and km/s, which speed does not change. The lesson's own step sets `time: { speed: 60 }`, which a row change does not reach, so the same change edits that one value. |
| `transit-lab` (KEEP, one card figure) | `transit-photometry` (`a-firefly-beside-a-lighthouse`); the Observatory guides `refitting-a-transit`, `sampling-a-posterior`, `two-periodograms` (inventory, not walked) | None: the lesson's 1.8% (written as 0.018) and its limb-darkening step agree with the panel. |
| `exoplanet-characterization-lab` (REFRAME one figure) | `radial-velocity` (4 steps), `detect-this-planet` (2), `design-the-schedule` (6), `twelve-nights` (3) | None: they teach 84 m/s and a 3.5247-day period; no lesson prints the star's orbit radius. |
| `blended-binary` (KEEP) | `transit-photometry` (`compare-the-two-curves`) | None. |

## Proposed split of the member pull requests

One pull request per correction, in this order, serial with the compact-object
pull requests (#768, #769) on `js/scenarios.js`, `js/shareState.js`,
`js/world/build.js` and the world golden, none of which this change touches.

| # | Branch (proposed) | Members and what changes | Shares | Needs |
| --- | --- | --- | --- | --- |
| 1 | this change | The record: claims, runner, test, this file, ledger reasons, register rows | | |
| 2 | `fix/solar-system-comets` | `solar-system`: the comet generator (perihelion at the table value with the vis-viva speed of the table semi-major axis; a comet that would touch the Sun keeps its period with e capped), and a step cap so the planets hold at 30 frames a second | `js/world/build.js` and the world golden (serial after #768 and #769); the `comets-and-the-sun` lesson | Rewrite of that lesson's taught numbers; label instructional |
| 3 | `fix/kuiper-belt-card` | `kuiper-belt`: the schematic statement in both languages (or the world correction, if chosen) | The card catalogs; with option 2, `js/scenarioGeometry.js` and the golden | The maintainer's choice below |
| 4 | `fix/habitable-zone-lab-masses` | `habitable-zone-lab`: the four published masses (inert under star-only gravity), and the card's Mars sentence in both languages | Declared geometry and the world golden | Citation of the published table |
| 5 | `fix/exoplanet-card-figures` | Card text only, both languages: `trappist-1-system` (the stability question), `transit-lab` (12.3%), `exoplanet-characterization-lab` (2.7e-5 AU) | The card catalogs, one generator-free change | |
| 6 | `fix/orbital-transfer-speed` | `orbital-transfer-lab`: `sim_speed` only, with the one `time.speed` value in `hohmann-transfer` | `js/scenarios.js` (row), the lesson | The lesson's step must change with the row |
| 7 | `chore/planetary-keep-rows` | `retrograde-mars`, `keplers-2nd-law`, `interstellar-visitor`, `blended-binary`: REVIEWED CLEAR in the ledger, after the browser checks below are recorded | The ledger only | The browser checks |

Members 2, 4 and 6 touch `js/scenarios.js` or `js/world/build.js` and wait for
the compact-object pull requests; 3, 5 and 7 touch neither.

## Questions for the maintainer

Each has the recommendation this change adopts; none needs an answer to proceed.

1. **Kuiper Belt: schematic statement or a real-scale world?** Recommended:
   the schematic statement (no zoom shows the eight apart). The real-scale world
   is a larger change with a different opening (the classical belt, with Sedna
   and Eris off the canvas).
2. **Comets that would touch the Sun.** Comet ISON (table perihelion 0.012 AU)
   and Lovejoy (0.005 AU) lie inside the Sun's drawn radius (0.15 AU).
   Recommended: keep their table periods and cap the eccentricity so the
   perihelion is no smaller than 0.2 AU (this also moves McNaught, 0.17 AU), and
   say so on the card.
3. **The Solar System's event within 60 seconds.** At the row's speed of 1 a
   year is about 40 s of play, so Halley's perihelion is 807 s away. Recommended:
   start Halley a few years before its perihelion so the pass happens within a
   minute at speed 1, and say the other comets' places are not dated; the
   alternative is a faster row, which makes the planets too quick to follow.
4. **The Solar System at 30 frames a second.** Mercury's eccentricity reaches
   0.0213 over 80 years (bound 0.02) at 30 frames a second only. Recommended: a
   `max_timestep` of 0.05 on the row, as the other planetary rows have, so the
   step does not depend on the frame rate.
5. **Habitable Zone Lab's card.** Mars is inside the conservative zone
   (outer edge 1.69 AU, Mars 1.52). Recommended: the sentence says Venus lies
   inside the inner edge, Mars lies inside the conservative outer edge, and
   the optimistic band reaches beyond it; the lesson already says so.
6. **TRAPPIST-1's stability question.** Recommended: keep star-only gravity (the
   shipped comment about a collision cascade is stale: with mutual gravity the
   chain holds for 1,000 orbits of b with a changing by at most 0.12%), and
   replace the question with a statement that the planets here do not pull each
   other; the alternative is mutual gravity on, which gives the question an
   answer a student can test.
7. **The transfer's speed.** Recommended: `sim_speed` 5 (a transfer then takes
   6.5 s of play at 60 frames a second, above the 5 s the claim asks), with the
   lesson's own `time.speed` of 60 changed in the same pull request.
8. **Two card figures.** Transit Lab's "12%" becomes 12.3% (and may say the dip is
   deeper than the ratio squared because the star is darker at its edge);
   Exoplanet Characterization Lab's "2.7 millionths of an AU" becomes 27
   millionths (2.7e-5 AU) in both languages.

## What was not run

- **A browser run at 1366x800 and 375x812** on the scene record (labels, drawn
  sizes, the interface over the canvas, whether a body is findable by eye). The
  scene section above is geometry only and treats the canvas as the whole
  viewport. Each member's own pull request records the browser check.
- **The Kepler overlay's automatic start** (`keplers-2nd-law` `sweep-starts`): the
  page starts it in a timer; the world build does not. NOT RUN.
- **A control run by a student's own controls** for each discovery sentence. The
  controls named exist today; their results above are computed from the same
  engine, not clicked. The Kuiper Belt's sentence cannot be shown by the world as
  built and is marked for the later helper prompts.
- **The lessons found by another route** (the Observatory guides and course items
  the inventory lists) were not walked.
- **Local Node 24 gzip numbers are not CI's**: no size ceiling was set from them,
  and this change adds no route, bundle or data file to measure.
- **The Kuiper Belt's stability at 120 frames a second** under both seeds (see
  that section): the 120 frames a second runs stopped at 60,000 steps.
- **The Light Curve and the habitable zone** are read from the page's modules in
  Node, with an empty document; nothing was drawn.
