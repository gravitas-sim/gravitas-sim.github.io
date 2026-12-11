# The student lesson route: what each remaining option buys, and what it costs

**Investigation. Nothing in this change ships: no source file, test, budget,
ceiling or threshold is edited.** The options below were built in scratch copies
of the tree, only so they could be measured, and none of that code is in this
pull request. The choice among them is the maintainer's.

The student lesson route (a link to `/#investigation=<id>`, cold, mid-range
phone profile, service worker blocked, gzip on HTTP/1.1, median of three) reads
160 requests and 1,129 kB for Kepler's Laws and 168 requests and 1,131 kB for
Io's Fire, against the table's 154 requests, 1,120 kB and 11.1 s. Time is met.
Requests miss by 6 and 14, bytes by 9 and 11 kB. D-R4-REQ-01 to D-R4-REQ-03
made the safe subset of the repair (two changes) and left the options measured
here; D-R4-412-02 (R-IV-3) asks for this measurement before any of them is chosen.

## Answer

- **No single option reaches the targets on both routes.** Kepler's Laws is
  reached by lesson-engine deferral (152 requests) or by the scenario modules
  (154, or 151 with the three registry imports that pin them); Io's Fire needs
  14 requests and the best single option removes 8.
- **Two options together do: the lesson engine's answer modules and the scenario
  modules (with the three registry imports that pin them).** Measured, three
  runs: Kepler's Laws 143 requests, 1,078 kB, 9.8 s; Io's Fire 152 requests,
  1,080 kB, 9.7 s; Home 132 to 123 requests. Both are inside 154 and 1,120 kB
  with room, and time to usable does not move beyond the spread of the runs.
- **The other three options do not belong in the first repair.** One generated
  stylesheet saves 5 requests and 5 kB and adds 94.6 kB (gzipped) to the
  first-visit tier, which has no room. The notebook, share and sound modules
  save 4 requests but change what the speaker button and the capture sink do at
  start-up. The physics engine's conditional parts save 3 requests, not 4
  (two of the four modules run every step), and make a missed gate throw.
- **The price is bytes in tiers that have no room, not the lesson route:** the
  pair adds 2,735 B to the first-visit tier and 8,932 B to the deferred tier and
  takes 10,618 B off the initial download (all local, Node 22, section
  "Cost to the other tiers"). Landing it needs the maintainer's authorization of
  those two raises (or equal savings), and a student's first answer on a slow
  link waits one 2.4 kB file (about 0.2 s measured, against 0.01 s now).

The recommendation, the reason, and the smallest repair prompt are at the end.

## What was measured, and how

**Instrument.** `node tools/route-harness.mjs --routes keplers-laws,ios-fire,home
--runs 3 --cold-only` (and `--locale es` for Spanish), the harness of D-R4-412-01
IV-3, served from the sources, which is what the site publishes. Requests are
the browser's own count to the origin until the route is usable (the Next button
is visible); transferred bytes are what the browser reports on the wire, headers
included. "After the first action" is the same count once the first control
has been used and the network has been quiet for a second (it shows whether a
request was removed or only moved later). Counts and bytes are the same on every
load; only time varies.

**Conditions.** One Linux virtual machine, 4 vCPU, 15 GiB, software rendering,
no GPU; Node 22.23.5; headless Chromium 158.0.8127.88 (revision 1243, reached
through links at the 1248 path the pinned Playwright 1.64.0 asks for, so not the
pinned toolchain's own browser); profile `mid-range-phone` (CPU 6x, 1.6 Mbps
down, 150 ms, 384 MB heap, low tier); one-minute load average 0.3 to 1.6 during
the runs, which is the harness's own Chromium; no timing run and no browser
gate overlapped. Another pair of runs on the same tree, started 50 minutes
apart, read 9.9 s (9.5 to 10.6) and 9.6 s (9.6 to 9.9) for Kepler's Laws and
10.1 s and 10.2 s for Io's Fire: the machine's own spread is about 0.5 s, so a
difference smaller than that is not claimed anywhere below. (Lint and syntax
checks of the scratch copies ran while some timing sets ran, and no browser did.)

**Build and budgets.** Linux, Node 22.23.5: `node tools/build-service-worker.mjs`
(the precache manifest, so the data budget reads the tree it measures), `node
build.js`, `node tools/bundle-budget.mjs --check`, `node tools/data-budget.mjs
--check`. The instructor bundle build was not run. `npm run budget:routes` was
not run (it opens a browser and is CI's step; no ceiling is judged here).

**Scratch copies.** Each option is one commit on `v4` at `652e4d77b` in its own
worktree, never pushed: written to be measured, with a stated scope, not
to ship (what each leaves unconverted is listed under "risk"). Combinations are
the same commits applied together. The scratch trees ran the harness's request
list, `node build.js` and a targeted Jest sweep; nothing else.

## The route today

The 160 requests of Kepler's Laws are one document, eight stylesheets, three
fonts, one lesson fragment, **113 start-up scripts** and **34 lesson scripts**;
Io's Fire adds nine files (`ios-fire.js`, `satellite-sequence.js`,
`lessonCanvas.js`, `lesson/canvasKind.js`, `i18n/en.canvas.js`,
`i18n/es.canvas.js`, `glossaryTerms.js`, `tidesWidgets.js`, `i18n/en.rest.js`)
and loses `keplers-laws.js`: 168. The start-up graph is shared with the front
door (Home reads 119 modules) and is fetched first: the document and
stylesheets at 0.2 s, the entry modules at 1.9 s, `world.js` and its imports at
3.9 s, `world/build.js`'s imports at 6.3 s; only then is the lesson engine
requested (7.4 s) and its 34 files arrive by 9.6 s. Static import depth is four
levels on both routes and every option below leaves it at four, so none removes
a level of the chain; the link carries 1,129 kB at 1.6 Mbps, which is 5.6 s of
the 9.9 s on its own, and the 51 kB the best pair removes is about 0.25 s of
that, under the machine's own spread. That is why time does not follow request
count, and why no gain in time is claimed anywhere below.

