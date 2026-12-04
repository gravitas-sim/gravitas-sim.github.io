# Loading II: what a lesson downloads before it can be used

A lesson link used to download the words for every panel in the application
before its first step could be read, four weights of one typeface, and the
bundler's helper chunk once more for every lazy file. This change loads the
lesson's own words first, the rest of them after the first step, one variable
font instead of four, and cuts the helper imports out of the built files. It
also lowers the lesson route ceilings to what they now measure.

Every figure below is a measurement or says it is not.

## Conditions

- Harness: `node tools/route-harness.mjs --routes keplers-laws,ios-fire,home,observatory-guide,3d-lab,my-work --runs 3`,
  profile `mid-range-phone` (6x CPU throttle, 1.6 Mbps, 150 ms), the repository's
  compressed static server, English, the median of three runs.
- Cold: the service worker blocked and an empty cache. Warm and offline: the same
  browser context after the worker has installed (they need the precache list to
  match the files; see "The precache list" below).
- Machine: one Linux container, headless Chromium 158.0.8127.36 with software
  rendering, Node 22.23.5. Another machine reads different seconds, so seconds are
  compared between runs of this file on this machine, and the older figures in
  `STUDENT_ROUTE_BASELINE.md` (taken on another machine) are quoted only as a
  second, weaker comparison.
- Before: `v4` at d14f4e4b3. After: this branch at 8dc34d1f2.
- Bytes and requests of `npm run budget:routes` are decoded JavaScript and count
  requests, in the published sources and in a build, and do not depend on the
  machine. They were measured under Node 22.23.5.

## Before and after

The lesson, instrument-lesson and home rows are the harness's cold load; usable
means the Next button is visible (the home page: the app itself).

| Route | Usable, before | Usable, after | Requests | Transferred (kB) | Modules |
|---|---:|---:|---:|---:|---:|
| Lesson, live scene (`keplers-laws`) | 10.5 s | 9.9 s | 163 to 158 | 1,225 to 1,115 | 146 to 144 |
| Lesson, instrument (`ios-fire`) | 11.0 s | 10.7 s | 170 to 166 | 1,229 to 1,119 | 153 to 152 |
| Home | 15.4 s | 14.7 s | 131 to 128 | 979 to 930 | 115 to 115 |
| Observatory guide (`exo-star`) | 4.0 s | 4.0 s | 56 to 56 | 300 to 300 | 50 to 50 |
| 3-D lab | 3.9 s | 3.9 s | 27 to 27 | 293 to 293 | 21 to 21 |
| My work | 2.5 s | 2.4 s | 17 to 17 | 230 to 230 | 10 to 10 |

My work is a route the harness did not have; it is added in this change
(`#mwTitle` visible is its usable condition).

Second visit, with the precache list regenerated (a scratch copy; see below):

| Route | Warm | Offline, HTTP cache off |
|---|---:|---:|
| `keplers-laws` | 3.3 s (0.34 of its cold 9.8 s) | 3.2 s |
| `ios-fire` | 3.5 s (0.33 of 10.6 s) | 3.5 s |
| Home | 8.0 s | 8.3 s |

Before the change the same rows were 3.8 s and 3.7 s for `keplers-laws`, 3.8 s
and 4.1 s for `ios-fire`, 8.2 s and 8.3 s for the home page.

The Observatory, the 3-D lab and My work read the same to a tenth of a second.
The Observatory's build route lost a request (6 to 5).

### Frame time on the reference scenes

`node tools/perf-probe.mjs --scene tests/fixtures/scene-records/<record>.json --tier full --seconds 5`,
three alternating runs of the tip and this branch each, 1366 width, software
rendering on a quiet machine (load average 1.2). This change draws nothing, so
the pair is a check that it did not move.

| Scene | Tip, ms (median of three) | Branch, ms (median of three) |
|---|---:|---:|
| `solar-system-midnight-1366` | 8.51, 9.04, 8.72 (8.72) | 8.64, 9.40, 8.05 (8.64) |
| `galilean-resonance-midnight-1366` | 7.46, 7.48, 7.02 (7.46) | 6.93, 6.92, 7.28 (6.93) |

The runs of one tree differ from each other by more than the two trees differ.
These are relative figures only: software rendering reads a few times slower than
a graphics card, and the advisory thresholds in `tools/perf-thresholds.json` were
measured on another machine. Heap after a forced collection ended at 5.8 to 6.0 MB
(solar system) and 6.8 to 7.1 MB (galilean) on both trees. NOT RUN: the other four
scenes, the 375 width, and the low-CPU profile.

