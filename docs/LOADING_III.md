# Loading III: a lesson link starts its own downloads sooner

A lesson link (`/#investigation=<id>`) opens the application page, so it first
downloads and runs the whole start-up graph the front door shares (about 108
modules), and only then, from the start-up code, asks for the lesson engine, its
words, its markup and the lesson. Every step of that second chain waited for the
one before it, and the whole chain waited for the start-up code to run. This
change asks for the engine's files while the start-up graph is still arriving,
at low priority, so they take only the idle gaps, and names the entry scripts in
the head so the start-up graph begins while the stylesheets load.

Nothing a student sees changes: the same files are fetched, once each, and run
in the same order by the same code. Only the moment they are asked for moves.

## Conditions

- Harness: `node tools/route-harness.mjs --routes keplers-laws,ios-fire --runs 3 --cold-only`,
  profile `mid-range-phone` (6x CPU throttle, 1.6 Mbps, 150 ms), the repository's
  compressed static server (HTTP/1.1, so six connections), English, service
  worker blocked, empty cache; usable means the Next button is visible. The
  median of three runs.
- Machine: one Linux container, four cores, headless Chromium 158.0.8127.88,
  Node 22.23.5. Another machine reads different seconds, so the figures are
  compared between two runs of this harness on this machine, back to back:
  `v4` at 89ff35d37 (extracted to a temporary directory) and this branch.

## Before and after

| Route | Usable, before | Usable, after | Saved | Requests | Modules |
|---|---:|---:|---:|---:|---:|
| `keplers-laws` | 9.4 s (9.2 to 9.6) | 8.0 s (7.8 to 8.1) | 1.4 s | 149 to 149 | 136 to 136 |
| `ios-fire` | 9.6 s (9.5 to 9.7) | 8.3 s (8.2 to 8.4) | 1.3 s | 155 to 155 | 142 to 142 |

The same harness read 9.3 s and 9.4 s for the two routes on the same tree some
hours earlier (a spread of 0.1 to 0.2 s from one run of three to the next, and
0.1 to 0.5 s between runs). The
number of requests and bytes at the usable moment did not change: nothing was
added to what a lesson link downloads and nothing was removed.

### Where the time was

The request waterfall of `keplers-laws` on `v4` (`Network` events through the
harness's own profile):

| What | When it starts |
|---|---|
| The page, then eight stylesheets and the fonts | 0 to 0.2 s |
| The entry scripts | 1.7 s: the parser reaches them at the end of `<body>`, behind an inline script that waits for the stylesheets |
| The last start-up module | 6.2 s |
| The engine (`js/investigations.js`) | 7.1 s, when `main.js` has run |
| Its imports, three levels deep, then the lesson, then the plot code | 7.2 to 9.2 s, one level at a time |

The network moved about 100 kB in each half second from 2 to 6.5 s (the profile
is 200 kB/s) and almost nothing from 6.5 to 7.1 s while the start-up code ran,
and the engine's levels then arrived one round trip at a time.

## What changed

1. **The eight entry scripts sit in the head**, after the stylesheet links, in the
   same order. A module script is deferred wherever it is written, so it still
   runs after the document is parsed, in that order, before `DOMContentLoaded`;
   what moves is when the browser finds it. The graph starts at 0.2 s instead of
   1.7 s. Alone this read 8.6 s and 8.9 s (0.7 s and 0.5 s saved).
2. **A lesson hint**, a 1 KB inline script in a region of its own after them
   (`<!-- lesson-hint:head -->`), which does nothing unless the address names a
   lesson, and then adds `<link rel="modulepreload" fetchpriority="low">` for each
   module the engine's static imports need that the start-up graph does not (25
   files: the engine, its widgets, step view, frame, scene and branch code, the
   lesson loader and catalog), the opening words in the language the interface
   will use, and a low-priority `preload` of the lesson's markup. Low priority is
   what makes it work: a longer list (this one and the lesson's own file and its
   plot code) at the default priority took bandwidth from the start-up graph and
   read 8.6 s on both routes, against 7.5 s and 7.7 s for the same list at low
   priority.
3. **The list is computed**, never kept by hand: `lessonHintFiles` in
   `tools/modulepreload.mjs` is the static closure of the engine less the closure
   of the page's entries. `node tools/modulepreload.mjs --write` writes the region
   and the page's policy (the script is hashed into it); `--check` and
   `tests/lessonHint.test.js` fail when the engine gains or loses an import.
4. `build.js` removes the region from the built page, as it removes the other
   early links: the bundle has no such files.

Both of the measured alternatives that were not taken are below.

## The 258 ms input delay on `ios-fire`

The harness's input sample is a drag of 40 pointer moves, 25 ms apart, taken once
the network has been quiet for a second; p95 is the delay between an event's own
time stamp and its listener running. On `ios-fire` it reads 320 to 360 ms here,
before and after this change (the recorded machine read 258 ms before it). It
is not start-up work. In a run with a sampling profile and the per-event delays printed:

- the first 15 events of the drag wait 4 to 45 ms, and the next nine wait 360 to
  440 ms, then the rest 1 to 48 ms: a short run of long frames, not a general
  slowness;
- the long frames are the sandbox's own frame loop starting. A lesson link holds
  the loop until the panel is up and then until 1.5 s after the visitor's first
  touch (`whenLessonShown`, `js/investigationsLoader.js`), so the first frames
  land inside the drag. At the 6x throttle each of those frames is about 380 ms:
  `drawScene` (the third step's satellite system, its instrumentation and the
  body marks) and the starfield's three 1082 by 2402 canvases;
- `keplers-laws` read 341 ms for the same sample before this change and reads
  about 24 ms after it, because the engine's own downloads and set-up were still
  running when the drag started; this change finishes them earlier. Its scene
  is two bodies, so its first frames are cheap.