Bytes the targets ask for: 9 kB (Kepler) and 11 kB (Io). Requests: 6 and 14.

| | Kepler's Laws | Io's Fire | Home |
|---|---|---|---|
| Requests | 160 | 168 | 132 |
| Transferred (kB) | 1,129 | 1,131 | 949 |
| Usable, median (min to max), s | 9.9 (9.5 to 10.6) | 10.1 (10.0 to 10.4) | 15.0 (14.5 to 15.2) |
| After the first action: requests, kB | 170, 1,224 | 197, 1,302 | 149, 1,070 |
| Spanish: requests, kB, usable | 170, 1,190, 10.3 s | 178, 1,189, 10.7 s | not run |
| Needed for the targets | -6 requests, -9 kB | -14 requests, -11 kB | |

Tiers (local, `node build.js`, `bundle-budget`, `data-budget`; every figure is
this machine's, and CI's differs): initial download 807,509 B (ceiling 801.1 KB
is 820,326 B), deferred JavaScript 3,764,364 B gzipped (ceiling 3676.1 KB, which
this machine already reads 38 B over on the unchanged tree, as D-R4-REQ-02 said),
first-visit precache 5,890,507 B at its ceiling, idle precache 1,761,302 B at its
ceiling. Deltas below are against these.

## The options, measured

Numbers are the harness's, English, three runs, median (min to max for time).
Each option alone, against the unchanged tree of the first table. "Tiers" are
byte deltas from `node build.js` and the two budget tools (negative is smaller).

| Option | Kepler: requests, kB, usable | Io: requests, kB, usable | Home: requests, kB | Initial | Deferred | First-visit | Idle |
|---|---|---|---|---:|---:|---:|---:|
| none (today) | 160, 1,129, 9.9 (9.5 to 10.6) | 168, 1,131, 10.1 (10.0 to 10.4) | 132, 949 | 807,509 | 3,764,364 | 5,890,507 | 1,761,302 |
| 1 One generated stylesheet | 155, 1,124, 9.7 (9.4 to 10.1) | 163, 1,126, 9.9 (9.9 to 10.1) | 127, 943 | 0 | -156 | **+94,590** | 0 |
| 2 Lesson engine's parts | 152, 1,104, 9.7 (9.5 to 9.8) | 160, 1,106, 10.3 (10.2 to 10.5) | 132, 949 | 0 | +1,936 | +1,577 | 0 |
| 3a Scenario modules, as listed | 154, 1,115, 9.7 (9.6 to 10.3) | 162, 1,117, 10.1 (10.1 to 10.4) | 123, 922 | -10,618 | +8,355 | +1,216 | 0 |
| 3b = 3a and the three registry imports | 151, 1,103, 10.0 (9.8 to 10.2) | 160, 1,104, 10.6 (9.9 to 10.7) | 123, 922 | -10,618 | +6,927 | +1,161 | 0 |
| 4 Physics engine's parts | 157, 1,112, 9.5 (9.4 to 10.3) | 165, 1,114, 10.1 (10.0 to 10.2) | 130, 935 | -5,145 | +4,261 | +1,560 | 0 |
| 5 Notebook, share and sound | 156, 1,113, 9.4 (9.3 to 9.9) | 164, 1,114, 10.2 (10.0 to 10.4) | 128, 932 | -11,482 | +5,780 | +1,120 | 0 |
| Targets and room | at most 154, 1,120 | at most 154, 1,120 | | room 12.8 kB | room 60 B (CI) | room 0 | room 0 |

