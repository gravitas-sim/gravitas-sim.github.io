# Numerical behaviour in the lesson scenarios

What the lessons' scenes do to energy, angular momentum and the readings a
lesson quotes, over a lesson-length run at the speed the lesson declares and the
step the lesson pins (1/60 s a frame, `docs/lesson-step-pins.md`), and what
happens to each of those when the step is halved and doubled.

| What                                     | Where                                                                                                           |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| The method (committed before any number) | `js/validation/scenarioRuns.js`, `js/validation/scenarioSpecs.js`, `tools/scenario-numerics.mjs`                |
| The record                               | `tests/fixtures/scenario-numerics/record.json`                                                                  |
| The lesson figures, from the engine      | `tools/scenario-lesson-numbers.mjs` (rows in the same record)                                                   |
| The budgets                              | `js/validation/scenarioBudgets.js`, written by `node tools/scenario-numerics.mjs --budgets`                     |
| The check                                | the group "Lesson scenario numerics" of `npm run validate:physics` (`js/validation/groups/lesson-scenarios.js`) |
| Tests                                    | `tests/scenarioNumerics.test.js`                                                                                |
| Register                                 | D-R4-345-01 to D-R4-345-07                                                                                      |

## The method

**The scenes.** Every scene a lesson loads, from the lesson data: the 28
scenarios its `setup` steps name (each lesson's seed, settings and declared
speed, merged where two lessons build the same world), and the four stages of
the two engine-stage lessons (Weighing the Stars: two pairs; Black Holes: the
hole and the equal-mass comparison) with the Kepler lesson's one stage. The
two gravitational-wave lessons are prescribed and carry no integration. Built
through the page's own builder under the lesson's seed, the lesson's settings
applied after the scenario's own row as a share link applies them.

**The step.** Each frame stands for 1/60 s (the lesson's pin, D-R4-342-01) and is
cut into substeps by `substepPlan` exactly as `integrateFrame` cuts it; every
substep is one `updatePhysics`. The step that is halved and doubled is the one
the engine takes, not the frame advance (`js/timestep.js` explains why the
other lever moves a different number). Halving a step that already sits at the
64-substep ceiling cannot be done in the page (the bench refuses it, `stepPlan`);
it is done here by calling the engine with the smaller step directly.

**The run.** A lesson step names an event it waits for in seven places, and
none waits more than 13.6 s (D-R4-342-04). Nothing else bounds how long a
student leaves a scene running, so the run is two minutes of wall clock, 7,200
frames, which is a superset of every declared wait. Where a lesson declares a
shorter run that is the budgeted one: the three-body lab's 200 simulated
seconds (the investigation's own, and the validation group's), the binary
labs' twenty binary periods, thirty seconds for the two disc scenes (the
longest thing a step waits for there is the halo-off disc coming apart in 7.5 s
of play) and for the gravity-assist lab (a pass takes 6 s). The record also
reads 20, 60, 120, 300 and 600 s, for how the drift grows (a swarm of more than
twenty bodies stops at 120 s).

**What is measured.** The relative drift of the energy the model conserves
(`conservedQuantities().model.energy`, D-R4-461-02) and of the angular momentum
about the centre of mass (about the source, where the scene is a fixed field),
at its largest over the run and up to the first engine event (a collision,
merger, absorption, collapse or tidal strip, after which the books change by
design); the central reading, which is the mean angular rate of the body the
lesson reads (its period is 2 pi over it; summed every step, so no orbit has to
close and none can alias), at the step, half and twice it; and for the
three-body, resonance, Lagrange and binary-planet scenes, the time at which the
halved run first parts from the unhalved one by 0.1%, 1% and 10% of the system's
size. Which body, and about what, is `js/validation/scenarioSpecs.js`, written
before the first run. The lesson's own numbers are read separately (below).