Not fixed. The cost is in what a frame draws and how soon the loop starts after a
touch, which is the renderer's and the lesson hold's, and any change to either
is visible (a scene that animates later or draws less). The figure to watch is
the first frame of a lesson scene, which `npm run perf` does not sample.

## What was considered and left

| Idea | Result |
|---|---|
| Link the lesson's own file (`js/data/investigations/<id>.js`) too | It read 0.3 s faster, but a link to an id that names no lesson (a typo on a slide) is a request that fails in the console on a page that otherwise opens the library. The hint names only files every lesson link fetches |
| Link the plot code and the canvas code | Used by some lessons only (`js/investigations/figures.js`, `js/lessonCanvas.js`): the closure follows static imports, so a lazy family stays lazy |
| Fetch the entry scripts without credentials (`crossorigin`) | Not measured. It would put them in their own pool of connections on the HTTP/1.1 test server, which is the harness's limit and not the site's: on HTTP/2, which the site is served over, it opens a second connection and its handshake for every module. Rejected on that reasoning |
| Skip the default world's build and its starfield before a lesson builds its own | Four starfields (the first at a size the second replaces) and two world builds run before a lesson link is usable: about 0.64 s and 0.44 s of the throttled main thread in a profile. Dropping the first build would change the sandbox a failed or closed lesson leaves behind, which is a behaviour change, so it is left |
| Make the sound panel, placement and the observation panels lazy | Each is about 10 to 30 kB of the start-up graph and each is imported statically by `js/ui.js` or an entry script. Their first use would wait for a download that is now invisible |

## Sizes

| Size | Before | After |
|---|---:|---:|
| `index.html`, served | 109,256 B (ceiling 109,261) | 108,721 B |
| First-visit precache, gzip, `tools/data-budget.mjs` | 5,956,870 of 5,956,870 B | 5,956,792 B |
| The static closure of the page, requests and bytes (`budget:routes`, `budget:composition`) | unchanged | unchanged |

The script and its policy hash cost about 1.2 KB in `index.html`. They are paid
for by condensing ten explanatory comments in the page, with the same facts, and
by moving the eight script tags rather than adding them. No ceiling is raised or
edited. The first-visit precache reads 78 B under its ceiling, so the ceiling can
be lowered to 5,956,792 B once the precache list is rebuilt.

`sw-manifest.js` was not rebuilt: it holds the content hash of `index.html`, so
`tests/buildIntegrity.test.js` ("sw-manifest.js is what the generator would
write") fails until the release queue rebuilds it.

## How behaviour was checked

A student can see only what loads when, so the checks are the ones that open
lessons and instruments; all ran on this machine against the unbundled tree
(Chromium, desktop project unless said).

- `e2e/modulepreload.spec.js`: `/` and `/#investigation=keplers-laws` fetch their
  closure once each and every link is used (a hint that missed an attribute would
  fetch a file twice and fail here).
- `e2e/lazyInstruments.spec.js` (every lesson held to the instrument families its
  steps name) and `e2e/investigations.spec.js`: 163 pass.
- The lesson set: `lessonGolden` (the golden DOM of every lesson at every depth,
  English and Spanish), `lessonRoutes`, `lessonScene`, `lessonRecovery`,
  `lessonCanvas`, `lessonLayout`, `lessonLayoutDesktop`, `lessonSandbox`,
  `lessonBranch`, `lessonEnding`, `lessonReflowFocus`, `lessonFraming`,
  `sandboxWalkthrough`, `tidesLessons`, `orbitsLockLessons`, `retiredLesson`,
  `canvasLegibility`, `classroomEntry` (which opens a link to a lesson that does
  not exist): 446 of 447 pass. The one failure, `tidesLessons.spec.js` "ios-fire:
  the two readings are taken from the instrument by a button", fails the same way
  on `v4` when the file is run whole or repeated, and passes alone on both.
- Start-up and language: `startupConsole`, `startupLifecycle`,
  `startupControlNames`, `lessonWords`, `lessonLocale`, `deferredLocale`: 45 pass.
- `authorWalk` for `keplers-laws`, `ios-fire`, `tides`, `black-holes` and
  `transit-photometry`: 5 pass. `mobile.spec.js` on the phone project: 14 pass.
- `a11ySweep` and `instrumentAccess`: 205 pass, 5 fail, all in the keyboard walk
  (`sandbox.tools` in both languages, `sandbox.gallery`, `lesson.finish` in both
  languages). `v4` fails 4 of the same set on this machine, and
  `lesson.finish` passes or fails from one run to the next on both trees.
- The offline specs (`offline`, `offlineII`, `offlineReady`, `offlineStates`), on a
  temporary copy whose precache list was rebuilt (the committed list is the
  queue's): 39 pass.
- Unit: the 71 suites that read `index.html`, the preload rule, the policy, the
  budgets and the architecture check: all pass except the precache-list suite
  named above.
- `npm run check:architecture` (2,160 modules, no cycles, no upward imports),
  `budget:routes` (built and sources), `budget:composition`, `budget:policy`,
  `budget:data` (first-visit precache 5,956,792 of 5,956,870), `format:check`.
  `budget:check` reads the deferred JavaScript 3,808,056 bytes against a ceiling
  of 3,808,051 on this machine, as `v4` does (3,808,084): not changed by this
  work (the figure CI reads is under it).

## NOT RUN

- A real phone, a radio, the live site (HTTP/2), Safari and Firefox. A browser
  that ignores `fetchpriority` links the same files at the default priority,
  which read 8.6 s here (still ahead of the 9.4 s before).
- Spanish and the other device profiles in the harness (the hint reads the stored
  language, and `tests/lessonHint.test.js` holds it to the application's own).