Time to usable: every difference above is inside the spread of the runs, in
both directions (Option 2's Io median is 0.2 s over the base set's and 0.1 s
over the repeat's); no option is claimed faster or slower. Requests after the
first action fell by the same count as the requests before it in every option
(Option 2, for example: Kepler 160 to 152 before it, 170 to 162 after it), so none moved a request
past the moment of measurement: every one removed a request from the route and
fetches the file only when its job is needed.

Bytes: the harness counts headers and compressed bodies, so a request saved is
a few hundred bytes more than its file. Initial is `node build.js`'s initial
download (CSS and eager JavaScript); the ceiling is 820,326 B. Deferred is
`bundle-budget`'s lazy JavaScript, gzipped. First-visit and idle are
`data-budget`'s precache tiers, gzipped. Every option leaves idle unchanged.
The rise in deferred is mostly the same bytes moving from the initial download
to chunks of their own, so initial plus deferred falls (Option 3b: -3,691 B).

### Option 1: one generated stylesheet

**What changes.** The six sheets `tokens`, `styles`, `components`,
`presentation`, `chrome` and `icons`, which `index.html` links in that order,
become one generated file beside their sources (`css/bundle.css`, 433,041 B, from
a generator in `tools/`, with a freshness check), and `index.html` links it in
place of the six. `fonts.css` stays (its font URLs are relative, and two of its
fonts are preloaded) and so does the shell's `shell.css`. Same order, same
cascade layers: `tokens.css` opens with the one `@layer` order statement, and no
sheet has an `@import`, an `@charset` or a relative `url()` (the icons are data
URIs).

**Files.** `index.html`, a new `css/bundle.css`, a new generator under `tools/`
and its node in the generate graph and check, `build.js` (its list of
development sheets, so the built page still collapses to `app.css`); the
service worker's manifest picks the new file up by itself.

**Measured.** Requests -5 on every route that carries the six (Kepler 155, Io
163, Home 127); transferred -5 kB (the six sheets are 100,184 B on the wire,
the one file 94,620 B gzipped, plus five fewer sets of headers); time inside the
spread (9.7 and 9.9 s).

**Other tiers.** Initial download unchanged (the build already folds the sheets
into `app.css`). **First-visit +94,590 B**: the precache lists every file under
`css/`, so the tier carries the bundle and the six sources it duplicates (the
sources stay: the document pages link `tokens`, `styles` and `components`, and
tests and design tools read the sources), against a tier with no room.
Taking the duplicate out would mean the precache excluding the three sheets only
`index.html` links (`presentation`, `chrome`, `icons`, about 34 kB gzipped) and
still leaves about 60 kB. Idle 0, deferred -156 B.

**Risk, and what covers it.** What is drawn does not change if the order is
kept, so this is the lowest-risk change in behaviour and the highest in files
and tiers. What could break: a source sheet edited without regenerating
(the freshness check is the guard; it is a new node in `generate:check`);
tests and tools that count or walk `document.styleSheets`
(`e2e/offline.spec.js`, `e2e/offlineII.spec.js`, `e2e/uiCoherence.spec.js`)
or read `index.html`'s links; the build's rewrite of the sheet links
(`DEV_STYLESHEETS` in `build.js`, which the prototype extended by one name).
Targeted Jest sweep (the 87 suites that name a changed file, 5,261 tests): all
pass; `offlineTiers` is outside that list and fails on the first-visit figure
(see "Cost to the other tiers").

**Reaches the targets?** Alone, no (Kepler 155, Io 163). With either of Options
2 or 3b, Kepler yes and Io no (155, see Combinations).

### Option 2: parts of the lesson engine

**What changes.** Eight modules the lesson engine imports statically, none of
which runs before a student's first answer, are fetched on first use:
`answerCheck.js` (on the first choice press, the first numeric Check, a saved
numeric answer, a lesson with a `when` step, report and backup),
`assignments/assignment.js` and `investigations/progressBackup.js` (when an
assignment opens), `blackHolePhysics.js` (only for a lesson that names
`holeFacts`, which is one), and the platform resolver chain `platform/resolver.js`,
`builtins.js`, `semver.js`, `migrate.js` (when a packaged lesson opens or the
one packaged family, `power-law`, loads). Two candidates named earlier stay:
`answerParse.js` and `answerFeedback.js` run in the render of every step
(`numericPlaceholder`, `hintBlock`), and `platform/catalog.generated.js` is read
at module evaluation by the registry.

**Files.** `js/investigations.js` (2,908 to 2,971 lines; its ceiling is 2,908),
`js/investigations/stepView.js` (1,491 to 1,534), `js/widgets.js` (+22: the
registry installs the packaged lessons' loaders itself, which the resolver did
on import). The handlers that need the result become `async`: the choice press,
the numeric Check (and its Enter-key path), the open of a lesson with saved
numeric answers or a `when` step, a depth change, the finish dialog, backup and
restore, an assignment link. A failed load shows the normal failure toast with a
retry that repeats the press.

**Measured.** Kepler 160 to 152 requests, 1,129 to 1,104 kB; Io 168 to 160,
1,131 to 1,106; Home unchanged (it never loads the lesson engine). First
answer, measured with a scratch script on the profile, three loads each, twice:
**9 to 15 ms today; 180 to 214 ms with one extra request (`answerCheck.js`)**,
that is one round trip at 150 ms, then nothing (the file is cached).

**Other tiers.** Initial unchanged, deferred +1,936 B, first-visit +1,577 B
(the loader helpers and the duplicated registration), idle 0.

**Risk, and what covers it.** Behaviour a student can see: the first answer
waits one file (about 0.2 s on this link, none on a fast one); if the file fails
the answer is not recorded and a retry toast appears. Not made safe in the
prototype, to be settled by the repair: a held numeric answer rendered before
the grader is loaded shows no verdict (the open-time and restore preloads are
meant to prevent it, but branch restore was not traced); `stepApplies` assumes
the grader is loaded and throws if a new path swaps the lesson without loading
it; black-hole lessons are detected by scanning a lesson's functions for the
text `holeFacts` (correct for the data today, wrong if a helper in another file
calls it; the repair should name the lessons in data); the registration is
duplicated between the registry and the resolver. The checkers are shared with
the instructor key builder, whose modules are importers outside the route and
stay static. The prototype puts `js/investigations.js` 63 lines over its ceiling (not
touched here); the repair has to move code out, not raise it. Tests that name the changed files
include `tests/lessonRouteClosure.test.js`, `onDemandFamilies`,
`lazyModuleFailure`, `lazyWidgets`, `capabilityRuntime`, `capabilityPackages`,
`instrumentFamilies`, `fieldCue`, `readingFeedback` and `classroomDefects`, and
the browser specs `answerEntry`, `classroomDefects`, `recovery`, `scaffolding`
and `lazyInstruments`.

Targeted Jest sweep on the prototype (the 124 suites that name a changed file,
5,757 tests): 27 suites and 86 tests fail that pass on the unchanged tree (five
suites that read old commits fail on both in this clone and are left out).
24 of the 27 are one fault: the registry's late `import()` of the resolver does
not link under Jest's ESM loader when `whenWidgetsReady` loads the `power-law`
family (`WidgetLoadError`, "request for './catalog.generated.js' is from a
module not been linked"), which a browser did not hit (the routes were
measured) and which the repair must not leave (a family's loader should reach
the resolver only when a packaged lesson is opened). `classroomDefects` clicks
Check and reads the result in the same task, which the asynchronous press no
longer allows. The other failures were not examined one by one.

**Reaches the targets?** Kepler yes (152); Io no (160).

### Option 3: the scenario modules the world build imports

**What changes.** `js/world/build.js` imports ten modules at its top: `binaryOrbits`,
`gravityAssist`, `tidalSystems`, `data/exoplanetSystems`, `data/trappist1`,
`resonance/systems`, `world/comets`, `world/separate`, `world/slingshotStar`
and (through `scenarios.js`) `data/tidePresets`. Two findings narrow the list.
`separate.js` runs on every build (`applyPresetLayout`), so it cannot leave.
And three of the others (`exoplanetSystems`, `trappist1`, `resonance/systems`)
are also bare imports in the lesson registry, `js/widgets.js`, and in
`js/instrumentStartup.js`, written "for the bundle's sake, not for anything they
export": they keep the bundler's start-up chunks whole, and in the published
unbundled tree they are three requests on every lesson. So the option is two
steps, and the table shows both:

- **3a, the modules as listed.** The eight scenario-only modules become "kits"
  fetched before a build that reads them. The two tide scenarios' geometry
  entries (data, 3 lines) stay in `build.js` so the table is whole; the
  ring-and-tide presets (766 B) fold into `scenarios.js`, since that table is
  what lists the scenarios. A build that reaches for a kit that is not there
  throws `KitMissing`; `initialize_simulation` loads that kit and builds again
  from the same seed. The kits a scenario reads are fetched together before its
  first build, from its declared geometry (the `published-system` rule's system
  name, the `binary-lab` and `gravity-assist` rules); a scenario the hint misses
  costs one failed build and one round trip, never a wrong world. Removes 6 of
  the 9 (Kepler) and 6 of the 8 (Io): the three data modules stay on the route
  through the registry.
- **3b, and the three bare registry imports dropped** (from `widgets.js` and
  `instrumentStartup.js`; the two lists must stay equal, and the test that holds
  them equal is edited with them). Removes 9 (Kepler) and 8 (Io).

**Files.** `js/world/build.js` (2,535 to 2,588 lines; its ceiling is 2,535), `js/world.js` (the retry in
`initialize_simulation`, which returns a promise only on a miss), `js/scenarios.js`,
`js/widgets.js`, `js/instrumentStartup.js`.

**Measured.** 3a: Kepler 154 requests, 1,115 kB; Io 162, 1,117. 3b: Kepler 151,
1,103; Io 160, 1,104. Home 132 to 123 requests and 949 to 922 kB (the front door
builds its world through the same file). No scenario needed the retry on any of
the three routes, which a log in the prototype confirmed.

**Other tiers.** Initial **-10,618 B** (60 start-up files in the build become
57); deferred +8,355 B (3a) or +6,927 B (3b); first-visit +1,216 or +1,161 B
(the kit loader); idle 0.

**Risk, and what covers it.** `buildWorld` is documented as synchronous inside
the seeded build, pinned by `e2e/worldConstruction.spec.js` for 53 scenarios, and
this keeps the build synchronous and the seed: what changes is that a build
now needs its kits loaded first; the thirty or so references to
`initialize_simulation` keep working, but a rebuild that misses a kit returns a
promise and completes a round trip later. The prototype's
answer is the retry, which is correct only if a failed build leaves nothing
behind (object counters and the build record are reset by the next attempt on
reading; **not verified by a test**). Headless callers (tests, `tools/tides-scenarios.mjs`,
`js/validation/scenarioRuns.js`, `js/experiments/trialRunner.js`,
`js/scenarioPackWorld.js`) build synchronously and need `await loadAllKits()`
first. Tests that read `ENGINE_GEOMETRY` as one table (about fifteen files) hold only
because the tide entries stayed in it. The kits for a lesson's later scenarios
(Kepler's Laws steps use TRAPPIST-1 and the Solar System) arrive when the step
is reached: not walked here. Dropping the three registry imports changes which
files the bundler shares: held by `tests/onDemandFamilies.test.js` and
`tests/lazyWidgets.test.js`.

Targeted Jest sweep (119 suites, 7,320 tests): 16 suites and 296 tests fail that
pass on the unchanged tree. Twelve stop on `scenario kit not loaded` (the
geometry, world-facts and scenario-pack tests, `experimentDrift`,
`experimentTrial`, `physicsSettingsTruth`, `gravityRolesScenes`,
`sizeConsistency`, and the process-per-leg `tidesScenarios` and
`workerCompatibility`); four read the world straight after a rebuild that, on a
miss, completes a round trip later (`worldShareLink`, `inspectorReadouts`,
`lessonStepPins`, `crowdedScenes`). `scenarioGeometry` alone is 179 of the
tests. All build scenarios in Node with no kits loaded; a shared helper that
loads every kit first is the expected fix and was not tried.

**Reaches the targets?** Kepler yes alone (3a 154, 3b 151); Io no alone (162,
160).

### Option 4: the physics engine's conditional parts

**What changes.** `darkMatter.js`, `mond.js`, `engine/collisions.js` and
`engine/events.js` are fetched when the thing each implements is switched on.
Reading the step shows that two of the four cannot leave: **collisions run
every step** (all but star merging are unconditional, and merging defaults to
on) and **the event listeners run every step** (the lesson's own pause-at-event
uses them), so those stay. Dark matter and MOND run behind `activeHalo()` and `activeMondA0()`, which
are non-null only when `galaxy_gravity` is `halo` or `mond` (the default is
`newtonian`; two scenarios, Milky Way rotation and Coma Cluster, set a halo,
and none sets MOND). The two were pinned to the route by more than the engine: the registry and `instrumentStartup.js`
(bundle-only imports again), `investigations.js` (it imports
`rotationCurveState.js`, which imports both; only one lesson,
`missing-mass.js`, uses the probes), and `build.js` (`haloEnclosedMass`, for
Coma Cluster alone).

**Files.** 14: `engine/state.js` (the gate: `ensureGalaxyGravity`, and a guard
that makes `updatePhysicsSettings` refuse a halo or MOND mode until loaded),
`engine/forces.js`, `engine/blackHole.js`, `physics.js`, `world/build.js`,
`world.js`, `main.js`, `share.js`, `shareState.js`, `worldShare.js`,
`rotationCurveState.js`, `investigations.js`, `widgets.js`, `instrumentStartup.js`.

**Measured.** Three requests leave (`darkMatter.js`, `mond.js` and
`rotationCurveState.js`): Kepler 157 requests, 1,112 kB; Io 165, 1,114; Home 130,
935.

**Other tiers.** Initial -5,145 B, deferred +4,261 B, first-visit +1,560 B, idle 0.

**Risk, and what covers it.** The step stays synchronous and the seeded build
unchanged, and a missed gate **throws** (not silently Newtonian). It is the
option with the most doors: a scenario, a share link, a saved file, a saved slot,
a lesson step that switches mode, the embed's `applySharePayload`, undo and
branches, a bench; the prototype gates six of them and lists the rest as
unconverted (`applyShareState` called directly, `embedBridge.js`,
`loadScenarioByKey`, a mid-lesson switch). Headless tests that turn on halo or
MOND (`tests/galaxyGravity.test.js`, `engineConservation`,
`orbitGeometryEngine`, `vectorsAndDiagnostics`, `settingsWriters`,
`scenarioGeometrySlice4`) and the galaxy scenario builds need an `ensure` first.

Targeted Jest sweep (287 suites, 12,827 tests): 20 suites and 100 tests fail that
pass on the unchanged tree: the galaxy scenario builds and the halo and MOND
settings tests stop with "The halo and MOND modules are not loaded"
(`scenarioGeometrySlice4` 65 tests, `galaxyGravity` 10, `scenarioClaimsComa` 5,
and about a dozen more), `engineState` (the physics facade no longer exports
exactly the names it did) and `offlineTiers` (first-visit +1,560 B).

**Reaches the targets?** No (157, 165). It was not combined with the others:
the pair already reaches the targets without it.

### Option 5: the notebook, share and sound modules

**What changes.** Four requests leave the route: `soundPanel.js` and
`sonify/law.js`, `share.js`, `notebookBridge.js`.

- **Sound.** The speaker's glyph, name and muted state, and the `M` key's
  repaint, move into `ui.js` and `audio.js` (about 85 lines) so they behave as
  before from the first frame; the panel loads on the first press, hover or
  focus of the speaker. `stopSignalAudio` becomes a one-line local function in
  `world.js` so the world no longer imports the panel.
- **Share.** `hasSharedLink`, the applying-a-link flag, the rebuild listener
  that strips the address fragment, the hash listener and the button's wiring move
  into `shareState.js` and `main.js`; `share.js` keeps the dialog and loads on
  the first press, or when a link has to be applied.
- **Notebook.** The synchronous half of the bridge (the build identifier, the
  scenario, `liveProvenance`, `snapshot`, `captureToNotebook`, `watchForNotebook`)
  moves verbatim into `inspectorGate.js`, which is already on the route, so a
  capture is still read in the click's own task; `notebookBridge.js` keeps the
  panel's loader. Atomicity is preserved (the dynamic import comes after the
  provenance is in hand), but the home of the code is odd.

**Files.** Nine: `audio.js`, `inspectorGate.js` (+306), `main.js` (+90),
`notebookBridge.js` (-302), `share.js`, `shareState.js`, `soundPanel.js`, `ui.js`, `world.js`.

**Measured.** Kepler 156, 1,113 kB; Io 164, 1,114; Home 128, 932.

**Other tiers.** Initial **-11,482 B**, deferred +5,780 B, first-visit +1,120 B, idle 0.

**Risk, and what covers it.** This is the option D-R4-REQ-02 declined for its
start-up behaviour, and the prototype shows why it is not a loading change: the
share listeners are registered unconditionally (before, only when the modal's
elements were present); the first press of Share or the speaker waits for a
file (one or two; hover and focus prime it); a pasted share link loads
`share.js` on demand and, if that fails, builds the default world with a console
warning; a capture whose notebook chunk fails rejects as a panel failure
did. `tests/buildIntegrity.test.js` reads `notebookBridge.js` for the revision
meta and fails; `tests/notebookAtomic.test.js`, `sandboxReading`,
`shareNameField`, `linkShapes`, `embedContract`, `commandBus`, `dialogInventory`
and `voiceReadout` read the moved code, and a dozen browser specs click the
speaker or Share and now see an asynchronous open.

Targeted Jest sweep (95 suites, 3,293 tests): 3 tests fail that pass on the
unchanged tree: `buildIntegrity` (the revision meta is read from
`notebookBridge.js`, which no longer holds it), `shareNameField` (a module
import no longer resolves) and `offlineTiers` (first-visit +1,120 B).

**Reaches the targets?** No (156, 164). With 3b and Option 1 it does (see
Combinations), at the price of Option 1's tier.

## Combinations

Counts and bytes are deterministic, so one load of each combination fixes them.
Time is stated only where the harness ran three times (the pair in bold).

| Combination | Kepler: requests, kB | Io: requests, kB | Reaches 154 and 1,120 kB? | Initial | Deferred | First-visit |
|---|---|---|---|---:|---:|---:|
| 1 and 3b | 146, 1,097 | 155, 1,099 | Kepler yes, Io no (155) | -10,618 | +6,931 | +95,751 |
| 1 and 2 | 147, 1,099 | 155, 1,101 | Kepler yes, Io no (155) | 0 | +1,912 | +96,167 |
| 3b and 5 | 147, 1,086 | 156, 1,088 | Kepler yes, Io no (156) | -22,096 | +12,739 | +2,283 |
| **2 and 3b** | **143, 1,078** (9.8 s, 9.5 to 10.0) | **152, 1,080** (9.7 s, 9.6 to 9.8) | **both** | -10,618 | +8,932 | +2,735 |
| 1, 3b and 5 | 142, 1,081 | 151, 1,082 | both | -22,096 | +12,853 | +96,873 |
| 1, 2 and 3b | 138, 1,072 | 147, 1,074 | both | -10,618 | +9,018 | +97,325 |
| 1, 2, 3b and 5 | 134, 1,056 | 143, 1,058 | both | -22,096 | +14,874 | +98,447 |

Home, for the pair: 132 to 123 requests, 949 to 922 kB, 13.7 s (13.5 to 14.7)
against 15.0 s (14.5 to 15.2); the front door gains from Option 3 only, and its
time is inside its own spread.

Spanish, the pair against the unchanged tree (`--locale es`, three runs):
Kepler's Laws 170 to 153 requests, 1,190 to 1,139 kB, 10.3 s (10.1 to 10.5) to
10.0 s (9.8 to 10.1); Io's Fire 178 to 162, 1,189 to 1,138 kB, 10.7 s to 10.4 s
(10.0 to 10.7). Io's Fire in Spanish stays above 154 because the Spanish route
fetches its own word files (the same files as before, D-R4-REQ-02); the table's
figures are English.

Four of the seven combinations reach both targets, and every one of them
contains Option 3b. The smallest, by files touched and tier cost, is the pair of
Options 2 and 3b. The only one without Option 2 (1, 3b and 5) needs both of
Options 1 and 5 and costs the first-visit tier 96.9 kB. Options 1 and 5 each
fall short of Io's target when paired with only one of Options 2 and 3b.

## Cost to the other tiers

First-visit and idle have 0 B of room, and the deferred ceiling has 60 B on CI
(38 B over on this machine before any change). Every option adds a loader to
files that are in the first-visit tier, so **no option, including the smallest,
lands without a ceiling moving by its exact measured rise**, which is the
coordinator's to set from CI and the maintainer's to authorize (D-R4-412-01,
IV-4, records the standing approvals and what they leave outside them); this
document raises none. The pair's figures, local:

| Tier | Today | Pair (2 and 3b) | Change |
|---|---:|---:|---:|
| Initial download, B (ceiling 820,326) | 807,509 | 796,891 | -10,618 |
| Deferred JavaScript, B gzipped | 3,764,364 | 3,773,296 | +8,932 |
| First-visit precache, B gzipped | 5,890,507 | 5,893,242 | +2,735 |
| Idle precache, B gzipped | 1,761,302 | 1,761,302 | 0 |

Nothing here is set from a local figure; CI's differs by a few hundred bytes
and the coordinator sets the ceilings from CI. What the repair can do to need
less: the deferred rise is the pair's moved code (initial plus deferred falls
by 1,686 B), so a repair that also lowers the initial ceiling by the same
amount asks for no net growth; the first-visit rise is the loader code and the
registration that Option 2's registry carries twice, about 1 kB of which a
careful repair can remove.