**Determinism.** Two builds under one seed are compared bit for bit and are
identical in all 40 variants; two runs from one build are identical. Where the
seed changes the world (the swarms, the asteroids and comets, the clump, the
ring, the Earth-Moon scene's cosmetic draw) the run is repeated under three
seeds; the planetary scenes are unmoved by them (their planets are not drawn
from the seed).

**The budget rule.** Three times the measured value, rounded up to 1, 2 or 5
times a power of ten, with a floor of 1e-12 (round-off) under every drift
budget; a lower bound on a parting time is a third of the measured time,
rounded down. A scene whose model does not conserve energy by design is given no
energy budget but its reason, held exactly. A budget is never loosened after a
failure; a failure is reported.

## What was measured

Every budgeted scene, read over its lesson run (energy and angular momentum: the largest relative drift before the first engine event; "Halved" and "Doubled": the relative change in the central reading when the engine's step is halved and doubled; "Model": whether the model conserves what the sum counts):

| Scene                                            | Lesson steps | Speed | Step the engine takes | Run             | Energy drift | Angular momentum drift | Central reading         |     Halved |    Doubled | Model                       |
| ------------------------------------------------ | -----------: | ----: | --------------------- | --------------- | -----------: | ---------------------: | ----------------------- | ---------: | ---------: | --------------------------- |
| keplers-2nd-law                                  |            3 |     5 | 9 x 0.0463            | 120 s           |      0.00139 |               7.42e-15 | Eccentric Orbiter       |  0.0000151 | 0.00000628 | closed                      |
| retrograde-mars                                  |            1 |     4 | 4 x 0.0833            | 120 s           |   0.00000661 |                6.4e-15 | Mars                    |  0.0000319 |  0.0000618 | closed                      |
| transit-lab                                      |            1 |  0.03 | 7 x 0.000357          | 120 s           |   0.00000137 |               1.49e-14 | HD 209458 b             |  0.0000167 |  0.0000319 | closed                      |
| blended-binary                                   |            1 |  0.03 | 7 x 0.000357          | 120 s           |   0.00000239 |                 0.0333 | HD 209458 b             |  0.0000167 |  0.0000319 | not conserved: movingSource |
| interstellar-visitor                             |            1 |   0.8 | 7 x 0.00952           | 120 s           |      9.17e-8 |               2.47e-14 | Earth                   |  0.0000184 |  0.0000368 | closed                      |
| exoplanet-characterization-lab                   |           15 |  0.03 | 1 x 0.0025            | 120 s           |    0.0000671 |               6.87e-15 | HD 209458 b             |  0.0000876 |   0.000105 | closed                      |
| habitable-zone-lab@3:habitable_zone_optimism=1.7 |            1 |     3 | 5 x 0.05              | 120 s           |   0.00000355 |               1.06e-14 | Earth                   |    3.66e-7 | 0.00000337 | closed                      |
| trappist-1-system@0.03:habitable_zone_optimism=1 |            3 |  0.03 | 5 x 0.0005            | 120 s           |   0.00000746 |               4.97e-15 | TRAPPIST-1b             | 0.00000779 |  0.0000313 | closed                      |
| spiral-galaxy                                    |            1 |     2 | 17 x 0.0098           | 30 s            |      0.00363 |                1.8e-15 | Disc star 1             |     0.0479 |     0.0659 | closed                      |
| milky-way-rotation                               |            3 |     2 | 17 x 0.0098           | 30 s            |        0.179 |                0.00879 | Disc star 1             |    0.00396 |     0.0573 | not conserved: halo         |
| coma-cluster                                     |            1 |   1.5 | 13 x 0.00962          | 120 s           |        0.358 |                   2.18 | IC 3949                 |          0 |          0 | not conserved: halo         |
| earth-moon-system                                |            1 |     1 | 1 x 0.0833            | 120 s           |   0.00000443 |                9.6e-15 | Luna                    |   0.000127 |   0.000249 | closed                      |
| three-body-sensitivity-lab                       |            2 |     1 | 1 x 0.0833            | 200 s of play   |     0.000385 |               1.93e-15 | Alpha                   |   0.000821 |   0.000367 | closed                      |
| binary-pair                                      |            1 |    20 | 12 x 0.139            | 120 s           |   0.00000121 |               1.49e-14 | Star B                  |    4.44e-7 |    3.85e-7 | closed                      |
| galilean-resonance@250                           |            4 |   250 | 21 x 0.992            | 120 s           |      1.93e-7 |               1.28e-14 | Io                      |  0.0000204 |  0.0000817 | closed                      |
| broken-laplace-resonance                         |            1 |   250 | 21 x 0.992            | 120 s           |       1.9e-7 |               2.53e-14 | Io                      |  0.0000212 |  0.0000848 | closed                      |
| pluto-and-neptune                                |            2 |  7500 | 11 x 56.8             | 120 s           |   0.00000206 |               2.44e-14 | Pluto                   |  0.0000602 |   0.000236 | closed                      |
| jupiter-trojans                                  |            2 |   150 | 4 x 3.13              | 120 s           |      4.81e-9 |               1.03e-14 | L4 probe                |  0.0000347 |   0.000139 | closed                      |
| binary-planet-lab                                |            7 |   750 | 63 x 0.992            | 47700 s of play |   0.00000171 |               1.32e-14 | Planet                  |  0.0000901 |   0.000353 | closed                      |
| circumbinary-planet-lab                          |            4 |  1500 | 63 x 1.98             | 47700 s of play |   0.00000684 |               5.13e-15 | Planet                  |    5.05e-7 | 0.00000202 | closed                      |
| gravity-assist-lab                               |            4 |   400 | 64 x 0.521            | 30 s            |        2e-12 |               6.01e-11 | Spacecraft              | 0.00000202 | 0.00000809 | closed                      |
| gravity-assist-heliocentric                      |            2 |     3 | 1 x 0.25              | 120 s           |     1.52e-11 |               1.05e-14 | Spacecraft              |  0.0000046 |  0.0000184 | closed                      |
| orbital-transfer-lab                             |            1 |    60 | 13 x 0.385            | 120 s           |      4.44e-9 |               3.06e-14 | Spacecraft              |  0.0000739 |   0.000295 | closed                      |
| lagrange-point-lab                               |            3 |    30 | 9 x 0.278             | 120 s           |     6.23e-14 |               3.09e-14 | Tracer                  |    6.32e-9 |       2e-7 | closed                      |
| stage:starPair-2-2                               |            1 |     1 | 1 x 0.0833            | 120 s           |      8.68e-7 |               6.77e-15 | Star B                  | 0.00000575 |  0.0000107 | closed                      |
| stage:starPair-3-1                               |            1 |     1 | 1 x 0.0833            | 120 s           |      8.68e-7 |               4.69e-15 | Star B                  | 0.00000575 |  0.0000107 | closed                      |
| stage:hole                                       |            1 |     1 | 1 x 0.0833            | 120 s           |     0.000232 |               5.54e-15 | Orbiter 1               |    0.00012 |   0.000721 | closed                      |
| stage:system                                     |            1 |     1 | 1 x 0.0833            | 120 s           |    0.0000139 |               8.26e-15 | Test planet             |  0.0000716 |    0.00013 | closed                      |
| tidal-disruption-event                           |            1 |   0.5 | 1 x 0.0417            | 120 s           |            0 |                      0 | Doomed star             |    0.00466 |     0.0702 | events: 2316 absorption     |
| solar-system@1:seed=Solar System                 |            1 |     1 | 2 x 0.0417            | 120 s           |      1.41e-7 |               3.05e-15 | Earth                   |    6.48e-7 | 0.00000313 | events: 1 collision         |
| roche-pass                                       |            1 |   0.4 | 2 x 0.0167            | 120 s           |      0.00104 |               3.57e-16 | Rubble 1                |      0.502 |      0.533 | events: 99143 collision     |
| ring-gap                                         |            1 |     4 | 4 x 0.0833            | 120 s           |      1.45e-9 |               2.13e-15 | Resonant moon           | 0.00000487 |  0.0000196 | events: 27858 collision     |
| stage:equalMass                                  |            1 |     1 | 1 x 0.0833            | 120 s           |        0.102 |                    1.8 | Orbiting the black hole |    0.00119 |     0.0129 | not conserved: movingSource |

| Chaotic scene              | Spread over step, half, double | Halved step parts from the step by 0.1%, 1%, 10% of the system (simulated s) | The same in periods of the central body | Final distance between them (share of the system) |
| -------------------------- | -----------------------------: | ---------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------: |
| three-body-sensitivity-lab |                       0.000822 | 1.67, 6.67, -                                                                | 0.0624, 0.25, -                         |                                             0.077 |
| galilean-resonance@250     |                       0.000102 | 18100, -, -                                                                  | 26.6, -, -                              |                                           0.00812 |
| broken-laplace-resonance   |                       0.000106 | 17900, -, -                                                                  | 26.3, -, -                              |                                           0.00847 |
| pluto-and-neptune          |                       0.000296 | 62500, 519000, -                                                             | 1.8, 14.9, -                            |                                            0.0771 |
| jupiter-trojans            |                       0.000173 | 9130, 70400, -                                                               | 5.47, 42.2, -                           |                                            0.0119 |
| binary-planet-lab          |                       0.000443 | 3130, 30000, -                                                               | 8.82, 84.6, -                           |                                            0.0165 |
| circumbinary-planet-lab    |                     0.00000253 | -, -, -                                                                      | -, -, -                                 |                                          0.000118 |
| lagrange-point-lab         |                        2.06e-7 | -, -, -                                                                      | -, -, -                                 |                                        0.00000125 |

A dash in the parting columns means the halved run never parts from the unhalved by
that much in the run. A scene whose model does not conserve energy by design
(`not conserved` or `events` in the last column) is given no drift budget: its
figures are the model's, and the scheme's cannot be read from them.

The two-body, planetary and stage scenes are the scheme alone: energy drift from
1e-13 to 1.4e-3 (the Kepler 2nd Law scene, symplectic Euler at its 0.05 cap, is
the largest and the step's first-order effect shows: halving the step halves it),
angular momentum to round-off (below 3e-14 everywhere pair forces are equal and
opposite), and the central reading moves by 1e-8 to 3e-4 when the step is halved
or doubled.

## Which finding is which

**Numerical accuracy** (the scheme, on a system the model says is closed):

- The energy and angular momentum budgets above, and the reading's step
  sensitivity. The three-body triangle is the one scene where the step matters
  at once: the halved run is 1% apart from the unhalved one after 6.7 simulated
  seconds (a quarter of a turn of the triangle), because the triangle is
  linearly unstable (Gascheau) and grows any difference by e every 8 s. The
  lesson's own measurement, the e-folding time of the guided pair, does not
  move: 8.258, 8.247, 8.282 and 8.240 s at the step, half, double and under
  Velocity Verlet (a spread of 0.5%), against the 8.3 s the lesson quotes and the
  7.2 to 9.3 s the answer 95 +- 12 s accepts.
- **The substep ceiling.** At the declared 400x the gravity-assist lab needs more
  than the 64 substeps a frame may take, so its step is 0.521 where the row caps
  it at 0.5 (4% over); the binary labs (750x, 1500x) sit at 63 substeps. Neither
  can have its step halved in the page. Their drift is 2e-12, 1.7e-6 and 6.8e-6.
- **The Laplace libration** read from the scene: centre 179.5 degrees,
  amplitude 26.4, period 2,165 days at the step; amplitude 27.2 at half the
  step and 23.3 at twice it (a 15% spread, the lesson's "near 26 degrees" holds at
  the lesson's step and the amplitude is not a figure to quote to a third digit),
  period 2,165 to 2,220 days (the lesson's band is 1,200 to 3,200). Pluto's
  libration (centre 180.0, amplitude 80.2, period 19,560 years) does not move
  with the step to the figures the lesson quotes.

**The model's physical approximation** (energy or momentum not conserved by
design):

- A star the planets do not pull, or a companion the planet does not pull
  (`blended-binary`): the angular momentum about the centre of mass drifts by
  3.3% over the run (a moving one-way source); energy 2.4e-6.
- The halo scenes (`milky-way-rotation`, `coma-cluster`): the halo's potential
  is not in the sum, so the drift is 0.18 and 0.36, no budget.
- A static black hole is a fixed potential: the tidal disruption event absorbs
  2,316 fragments of the star (12 are left as debris) and the equal-mass pair's
  star falls into its static hole after 235 s of play; before the first event
  the figures are the scheme's.
- Contacts. The Roche Pass clump and the ring scene register collisions (99,143
  and 27,858 contact events in a two-minute run; the Roche pass loses one
  particle at 8 s of play); none makes debris (the engine makes debris above 15
  relative speed), so the recorded loss of a tenth of the mass in a fast rocky
  collision is not reached by any lesson scene.

**The drawing**: nothing in this change reads a pixel. Two places where a drawn
size enters a number: the Roche Pass "planet radii" are the planet's drawn
radius (15 units), as the tides record defines them, and the Earth-Moon scene is
drawn at 35 radii where the real Moon is at 60 (`D-R4-464-03`, unchanged).

## The lessons' own numbers

Each figure a lesson prints or grades from one of these scenes was read from the
engine (`tools/scenario-lesson-numbers.mjs`, rows `lessonNumbers` of the record)
and held to the tolerance the lesson itself sets: the answer's `tolerance`, the
band its `validate` accepts, the figure its rubric says. 60 of the 71 rows that
say within or outside are within; the 11 that are outside are two findings, below.
The tables list what is graded; the rest is in the record.

| Lesson             | Step                         | Scene                      | The figure                                             | The lesson says                             | The engine gives                                                         |
| ------------------ | ---------------------------- | -------------------------- | ------------------------------------------------------ | ------------------------------------------- | ------------------------------------------------------------------------ |
| missing-mass       | weigh-the-cluster-by-its     | coma-cluster               | dynamical mass (M☉)                                    | 1756 +- 180                                 | 1758                                                                     |
| missing-mass       | now-compare                  | coma-cluster               | dynamical over visible mass                            | 18.3 +- 4                                   | 18.31                                                                    |
| comets-and-the-sun | orbit-ends                   | solar-system               | Halley, closest and furthest (AU)                      | 0.59 and 35.30 (4% accepted)                | 0.586 and 35.30                                                          |
| comets-and-the-sun | temperature-at-the-ends      | solar-system               | Halley, K at each end                                  | 360 and 46 (2% accepted)                    | 359.9 and 46.4                                                           |
| comets-and-the-sun | watch-the-tails              | solar-system               | Wild 2, Hartley 2, Shoemaker-Levy 9 closest (AU)       | 1.59, 1.05, beyond 5.4                      | 1.59, 1.05, 5.40                                                         |
| lagrange-points    | read-the-constant            | lagrange-point-lab         | change in the Jacobi constant over the run             | read to three figures                       | 7.5e-8                                                                   |
| butterfly-effect   | how-long-does-a-prediction   | three-body-sensitivity-lab | e-folding time, 11.5 tau = 95 s +- 12                  | 7.2 to 9.3 s                                | 8.258 (step), 8.247 (half), 8.282 (double), 8.240 (Velocity Verlet)      |
| butterfly-effect   | linear-in-numbers            | binary-pair                | the control's separation, and that it is refused a tau | linear; "suppose" 100,000 km                | 79,730 km after four orbits at every step, linear, no tau                |
| when-orbits-lock   | record-the-laplace-libration | galilean-resonance         | centre, amplitude, period                              | 180 (within 20), near 26, 1200 to 3200 days | 179.5, 26.4, 2165 at the step; 27.2 and 23.3 at half and double the step |
| when-orbits-lock   | measure-the-four-periods     | galilean-resonance         | Europa over Io period                                  | 2.0075                                      | 2.0075                                                                   |
| when-orbits-lock   | capture-pluto-s-libration    | pluto-and-neptune          | centre, amplitude, period, ratio                       | 180, near 80, 12,000 to 30,000 y, 1.5       | 180.0, 80.2, 19,558 y, 1.5003; the same at half and double the step      |

**Two figures the engine does not give as the lesson said.**

1. **`why-rings`, `a-pass-inside-the-limit` (Roche Pass)** said the clump "passes
   1.3 planet radii from the planet's center" and is drawn into a stream "about
   sixteen times longer". The built orbit's closest point is 1.30 radii for every
   seed (the two-body figure, and the one the moons review checked, D-R4-464-05).
   Run at the step the lesson pins, the middle of the clump (the median position,
   the tides record's own definition) goes by at 2.37, 2.41 and 2.49 radii under
   the lesson's seed and two others; at half and twice that step, and under
   other seeds, 1.30 to 2.52: the closest approach falls on one of two values
   that depend on the step, and the stream is 9.3 to 21.1 times the clump's
   start (17.1 at the lesson's step and seed). The recorded Roche Pass control
   sensitivity (D-R10-88: the control passes at 1.24 while eight nearby periapses
   give 0.2 to 4) is this, met by a lesson. This is a numerical-accuracy finding
   (the figure moves with the step); the run registers 99,143 contact events and
   makes no debris, so it is not the loss of a tenth of the mass, and what the
   step changes inside the pass was not traced further here. **Repair: the step states the limit** (en and es): the orbit's
   closest point is 1.3 radii; the middle of the clump goes by between 1.3 and
   about 2.5 radii depending on the step; the stream is roughly ten to twenty
   times longer, "what to look for and its exact figures are not". The step grades
   nothing, so no accepted answer changes: a reword in place under the
   task-change contract. The pin is not changed (a step chosen because it gives
   1.3 would be a figure fitted to the result).
2. **`lagrange-points`, `two-stars-and-a-speck`** says one star is "about a
   thirtieth" of the other's mass; the scene's ratio is 0.0291 (1/34.3, 13%
   under), and the lesson computes with 0.0291 and the card says three
   hundredths. The Lagrange review (D-R4-463-06) found this and listed it for
   revision. **Repair: reworded** to "about three hundredths of its mass" (en and
   es), the card's own words. No graded number changes.

**Inside the tolerance, so unchanged:**

- The Coma worked answer quotes R = 2516 to four figures; the panel reads 2519
  (0.12%) since the correction that starts no two members in contact (D-R4-466-10).
  The answer it leads to is 1758 against 1756 +- 180, and the ratio 18.31 against
  18.3 +- 4: agreement, so nothing changes; the stale fourth figure is recorded
  for that prompt's owner.
- The Laplace amplitude moves from 23.3 to 27.2 degrees across a factor of four
  in the step (15%). The lesson's validate checks the centre and a floor for the
  amplitude, says the amplitude is not comparable with the real one, and its
  rubric says "near 26"; at the pinned step it is 26.4. Unchanged.
- The control pair's 79,730 km after four orbits against the step's "suppose about
  100,000": the step says suppose; unchanged.

## Consuming the sandbox science changes (458 to 461 and 496)

| Prompt                                   | State                                                               | Lesson figures it recorded as moved                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 458 (step policy)                        | **NOT RUN**: conditional on the step-policy gate, which did not run | none                                                                                                      |
| 459 (what pulls on what)                 | landed                                                              | none: its table counts 86 setup steps over 28 scenarios and changes readers, not readings                 |
| 460 (encounter rules)                    | landed                                                              | none: "no lesson quotes a simulated fragment count" (D-R4-460-04)                                         |
| 461 (readouts)                           | landed                                                              | none: "no lesson reading moved: the label, lesson and investigation goldens pass unchanged" (D-R4-461-01) |
| 496 (the camera never changes the world) | landed                                                              | none quoted; the cull no longer removes bodies                                                            |

Checked rather than taken from the rows: each of the 28 scenarios was built as the
lesson builds it at v4 2a33b0102 (the tip at which 459's table was counted, before
any of the four) and at 0bf376ee9 (the merge of #729, after all four), run for
2,400 frames at its declared speed and pinned step, and compared: the central
reading's angular rate, the step plan, the body count and the first six
positions to twelve figures. **All 28 are identical except one count**: the
default Solar System ends the run with 35 bodies where the earlier tip had 32
(the view cull of 496 removed three at the headless canvas size; Earth's rate is
identical to twelve figures, and no lesson quotes a body count). From 0bf376ee9
to this base three scenes' readings move, each by the correction that landed
there: `lagrange-point-lab` (1.5e-6 relative, D-R4-463-06), `solar-system` Earth's
rate (3.5e-7, the step cap of D-R4-462-04) and `coma-cluster` (the members start
apart, D-R4-466-10).

## The scenario prompts' lesson tables (462 to 466, 482)

| Prompt                       | Lessons a correction moved                                                                                                                       | Confirmed against this run                                                                                                                                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 462 (planetary)              | `comets-and-the-sun`: Halley 0.59 and 35.30 AU, 360 K and 46 K, the contrast moved to ISON (steps revised under new ids, #778)                   | agreement: 0.586 and 35.30 AU, 359.9 and 46.4 K, the 4% and 2% bands hold; Halley's least distance through its first perihelion is 0.58600, 0.58600 and 0.58599 at the step, half and double; the other rows were "none" |
| 463 (binaries, flybys)       | `lagrange-points` (mu 0.0291; the "thirtieth" listed and not changed); the gravity-assist cards only; `binary-star-system` is named by no lesson | agreement on mu and the Jacobi constant; the "thirtieth" repaired here (above)                                                                                                                                           |
| 464 (moons, rings)           | none moved                                                                                                                                       | agreement on 2.0075 and the Laplace and Pluto figures; **disagreement found on Roche Pass**, repaired here (above)                                                                                                       |
| 465 (compact objects)        | none: no lesson names the scenes                                                                                                                 | nothing to confirm                                                                                                                                                                                                       |
| 466 (galaxies, swarms)       | `missing-mass` (the Coma members start apart); the disc cards only                                                                               | agreement: 1758 against 1756 +- 180, 18.31 against 18.3 +- 4; the quoted R is 0.12% stale and inside                                                                                                                     |
| 482 (black-hole populations) | none: no lesson, investigation or course names any of its twelve scenes                                                                          | confirmed: none of the 28 lesson scenarios or the 5 stages is one of them                                                                                                                                                |

## Recorded engine limits against the lessons

| Limit                                                               | What the lesson scenes do                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A fast rocky collision loses a tenth of each body's mass (D-R10-13) | The engine makes debris above relative speed 15; the only debris in any two-minute lesson run is the tidal event's 12 fragments (not a rocky collision); the Roche Pass, ring and Solar System runs register contacts and make none. No lesson number depends on it |
| Inspiral is unvalidated (D-R10-13)                                  | No lesson scene has a hole that can move and decay: every lesson hole is Static                                                                                                                                                                                     |
| The canvas-size cull (D-DECOMP-34), removed by 496                  | No body leaves a lesson run for leaving the view (the Solar System count above)                                                                                                                                                                                     |
| The black hole's grace-period clock (D-DECOMP-34)                   | The clock runs only for a hole made during a run (`isNewlyCreated`); no lesson run makes one: the hole count is the same before and after in all 40 runs. The equal-mass pair's star is absorbed by its static hole at 235 s of play, which makes no hole           |
| The Roche Pass control's sensitivity (D-R10-88)                     | The one lesson figure that depends on it: stated in the step (above)                                                                                                                                                                                                |

## Not run, and gaps

- The Roadmap files are not available to this work; it was done from the
  prompt's text and the repository's own docs, register and fixtures. Anything
  those lack is a gap, listed here and in the pull request.
- 458 (the step policy) is NOT RUN, so the unpinned divergence 342 left to this
  work (D-R4-342-05) is not measured: every figure here is at the pinned 1/60 s.
- Not run: any browser walk of the two reworded steps in both languages at 1366
  and 375 wide; a fluent reader's read of the Spanish; CI's size figures; the
  owner's instructor-bundle rebuild (the lesson sources changed).
- Node 22.23.5 measured these figures; CI runs another Node. The figures that
  depend on the last bit (the chaotic parting times, the swarms' drift) carry a
  factor of three and, for the parting times, a floor a third of the measurement.