## Performance rows

| Row | Target | Measured | Result |
|---|---|---|---|
| Lesson route bytes, first usable step | 1,120 kB | `keplers-laws` 1,115 kB, `ios-fire` 1,119 kB | pass |
| Lesson route requests | 154 | 158 and 166 | **fail** |
| Lesson time to usable | 60% of the recorded 15.0 s baseline, 9.0 s | 9.9 s (66%); 94% of the 10.5 s this machine read before | **fail**, and the recorded baseline is another machine's |
| Warm visit | at most 40% of cold | 0.34 and 0.33 | pass |
| Every route within its ceiling | `budget:routes` | exit 0 | pass |

The request target stays missed. What the lesson still asks for is the start-up
graph the front door shares, the lesson engine and its first scene, and the two
small word files; none of it is an unused piece that can be cut without changing
the front door too.

## What a lesson loads at open and does not use before its first instrument step

Measured by listing the cold requests of `keplers-laws` up to the usable moment
(compressed sizes, wire):

| Piece | Before | Used before the first step | Now |
|---|---|---|---|
| The deferred words, English (`en.deferred.js`) | 78.0 kB gzipped, 253 KB raw, 2,935 keys | 85 keys: the lesson panel's | the opening file, 18.2 kB gzipped (57.5 KB raw); the other 61.1 kB (197.6 KB raw) arrive after the first step is on screen, or when an instrument family needs them. Spanish: 19.7 kB and 75.2 kB |
| Four static Inter weights | 96.7 kB, 4 requests | all four weights, but not four files | one variable file, 48.3 kB, 1 request |
| The bundler's helper chunk imported by every lazy file | one extra request on routes that start a lazy file, and 5.5 kB in the deferred total | none of it | cut out of the built files |
| The key-group helper's global name in each catalog | 1,084 B gzipped in the deferred total | none of it | a two-character name |
| The tutorial and the scenario browser | about 10 kB, 2 requests | not used on a lesson route | **left**: they are imported by `js/ui.js`, `js/welcome.js` and the fragment tool, which every route shares |
| 103 start-up modules | 661 kB | the front door's | **left**: the front door needs them |

The opening file holds the lesson panel's words, the assignment and failure
words it falls back on, and the lesson branch words. It is whole namespaces, not
only the 85 keys the lesson reads before its first step: splitting to the key
would cost an extra file for no byte the lesson reads.

### The lessons, by instrument weight

`node tools/route-budget.mjs --lessons`, a build, decoded JavaScript. A lesson's
instrument weight is what its first instrument step adds to the route: bytes and
requests beyond the usable step. 99 of the 124 lessons fetch no instrument family
at all; 25 do, and the median of those adds 173.5 KB.

| Lesson | Adds | Open (KB / requests) | Last step (KB / requests) |
|---|---:|---:|---:|
| `transit-photometry` | 239.5 KB, 17 requests | 827.9 / 82 | 1,067.4 / 99 |
| `ios-fire` | 219.1 KB, 10 requests | 822.7 / 84 | 1,041.8 / 94 |
| `a-night-at-the-telescope` (four instrument steps) | 205.1 KB, 27 requests | 1,186.4 / 94 | 1,391.5 / 121 |
| `radial-velocity` | 196.3 KB, 9 requests | 805.2 / 82 | 1,001.5 / 91 |
| `detect-this-planet` | 196.3 KB, 9 requests | 797.2 / 80 | 993.5 / 89 |
| `missing-mass` | 187.1 KB, 5 requests | 814.2 / 82 | 1,001.3 / 87 |
| `when-orbits-lock` | 182.1 KB, 5 requests | 826.3 / 82 | 1,008.4 / 87 |
| `goldilocks-question` | 180.6 KB, 5 requests | 826.4 / 82 | 1,007.0 / 87 |
| `tides` | 180.1 KB, 5 requests | 829.6 / 82 | 1,009.7 / 87 |
| `black-holes` | 179.1 KB, 5 requests | 911.9 / 89 | 1,091.0 / 94 |

The lightest of the 25: `spectra-tell-temperature-and-gravity` 32.0 KB and 4
requests, `lives-of-stars` 32.1 KB and 3, `the-transit-that-was-a-star` 47.5 KB and
7. Across all 124 lessons the open weight is 780.5 to 1,301.0 KB (median 1,085.4)
and 80 to 117 requests. The full per-lesson report is the tool's output; it is
not committed.