## Findings outside the list

- **The three registry imports are bundle-only.** `js/widgets.js` and
  `js/instrumentStartup.js` import `exoplanetSystems`, `trappist1` and
  `resonance/systems` "for the bundle's sake, not for anything they export", and
  the published tree pays three requests for them on every lesson. Option 3b
  drops them; the bundler's start-up files fall from 60 to 57 and the two lists
  stay equal. Dropping them without Option 3 saves nothing (the world build still
  imports them).
- **Io's Fire fetches `i18n/es.canvas.js` in English** (640 B, one request):
  `lessonCanvas.js` registers its Spanish words with `registerMessages`, not
  `registerMessagesLater` as D-R4-REQ-01 did for three start-up modules, because
  that module can be evaluated later than start-up. It is the one Io-only request
  an option could take without changing behaviour, and it is not in any option
  measured here.
- **Three of Io's requests are in flight at usable** (`glossaryTerms.js`,
  `tidesWidgets.js`, `i18n/en.rest.js`, 0 bytes counted): they belong to the
  instrument the lesson resumes on, and are why Io's count is 8 above Kepler's.
- **Time cannot be recovered from request count.** See "The route today": time
  is set by the bytes on a 1.6 Mbps link and by the order work happens in
  (the lesson engine is requested after the first world is built); a repair that
  wanted time would start the engine's fetch earlier, which is a different
  option and not measured here.

