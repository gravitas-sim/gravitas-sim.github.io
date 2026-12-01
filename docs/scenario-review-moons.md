# The moon, ring and resonance scenarios, run

Seven Library scenarios (family 4 of the scenario inventory) were each built
through the page's world builder and run against claims and tolerances that were
committed before any run. This file reads the record: what each scenario was
held to, what it did, the disposition it earns, what changed, and what this
change did not run. It changes no world, row, geometry entry, setting or lesson
step. Four cards change (both languages). No committed bound moved.

| What                                    | Where                                                                                                          |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Claims and tolerances (committed first) | `tests/fixtures/scenario-review/moons-claims.json`                                                             |
| Runner                                  | `tools/scenario-review-moons.mjs` (`node tools/scenario-review-moons.mjs [--only a,b] [--rates 60] [--write]`) |
| Record                                  | `tests/fixtures/scenario-review/moons-record.json`                                                             |
| Test                                    | `tests/scenarioReviewMoons.test.js`                                                                            |
| Ledger rows                             | `docs/catalog-ledger.json`, `scenarios` sheet, owner 464                                                       |
| Register                                | D-R4-464-01 to D-R4-464-05                                                                                     |

## How each was run

- **Stepping.** The five gravitational members run from their own row (speed,
  cap, integrator) for the time in their line, the way the page steps
  (`frameAdvance`, `substepPlan`, one `updatePhysics` per piece), at 30, 60 and
  120 frames a second. Seed 1, and `audit` and `audit-2` for `earth-moon-system`
  (its Moon's phase is drawn). Helpers are those of `tools/scenario-review.mjs`.
- **Ring members.** `ring-gap` and `roche-pass` keep the procedure and the
  committed bounds of `tools/tides-scenarios.mjs`; the record reads that tool's
  legs (`tests/fixtures/tides/display-record.json`, unchanged: re-running the
  tool gives the same figures) and the claims about what the build declares are
  read from the built world. They are not run at 30, 60 and 120 frames a second.
- **Tolerances.** A card number within 2% (a rounded figure within half a unit
  of its last digit), a count by equality, "stable" no body lost, a pattern by
  its own measure. After the first run, two claims about Pluto were superseded
  and two reader faults fixed; the addendum in the claims file says which and
  why, and the superseded rows stay failing on the record.

## The per-member table

| Member                     | Claim, result                                                                                                                                                                                                                                   | Verdict              | Disposition                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------- |
| `earth-moon-system`        | masses 0.0123 pass; drawn size ratio 0.25 (0.2727), separation 2.917 radii (60.3) and the period in Kepler years at G = 9000, 118.75 (0.0748) fail; circular within 0.11% over three Moon periods; 2,985 steps a period                         | REFRAME              | the card says masses and diameters are real and the distance is a diagram's (D-R4-464-03) |
| `galilean-resonance`       | periods 1 : 2.0075 : 4.043 : 9.431, axes 1 : 1.591 : 2.538 : 4.465, scale 100.001, Callisto 0.033% from 7:3, Laplace about 183 degrees with a 6 degree swing, all pass; Europa 0.3647% longer than two Io years against the card's 0.37% fails  | REFRAME (one number) | card says 0.36%; world untouched; Jupiter stays a star                                    |
| `broken-laplace-resonance` | Europa's axis 1.010; the argument turns 367 to 368 degrees in 46 Io orbits (288 to 432); 8.0 degrees an Io orbit against 7.83                                                                                                                   | KEEP                 | REVIEWED CLEAR                                                                            |
| `pluto-and-neptune`        | axes 30.07 and 39.40 AU; 266 years a second (270); over two libration periods the ratio is 1.50007 and the argument ranges 99.7 to 260.3 about 179.4; minimum separation 16.56 AU; the third body is bound (energy -0.244, axis 1.36 Neptune's) | REFRAME (the name)   | card says it is bound; the geometry name stays because `when-orbits-lock` names it        |
| `jupiter-trojans`          | L4 within 1e-6 degrees; L3 probe leaves; Patroclus 12.44 Jupiter years (12.5); wide probe circulates; 534 steps a year                                                                                                                          | KEEP                 | REVIEWED CLEAR                                                                            |
| `ring-gap`                 | built claims pass (95.16 Earth masses, 200 particles, resonance at 63 inside 52 to 76, shepherd at 72, moons 15,000 and 3,400,000 times Mimas and Pan); thinning 0.776 (0.75), lane 0.94 (0.6) and excitation 1.12 (3) fail                     | REFRAME              | card says what the legs show (D-R4-464-04)                                                |
| `roche-pass`               | periapsis 1.297 radii (1.3); stretch 16.2 (4); control 1.24 (2)                                                                                                                                                                                 | KEEP                 | REVIEWED (460's decision on its control is not recorded on v4)                            |

### What the first run of Pluto got wrong

Read from 1.1 Pluto turns of the true longitude, the period ratio is 1.469
(Pluto's eccentricity 0.249 makes the angle non-uniform), and in the card's own
37,500 t (266 model years, 74 s of play at the card's pace) the argument sits
near 100 degrees because the published libration period is 19,670 years. Both
readings are recorded failing. The superseding claims use mean longitude and two
libration periods (39,340 model years, about 100,000 steps at each rate): ratio
1.50007 and the argument 99.7 to 260.3 degrees about 179.4 (published amplitude
82). At the card's pace one libration is 73.7 s of play: the swing is seen over
a minute or two, so the "event within 60 s" check of the scene record is a
finding for the maintainer, not a claim this run could judge.

### Jupiter as a star

`galilean-resonance` builds Jupiter as `kind: 'star'`, so the panel counts a
star. A run with the primary built as a gas giant of the same mass gave the same
periods, axes and argument to every printed digit at 60 frames a second, so a
CORRECT row is possible. It would move the one row `broken-laplace-resonance`
shares, and the prompt makes no change there, so Jupiter stays a star in the
model; 470 draws it as a giant and 461 words the count.

### The Ring Gap scan

Shepherd mass ratio at the committed run (seed 1, 20 orbits), `s4b.lane`
(bound 0.6) and `s3.thinning` (0.75); `s5` passes at every value:

| ratio    | 3e-5 (now) | 1e-4  | 1.5e-4 | 2e-4  | 2.5e-4 | 3e-4  | 1e-3  | 3e-3  |
| -------- | ---------- | ----- | ------ | ----- | ------ | ----- | ----- | ----- |
| lane     | 0.94       | 0.82  | 0.43   | 0.61  | 0.69   | 0.54  | 0.67  | 0.68  |
| thinning | 0.776      | 0.909 | 0.651  | 0.556 | 0.526  | 0.524 | 0.333 | 0.034 |

No monotone value: two pass and their neighbours fail, and `s2` fails at every
value. The scan changed no committed file.

## Lessons

No world, row, geometry entry, setting or step changed, so no taught, quoted or
graded number moved, and no lesson step was edited. `when-orbits-lock` quotes the
measured ratio 2.0075 and "0.37% away from 2" as a reading a student takes, not
the card's figure, and it names the Unbound Wanderer, so both stay. The
satellite-sequence step on Ring Gap already says the shepherd leaves no clear
lane. Nothing is handed to 345 beyond this: its budgets run on unchanged worlds.

## Questions for the maintainer

1. Build the Earth-Moon System at the true 60.3 radii (about 725 u, G re-derived
   for a stated period) and re-derive the tides numbers? Two or three framings
   would be captured first (NOT RUN here).
2. Make Ring Gap a CORRECT row with one stated shepherd mass after a multi-seed
   scan, and re-derive the investigation's counts?
3. Build Jupiter as a gas giant for both Galilean scenes once 470 and 461 land?

## Not run

Browser looks at 1366x800 and 375x812 in both languages and the scene records;
a student's discovery control (left to 476 and 477); the ring members at 30, 60
and 120 frames a second (the tides tool keeps its own step); a number-format
read by a fluent reader; local size figures (none is set as a ceiling; CI's will
say). Prerequisite 458 is NOT RUN on v4. The world golden, the geometry goldens
and the revision-1 sweep are unchanged because no world changed.
