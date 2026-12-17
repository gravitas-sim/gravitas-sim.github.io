# Loading II: the lesson and instrument closures, re-measured

**Invisible. Nothing a student sees changes, and no start-up, lesson or
instrument code is edited.** What changed is the set of size ceilings
(`tools/route-budgets.json`, `tools/bundle-budget.mjs`, the mirror in
`tools/budget-policy.json`): each now sits at what the tree measures. The
rest of this note is the measurement, and the reasons no code was moved.

Register rows: D-R4-439P-01 to D-R4-439P-08.

## Conditions

- Tree: `v4` at `34ade8fb1` (the merge of #1007), with this change on top (budget
  files and notes only, so the served files are the base's).
- Machine: one Linux virtual machine, 4 vCPU, 15 GiB, software rendering, no GPU.
  Node 22.23.5 (CI's major, `.nvmrc`); headless Chromium 158.0.8127.88
  (revision 1243, reached through links at the 1248 path the pinned Playwright
  1.64.0 asks for, so not the pinned toolchain's own browser). Nothing else ran
  during a timing run. `tools/budget-environment.json` still records no zlib, so
  the comparison uses the Node major alone.
- Harness: `node tools/route-harness.mjs`, profile `mid-range-phone` (CPU 6x,
  1.6 Mbps, 150 ms, 384 MB heap, low tier, 412 by 915), gzip over HTTP/1.1,
  cold means service worker blocked and an empty cache, median of three, served
  from the sources. Counts and bytes repeat from run to run; seconds vary by
  about 0.5 s on this machine.
- Byte figures of the budgets: `node build.js`, `node tools/bundle-budget.mjs`,
  `npm run budget:data`, `npm run budget:routes`, gzip level 6.

## The routes, measured (English)

| Route                              | Load    | Usable, s (min to max) | First action, s | Requests | Transferred, kB | Modules |
| ---------------------------------- | ------- | ---------------------: | --------------: | -------: | --------------: | ------: |
| Kepler's Laws (lesson, live scene) | cold    |       9.6 (9.4 to 9.8) |            10.0 |      146 |           1,084 |     133 |
|                                    | warm    |       3.0 (2.9 to 3.1) |             9.5 |      146 |               0 |     133 |
|                                    | offline |       3.1 (3.0 to 3.2) |             9.8 |      147 |               0 |     134 |
| Io's Fire (lesson, instrument)     | cold    |       9.7 (9.6 to 9.7) |            12.0 |      152 |           1,086 |     139 |
|                                    | warm    |       2.7 (2.6 to 2.7) |            10.2 |      152 |               0 |     139 |
|                                    | offline |       2.5 (2.3 to 2.7) |            10.2 |      152 |               0 |     139 |
| Home                               | cold    |    13.6 (13.3 to 13.8) |            15.0 |      125 |             927 |     112 |
|                                    | warm    |       7.5 (7.3 to 7.5) |            11.0 |      125 |               0 |     112 |
|                                    | offline |       7.6 (7.5 to 7.7) |            11.2 |      122 |               0 |     109 |
| Observatory guide (exo-star)       | cold    |       3.9 (3.9 to 4.0) |             4.2 |       56 |             311 |      50 |
|                                    | warm    |                    0.6 |             0.8 |       56 |               0 |      50 |
| 3-D lab                            | cold    |       3.6 (3.6 to 3.6) |             4.4 |       27 |             298 |      21 |
|                                    | warm    |       0.9 (0.8 to 0.9) |             1.6 |       27 |               0 |      21 |
| My work                            | cold    |       2.4 (2.4 to 2.5) |             2.4 |       17 |             233 |      10 |
|                                    | warm    |                    0.5 |             0.5 |       17 |               0 |      10 |

The Observatory guide, the 3-D lab and My work never register the service
worker when opened directly (the harness records `swActive` false), so its
offline load does not open for them; that is the harness's own record and is not
new. The "after" column of a before-and-after pair is the same as the "before"
because no served file changed: the first run of the three lesson and Home
routes, before this change (cold, median of three, same machine), read Kepler's
Laws 9.6 s, 146 requests, 1,084 kB; Io's Fire 9.7 s, 152, 1,086; Home 14.2 s, 125, 927. The seconds differ by the machine's own spread.

Spanish (`--locale es`, cold, median of three): Kepler's Laws 10.1 s, 156
requests, 1,145 kB (143 modules); Io's Fire 10.2 s, 162 requests, 1,144 kB (149
modules).

Against the table the register records for the lesson route (11.1 s, 1,120 kB,
154 requests): English passes on all three for both lessons. Spanish misses
requests (156 and 162) and bytes (1,145 and 1,144 kB) and meets time; the
Spanish request limit is not binding for now (maintainer decision, 2026-12-12), and
the figures are reported as measured. The table of section 12.2 itself is in the
roadmap file, which this session does not have; the rows named here are the ones
D-R4-412V-01 and D-R4-429V-02 name.

## Frame time on the reference scenes (advisory)

`node tools/perf-probe.mjs --scene tests/fixtures/scene-records/<record>.json
--tier <tier> --seconds 4`, 375-wide records, software rendering and no GPU, so
these are this machine's and not a phone's. Frame time, p50 / p95 / max, ms:

| Record                      | low              | full              |
| --------------------------- | ---------------- | ----------------- |
| solar-system-midnight-375   | 2.6 / 5.1 / 15.8 | 4.5 / 7.3 / 12.3  |
| star-cluster-midnight-375   | 2.8 / 5.9 / 18.1 | 5.3 / 10.6 / 26.5 |
| black-hole-lab-midnight-375 | 3.5 / 6.1 / 14.2 | 6.6 / 11.0 / 25.1 |

The rendering budget of the proposal (D-R4-317-03) has no number, because the
proposal was never adopted, so there is nothing to judge these against.

## The tiers

Measured on this tree, local, Node 22.23.5. The first line of each pair is at
the base of the allocation proposal (`fad3eee99`, D-R4-317-02), the second now.

| Budget                                             | At `fad3eee99` |       Now |             Ceiling now |  Room |
| -------------------------------------------------- | -------------: | --------: | ----------------------: | ----: |
| Initial download (CSS and eager JavaScript), bytes |        749,289 |   799,234 |      784.5 KB = 803,328 | 4,094 |
| Deferred JavaScript, gzip, bytes                   |      3,232,537 | 3,796,254 | 3707.2 KB = 3,796,172.8 |   -81 |
| First-visit precache tier, gzip, bytes             |      5,422,931 | 5,946,360 |               5,946,382 |    22 |
| Idle precache tier, gzip, bytes                    |      1,696,989 | 1,800,384 |               1,800,401 |    17 |

After the mission lab's Worker stopped carrying a second copy of the ephemeris pack (see "The saving that was there"), the idle tier reads 1,721,548 B against a ceiling lowered to 1,730,156 B (room 8,608); the other three lines are unchanged.

The deferred figure reads 81 bytes over its ceiling on this machine on the base
itself (the same finding, 38 bytes, as D-R4-REQ-02 recorded on another build): the
ceiling is the CI figure, and this is not a change in this branch.

### Bytes freed per tier

| Tier        |    Freed |
| ----------- | -------: |
| First visit |      0 B |
| Idle        | 78,836 B |
| Deferred    |      0 B |

The idle tier frees 78,836 B (1,800,384 to 1,721,548) because the mission lab's
copy of the ephemeris pack leaves the install. The deferred figure does not move:
it counts the main build's chunks, and the lab's Worker is a separate bundle that
the figure does not include (the Worker bundle itself went from 171,311 B to
65,612 B raw and from 117,254 B to 37,668 B gzipped). An earlier version of this
note expected about 75 KB there; that was a misreading of what the figure counts.
The first-visit tier does not move. No start-up, lesson or instrument file moves.

### Ceilings lowered (none raised)

- After the pack dedupe: the idle tier 1,800,401 to 1,730,156 B; the mission lab's sources route 444.1 to 343.9 KB (measured 342.1) and its build route 236.4 to 133.9 KB (measured 133.2); their request ceilings stay.

Rule in force: the measurement plus 0.5% rounded up to 0.1 KB, and the
measured request count plus one (D-R4-317-01).

- Initial download 801.1 to 784.5 KB (and its mirror, `workflowCeilings.initialKb`).
- Sources, KB and requests: front door and sandbox 2096.5 to 2025.5 KB, 124 to 113;
  kepler 2655.9 to 2524.7, 157 to 138; transit 2661.0 to 2529.8, 157 to 138, with
  its instrument step 3103.6 to 2977.4 KB and 184 to 165; power-law 2621.2 to
  2506.0, 157 to 143, with its instrument step 2891.3 to 2778.4 and 165 to 151;
  largest lesson 3116.3 to 2992.3, 169 to 152; figure 2401.4 to 2335.5, 145 to
  135; course-packs 773.2 to 771.4.
- Build, KB and requests: front door and sandbox 594.2 to 575.9, 66 to 63; kepler
  841.9 to 809.0, 87 to 80; transit 849.4 to 816.5, 87 to 80, with its
  instrument step 1120.2 to 1089.9 and 109 to 102; power-law 819.2 to 790.1, 87
  to 83, with its instrument step 997.3 to 969.7 and 92 to 88; largest lesson
  1110.5 to 1080.7, 95 to 90; teaching 110.8 to 110.7; figure 739.7 to 723.0, 68
  to 66; course-packs 345.8 to 344.0.
- The six workflow routes' mirror in `tools/budget-policy.json` moved with them.
- Not lowered: the instructor routes (sources 2827.4 KB against 2494.4 measured,
  build 1995.6 against 1896.7) because the instructor bundle is stale and the
  owner's rebuild moves them; the deferred ceiling and the two data tiers, which
  already sit inside the margin; every other route, which already sat at or inside it.

## Spending against the appearance allocation and the rendering budget

**There is no adopted allocation to reconcile against.** D-R4-317-03 is a
proposal (status PROPOSED) that the maintainer has neither adopted nor changed:
the policy in force is the exact mode, the 0.5% and one-request margin and the
standing approval, and `tools/growth-ledger.json` has no entries. What can be
stated is the spend, and what the proposal's shares would have allowed.

Savings the proposal summed (baseline `7d8cfea05` to `fad3eee99`): Kepler 793.2
KB (sources), front door 219.2, largest lesson 596.1, figure builder 220.6,
initial download 78.4 KB; the deferred total, first-visit tier and idle tier
saved nothing. Its appearance share is 10%.

Now against the same baseline (sources, KB, measured at `fad3eee99` then now):

| Route or budget  | At `fad3eee99` |       Now | Net saving against the baseline |
| ---------------- | -------------: | --------: | ------------------------------: |
| Kepler's Laws    |         2634.4 |    2512.1 |               915.5 (was 793.2) |
| Transit          |         2646.2 |    2517.2 |                                 |
| Power-law        |         2611.7 |    2493.5 |                                 |
| Front door       |         1917.0 |    2015.4 |               120.8 (was 219.2) |
| Largest lesson   |         2941.0 |    2977.4 |               559.7 (was 596.1) |
| Figure builder   |         2192.0 |    2323.8 |                88.8 (was 220.6) |
| Experiments      |         1085.0 |    1170.9 |                                 |
| Studio           |          945.9 |    1042.6 |                                 |
| Mission lab      |          423.3 |     444.1 |                                 |
| Initial download |      749,289 B | 799,234 B |         30,306 B (was 80,251 B) |

The three tiers that had nothing to allocate grew since: deferred +563,717 B,
first-visit +523,429 B, idle +103,395 B.

Each prompt's cost line is a named raise of the initial ceiling under the standing
approval (the budget file's own history): 55.5 KB of raises since 735.0 KB, of
which the appearance work (rocky, gas giant, star and remnant, small-body drawing,
the drawing style, the black hole conventions, crowded scenes, orbit geometry,
the marks following the tier) is 16.4 KB and the sandbox's features, scenario
corrections and lesson links are the rest; the measured start-up grew by 49,945
B over the same time, because the ceilings were also set above the figures.

**Reading, under the proposed shares and only if they were adopted:** the
appearance share of the initial download's saving is 7.8 KB (10% of 78.4); the
appearance work named above is 16.4 KB, so it would be over by 8.6 KB; the front
door (+98.4 KB since), the figure builder (+131.8 KB) and the three tiers are over
whatever share they were given. This is for the maintainer, as a tradeoff and not
a raise: either adopt a larger appearance share (the cost is that the 10% is no
longer a cap), or pay the 8.6 KB back from the initial download by lazy-loading
drawing the lesson route does not draw at open (see below); the start-up
modules that would carry it are `js/render.js` and `js/bodyDraw*.js`, both at their
ceilings, so each would extract before it moves.

## What a lesson loads, ranked

Per lesson, from `node tools/route-budget.mjs --lessons --config=sources`
(JavaScript KB and requests to usable; then at the first step that names each
instrument family). 120 lessons.

- **Opens, by weight.** Median 2861.9 KB; 2452.9 KB (refitting-a-transit) to 3465.8 KB (two imaging lessons); 137 to 195 requests. 35 lessons
  open with no instrument family and read 2512.1 KB (median) and 141 requests; 85
  open with their first family and read 2923.2 KB.
- **Contract.** No lesson loads an instrument family before the step that first
  names it: 0 of 120 lessons have a family at open that is first used after step 1.
  A step that names a family fetches it on arrival.

| Lesson                      | Opens with     | Opens at (KB, requests) |
| --------------------------- | -------------- | ----------------------: |
| how-far-is-that-star        | imagingWidgets |             3465.8, 195 |
| a-binary-stars-orbit        | imagingWidgets |             3465.8, 195 |
| what-is-in-this-field       | imagingWidgets |             3415.0, 188 |
| measuring-the-moon          | imagingWidgets |             3254.3, 184 |
| weighing-the-stars-for-real | massesWidgets  |             3246.2, 178 |
| listening-to-spacetime      | gwWidgets      |             3188.2, 169 |

| Lesson                      | Step | Family               | Opens at (KB, requests) | The family adds |
| --------------------------- | ---: | -------------------- | ----------------------: | --------------: |
| why-the-period-is-wrong     |    3 | strategyWidgets      |             2495.6, 141 |  +532.8 KB, +35 |
| a-night-at-the-telescope    |    7 | photcalWidgets       |             3045.4, 169 |     +516.9, +49 |
| leavitts-law                |    3 | variableWidgets      |             2468.9, 141 |     +435.4, +32 |
| a-night-at-the-telescope    |    5 | exposureWidgets      |             3045.4, 169 |     +413.3, +40 |
| two-telescopes-one-question |    3 | surveyDesignWidgets  |             2533.0, 143 |     +389.2, +22 |
| deep-or-wide                |    4 | surveyDesignWidgets  |             2533.0, 143 |     +389.2, +22 |
| transit-photometry          |    6 | transitWidgets       |             2517.2, 137 |     +361.4, +17 |
| why-we-cannot-see-earth     |    3 | directImagingWidgets |             2520.5, 142 |     +352.9, +23 |
| architectures               |    2 | directImagingWidgets |             2520.5, 142 |     +352.9, +23 |
| ios-fire                    |    3 | tidesWidgets         |             2534.2, 143 |     +333.6, +17 |

The instrument closures are the part a lesson pays for when it gets there, and
they are already lazy. What every lesson pays at open is the start-up graph
(about 2.45 MB of source JavaScript in 137 requests), which is the sandbox's.

### What Kepler's Laws loads at open and does not read before its first step

Read from the 155 responses that carry bytes (gzip, wire). Named, not verified by
removal: modules of the sandbox's surfaces that a lesson's first screen does not
draw, each reached by a static import from `js/render.js`, `js/world.js`,
`js/ui.js` or `js/main.js`:

`js/radialVelocity.js` 19.1 kB, `js/placement.js` 17.9, `js/shareState.js` 16.2,
`js/captureMeasure.js` 13.1, `js/lightCurve.js` 11.8, `js/sandboxTools.js` 10.6,
`js/darkMatter.js` 8.9, `js/astrometry.js` 7.6, `js/notebookBridge.js` 6.0,
`js/sonify/law.js` 2.7, `js/presentation.js` 2.7, `js/actionKeys.js` 1.0: 117.5 kB,
11% of the route and 12 requests.

## What was not done, and why

The section asks to split or lazy-load the largest unused-at-open pieces. Nothing
fits, and the reasons are measured (the pack dedupe below freed idle room and none
in the deferred tier, so it changes none of them):

1. **A module moved from the start-up graph to a lazy chunk costs the deferred
   tier its gzip bytes, and the deferred tier has none.** It reads 81 B over on
   this build and 0.1 KB inside on CI's. The 117.5 kB above would add about that
   much to the deferred figure; sharing lazy chunks recovers nothing (recorded by
   Roadmap III, not retried).
2. **Each of those modules is a static import of a file at its exact line ceiling**
   (`js/render.js`, `js/world.js` through the world builder, `js/investigations.js`)
   or of one the label golden records by line (`js/investigations/stepView.js`), so
   a split extracts first and adds after, with no byte to pay for either.
3. **No saving is available to pay with in the first-visit or idle tier,** which
   have 22 and 17 bytes of room. A file moved from the first-visit install to the
   idle tier costs the idle tier what it frees.

### The saving that was there (done, as its own commit)

The same ephemeris pack shipped twice: `js/data/ephemeris/solarSystem2025.js`
(107,129 B, 79,993 B gzip; the mission lab's) and `sky/ephemeris.json`
(106,422 B, 79,765 B gzip; the Sky Lab's sidecar). The two are the same data:
`tests/missionPackSidecar.test.js` holds the sidecar equal to the module by hash
and by value, and that the lab computes the same mission from either. The lab's
Worker now fetches the sidecar once when it starts (`js/mission/labPack.js`), the
module is no longer installed (the mission capability declares it `none`; the
sidecar was already in the idle tier), and the Node tests and tools that import
the lab's core give the pack from the module (`tools/mission-pack.mjs`). No value
and no physics changed. Measured: the Worker bundle 171,311 to 65,612 B raw; the
idle tier 78,836 B less; the mission lab route in the sources 444.1 to 342.1 KB
and in a build 236.4 to 133.2 KB. Checked: the mission Jest suites and the 30
mission browser specs pass, and one new browser walk solves a mission with the
network gone after the idle install (`e2e/missionLabOffline.spec.js`).

It does not free deferred room, which is what the twelve-module extraction above
needs, so that extraction is left, with its cost.

## The adoptions that waited on a request or a byte ceiling

Re-priced against the ceilings as they stood before this change lowered them, with
the first-visit tier 22 B and the idle tier 17 B from their ceilings. None fits, so
none is adopted and none is retried; each is listed with its cost as its row
recorded it.

| Adoption                                                               | Cost, as recorded                                                                                                                                                               | Fits now                                                                                                                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Orbital layer (D-R10-25), the other consumers                          | 7.1 KB gzip in the first-visit tier for the layer, which is installed                                                                                                           | No (22 B of room)                                                                                                                           |
| Named seeding streams (D-R10-27), the remaining call sites             | one request each on the routes that load them, and first-visit bytes                                                                                                            | No                                                                                                                                          |
| Worker pool (D-R10-30), the scheduler and the inference core           | a first-visit byte and a request on `/experiments/`                                                                                                                             | No (the route sits at its request ceiling)                                                                                                  |
| Statistics kernel (D-R10-31), inference intervals and survey selection | 7.3 KB gzip and +3 requests on 5 pages; 10.2 KB and +4 on 5 pages; 19.8 KB whole                                                                                                | No                                                                                                                                          |
| The one `announce()` (D-R10-20), thirteen writers                      | one request on each of 13 routes in the sources and, in a build, up to 82 KB (teach-kit, mission, teaching, evaluation, observatory) because `js/notify.js` brings the catalogs | No: the request ceilings of those routes sat at the measurement or one above it for most of them, and the build routes would need the bytes |
| The embed splash (D-R9-04)                                             | the inline head script raised `index.html`'s served ceiling by 903 bytes; it must run before first paint                                                                        | Not a request; no room in the page either (109,260 B of 109,261 B in `tests/indexDecomposition.test.js`)                                    |

## Checks and what was not run

Run and reported in the pull request. Not run: a real phone, a screen reader,
real-device timing, the Spanish lesson's request limit as a gate (not binding),
the instructor bundle build and `instructors:check` (never run here),
agreement across frame rates, and CI's own figures for the budgets (the figures
here are this container's, Node 22.23.5 on Linux).