## Recommendation

**Choose Options 2 and 3b together, and land them as one repair.** In the
brief's words: the lesson engine's parts, and the scenario modules the world
build imports (with the three registry imports that pin three of them).

Why this pair:

1. **It is the smallest set that reaches both routes with room, and it touches
   no start-up behaviour a student can see.** Kepler 143 and Io 152 requests
   (targets 154), 1,078 and 1,080 kB (1,120), time unchanged within the spread.
   Option 5 changes what the speaker, Share and the capture do from the first
   frame; Option 4 makes a missed gate throw and gates six doors; Option 1 puts
   94.6 kB into the one tier that cannot take it.
2. **Its visible changes are one file on the first answer** (about 0.2 s on
   this profile, a retry toast if it fails) **and one file the first time a
   scenario that needs a kit is opened**, which is the trade D-R4-REQ-01 and
   -02 named for the options of this kind.
3. **It also moves the front door** (Home 132 to 123 requests) and the
   Spanish routes (170 to 153, 178 to 162).
4. **Its tier cost is the smallest that works** (+2,735 B first-visit, +8,932 B
   deferred against -10,618 B initial); the deferred rise is mostly bytes that
   moved out of the initial download.

What the maintainer is choosing, so that it is chosen knowingly: a first answer
that waits one file; a world build that is synchronous only once its kits are
loaded (a miss costs a failed build and a round trip, a wrong hint never a
wrong world, a headless caller must load the kits first); the first-visit and
deferred raises above; and `js/investigations.js` and `js/world/build.js`
both being at their line ceilings (the prototypes exceed them by 63 and 53
lines), so the repair has to put the loader code in a file with room rather
than raise a ceiling. **Keep Option 1 as the reserve** if a later table asks for more
(it removes five requests and is the safest to what is drawn, but it needs a
decision on the first-visit tier first). **Do not take Options 4 and 5** for
this target: neither is needed, and both change start-up behaviour.

