# Gravitas

[![CI](https://github.com/gravitas-sim/gravitas-sim.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/gravitas-sim/gravitas-sim.github.io/actions/workflows/ci.yml)
<!--fact-block:doiBadge-->
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.22800609.svg)](https://doi.org/10.5281/zenodo.22800609)
<!--/fact-block-->

**An interactive astrophysics sandbox and astronomy teaching tool that runs entirely in the browser.**

[gravitas-sim.online](https://gravitas-sim.online)

Build planetary systems, orbit binary stars, collide compact objects and reproduce
systems astronomers have actually observed, then measure what happens. Gravitas
pairs a free-form gravity simulation with guided undergraduate astronomy
investigations that use it.

No account, no install, no server. It is a static site.

---

## What is in it

**<!--fact:scenarios-->61<!--/fact--> built-in scenarios**, from the Solar
System and TRAPPIST-1 to the GW150914 black-hole merger, a star torn apart by
tides, and a dense cluster relaxing over time. Each is tagged by curriculum
concept, so the scenario gallery doubles as an index an instructor can scan for
the week they are teaching.

**<!--fact:libraryInvestigations-->142<!--/fact--> guided
investigations**: <!--fact:investigations-->120<!--/fact--> that run in the
simulation, <!--fact:investigationSteps-->1604<!--/fact--> steps between them
(the table below), and <!--fact:guidedInvestigations-->22<!--/fact--> in the
Observatory, the 3-D lab and the mission lab (the Library lists all of them):

| Investigation                    | What a student does                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------------- |
| Kepler's Laws                    | Measures the shape, pacing and timing of real orbits, ending in a slope of 3/2                  |
| Why Mars Goes Backwards          | Puts the Solar System into Earth's frame and watches a retrograde loop appear                   |
| Finding Planets by Their Shadows | Measures a transit, corrects for limb darkening, recovers a planet radius                       |
| Bound, Unbound and Escape        | Works out what decides whether something comes back                                             |
| Weighing the Stars               | Uses an orbit to measure something that cannot be put on a scale                                |
| Black Holes by the Numbers       | Builds the Schwarzschild radius from scratch and tests what it does and does not mean           |
| Finding Planets by Their Tug     | Recovers a planet mass from a stellar wobble, and meets the sin i degeneracy                    |
| The Goldilocks Question          | Moves a planet, changes its star, and decides what "habitable" really means                     |
| The Missing Mass                 | Fits a real galaxy's rotation curve, fails to do it with stars alone, and finds the dark matter |
| Tides                            | Subtracts one gravitational pull from another and finds what is left over                       |

Each one asks for a prediction before it shows anything, hands the student an
instrument to measure with, plots their own readings back to them, saves progress
locally, and exports a lab report as a PDF that they submit through whatever LMS
the course already uses.

**Instructor materials.** An instructor guide and a generated answer key for each of
the <!--fact:investigations-->120<!--/fact--> investigations that run in the simulation — learning
objectives, expected observations, the numbers a student should get and the
common wrong turns — plus an adopter's guide and a curriculum map, all rebuilt
from the investigations themselves on every release so a key cannot disagree with the
investigation it answers. See [Instructor resources](#instructor-resources).

**A showcase page for instructors** at
[/teaching/](https://gravitas-sim.online/teaching/): the predict-test-measure-
revise-explain cycle the investigations are built on, how a student gets from a
prediction to a submitted report, what each instrument is for, five realistic
course-use patterns, and six demonstrations that open a real reproducible state
as an embedded figure. Public, indexed, and in English and Spanish; every count
on it is read from the catalog and the validation results when it loads.

**Tools for evaluating a section** at
[/evaluation/](https://gravitas-sim.online/evaluation/): an implementation and
fidelity checklist, a twelve-item pilot pre/post concept assessment written
against a three-investigation introductory sequence, a usability questionnaire,
an anonymous participant-code workflow for paired data, and de-identified CSV
and JSON templates with a versioned schema. `npm run evaluation:summary` reads
the exports back and prints counts, missing-data accounting, per-item before and
after, and paired change.

These are tools, and that is all they are. **No evaluation of Gravitas has been
run and no learning gain has been measured.** The assessment is
project-developed and has not been through item analysis, reliability testing or
validation against an existing concept inventory; a score on it is a score on
those twelve questions. The page collects no names, no email addresses and no
institution, transmits nothing anywhere, and says on its own surface that
institutional review is the instructor's responsibility rather than ours.

**A public account of the model** at
[/model/](https://gravitas-sim.online/model/): what the simulation calculates,
what it approximates, and what is only drawn. Worth reading before assigning
anything: the engine is Newtonian and two-dimensional, mergers are perfectly
inelastic, the gravitational-wave inspiral is phenomenological, and the jets are
cosmetic. Body sizes are drawn on a compressed scale and the canvas says so — a
Sun-like star is about eight times an Earth-like planet on screen against a real
ratio of 109, so read radii from the inspector and never off the picture. The
model page sets out the four different radii a body has under _Displayed
sizes_.

**A validation suite.** `npm run validate:physics` prints a PASS/FAIL table
of <!--fact:physicsChecks-->517<!--/fact--> checks with measured error against a
stated tolerance: orbital periods and Kepler's laws, conservation of momentum,
angular momentum and energy, the convergence order of each selectable
integrator, escape velocity, transit depth, radial-velocity semi-amplitude,
astrometric signature, habitable-zone edges, rotation curves,
Schwarzschild-radius relations, and the stored parameters for real systems
against their published sources. Every tolerance carries a written reason. See
[`PHYSICS_VALIDATION.md`](PHYSICS_VALIDATION.md).

**Instruments in the sandbox.** A draggable ruler that reads distances in AU and
kilometers, a protractor, and a stopwatch that runs on simulated time and can be
latched to a body's periapsis passages so a period is timed from closest approach
rather than by reaction time. A scale bar and an elapsed-time readout are always
on the canvas. All of it is painted onto the simulation canvas rather than into
the page, so a screenshot documents its own spatial and temporal scale: an
exported frame carries the scenario's name, the scale bar and the simulated
clock burned into it. The same Capture group records a clip of a stretch of the
run — H.264 where the browser can encode it, WebM where it cannot — with the
same three facts in every frame, a visible recording indicator, and a hard stop
at three minutes or 80 MB so a long take cannot exhaust the tab.

**Force and acceleration arrows.** For the selected body, its velocity, its total
acceleration, and one arrow per gravitational source acting on it, in colors
that cannot be mistaken for each other — plus an optional gravitational
potential-well underlay for the whole scene. The arrows come from the
acceleration the integrator actually used, not from a second calculation of it.
Aimed at one misconception in particular: on an eccentric orbit the velocity and
the force are perpendicular at periapsis and apoapsis and never within forty
degrees of parallel anywhere.

**A choice of integrator.** Symplectic Euler (the default, and what every
scenario is tuned against), Velocity Verlet, or RK4, switchable while the
simulation runs. Live energy and angular-momentum drift are measured
continuously and available to the investigations, the reliability check and
the evidence exports; the on-screen **Conservation check** that displays them
is off by default and turned on under Settings → Numerical accuracy, because
three bare percentages in the corner of a first visit were read as a fault
report by people who had not asked for one. Each scheme's convergence order and its bounded-versus-secular energy
behavior are measured in the validation suite rather than asserted.

**Three observing panels, one observer.** A transit light curve, a radial-velocity
curve and an astrometric track, each plotted from the simulation as it runs, and
all three driven by the same viewing geometry: drag the observer handle on the
canvas and every open panel re-measures from the new direction. They are how the
transit, radial-velocity and astrometry investigations are done, and they are the
place a student meets the inclination degeneracy as an observation rather than as
a caveat in a textbook.

**Deterministic chaos, measured.** The Butterfly Effect in Space runs the same
three-star system twice from starts differing by 1,500 km, and measures how fast
the two runs come apart. It distinguishes chaos from randomness, from ordinary
orbital phase drift and from integration error, and it refuses to quote a
Lyapunov time unless the log-linear fit earns one. See
[`CHAOS_INVESTIGATION.md`](CHAOS_INVESTIGATION.md).

**Orbital resonance, tested rather than asserted.** When Orbits Lock takes away
the usual definition — that the periods are in a small whole-number ratio — and
makes a student find a replacement, using a counter-example from the same
system: Callisto's period ratio with Ganymede is 0.03% from 7:3, ten times
closer to a small ratio than Pluto's is to 3:2, and Callisto is in no resonance
at all. The instrument measures the quantity that does settle it — a resonant
angle that either librates or circulates — across the Galilean 4:2:1 chain,
Pluto's 3:2 with Neptune and Jupiter's Trojans, each paired with a control that
fails the test. It reports libration, circulation, or *inconclusive*, and it
will stay inconclusive rather than guess. See
[`RESONANCE_INVESTIGATION.md`](RESONANCE_INVESTIGATION.md).

**An A/B experiment bench.** Capture a starting state, record a baseline run,
return to exactly that start — same seed, same clock, same object identities,
same integrator and frame — change one variable, record a second run, and
compare the two on a shared simulated-time axis. It names the parameter that
differed, warns when more than one did, exports a combined CSV and a JSON
provenance manifest, and puts the setup (never the recorded results) in a share
link. See [`AB_EXPERIMENT_BENCH.md`](AB_EXPERIMENT_BENCH.md).

**Reference frames.** Re-express every position and every trail as a chosen body
would see them. Unlike following the camera, this redraws the recorded paths, so
putting the Solar System into Earth's frame makes Mars trace the retrograde loop
that the geocentric model was invented to explain. See
[`REFERENCE_FRAMES.md`](REFERENCE_FRAMES.md).

**Dark matter.** An optional halo that changes the force law rather than the
picture, with a rotation-curve panel plotting orbital speed against radius for
every body beside the curve the visible mass alone would produce. Switch the halo
on and a falling curve flattens. See [`DARK_MATTER.md`](DARK_MATTER.md).

**Tides.** Tidal stress computed as the difference between the pull on a body's
near side and the pull on its center, with the Roche limit drawn where that
difference overcomes the body's own gravity — which is what tears a star apart in
the Tidal Disruption Event scenario.

**An object inspector.** Select any body for its mass, radius, speed, orbital
elements about whatever it is actually orbiting, and its energy budget. See
[`OBJECT_INSPECTOR.md`](OBJECT_INSPECTOR.md).

**A spacetime view.** An optional 3-D panel showing the scene as a rubber sheet
dipping around each mass, framed to whatever scenario is loaded.

**Embed mode and lecture mode.** `?embed=1` on any share link gives a chrome-free
figure that drops into a course page or an LMS in an iframe, sized to its frame
and carrying its own scale bar. The figure builder at `/figure/` makes one
without editing a URL: how it opens and looks, a title and caption, a live
preview and markup to copy. A page can play, pause, reset or load a figure
through a small versioned message contract that obeys only the origin it was
told to ([EMBEDDING.md](EMBEDDING.md)). Lecture mode fills the screen for
projection:
larger type, the Daylight theme, a spotlight pointer, and arrow keys that step
through a prepared sequence of links.

**The Observatory.** `/observatory/` works with authentic data rather than
simulated worlds:
- observation dataset packages, pinned and checksummed, with their records;
- a measurement pipeline;
- model fits with uncertainties;
- a notebook that keeps the evidence;
- two guided suites: finding exoplanets in TESS light curves, and reading a
  cluster's stellar populations.

An opt-in panel imports a star's Gaia epochs live from CDS. No investigation depends on
it. See [`EXOPLANET_OBSERVATORY.md`](EXOPLANET_OBSERVATORY.md) and
[`STELLAR_POPULATIONS.md`](STELLAR_POPULATIONS.md).

**An experiment runner.** `/experiments/` varies one or two settings over a
range, runs every value with several seeds, each in a Worker of its own, and
reports what changed, with a manifest that runs it again ([`EXPERIMENTS.md`](EXPERIMENTS.md)).

**A catalog.** `/catalog/` lists what Gravitas offers beyond its investigations (data,
courses and instruments), each reviewed before it was listed. An installed
one works offline
([`CATALOG.md`](CATALOG.md)).

**A scenario studio.** `/studio/` makes a scenario as data rather than code:
its settings, its bodies as an orbital system or as positions and velocities,
its seed, and the panels and tools it opens with, in English and Spanish. Every
field is checked where it is typed, with undo, drafts kept in the browser and a
raw JSON view, and the result is a file the SDK validates and packages or a
link Gravitas opens ([STUDIO.md](STUDIO.md)).

**An investigation composer.** `/studio/lesson/` composes a guided investigation
as data: predictions marked at a later step, explorations, measurements,
questions written in place or drawn from a versioned bank with scored,
controlled variants, and remediation shown only after a wrong answer, every
word in English and Spanish side by side. It is judged by the same checker as
every investigation Gravitas ships and previews in the real investigation engine
([COMPOSER.md](COMPOSER.md)).

**Course packages.** `/studio/course/` assembles a course from what Gravitas has:
investigations, activities cut from them, simulations, data and readings, in units,
with objectives, prerequisites, time and optional introductory and advanced
paths, in English and Spanish. It pins every investigation so an archived course can
say what it was made with, reviews what has changed since, and makes the
course's links, embeds, manifest and printable syllabus. `/course/` is what
students open, and it works offline. Gravitas ships an introductory astronomy
course made this way ([COURSE_PACKS.md](COURSE_PACKS.md)).

**A 3-D dynamics kernel.** A small-N Newtonian engine in 3-D, 2 to 50 bodies
and test particles, run only in Worker realms of its own:
- symplectic fourth-order integration by default, and an adaptive scheme for
  close approaches;
- mergers, orbital elements and frames;
- the same bytes in every browser from the same numbers;
- validation against analytic and published reference problems in the check
  registry.

**The 3-D lab** at `/3d/` plays those systems as they run, in WebGL:
- orbit, pan and zoom, face-on and edge-on looks at any orbit, and
  perspective or orthographic projection;
- barycentric, body-centered and rotating frames;
- trails, height lines to the reference plane, and velocity arrows;
- distances, angles and orbital elements measured from the numbers.

A legend under the view states every scale the picture could suggest. Every
number is also in tables that work without WebGL, and the keyboard does
everything the pointer does. `/lab3d/` is the kernel's diagnostic page
([LAB3D.md](LAB3D.md)).

The lab's investigations each ask what a flat model cannot hold:
- an orbit's plane;
- whether a tilted orbit eclipses its star;
- two orbits' planes;
- the Kozai-Lidov cycle a distant third body drives.

Each takes a prediction, a measurement and a statement of where the model
stops, and ends in a report file ([LAB3D_CURRICULUM.md](LAB3D_CURRICULUM.md)).

**The mission-design core** at `/mission/` is a diagnostic page for
educational astrodynamics on the same engine:
- impulsive transfers between circular orbits, and plane changes;
- rendezvous and phasing;
- Lambert's problem;
- patched-conic transfers between the planets, and transfer windows;
- unpowered flybys.

Every solver reports how it converged, or refuses a problem it cannot
answer with confidence. The 3-D kernel checks every answer independently.
Answers save as plan files that keep inputs, model and results apart. It
is not operational mission design or navigation ([MISSION.md](MISSION.md)).

**The mission lab** at `/mission/lab/` flies one mission to Mars on JPL's
DE441 ephemeris, in three guided parts:
- a rendezvous with a depot in Earth orbit;
- the 2026 launch window and its trade-offs;
- the patched-conic design against the same spacecraft flown directly
  under the Sun and the planets.

Students measure why the design misses Mars by millions of kilometers, and
explain it. The ephemeris is a compact package built once from JPL Horizons,
with every request and checksum recorded, so the lab needs no remote
service and works offline ([MISSION_LAB.md](MISSION_LAB.md)).

**Spanish.** The interface ships in <!--fact:locales-->2<!--/fact--> languages
— <!--fact:localeNames-->English, Español<!--/fact--> — from a catalog
of <!--fact:uiStrings-->15910<!--/fact--> strings, and
all <!--fact:investigations-->120<!--/fact--> investigations are translated. A
translation carries only words: no scenario name, no seed, no widget id and no
numeric answer can be reached from a locale file, so a mistranslation cannot
change what an investigation measures.

**Data export.** The recorded timeline as CSV, plus the light curve, with a
companion Colab notebook in [`notebooks/`](notebooks/) that reads it. Every
column names its own unit (`t_days`, `x_au`, `vx_kms`, `r_au`, `E_kin_J`), and
each row records what the body is orbiting, so a student can fit a period, plot
the Kepler relation and measure the slope without first having to ask what the
numbers mean.

**Shareable links.** Any configuration encodes into the URL. Hand out
`gravitas-sim.online/#<state>` as an activity and every student opens the same
system; a student can send one back as their answer. Nothing touches a server.

---

## Running it locally

Requires Node 22 or newer (`engines` in `package.json`). CI runs 22, which
is the version in `.nvmrc`; development is on 24.

```bash
npm install
npm run dev
```

That serves the repository root at `http://localhost:8003`. The unbundled sources
run directly, so debugging never requires a build step.

### Everything else

```bash
npm test                  # <!--fact:jestTests-->26280<!--/fact--> tests across <!--fact:jestSuites-->836<!--/fact--> suites
npm run validate:physics  # the physics validation table
npm run e2e               # browser smoke tests, against the sources
npm run lint              # eslint
npm run format:check      # prettier
npm run build             # bundle + minify into dist/
npm run preview           # build, then serve dist/ at :8004 as a preview (needs the passphrase)
npm run docs:check        # the counts in the docs still match the source
npm run manual            # rebuild the user manual PDF from manual/*.tex
```

`npm run build` needs the instructor passphrase, because it re-encrypts the
teaching materials on the way past. Without one it stops and says so, which is
what a fresh clone or a release archive will see. Build with `npm run build:ci`
instead: it renders every instructor guide and answer key for real and encrypts them with a
random throwaway secret, so the site builds and the materials in it cannot be
opened by anyone — including us. `npm run archive:check` restores the archive
into a temporary directory and does exactly this, end to end.

`npm run build` writes a bundled `dist/` for testing and previewing; it is not
what gets published. `dist/` has no `sw.js` or `sw-manifest.js`, and the live
site is the committed root tree, which the release job in `.github/workflows/ci.yml`
publishes (see [RELEASE.md](RELEASE.md)). Preview `dist/` with `npm run serve:dist`.
It reports what the browser downloads at start-up separately from what is deferred:

| What                   | Size                                                   | Files / chunks                                |
| ---------------------- | ------------------------------------------------------ | --------------------------------------------- |
| CSS                    | <!--fact:buildCss-->222<!--/fact--> KB                 | 1                                             |
| JavaScript at start-up | <!--fact:buildStartupJs-->560<!--/fact--> KB           | <!--fact:buildStartupFiles-->58<!--/fact-->   |
| JavaScript on demand   | <!--fact:buildDeferredJs-->10318<!--/fact--> KB         | <!--fact:buildDeferredChunks-->1048<!--/fact--> |
| **Initial download**   | **<!--fact:buildInitialDownload-->783<!--/fact--> KB** |                                               |

Those figures are the last build's, to the nearest kilobyte, and are written
into the page by `npm run docs:sync` from `dist/build-summary.json` rather than
typed.

### Development tools

```bash
npm run perf                # frame-time profile across representative scenarios
npm run validate:scenarios  # conservation-law audit of the shipped scenarios
node tools/small-body-sweep.mjs   # asteroid/comet behavior across every
                            #   scenario that has them, before-and-after diffable
npm run validate:links      # every internal link and anchor resolves
npm run thumbnails          # regenerate every scenario thumbnail
npm run thumbnails:check    # verify the committed set without capturing
npm run docs:facts          # print every count the documentation cites
npm run docs:sync           # write those counts into the docs and the manual
```

`npm run perf` and `npm run thumbnails` drive the real application in headless
Chromium via Playwright, which is a dev dependency and ships in nothing. See
[`tools/README-thumbnails.md`](tools/README-thumbnails.md).

---

## How it is put together

Vanilla ES modules. No framework, no build step required for development,
esbuild for production.

```
index.html          the application shell
css/
  tokens.css        design tokens: four themes, one palette each
  styles.css        the historical layer
  components.css    the shared component language
  page.css          the document pages
js/
  main.js           start-up coordination, and nothing else
  physics.js        the N-body engine
  render.js         the draw loop
  ui.js             panels, inspector, settings
  investigations.js the guided-lesson engine
  data/             scenario catalog, lesson content, concept tags
  i18n/             the message catalogs and the locale machinery
  *Widgets.js       the instruments lessons measure with
model/              the public physics-model page
teaching/           the public showcase page for instructors
instructors/        the instructor area; instructors/submissions/ reviews hand-ins
evaluation/         printable pilot instruments for evaluating a section
observatory/        the Observatory: data, measurement and the guided suites
catalog/            the curated catalog of extensions, and its archives
experiments/        the experiment runner
figure/             the figure builder, and embeds
studio/             the Scenario Studio; lesson/ the composer, course/ the course builder
course/             the course home students open
lab3d/              the 3-D kernel's diagnostic page
3d/                 the 3-D lab and its guides
mission/            the mission-design core; lab/ the mission lab
capabilities/       the capability-package manifests
data-packs/         observation data-pack manifests (pinned sources)
ephemeris-packs/    the ephemeris pack's manifest (pinned JPL Horizons answers)
sdk/                the extension SDK: a command line, a library, four schemas
extensions/         extensions built with the SDK outside the core
vendor/             three.js and the fonts, vendored
history/            the first Gravitas, kept as it was
docs/               generated inventories (capabilities, lesson scenes)
manual/             LaTeX source for the user manual PDF
notebooks/          the Colab notebook that reads an exported CSV
validation/         the physics validation page and its data
spike/              a prototype kept as evidence (MULTI_WORLD_DECISION.md); not published
tools/              build and development tooling; not published
tests/              jest; not published
e2e/                the Playwright browser suite; not published
```

Two conventions worth knowing before changing anything:

- **CSS is layered.** The order is `tokens, base, legacy, components,
overrides`. Component rules win on layer order alone, which is why they need
  no `!important`. Color belongs in `tokens.css`; nothing else should carry a
  hex value.
- **One source of truth per fact.** Scenario titles, summaries, concept tags and
  thumbnails all live in `js/data/scenarioInfo.js` and every surface reads from
  it. The gallery filters by one concept and free text together, as an
  intersection; search covers a scenario's key, title and summary and both the
  ids and display names of its tags, and an unknown tag id returns nothing
  rather than everything. The same goes for investigation content and the habitable-zone model. Tests
  enforce this in several places, and the counts in this file are written by
  `npm run docs:sync` from the catalog rather than typed.
- **User-visible text is a message id.** Interface strings live in
  `js/i18n/en.js` and are reached through `t('some.id')` or a `data-i18n`
  attribute; `js/i18n/es.js` carries the Spanish. A string added to one catalog
  and not the other fails `npm test`.

The guided-investigation system is roughly half the application by weight and loads only
when someone asks for it; so does Three.js, which backs the spacetime
view. The charts are one component, `js/plot/chart.js`, fetched on first use.

---

## Browser tests

`npm test` covers the physics and the data; it cannot tell you whether the
application still works. That is what the Playwright suite in [`e2e/`](e2e/) is
for. It drives a real browser through the workflows that matter — loading a
scenario, inspecting an object, opening the three observing panels and moving the
shared observer, walking a guided investigation and generating its PDF report, restoring
a shared link, taking a screenshot and recording a clip, opening the spacetime
view, embed and lecture modes, and a phone layout — and fails on any uncaught
exception or `console.error` along the way.

```bash
npx playwright install chromium   # once
npm run e2e                       # the suite, against the sources
npm run e2e:headed                # watch it happen
npm run e2e:ui                    # the Playwright inspector
npm run e2e:report                # open the last HTML report
```

The suite is <!--fact:e2eTests-->5338<!--/fact--> tests
in <!--fact:e2eFiles-->307<!--/fact--> files and takes several minutes in
Chromium.

Some notes on how it is put together, because two of the choices are not
obvious:

- **It runs against the unbundled sources by default.** The tests reach into the
  running application with `import('/js/physics.js')` so they can read the body
  list, check for NaNs and load a scenario on a fixed seed. That cannot work
  against `dist/`, where those modules are bundled into hashed chunks.
- **So the built site gets its own spec.** `e2e/production.spec.js` touches
  nothing but the DOM and runs against `dist/`, defending what the source suite
  structurally cannot reach: chunk splitting, deferred imports, and assets the
  build forgot to copy. The self-containment, accessibility-parity and
  sonification-text specs run there too, minus the tests that compare against
  a module's own arrays.

  ```bash
  npm run build:ci && npm run e2e:dist   # the dist/ specs against dist/
  npm run e2e:all                     # both targets
  ```

Chromium runs on every change. Firefox and WebKit are run by CI on every push
to `main` and `v3`, weekly, and when the workflow is started by hand - not on a
pull request - and can be run locally:

```bash
npx playwright install firefox webkit
GRAVITAS_E2E_BROWSERS=firefox,webkit npm run e2e
```

There are no whole-application screenshot comparisons, deliberately: the output
is a moving simulation and such a test would fail on every commit for reasons
nobody could act on.

---

## Continuous integration

Every pull request runs [`.github/workflows/ci.yml`](.github/workflows/ci.yml):
formatting, lint, the link checker and the thumbnail manifest; the jest suite,
which holds the physics validation table, in three duration-balanced shards that
a report job merges and checks (`tools/jest-shards.mjs`); a production build;
and the browser suite against both the sources and the built artifact. Firefox
and WebKit are added on every push to `main` and `v3`, on the weekly schedule
and on a manual run, but not on a pull request.

Two things worth knowing if you are working on CI itself:

- The build job runs `npm run build:ci` rather than `npm run build`. The only
  difference is the instructor materials, which are normally encrypted with a
  passphrase that is not in the repository — and a pull request from a fork
  cannot read repository secrets, so every external contribution would fail.
  `build:ci` renders every instructor guide and answer key for real, which is where
  breakage actually happens, and encrypts them with a random throwaway secret.
  The result is deliberately undecryptable and is never published.
- Branch protection should require the single `CI` job rather than the
  individual ones. It aggregates the rest, so the rule does not need editing
  every time a job or a matrix entry is added.

---

## Validation

The model page says what Gravitas calculates and what it approximates.
[`PHYSICS_VALIDATION.md`](PHYSICS_VALIDATION.md) says what has been _checked_,
and against what.

```bash
npm run validate:physics
```

That is <!--fact:physicsChecks-->517<!--/fact--> deterministic checks, about
two minutes, printed as a table of measured value, expected value, error and
tolerance. Five kinds, and the table labels each: closed-form arithmetic,
quantities measured by running the N-body engine, literature values with their
sources named, educational approximations validated against the equation they
claim to use rather than against reality, and one empirical check that compares
a prediction against the observed sky.

Every tolerance has a written justification, because a tolerance without one is a
number chosen to make a test pass. The integrated tolerances are derived from the
integrator's convergence order, which the suite measures rather than assumes; the
published ones from the precision the reference is quoted to.

The same checks run in `npm test`, so a physics regression fails a pull request.
`npm run validate:scenarios` extends the conservation audit to
all <!--fact:scenarios-->61<!--/fact--> shipped scenarios in a real browser, and
names, per scenario, which documented departures it has switched on — static
black holes, one-way gravity and the dark-matter halo all conserve less than the
full model does, on purpose.

The write-up also records what is _not_ validated, and the two physics bugs this
pass found and fixed: an integrator that advanced bodies one at a time and so
broke Newton's third law, and a scenario that turned out to have no gravity in it.

---

## Instructor resources

All <!--fact:instructorDocuments-->1185<!--/fact--> documents are generated from
the investigations at build time and live at
[gravitas-sim.online/instructors/](https://gravitas-sim.online/instructors/):

- <!--fact:investigations-->120<!--/fact--> instructor guides
- <!--fact:investigations-->120<!--/fact--> answer keys
- <!--fact:activityDocuments-->8<!--/fact--> classroom-activity instructor guides and
  student worksheets, across <!--fact:activities-->3<!--/fact--> activities
- an adopter's guide and a curriculum map

Each is downloadable on its own — the activities individually as well as the
investigations — or all of them together as one archive.

They are behind a passphrase, and the honest description of what that means is on
the page itself: the site is static, with no server to check a credential
against, so the materials are AES-GCM encrypted at build time and decrypted in
the browser. That is real protection against casual discovery and against a
student who finds the URL. It is not protection against a determined attacker
with the ciphertext, and the page says so.

Instructors can request the passphrase through the contact link on that page.

Nothing on [/teaching/](https://gravitas-sim.online/teaching/) is behind it. That
page is the one to send to a colleague, a department or a curriculum committee:
it describes how the investigations work and lets a reader run six of the
demonstrations without installing, registering or asking anyone for anything.

---

## Documentation

[**Gravitas User Manual**](Gravitas_User_Manual.pdf) — the manual for people
using the simulation rather than building it: the interface, the instruments, the
investigations, the scenario catalog and what the model does and does not claim.
It is written in LaTeX in [`manual/`](manual/) and rebuilt with `npm run manual`;
its counts come from the same source as this page's.

[`DOCUMENTS.md`](DOCUMENTS.md) maps every document in the repository root and every
generated artifact; a second maintainer starts at
[`MAINTAINER_ONBOARDING.md`](MAINTAINER_ONBOARDING.md).

Topic documents, each about one part of the application and written when that
part was built:

| Document                                                           | What it covers                                                                                                                                 |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| [`PHYSICS_VALIDATION.md`](PHYSICS_VALIDATION.md)                   | Every validated claim, its tolerance, and the reason for that tolerance                                                                        |
| [`SANDBOX_INSTRUMENTS.md`](SANDBOX_INSTRUMENTS.md)                 | Ruler, protractor, stopwatch, the always-on scale bar, screenshots and clip recording                                                          |
| [`LEARNING_STUDY.md`](LEARNING_STUDY.md)                           | A design, not a study: the learning-outcome study a section could run, the validation plan for the twelve pilot items, data handling and what the platform would have to log. No data collected, no review held|
| [`AB_EXPERIMENT_BENCH.md`](AB_EXPERIMENT_BENCH.md)                 | Controlled A/B experiments: the canonical captured state, why runs are sequential, alignment, storage and export                               |
| [`CHAOS_INVESTIGATION.md`](CHAOS_INVESTIGATION.md)                 | The chaos investigation: why the Lagrange equilateral configuration, the divergence definition, and the evidence it is not a timestep artifact |
| [`RESONANCE_INVESTIGATION.md`](RESONANCE_INVESTIGATION.md)         | The resonance investigation: the resonant angles, the three verdicts and why one of them is a refusal, the four scenarios and their measured values |
| [`EXOPLANET_OBSERVING.md`](EXOPLANET_OBSERVING.md)                 | The transit, radial-velocity and astrometry panels and the shared observer                                                                     |
| [`EXOPLANET_OBSERVATORY.md`](EXOPLANET_OBSERVATORY.md)             | Investigations with real TESS light curves in the Observatory: what each checks, the data and licenses, and the approximations left               |
| [`STELLAR_POPULATIONS.md`](STELLAR_POPULATIONS.md)                 | Investigations with SDSS spectra and photometry, SEGUE, MIST and TESS: what each checks, the platform they reuse, the data and licenses           |
| [`REFERENCE_FRAMES.md`](REFERENCE_FRAMES.md)                       | Re-expressing the scene in another body's frame                                                                                                |
| [`DARK_MATTER.md`](DARK_MATTER.md)                                 | The halo, the rotation-curve panel and the investigation built on them                                                                                |
| [`OBJECT_INSPECTOR.md`](OBJECT_INSPECTOR.md)                       | The per-body readout and its orbital elements                                                                                                  |
| [`ORBITAL_SYSTEM_BUILDER.md`](ORBITAL_SYSTEM_BUILDER.md)           | Building a hierarchical system from orbital elements: the construction, its checks, and the file it saves                                      |
| [`STUDIO.md`](STUDIO.md)                                           | The Scenario Studio: what a scenario file holds, its checks and cautions, how it opens, and what still needs the source                        |
| [`COMPOSER.md`](COMPOSER.md)                                       | The Investigation Composer: the package and bank formats, variants from vetted relations, remediation, translation, and what it does not do     |
| [`COURSE_PACKS.md`](COURSE_PACKS.md)                               | Course packages: the format, pins and the reviewed upgrade, the checks, links, the course home, the manifest and the course Gravitas ships      |
| [`LAB3D.md`](LAB3D.md)                                             | The 3-D small-N kernel: its state format, integrators, runs, API, experiments, validation and limits                                         |
| [`LAB3D_CURRICULUM.md`](LAB3D_CURRICULUM.md)                       | Orbits in three dimensions: the 3-D lab's investigations, their concept map, the physics that checks them and the model's limits              |
| [`MASS_UNITS.md`](MASS_UNITS.md)                                   | How masses are stored, displayed and converted                                                                                                 |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)                             | The shared controls: field, input, select, textarea, file, range, toolbar, buttons; their states, tokens and accessibility                     |
| [`NUMBER_TYPOGRAPHY.md`](NUMBER_TYPOGRAPHY.md)                     | How numbers are formatted, and why                                                                                                             |
| [`OFFLINE_AND_LOW_END.md`](OFFLINE_AND_LOW_END.md)                 | Offline support and the low-end quality tier: what is precached and why, which of the <!--fact:investigations-->120<!--/fact--> investigations, and an estimate (not a measurement) of what a 2019 Chromebook gets |
| [`PERFORMANCE_PROFILING_GUIDE.md`](PERFORMANCE_PROFILING_GUIDE.md) | How to profile a change                                                                                                                        |

Four documents that were records of finished work, not descriptions of the
application, are kept in [`docs/archive/`](docs/archive/), each headed with the
date it was archived and what superseded it:
[`UI_PERFORMANCE_AUDIT.md`](docs/archive/UI_PERFORMANCE_AUDIT.md),
[`PERFORMANCE_OPTIMIZATIONS_SUMMARY.md`](docs/archive/PERFORMANCE_OPTIMIZATIONS_SUMMARY.md),
[`SCENARIO_FIXES.md`](docs/archive/SCENARIO_FIXES.md) and
[`SCENARIO_GALLERY.md`](docs/archive/SCENARIO_GALLERY.md).

---

## Getting help, and getting involved

| | |
| --- | --- |
| Something is wrong | [`SUPPORT.md`](SUPPORT.md) — what makes a bug report fixable here |
| I want to use this in a class | [`SUPPORT.md`](SUPPORT.md), and [/teaching/](https://gravitas-sim.online/teaching/) |
| Which browsers are supported | [`SUPPORT.md`](SUPPORT.md#supported-browsers-and-devices) — generated from what CI runs |
| What happens if the maintainer is away | [`CONTINUITY.md`](CONTINUITY.md), and [`TOOLCHAIN.md`](TOOLCHAIN.md) for how versions move |
| I want to change something | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| I found a security problem | [`SECURITY.md`](SECURITY.md) — please do not open an issue |
| How people are expected to behave | [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) |
| I want to cite this | [`CITATION.cff`](CITATION.cff), and below |

## Contributing

[`CONTRIBUTING.md`](CONTRIBUTING.md) has the setup, the conventions and the
checks a pull request has to pass. Issues and pull requests are welcome,
particularly:

- **New investigations.** The investigation format is declarative and reasonably
  pleasant to write against; `CONTRIBUTING.md` describes its shape.
- **Translations.** The interface is fully extracted into message catalogs and
  Spanish is shipped, so a new language is now a copy of `js/i18n/en.js` with
  its values translated, plus a row in `LOCALES`. Investigation translations are
  separate, per-investigation, and optional.
- **Scenarios.** New ones, or better initial conditions for an existing one:
  every scenario is a data entry in `js/data/scenarioInfo.js` plus its settings.

Before opening a PR: `npm test`, `npm run lint`, `npm run format:check`,
`npm run docs:check` and `npm run build:ci` should all pass, and CI runs all of
them plus the browser suite. (`npm run build` is the same build with the real
instructor passphrase, which only a release needs.) If the change touches physics, run
`npm run validate:physics` and say what moved. If it touches the interface, run
`npm run e2e`.

---

## Citing Gravitas

If you use Gravitas in teaching or research, please cite it. Every release is
archived on Zenodo.

<!--fact-block:citation-->
> Ziegler, C. (2026). *Gravitas: an interactive astrophysics sandbox for teaching*
> (Version 3.0.0) [Computer software]. Zenodo.
> <https://doi.org/10.5281/zenodo.24181005>

| | |
| --- | --- |
| **This version (3.0.0)** | [10.5281/zenodo.24181005](https://doi.org/10.5281/zenodo.24181005) |
| **All versions** | [10.5281/zenodo.22800609](https://doi.org/10.5281/zenodo.22800609) |

The paper describing Gravitas is *Gravitas: A Browser-Based Astrophysics Laboratory for Prediction, Measurement, and Discovery*
(arXiv:2609.19327, <https://doi.org/10.48550/arXiv.2609.19327>). Cite the software above for what your students ran,
and the paper for the design it describes.
<!--/fact-block-->

**The two identifiers are not interchangeable.** Cite the **version DOI** when a
result depends on what the software did — which, for anything reproducible, is
always. It names one release and will never point anywhere else. The **concept
DOI** resolves to whichever release is newest, which is what the badge above
uses and what belongs in a "cite the software" link; it is the wrong thing to
put in a methods section.

[`CITATION.cff`](CITATION.cff) carries the same metadata in machine-readable
form — the "Cite this repository" button in the GitHub sidebar reads it, and so
do reference managers.

---

## Acknowledgment

Gravitas began as a SURE project at Stephen F. Austin State University and was
funded by the SFA COSM.

---

## License

Two licenses, because this is two kinds of work.

- **The software is MIT.** See [`LICENSE`](LICENSE).
- **The original teaching material is CC BY 4.0** — every investigation, the
  instructor guides, the manual, the documentation and the original figures.
  See [`LICENSE-CC-BY-4.0.md`](LICENSE-CC-BY-4.0.md). Put an investigation in a
  course package, translate it, cut it down: no permission needed, just credit.

[`LICENSES.md`](LICENSES.md) says exactly which files each one covers.
[`NOTICE`](NOTICE) carries the third-party attributions, each under its own
license:
- three.js and three font families;
- the Transit of Venus photograph;
- the GWOSC strain data;
- the MIST tracks and isochrones;
- SDSS spectra, photometry and SEGUE parameters;
- TESS light curves from MAST;
- a Gaia DR3 answer kept for tests;
- the JPL Horizons (DE441) planetary states.

Scenario data uses published values for real systems; sources are noted at
[/model/](https://gravitas-sim.online/model/).

---

Built by [Carl Ziegler](https://carlziegler.space/).

<!-- Listed in DOCUMENTS.md. -->