The families those lessons load are already fetched on demand, each when its step
is reached (`LAZY_CAPABILITIES.md`); this change did not move them, only made
the words they read arrive with them (the family load awaits the rest of the
words, quietly, so a failed family still offers "Try again").

## What changed

- **The deferred words are two files a language** (`js/i18n/{en,es}.opening.js`
  and `.rest.js`). The lesson loader fetches the opening file with the engine; the
  rest arrive 8 s after the first step shows (the lesson's top-up), or at once when
  an instrument family needs them, or when a panel asks for the whole catalog. A
  language switch fetches both files of the new language. `en.deferred.js` and
  `es.deferred.js` stay as aggregators for the readers that want the whole
  catalog. Saved work holds ids and answers, not catalog text, and the resume specs pass.
- **One variable Inter file** (`@fontsource-variable/inter` 5.3.0, weights 400 to
  700) replaces the four static files; `index.html` preloads it.
- **The bundler's helper imports are cut** from the built files
  (`tools/strip-runtime-imports.mjs`, called by `build.js`), with the source maps
  shifted to match.
- **The key-group global is renamed** `$k` in the built catalogs.
- **The My work page is a route of the harness.**
- **Three random sites moved** onto named streams (the observing schedule's jitter,
  the radial-velocity survey's noise and its Monte Carlo uniforms), each its own
  change, proved identical to the earlier numbers by the seeding probes.

## Waiting adoptions, priced again

A waiting adoption is adopted when its measured cost fits the ceilings that stand
before the lowering below, and left, with its cost, when it does not.

| Adoption | Cost on this tree | Result |
|---|---|---|
| Seeding: observing schedule, survey noise, Monte Carlo (the radial-velocity modules) | 0 requests, 0 bytes of a ceiling | adopted, three commits |
| Seeding: `js/stellar/population.js` | +1 request on the four lesson routes (through `js/lessonStage.js`) | left: it is the request target |
| Seeding: the starfield, the evolution scene and the black-hole geometry | +1 request on the front door, the sandbox and the lessons | left |
| Seeding: `experiments/experimentManifest.js`, `composer/compile.js` | +1 request on `/experiments/`; +1 request and 1.8 KB on `/studio/lesson/` and on `/studio/course/packs/` | left |
| Seeding: `js/lab3d/state.js` | a source of the instructor bundle, which cannot be rebuilt here | left |
| Orbital layer: the system builder's `keplerState` | `/studio/` sources 1,012.8 to 1,035.4 KB (+22.6 KB) and 53 to 54 requests; its ceiling is 1,012.8 KB. The numbers are identical to the last bit on 40,000 seeded orbits of both senses once the mean anomaly is reduced to the principal turn before it reaches the layer | left |
| Orbital layer: `js/binaryOrbits.js`, `js/lab3d/elements.js` | +1 request on nine routes; an instructor-bundle source | left |
| Worker pool (the experiment scheduler and the inference profile run) | +1 request on `/experiments/` and first-visit room that the precache list must regenerate to show | left |
| Statistics kernel: inference intervals, survey selection | 7.3 kB and +3 requests on 5 pages; 10.2 kB and +4 requests on 5 pages | left |
| One live-region helper for 13 writers | +1 request on each of 13 routes in the sources, up to 82 KB in a build, because `js/notify.js` brings the word catalogs | left |
| `index.html` served ceiling (105.1 KB raise) | `index.html` is 109,260 bytes against a ceiling of 109,261: no room to lower it, and the preload line added one byte | stays |

## The appearance allocation and the rendering budget

Neither was adopted (`D-R4-333-01`), so there is no ledger; this reads them as
proposed (`docs/BUDGET_POLICY_II.md`): 10% of each measured saving as bytes on
the named routes, and frame time on the reference scenes.

| Item | Allowance | Spent | Result |
|---|---|---|---|
| Initial download, body names and the selected-body cue (`D-R4-336-01`, perception) | 7.8 KB | +1.5 KB (749,289 to 750,779 B) | under by 6.3 KB |
| Deferred JavaScript, the same change | none (the deferred total had not shrunk) | +177 B | **over** by 177 B; not covered by a raise |
| Route requests and bytes, the same change | stated only for the initial download | not stated | not reconcilable from the row |
| The quiet canvas on a laptop (`D-R4-335-01`, orientation) | not stated | no byte or frame figure in its row | not reconcilable from the row |
| Frame time, the orbit overlay (`D-R4-447-12`) | the proposal's thresholds, advisory | 0.43 and 0.48 ms a frame for the overlay; its off/on runs swamped by load | under the 1.2 ms headroom; the comparison is the row's own caveat |
| Frame time, body names | the proposal's thresholds | no before-and-after pair | NOT RUN |
| This change, initial download | n/a | 780.3 to 779.5 KB | a saving, not a spend |
| This change, frame time | n/a | no difference beyond run-to-run noise (above) | under |

No overspend is fixed by a raise here. The deferred total is now 11.4 KB lower
than it was (3,353.2 KB against 3,364.6 KB), which is room that this change
does not spend: the deferred ceiling stays at 3,364.7 KB.

## Ceilings

Lowered to the measurement plus 0.5% rounded up to 0.1 KB, and one request, from
a run of `node tools/route-budget.mjs` under Node 22.23.5 on e48efdce9 (and
confirmed on 8dc34d1f2, where the sources lesson routes read 0.1 to 0.2 KB more
and still pass). Nothing was raised. A ceiling already at its measurement stayed.

| Route (config) | KB, before to after | Requests, before to after |
|---|---|---|
| kepler (sources) | 2,781.3 to 2,600.8 | 150 to 149 |
| transit (sources) | 2,786.4 to 2,605.9 | 150 to 149 |
| power-law (sources) | 2,746.5 to 2,565.8 | 150 to 149 |
| teaching (sources) | 248.1 to 248.0 | 17 |
| instructors (sources) | 2,873.0 to 2,827.4 | 44 |
| studio (sources) | 1,012.8 | 55 to 54 |
| kepler (build) | 978.7 to 827.8 | 85 |
| transit (build) | 986.2 to 835.3 | 85 |
| power-law (build) | 956.0 to 804.9 | 85 |

`tools/budget-policy.json` carries the same three sources rows.

The initial download (780.3 KB; measures 779.5) and the deferred total (3,364.7
KB; measures 3,353.2) cannot be lowered by this rule: a measurement plus 0.5% is
above each ceiling. The module line ceilings gained `js/i18n/en.rest.js` (3,137)
and `js/i18n/es.rest.js` (3,510) and lost the two aggregators.

### The precache list

`sw-manifest.js` is generated from the files in the tree, and this change
deletes and adds files, so the committed list is out of date by design: the
release queue regenerates it (`npm run sw:manifest`). Until then the checks that
compare the list with the tree fail, and a visitor's worker cannot install from
the old list. On a scratch copy with the list regenerated, `tools/data-budget.mjs`
reads the first-visit tier at 5,528,176 of 5,574,862 gzipped bytes, the idle tier
at 1,729,867 of 1,729,867, the pack bytes at 355,180 of 355,282 and the storage
at 18,508,011 of 209,715,200: the first-visit ceiling has 46,686 B of room that
the queue can take when it records the new list. That figure is the scratch copy's
and is not a lowered ceiling.

## Checks

- `budget:check`, `budget:routes`, `budget:policy`, `budget:composition --check`:
  pass on the committed tree. `budget:data` reads the committed list and cannot
  run until it is regenerated; on the scratch copy it passes (above).
- The end-to-end specs for a lazy instrument's first use and the lesson's words,
  in English and Spanish, the locale, start-up and accessibility specs, and the
  offline specs (a lesson nobody opened before the drop still opens): pass on the
  scratch copy (524 in the accessibility and offline set, 148 in the instrument
  and words set, 11 in the locale set). `e2e/lessonWords.spec.js` fails if the
  lesson loader fetches the whole catalog.
- The compat corpus (`tests/compat`, 300 tests): pass.
- The unit suite on the committed tree: the failures left are the precache-list
  checks (8 files) and two that read git history a shallow clone does not have
  (`decisionRegister`, `stepPolicyGate`); both of the second kind fail the same
  way on `v4`.

## NOT RUN

- A real device, a real radio, the live site.
- The harness on the low-end laptop and throttled desktop profiles; Spanish.
- Warm and offline for the Observatory, the 3-D lab and My work with the list
  regenerated (they register no worker).
- Frame time at the 375 width, the low-CPU profile, and four of the six scenes.
- The data ceilings with the list regenerated, as committed numbers.
- The Studio adoption in a build (it already fails the sources ceiling).