What this does not decide: the instructor bundle (none of the files the pair's
prototype edits is in the 335 files of its source closure, which
`tools/source-closure.mjs` lists from `tools/build-instructor-materials.js`;
three modules the pair moves, `answerCheck.js`, `assignments/assignment.js` and
`investigations/progressBackup.js`, are in it, so a repair that edits them
raises the owner's rebuild flag and one that only changes their importers does
not); the ceilings (the coordinator sets them from CI); any real device (a real
phone's time is UNKNOWN, as it has been since the baseline).

## The smallest repair prompt

> **Lesson route requests, second run.** Make the student lesson route
> (`/#investigation=keplers-laws` and `/#investigation=ios-fire`, cold,
> mid-range phone profile, service worker blocked, gzip, median of three) read
> at most 154 requests and 1,120 kB with usable time at most 11.1 s, by moving
> two groups of modules off it, each fetched at first use. Change no lesson, no
> scenario and no answer; raise no ceiling, floor or tolerance (state the
> measured tier figures in the pull request and stop for the maintainer's
> authorization of any raise; the deferred, first-visit and idle ceilings have
> no room).
>
> 1. **The lesson engine's answer modules.** `js/answerCheck.js`,
>    `js/assignments/assignment.js`, `js/investigations/progressBackup.js`,
>    `js/blackHolePhysics.js` and the platform resolver chain
>    (`js/platform/resolver.js`, `builtins.js`, `semver.js`, `migrate.js`) are
>    imported statically by `js/investigations.js`, `js/investigations/stepView.js`
>    and `js/widgets.js` and run before no first answer. Fetch each on its first
>    use through one cached helper; the handlers that need it (the first choice
>    press, the first numeric Check, a saved numeric answer, a lesson with a
>    `when` step, a depth change, an assignment link, report, backup and
>    restore, the finish dialog, a packaged lesson) await it, with the normal
>    failure toast and a retry that repeats the press. Leave `answerParse.js`,
>    `answerFeedback.js` and `platform/catalog.generated.js` (they run in the
>    render of every step). Name the lessons that need `blackHolePhysics.js` in
>    data, not by scanning function text. `js/investigations.js` is at its line
>    ceiling: put the new code elsewhere, do not raise the ceiling.
> 2. **The scenario modules.** `js/world/build.js` imports `binaryOrbits`,
>    `gravityAssist`, `tidalSystems`, `world/comets`, `world/slingshotStar` and
>    the three data modules `data/exoplanetSystems`, `data/trappist1` and
>    `resonance/systems` (and `js/scenarios.js` imports `data/tidePresets`).
>    Fetch them as kits before a build that reads them: from a scenario's
>    declared geometry, with a fallback that loads the missing kit and builds
>    again from the same seed, so a missed hint costs a round trip and never a
>    wrong world. Keep `world/separate.js` (every build uses it). Keep the
>    build synchronous and seeded; `js/world/build.js` is at its line ceiling, so
>    put the kit loader in a file with room; load all kits before the headless
>    callers that build directly. Remove the three bare imports of the data modules
>    from `js/widgets.js` and `js/instrumentStartup.js` (and from the test that
>    holds the two lists equal), which exist only for the bundler's chunking.
>
> Acceptance: the route harness (`node tools/route-harness.mjs --routes
> keplers-laws,ios-fire,home --runs 3 --cold-only`, and `--locale es`) reads
> the figures above on the same instrument; `world/build.js`'s 53 scenarios
> build the same worlds (`e2e/worldConstruction.spec.js`, the geometry tests);
> a first choice press shows its effect within 0.3 s on the phone profile; the
> lesson, assignment, instructor-key and share-link paths pass their tests
> unchanged; edit none of `answerCheck.js`, `assignments/assignment.js` and
> `investigations/progressBackup.js` (they are in the instructor bundle's source
> closure), or raise the owner's rebuild flag if one must change.
> Report requests, kilobytes and time on both routes and the three tier figures
> before and after.

## Tests run on the scratch trees

Targeted sweeps only: for each prototype, the `tests/*.test.js` files that name a
changed file, run with `NODE_OPTIONS=--experimental-vm-modules node
node_modules/jest/bin/jest.js <files>`, and the failing suites run again on the
unchanged tree to remove what fails there (five suites that read old commits
fail on both before `git fetch --unshallow`: `assignment`, `recovery`,
`assignmentAdaptation`, `progressiveDisclosure`, `markingNote`).

| Option | Suites, tests run | New failing suites, tests |
|---|---:|---:|
| 1 One stylesheet | 87, 5,261 | 0, 0 (and `offlineTiers`, see below) |
| 2 Lesson engine's parts | 124, 5,757 | 27, 86 |
| 3b Scenario modules | 119, 7,320 | 16, 296 |
| 4 Physics engine's parts | 287, 12,827 | 20, 100 |
| 5 Notebook, share, sound | 95, 3,293 | 3, 3 |

`tests/offlineTiers.test.js` ("the first-visit install stays under its ceiling")
passes on the unchanged tree and fails on the prototype of every option (Option 1
5,985,097 B, Option 2 5,892,084, Option 3b 5,891,668, the pair 5,893,242, against
5,890,507), as the ceiling has no room. The prototypes were written to be
measured and were not made to pass the suites; the failures above are the size of
the work the repair has to do on tests and callers, not a verdict on the options.
The pair was not swept as a unit (its two halves were), and no browser spec was
run on any scratch tree except the harness's two lesson routes and its Home route.

## NOT RUN

A real phone or tablet; a screen reader; a fluent Spanish reader; observed
students; the instructor bundle build and its passphrase; `npm run budget:routes`
(CI's step; this is local only); a CI run on any scratch tree; the pinned
browser build 1248 (1243 used, as in D-R4-412-01); Firefox and WebKit; the whole
Jest and browser suites (the targeted sweeps above only, run on the scratch
trees); a walk of the later steps of Kepler's Laws on the scenario-modules
prototype (their scenarios' kits were reached by reading, not by a browser); the
retry path of Option 3 (no measured route needed it); Option 3's build on all
53 scenarios; any time claim from fewer than three runs.

## How to reproduce

```
git worktree add --detach /tmp/base 652e4d77b && cd /tmp/base
node tools/route-harness.mjs --routes keplers-laws,ios-fire,home --runs 3 --cold-only
node tools/route-harness.mjs --routes keplers-laws,ios-fire --runs 3 --cold-only --locale es
node tools/build-service-worker.mjs && node build.js
node tools/bundle-budget.mjs --check ; node tools/data-budget.mjs --check
```

The scratch commits behind the options were not pushed (this change carries only
this document and a register row); each option is described above by its files
and line counts, and the repair prompt is the way to rebuild the pair.
