# Offline, and slow machines

Two features for the same room: a classroom whose wifi drops in the middle of a
lesson, on hardware the school bought in 2019.

---

## The service worker

`sw.js` at the repository root, with its precache list and cache name generated
into `sw-manifest.js` by `tools/build-service-worker.mjs`.

### Why the source tree and not `dist/`

Gravitas publishes the committed repository tree, not `dist/`. The deploy job
(RELEASE.md) exports the commit, stamps its pages, regenerates this manifest
over the stamped bytes, and drops what the site does not serve (`spike/`,
`tests/`, `e2e/` and `tools/`; `tools/prepare-pages.mjs`). `dist/` is
gitignored and never published. GitHub Pages serves the unbundled sources,
which is why the live site answers for `/js/physics.js`. So the precache list
is the source tree, and the paths in it are the paths the browser actually
requests.

`sw.js` and `sw-manifest.js` are deliberately **not** copied into `dist/`. The
precache list is source paths, and in a bundle those paths do not exist — a
worker installed there would 404 on almost every entry. `dist/` is a bundle
preview rather than what is published, and a page served from it fails
registration, logs a warning and carries on without offline support.

### The version

A SHA-256 over the contents of every precached file and of the translated
lesson files the page asks the worker to warm (the latter add nothing to any
tier), truncated to twelve hex digits, producing a cache named
`gravitas-<hash>`. Two properties follow, and both are wanted:

- A rebuild that changed nothing produces the same name, so a returning browser
  keeps a cache that is still correct.
- Changing one byte of one module produces a new name, so `activate` deletes
  the old cache and nothing stale can survive.

`npm run sw:check` fails if the checked-in manifest is not what the generator
would write today, and CI runs it. A stale manifest is the worst kind of stale:
the cache name never changes, a returning browser keeps serving last week's
JavaScript out of its own cache, and no error appears anywhere.

### What is precached

Measured from the committed `sw-manifest.js` and the files it lists, by
`tools/precache-inventory.mjs`; gzip at level 6, as a typical server sends it.

<!--fact-block:precache-->
| | Files | Raw |
| --- | ---: | ---: |
| JavaScript | 1275 | 18.1 MB |
| Images | 125 | 850 KB |
| Stylesheets | 10 | 530 KB |
| Fonts | 6 | 100 KB |
| Panel markup | 10 | 80 KB |
| Pages | 12 | 370 KB |
| Other | 16 | 900 KB |
| **Total** | **1454** | **20.9 MB** |

Of those, 1073 are core (the install fails without them), 133 optional (installed with them; a missing one is reported and costs nothing) and 248 idle (installed after activation, when the browser is idle; a missing one costs that page its offline copy and is fetched again on the next open). The first-visit install is the core and the optional files: 1206 files.

Gzipped, as Pages serves it, the whole is about 7 MB.

| Link | Precache transfer |
| --- | --- |
| 10 Mbps | ~6 s |
| 3 Mbps | ~20 s |
| 1.5 Mbps | ~39 s |
<!--/fact-block-->
The Exoplanet Observatory's guide suite (`js/observatory/guides/exoplanet.js`, its words in `js/i18n/en.exoplanet.js` and `js/i18n/es.exoplanet.js`, and `js/data/exoplanetAnswerKey.js`) is in no tier: the first-visit tier is at its `tools/data-budget.json` ceiling, and the suite is fetched only when a reader opens that guide, then kept by the worker. A first visit made offline therefore shows "Available after one online visit." in the guided investigations panel for that suite, and the populations suite beside it still opens. One online visit that opens the guide makes it work offline from then on (`e2e/exoplanetGuides.spec.js` blocks the suite and checks the message).

### What each page promises offline, and the rule for a new pack

Three tiers, and a page promises offline only what its tier delivers. The
**first-visit install** (core and optional) is what a reader waits for and what
decides whether a version activates; it has a committed ceiling in
`tools/data-budget.json` that `tests/offlineTiers.test.js` enforces in every
budget-policy mode. The idle install has one too (`precacheIdleGzipBytes`, 1,550,336 B, raised for the activity builder group, D-R10-49, for the activity list, D-R10-55, and for the three Library entries of the measurement investigations, D-R10-67): both are CI's figures, measured under Node 22, so on a Mac under Node 24, whose gzip reads a few KB larger, the idle-tier tests can fail by design (2,644 B at the time of writing) and pass in CI. The **idle install** is fetched after activation, when the
page has gone idle, by an `install-idle` message to the worker: the instructor
modules, three.js, the 3-D lab, the mission lab, the Sky Lab, the Library, the
activity builder and the data tables. It fetches only what the cache lacks, so a run cut short is
finished by the next open, and a device that asked for less data (Save-Data) is
not given it unasked. Until it finishes, those surfaces need the network; that
is the trade D-PERF-02 accepted for a smaller install. The submission review page's own module (`js/submissionReview.js`) is in the idle tier with the instructor modules (Prompt 172, D-R10-38): it arrives with the idle install, not at the first visit, and its page, like the other `instructors/` pages, is runtime-cached once visited. The activity builder (`js/assignments/assignmentBuilder.js`) and the adaptation it checks, with the report of what changed under an activity and their words, are an idle group of their own (Prompt 175, D-R10-49): until the idle install finishes, an offline first visit asks for a reload when the builder is opened and shows an adapted link without its notes, due line and report, and the activity itself opens as ever. **Parts** are on-demand:
a reader asks for them, with a storage estimate first (`js/offlineParts.js`).

<!--fact-block:promises-->
| Package | What it provides | Core | Optional | Idle | Works offline |
| --- | --- | ---: | ---: | ---: | --- |
| `gravitas.lab3d` | The 3-D small-N dynamics kernel | 0 | 0 | 32 | after the first visit settles (32 idle files) |
| `gravitas.mission` | The mission-design core and the mission lab | 0 | 0 | 38 | after the first visit settles (38 idle files) |
| `gravitas.lesson.power-law-gravity` | What If Gravity Were Not Inverse Square? | 1 | 0 | 0 | from the first visit |
| `gravitas.power-law-instruments` | Power-law gravity instruments | 3 | 0 | 0 | from the first visit |
| `gravitas.sdss-dr18-spectra` | Four observed stellar spectra (SDSS DR18) | 1 | 0 | 0 | from the first visit |
| `gravitas.tess-hd209458-s56` | HD 209458 observed by TESS (sector 56 light curve and aperture mask) | 0 | 0 | 2 | after the first visit settles (2 idle files) |

The idle tier, by surface (gzip level 6, to the nearest 10 KB: Node versions differ by a kilobyte):

| Surface | Files | Gzip |
| --- | ---: | ---: |
| 3-D lab | 47 | ~210 KB |
| data tables | 33 | ~260 KB |
| activity builder | 6 | ~20 KB |
| instructor modules | 39 | ~370 KB |
| mission lab | 41 | ~160 KB |
| scenario card words | 5 | ~10 KB |
| Sky Lab | 22 | ~170 KB |
| image measurement | 9 | ~40 KB |
| lesson canvas | 18 | ~30 KB |
| sandbox plot | 5 | ~20 KB |
| lesson event window | 3 | ~0 KB |
| instrument tables and pointing | 4 | ~10 KB |
| Library | 12 | ~130 KB |
| composed report | 2 | ~20 KB |
| three.js | 2 | ~240 KB |
<!--/fact-block-->

**The rule for a new pack.** It is core only when a shipped investigation needs
it at boot. Anything a reader reaches by choosing it (a lab, a data table, a
survey) is an idle file if it is small and a part if it is not, never core. A
page that needs a part says so and does not promise offline without it, and a
capability package cannot declare an idle-tier path `core`; the build refuses.

**Install cost, before and after the 2.0.1 tier change (D-PERF-02, change 1).** The investigation cards (37 images, about 180 KB) and the three authoring pages (Scenario Studio, the Investigation Composer and the course builder) joined the optional tier, so a first offline visit to a card list or to those pages works. Before: 1,012 files, 16.9 MB raw, 834 core and 178 optional. After: 1,052 files, 17.2 MB raw, 834 core and 218 optional. The core install did not change, so an install that cannot fetch the new files still succeeds; the gzipped total stays about 6 MB (WebP does not compress). `e2e/offline.spec.js` fetches a card image and opens the three pages with the network off.

Pages serves gzip, so the real transfer is more than <!--fact:precacheGzipMB-->7<!--/fact--> MB. The images barely
compress, being WebP already.

The transfer times are computed from that payload rather than measured: CDP
network emulation applies to page requests and not to a service worker's own
fetches, so a measured figure here would have been throttling nothing.

It runs in the background after the first frame, so this is time before the
class is *protected*, not time before the application is usable.

**Out**: the user manual PDF and the notebooks (downloads, not the shell); the
document pages other than the application itself, the Observatory, the
catalog, the course home and the two labs (`model/`, `instructors/`,
`validation/` and the rest are in no tier, and a document is never stored when
visited: offline the reader is sent to the application, Prompt 284); the physics validation suite
the `/validation/` page runs on demand; and `social-card.png` (only ever
fetched by a link unfurler).

### Which of the <!--fact:investigations-->120<!--/fact--> lessons

Each lesson is one dynamically imported file, so this is a real decision.

**All but three of the <!--fact:investigations-->120<!--/fact--> English bodies are precached** (the
three are the measurement and claim investigations, D-R10-67), about a tenth of the
payload. The reasoning: the lesson a class is already in when the wifi dies is
by definition already fetched, so precaching buys nothing there. What it buys is
the teacher who *switches lesson after the drop*, which is exactly the moment a
runtime cache has nothing. A tenth of the payload to remove that cliff is worth
it, and picking a favorite subset would be guessing which lesson a class is
about to want.

**The <!--fact:spanishShadows-->124<!--/fact--> Spanish shadows are not**: they are only ever fetched
when the interface is in Spanish. `js/offline.js` asks the worker to warm all
of them the moment the language is switched and on every open in Spanish; the
worker fetches only the ones its cache lacks, so a second visit costs no
request for them (Prompt 313). A Spanish classroom is therefore covered from
when it chooses Spanish, not from when it opens a lesson.

### Strategies

| Request | Strategy | Why |
| --- | --- | --- |
| Navigation | The precache for the application's route and the pages in it, otherwise the network; offline, a redirect to the application | A document the worker was not given is never stored, so no build's shell mixes with another's; offline a reader reaches the application, not an error page (and not its shell at another page's address, which loaded nothing: Prompt 284) |
| Precached asset, or a locale's warm file | Cache first | Versioned by the cache name (the warm files are hashed into it), so a hit is known-current |
| Anything else | Stale-while-revalidate | The lessons outside the precache, the data a page fetches, anything added later (a document page is a navigation, above) |

Only same-origin GETs. No opaque responses, no range requests.

The worker does **not** call `skipWaiting()`. Replacing the running code while a
class is mid-lesson is the kind of surprise this feature exists to prevent, so a
new build waits and takes over on the next load.

### One bug worth recording

The first version precached `css/styles.css` while `index.html` asks for
`css/styles.css?v=3`. `cache.match()` is exact, query string included, so every
stylesheet missed — and the application booted offline, ran, opened a lesson and
served thumbnails, entirely **unstyled**. Every assertion an offline test would
naively make still passed. The lookup now falls back to `ignoreSearch`, and
`e2e/offline.spec.js` checks `document.styleSheets.length` for that reason.

---

## The low-end quality tier

`js/quality.js`. Two tiers, `full` and `low`, chosen from the measured frame
rate. The setting `quality_tier` (`auto` / `full` / `low`) overrules it.

### Measured, not sniffed

Nothing reads `navigator.userAgent`, `deviceMemory`, `hardwareConcurrency` or
`userAgentData`, and a test asserts that. The reason is that they do not answer
the question: one machine runs the Solar System at 15.1 fps and Galactic
Collision at under 2 (full tier, 4x CPU throttling on the desktop described
below; no Chromebook was measured), and a fast laptop with a thermal problem
and forty tabs is slower than either.

What is measured is the **interval between animation frames** — what the reader
experiences — rather than the time spent inside the frame callback. On a machine
compositing slowly the work can finish in 8 ms and still be presented at 20 fps;
the interval catches that and the work time does not.

Filtering: the first 1.5 seconds are discarded (start-up is not
representative); intervals over 500 ms are discarded as interruptions rather
than slow frames, since `requestAnimationFrame` stops entirely in a hidden tab
and counting the resumption would demote a machine for being minimized; and the
**median** is used, so one 300 ms hitch cannot outvote a hundred good frames.

Thresholds are far apart — below 32 fps to demote, above 48 fps for eight
sustained seconds to promote — because dropping to the low tier raises the frame
rate, which under a single threshold would immediately qualify the machine to go
back up. The asymmetry is deliberate: slow promotion costs some fidelity, quick
demotion costs a stutter.

Two bugs found while testing this, both silent:

- The warm-up and the window were counted in **frames**. 45 frames is 0.75 s at
  60 fps and 4.5 s at 10 fps, so the slowest machines — the ones the tier exists
  for — waited longest for help. Both are now measured in time.
- Requiring both a full 120-sample window *and* two seconds of it meant a fast
  machine could never satisfy the gate (120 samples at 150 fps span 0.8 s), so
  above about 60 fps **the classifier never ran at all** and the tier simply
  never changed.

### What the low tier does

**Resolution cap, 0.7×** — 49% of the pixels. The simulation canvas has never
applied `devicePixelRatio`, so on the machines this is for it is already at 1:1
and native resolution is the only pixel budget left to give back.

This is the change that required care: the canvas is laid out by CSS at 100%
and its backing store is now smaller, so a pointer event — which arrives in CSS
pixels — is no longer a canvas coordinate. `js/ui.js` converts at that single
boundary (`canvasPoint`, `canvasMovement`), which covers clicks, drags, the
zoom anchor, tool handles and touch. `e2e/offline.spec.js` clicks a body at a
known position at the low tier and asserts the right body is selected; without
the conversion every click lands short and to the left, and nothing throws.

**Population caps** — `num_asteroids` 40, `num_comets` 8, `num_planets` 12,
`num_gas_giants` 4, `num_stars` 40, `num_micro_stars` 60, read when a world is
built.

Read, not written. The first version of this assigned the caps into the live
`SETTINGS` — the same mistake the effects section below was careful to avoid —
on the reasoning that the generator reads those keys in too many places to
thread an override through. It reads them in nineteen. `SETTINGS` is the
reader's document: it is what a share link serializes, what a saved state
restores and what the A/B bench hashes to decide whether two runs differ, so a
teacher on a slow laptop would have exported a capped world to a class on
faster machines. `star_density` and `trail_length` were in this list too and
are not population at all; they are read at draw time. `trail_length` moved to
the effects override below, which is the only place an override actually
reaches it, and the sky moved further still — see **The sky** below.

Only for scenarios that use the generic generator. A scenario with
`placement: 'Empty'` places every body by hand — the resonance systems,
TRAPPIST-1, the galaxy discs, the Solar System — and there the body count *is*
the physics. A Laplace resonance missing one of its three moons is not a cheaper
version of the lesson, it is a wrong one. Measured:

| Scenario | Placement | Full | Low |
| --- | --- | ---: | ---: |
| Solar System | Empty | 35 | 35 |
| TRAPPIST-1 System | Empty | 8 | 8 |
| Galilean Resonance | Empty | 5 | 5 |
| Milky Way Rotation | Empty | 91 | 91 |
| Three-Body Sensitivity Lab | Empty | 3 | 3 |
| Galactic Collision | Multi-Ring | 972 | 98 |
| Kuiper Belt | Multi-Ring | 309 | 49 |
| Kessler Cascade | Random | 301 | 61 |

The table for every scene is `docs/tier-invariance.md`, written by
`tools/tier-table.mjs` and held current by `tests/tierInvariance.test.js`: all
39 lesson setups (28 scenarios) build the same world at both tiers, and 24 of
the 61 built-in scenarios are capped, none of them loaded by a lesson,
activity, course pack or bench experiment. For each capped scenario it lists
what a student reads differently (the canvas line "n of N bodies", the body
counts read aloud and in a shared link, the conservation lines, and a gallery
card that states a count: Supermassive Core's "50 planets, 5 gas giants, and
100 asteroids" is the one the low tier contradicts outright).

**The bodies kept are the full tier's own.** The builder makes the whole
population and places it, then drops what is past a cap just before it zeroes
the world's momentum (`js/world/build.js`). Capping the loops instead drew fewer
numbers from the seeded stream, so every body made or placed after a capped
population came from a different draw: in every one of the 24 capped
scenarios, bodies the cap never touched (black holes, neutron stars, white
dwarfs, the gas giants under their cap) started in other orbits at the low
tier, and in ten the uncut gas giants had other masses.
Now every body the low tier keeps has the full tier's id, place, mass and name
from the same seed; its velocity differs only by one shift common to every
body, the momentum the cut bodies carried (the table gives its size: 24% of the
median speed in Stellar Nursery, 14% in Alien Dyson Swarm Collapse and 5.7%
in Hungry Hungry Holes, where the cut stars are heavy; 1.2% or less
elsewhere).

**Computations** — the low tier also draws fewer samples (`COMPUTE_TIERS`:
bootstrap 1000 to 300, Monte Carlo 20,000 to 5,000, profile points 11 to 7).
One lesson quotes such a result: the binary-star mass sum (A Binary Star's
Orbit, step "The mass of the pair"), whose 68% interval comes from the Monte
Carlo. Its answer window holds at both tiers (the low end reads 3.34 at the
low tier against 3.33, inside its ±0.08; over 400 reseeded runs at 5,000 draws
the low end varies by 0.008), so the computation stays reduced, and the tool
says so beside the intervals at the low tier ("5000 random draws on this
device, at the low tier; the full tier uses 20000"). The 3.76 itself is
computed without the draws. The bootstrap and profile sizes reach no graded
lesson number; the Observatory's fit panel states its own reduction. Not
adopted, and unchanged: the mission lab's transfer grid and the fixed-count
Monte Carlos of the visual-binary and orbit fits.

**Effects off** — object lensing, lensing quality and the gravitational-wave
overlay. Each is a full-screen or per-body pass an integrated GPU pays for in
fill rate. (`renderOverrides()` also returns `show_accretion_disk: false`, which
nothing reads: the low tier draws the accretion disc plainly instead, with fewer
colour stops and no streaks.) Applied as a read-time override, never written into
`SETTINGS`: writing them would destroy the reader's own choice the first time a
machine dipped below the threshold.

**The sky** — the background starfield is generated per square pixel rather
than as a fixed count, at 2600 stars per megapixel at the full tier and 1000 at
the low one (`STARS_PER_MEGAPIXEL` in `js/bodyDrawSky.js`). Because the low tier
also renders into a backing store at 0.7 scale, the two compound: a 1440x900
window gets 3370 stars at the full tier and 635 at the low one. The field is
pre-rendered onto three parallax layers and blitted, so its per-frame cost is
three `drawImage` calls plus at most 48 animated stars — none of which are
animated when the reader has asked for reduced motion.

`star_density` is the reader's own control over that, read as a proportion of
the density above rather than as a literal count: the default 10000 means "what
this window would choose", 5000 halves it, 0 empties the sky. It is deliberately
*not* in the effects override, because the tier already reaches the sky through
`STARS_PER_MEGAPIXEL` and overriding both would multiply the two reductions
together.

### The tier table: what each tier draws

Written from the code, and held to it by `tests/tierTable.test.js`: the test
reads the data block below and fails, naming the key, when `renderOverrides()`,
`populationCaps()`, the detail cap or one of the other tier constants returns
something this block does not list. A removal added to the code has to be added
here in the same change. `full` is the tier everything below is measured
against; `ultra` exists in `TIERS` and is never selected, and at every place
below it is treated as `full`.

Two things set the tier the drawers see. The device's tier (`currentTier()` in
`js/quality.js`) is what the overrides, the population caps, the render scale,
the sky and the trail thinning read. The drawers (`js/bodyDraw.js`,
`js/bodyDrawSky.js`, the black hole renderer) read `drawingTier()` instead,
which is `resolveDrawing(currentTier(), drawing_style).tier`
(`js/drawingStyle.js`): `low` when the device is at the low tier, and also when
the drawing style in force is `schematic`, whatever the device. So choosing the
schematic drawing at the full tier gives the low tier's *drawing* (detail cap,
no planet halo, the lean black hole, no crowd detail grants) and nothing else of
it: the world, the render scale, the overrides, the sky, the trails and the
population stay the full tier's. At the low tier the style is always schematic
(`why: 'device'`).

One family of marks reads the device's tier and not the drawing style: the
system-scale marks of comets, asteroids and debris (`small_body_marks`, below).
The schematic drawing at the full tier keeps them, and only the low tier
(`smallBodyMarks()` in `js/quality.js`, which reads the override) draws those
three families as they were drawn before the marks were added (maintainer
decision, 2026-12-09, option A of O-1 in
[docs/performance/rich-scene-cost.md](docs/performance/rich-scene-cost.md)).

<!--tier-table-->
```json
{
  "renderOverrides": {
    "low": {
      "show_object_lensing": false,
      "lensing_quality": "off",
      "show_gravitational_waves": false,
      "show_accretion_disk": false,
      "small_body_marks": false
    },
    "full": null
  },
  "renderOverridesUnread": ["show_accretion_disk"],
  "renderOverridesReadBy": {
    "small_body_marks": {
      "reader": "smallBodyMarks",
      "callers": ["js/bodyDraw.js", "js/smallLook.js"]
    }
  },
  "smallBodyDrawing": {
    "smallBodyMarks": { "low": false, "full": true },
    "probes": {
      "asteroid at the marker floor": {
        "family": "Asteroid",
        "zoom": 0.25,
        "low": { "beginPath": 1, "arc": 1, "fill": 1 },
        "full": { "beginPath": 1, "moveTo": 1, "lineTo": 4, "closePath": 1, "fill": 1 }
      },
      "debris of one fragment at the marker floor": {
        "family": "Debris",
        "fragments": 1,
        "zoom": 0.25,
        "low": { "beginPath": 1, "arc": 1, "fill": 1 },
        "full": { "beginPath": 1, "moveTo": 4, "arc": 4, "fill": 1 }
      },
      "debris of 1000 fragments, close": {
        "family": "Debris",
        "fragments": 1000,
        "zoom": 40,
        "low": { "beginPath": 1, "arc": 1, "fill": 1 },
        "full": { "beginPath": 1, "moveTo": 24, "arc": 24, "fill": 1 }
      },
      "warm comet, long tail, at the marker floor": {
        "family": "Comet",
        "tailLength": 69,
        "zoom": 0.25,
        "low": { "beginPath": 1, "arc": 1, "fill": 1 },
        "full": {
          "createLinearGradient": 2,
          "beginPath": 4,
          "moveTo": 2,
          "lineTo": 14,
          "closePath": 2,
          "fill": 4,
          "createRadialGradient": 1,
          "arc": 2
        }
      },
      "warm comet, short tail, at the marker floor": {
        "family": "Comet",
        "tailLength": 20,
        "au": 2.95,
        "zoom": 0.25,
        "low": { "beginPath": 1, "arc": 1, "fill": 1 },
        "full": { "beginPath": 2, "moveTo": 1, "lineTo": 1, "stroke": 1, "arc": 1, "fill": 1 }
      },
      "warm comet, long tail, nucleus over 3 px": {
        "family": "Comet",
        "tailLength": 69,
        "zoom": 400,
        "low": {
          "createLinearGradient": 2,
          "beginPath": 4,
          "moveTo": 2,
          "lineTo": 14,
          "closePath": 2,
          "fill": 4,
          "createRadialGradient": 1,
          "arc": 2
        },
        "full": {
          "createLinearGradient": 2,
          "beginPath": 4,
          "moveTo": 2,
          "lineTo": 14,
          "closePath": 2,
          "fill": 4,
          "createRadialGradient": 1,
          "arc": 2
        }
      }
    }
  },
  "populationCaps": {
    "low": {
      "num_asteroids": 40,
      "num_comets": 8,
      "num_planets": 12,
      "num_gas_giants": 4,
      "num_micro_stars": 60,
      "num_stars": 40
    },
    "full": null
  },
  "detailCap": { "low": "shaded", "full": "detailed" },
  "renderScale": { "low": 0.7, "full": 1 },
  "starsPerMegapixel": { "low": 1000, "full": 2600 },
  "glowTrailSprites": { "low": 24, "full": null },
  "trailSampleThinning": { "low": 2, "full": 1 },
  "blackHole": {
    "stops": { "low": 8, "full": 18 },
    "streaks": { "low": 0, "full": 10 },
    "wedges": { "low": 24, "full": 64 }
  }
}
```
<!--/tier-table-->

Reading the block: `null` is "no override or cap at this tier".
`renderOverridesUnread` names the override keys that nothing reads, so the value
the tier gives them changes nothing; the test finds them in the source, and an
override that is read cannot stay on the list. A key is read when `q()` in
`js/render.js` asks for it, or when `renderOverridesReadBy` names the function
that reads it (`smallBodyMarks`, which reads `renderOverrides()` in
`js/quality.js` and is called by the files listed); the test checks the source
for both. `smallBodyDrawing` holds the canvas calls (by name, `save` and
`restore` left out) that one probe body of each kind makes at each tier; the
test draws the probes and fails when a count differs, so the table cannot say
what the low tier draws unless it is true. `detailCap` is
the highest level of detail `lodFor` (`js/bodyVisuals.js`) returns for a body of
any size (levels are `point` under 3 px of drawn radius, `shaded` from 3 px,
`detailed` from 10 px). `glowTrailSprites` is how many sprites a glow trail
blits at most (`glowStride`); `null` is every point. `trailSampleThinning` is
the multiple of the simulated time between trail samples
(`trailSampleInterval`, `js/engine/state.js`). The trail's *span* is not
shortened (`trail_length` is not an override; `tests/trailSpan.test.js`).

**Effects, by overlay.**

| Overlay or effect | Full | Low | Where it is read |
| --- | --- | --- | --- |
| Object lensing (`show_object_lensing`, `lensing_quality`) | the reader's settings | off | `q()` in `js/render.js` |
| Gravitational-wave overlay (`show_gravitational_waves`) | the reader's setting | off | `q()` in `js/render.js` |
| Small-body marks (`small_body_marks`) | comets, asteroids and debris keep the marks that make them differ at system scale (the families table below) | not drawn: the three families are drawn as they were before the marks, and the sentences about the marks say so | `smallBodyMarks()` in `js/quality.js`, called by `js/bodyDraw.js` and `js/smallLook.js` |
| Accretion disc (`show_accretion_disk`) | the reader's setting | the reader's setting, drawn plainly (see the black hole row below); `renderOverrides()` returns `false` for the key, but nothing reads that value | `physicsSettings.show_accretion_disk` in `js/bodyDraw.js` and `js/engine/blackHole.js` |
| Lesson wave-front rings (`drawGwWavefronts`) | all crests, a 1.4 px line | the newest 4 crests, 1 px | `js/render.js` |
| Backing store of the simulation canvas | 1.0, plus the device-pixel ratio up to a pixel budget | 0.7 of the CSS size (49% of the pixels), the ratio and budget not applied | `renderScale`, `js/quality.js` |
| Background sky | 2600 stars per megapixel | 1000 per megapixel | `STARS_PER_MEGAPIXEL`, `js/bodyDrawSky.js` |
| Trails: samples | one per reference step | one per two (span unchanged) | `trailSampleInterval`, `js/engine/state.js` |
| Trails: glow style | every point blits a sprite | at most 24 sprites over the span | `glowStride`, `js/bodyVisuals.js`, `js/render.js` |
| Planet halo (the additive bloom layer) | drawn (the drawer tests for over 1 px, which a planet always exceeds: it is drawn at 1.35 px at least) | not drawn | `drawPlanet`, `js/bodyDraw.js` (`drawingTier()`) |
| Star corona (the same layer) | drawn from the shaded level (3 px) up (the drawer also tests for over 2 px, which that level always exceeds) | **drawn** (it does not consult the tier) | `drawStar`, `js/bodyDrawSky.js` |
| Population | what the scenario asks for | capped, see below | `populationCaps`, `js/world/build.js` |

Not at the tier: the setting `quality_tier` itself is the reader's and
round-trips through saves and links; nothing here is written into `SETTINGS`.

**Families, by detail level.** The level comes from the body's drawn radius
(point under 3 px, shaded from 3 px, detailed from 10 px). At the low tier, or
under the schematic drawing, a body larger than 10 px is *shaded* rather than
*detailed*. In a crowd (200 live bodies or more, `CROWD_SOFT_START`) every body
up to 10 px is a point and the larger ones are shaded, except that at the full
tier the 16 large bodies nearest the selection (or the view's middle) are
granted *detailed*, and only 12 bodies keep trails (`js/bodyDrawSky.js`,
`CROWD_DETAIL_CAP`, `CROWD_TRAIL_BODIES`). The low tier grants none of the 16.
The columns say what each level adds, and which of them the low tier can reach.

| Family | Point (all tiers) | Shaded (both tiers) | Detailed (full tier only) |
| --- | --- | --- | --- |
| Star | a plain dot | a limb-darkened disc sprite, and a corona over 2 px | nothing beyond shaded |
| Neutron star | no level test: the same drawing at every size and tier | | |
| White dwarf | the core | and a halo, over 3 px | nothing beyond shaded |
| Black hole | the black silhouette | the black hole renderer at its lean setting (8 colour stops, up to 24 beaming wedges, no jet knots, no streaks) and the explain-view overlay | the renderer at its close setting (18 stops, up to 64 wedges, 3 jet knots a jet, 10 streaks) |
| Planet | a disc | one shading gradient from the lit side | markings: polar caps, or for a rocky planet its maria (not the `terminator` comparison look) |
| Gas giant | a disc | spherical shading; rings from 5 px, one annulus each side | flattening and bands from 4 px; ring bands and the division from 9 px |
| Asteroid | full tier: a five-edge mark. **Low tier: a plain disc** | the same as point, at each tier | the cached silhouette (full tier only) |
| Debris | full tier: four small circles, the cluster scaled by the cube root of the fragment count. **Low tier: one disc the size of one fragment, whatever the count** | the same as point, at each tier | grains, one per fragment up to 24 (full tier only) |
| Comet | the nucleus, and at the full tier a coma and tails whenever the tail is drawn at 6 px or more on screen and a short stroke away from the star when it is warm but shorter. **At the low tier the nucleus only**: no stroke, and no coma or tail, since a point-level comet has none | a coma and tails while the star warms it, at each tier, as before the marks; the low tier has no 6 px rule and no stroke | no further level |
| Galaxy, accretion tracer | no level test in the drawer: the same drawing at every tier | | |

What `tests/tierTable.test.js` holds of these two tables: the level boundaries
(3 and 10 px), the crowd constants (200 bodies, 16 granted detail, 12 trails)
and what the low tier can reach, the backing-store scale and its budget, the
halo and the corona at both tiers, the sound map's 48 and 24 notes, and (read
from the source, as the unread overrides are, not run) the lesson wave-front
rings' 4 crests and 1 px line, the gravitational-wave lab's 26 rings and 16 ring
particles halved at the low tier, and the black hole's 3 jet knots. The black
hole's stops, wedges and streaks are the data block's. **Not held by a test:**
the thresholds and counts inside one family's drawer (a white dwarf's halo over
3 px, a gas giant's rings from 5 px, its bands from 4 px and its ring bands from
9 px, a planet's markings, a debris piece's grains up to 24); they were read from
`js/bodyDraw.js` when the table was written and are not guarded.

A body's size on the screen is the same at every tier: the tier changes how it
is drawn, never its radius, its hit area or its place.

**The small-body marks at the low tier.** The marks were added so a comet, an
asteroid and a piece of debris differ at system scale (a five-edge rock, a
cluster of specks, a coma and tail at any size, a short stroke). They cost
frame time on the solar-system scenes that the low tier's budget (1.00 of the
baseline within the measured spread, below) does not allow, so at the low tier
the three drawers draw what they drew before: a disc for an asteroid, a disc
the size of one fragment for debris, and for a comet its nucleus with a coma
and tails only from the shaded level up. The per-frame work the marks added is
not done there: no tail length is computed for the 6 px rule, no stroke, no
seed or cluster scale for debris (the crowd's grant of detail does not walk the
debris list at the low tier either; it never granted any detail at that tier).
The full tier, and the schematic drawing at the full tier, are unchanged
call for call (`tools/draw-trace.mjs`, `docs/performance/rich-scene-cost.md`).

Only drawing changes: no body, place, speed, step, readout number or number
printed at any tier differs (`tests/tierInvariance.test.js`,
`e2e/crowdedScene.spec.js`). What the reader is told follows the picture: the
inspector's Appearance rows and the canvas description of a comet, an asteroid
and debris (`js/smallLook.js`, with its English and Spanish words) describe the
plain drawing at the low tier and name none of the marks (no five-edge mark, no
speck cluster, no cube-root radius, no short stroke, no 6 px rule). For a comet
they say whether a tail is drawn at this zoom, by the low tier's own rule: the
comet is warm and its nucleus is at least 3 px in radius on screen.

**Generated populations.** `populationCaps()` is read once per build
(`js/world/build.js`), for the generic generator only; a scenario that places
every body by hand (`placement: 'Empty'`) is not capped. Measured by
`tools/tier-table.mjs`, from the same seed at both tiers, 24 of the 61 built-in
scenarios build fewer bodies at the low tier, none of them loaded by a lesson:
white-dwarf-binary, stellar-graveyard, galactic-center, supernova-remnant,
intermediate-mass-bh, galactic-collision, micro-bh-swarm, exoplanet-lab,
triple-bh-system, supermassive-bh, star-cluster, kuiper-belt, sagittarius-a,
slingshot, quasar-cannon, the-pinwheel-galaxy-core, star-frisbee,
kessler-cascade, alien-dyson-swarm-collapse, tidal-arm-tango,
hungry-hungry-holes, slingshot-gauntlet, black-hole-billiards and
stellar-nursery. The counts at both tiers are in `docs/tier-invariance.md`.
The world a lesson builds is the same at both tiers.

**Not appearance, and not in this table.** `COMPUTE_TIERS` in `js/quality.js`
sizes analysis computations (bootstrap draws, Monte Carlo draws, profile
points) at the low tier. It changes how many samples a computation draws and
says so beside the result; it changes no drawing. It is documented under
*Reduced computation* below and is out of scope here.

**What does not change with the tier.** The integrator, its step, the list of
bodies a scenario builds (apart from the population caps above), every body's
place and every number a readout prints. `tests/tierInvariance.test.js` builds
the world at both tiers and holds the bodies, their places and their readout
numbers equal; a population cap is the one stated and announced exception (the
canvas says "n of N bodies").

**Other drawers that read the tier** (not the sandbox canvas): the
gravitational-wave lab's wavefront rings (26 at the full tier, 13 at the low
tier) and its ring particles (16, 8) in `js/gwWidgets.js`, and the number of
notes in the sound map of a plot (48 at the full tier, 24 at the low tier; `js/plot/access.js`).

### The tier is the reader's, not the scenario's

`quality_tier` lives in `DEFAULT_SETTINGS` so that it round-trips through save
and share with everything else, and `applyPreset` resets `SETTINGS` to those
defaults on every scenario load. That combination silently threw the choice
away: somebody who picked the low tier lost it the moment they opened the next
scenario, and the tier then re-derived itself from a frame rate measured while
a world was being built. `js/scenarios.js` now carries it across the reset
alongside `preset_scenario`.

The same property is why `e2e/fixtures.js` pins the tier to `full` when it
boots the application. On `auto` the tier is a measurement of the machine
running the test: a CI box with six workers demotes, the backing store drops to
0.7 of native, and five embed-mode tests that assert the canvas fills its frame
start reporting on how loaded the runner was — 320 became 224, 960 became 672,
and one run passed at 750×469 while failing at 700×438. The tests that are
about the tier ask for `auto` and take the measurement back.

### What it buys

Measured with CPU throttling on the machine described below, 1366×768, median
of a 12-second window.

| Scenario | Throttle | Full tier | Low tier | Gain |
| --- | --- | --- | --- | --- |
| Solar System | 4× | 15.1 fps | 25.0 fps | 1.7× |
| Solar System | 6× | 10.0 fps | 12.5 fps | 1.3× |
| Galactic Collision | 1× | 7.4 fps | 41.5 fps | 5.6× |
| Galactic Collision | 4× | under 2 fps | 10.7 fps | — |
| Kessler Cascade | 4× | under 2 fps | 20.2 fps | — |
| **Milky Way Rotation** | 4× | 3.9 fps | 4.2 fps | **1.08×** |

The last row is the honest one. Milky Way Rotation is hand-built, so it keeps
all 91 bodies and only the resolution cap and the effects apply — and the tier
barely helps. That is the cost of refusing to cut bodies from a scenario whose
body count is its argument, and it is the right trade, but it means the
dark-matter lesson is the one that will still struggle on a weak machine.

Where the body caps *do* apply the effect is large, because body count rather
than fill rate is what those scenarios are bound by.

---

## What a 2019 Chromebook might get (estimated, not measured)

**I did not test one.** There is no Chromebook attached to this machine, and
everything below is either extrapolation or explicitly labeled as measured on
a proxy. Saying so is more useful than a confident number I made up.

Measurements were taken on an **Intel Core i5-10500 @ 3.10 GHz** (6 cores, 12
threads, 24 GB, macOS 26.6.2), in headless Chromium at 1366×768 with the
frame-rate cap lifted, using CDP CPU throttling as the proxy.

A typical 2019 school Chromebook is a Celeron N4000/N4020 (Gemini Lake, two
cores, no SMT) with 4 GB of RAM and Intel UHD 600 graphics — 12 execution units
at roughly 650 MHz — at 1366×768.

### What the proxy does and does not capture

CPU throttling scales **CPU only**. It does not slow the GPU, memory bandwidth,
or storage. The gaps matter in opposite directions:

- The i5-10500's single-thread performance is roughly 3–4× an N4020's, so a 4×
  throttle is a fair proxy for the **CPU** side.
- Its UHD 630 has 24 EUs at 1.15 GHz against the UHD 600's 12 at 650 MHz —
  roughly 3–4× the fill rate, and throttling does not touch that. So a real
  Chromebook is **slower than the proxy on anything fill-rate-bound**, which is
  exactly what the resolution cap addresses. The 0.7× cap should therefore help
  *more* on real hardware than the table above suggests.
- 4 GB of RAM with several tabs open invites swapping and GC pauses the proxy
  never produces.

### The honest estimate

Taking 4× throttling as the CPU proxy and expecting the GPU to be worse:

| | Expectation |
| --- | --- |
| Solar System, low tier | **usable** — 25 fps measured on the proxy; likely high teens to low twenties on real hardware |
| Solar System, full tier | marginal, 15 fps on the proxy |
| Galactic Collision, low tier | **marginal** — 10.7 fps on the proxy; plausibly single digits in the room |
| Galactic Collision, full tier | unusable, under 2 fps |
| Milky Way Rotation | **poor either way**, about 4 fps on the proxy; the tier cannot help a hand-built scenario much |
| A guided lesson on a small scenario | fine — most lessons use a handful of bodies |

So: **the tier turns the heavy scenarios from unusable into marginal, and the
light ones from marginal into comfortable.** It does not turn a 2019 Chromebook
into a fast machine, and Galactic Collision on one is still not a good
experience.

### What would need real hardware to settle

Whether the 32 fps demotion threshold is in the right place for a machine whose
*ceiling* may be near it; whether the 0.7× cap is too soft on a UHD 600, where
0.5× may be the honest setting; and whether 4 GB of RAM makes the precache
itself (about 6 MB gzipped) a problem under memory pressure. All three are answerable in
twenty minutes with the actual device, and none of them are answerable here.

---

## Real hardware: not measured, and how to measure it

**No device measurement exists.** Part 1 of Prompt 112 (one period-appropriate
Chromebook and one mid-range phone, run through the probe, a full
investigation walk, an Observatory session and an experiment) needs a physical
device, so it is skipped under D-PLAN-02 and recorded as D-PERF-01 in
DECISION_REGISTER.md. Every number in this document is a throttled desktop
proxy or a count of bytes. The tables below are for the device and are empty on
purpose.

### What the proxy cannot show

- CPU throttling slows the page's main thread and nothing else. It does not
  reach Workers (the kernel gate measured this: a Worker's compute under a 4x
  throttle was its unthrottled speed, SCIENTIFIC_KERNEL_GATE.md), the
  compositor, the GPU process, memory bandwidth or storage. The compositor
  measurement below shows the same thing from the inside: under a 4x throttle
  the main thread's script time per frame rose 4.6x on the Solar System while
  the GPU process's time per frame rose 1.6x, and only because the low tier
  draws into a smaller backing store.
- The i5-10500's UHD 630 has about three to four times the fill rate of a
  Celeron's UHD 600 (see above), so a fill-rate-bound scene is slower on the
  device than any row here.
- The probe lifts the frame-rate cap and vsync, so it reports throughput, not
  what a display presents. Headless Chromium has no window compositor, no
  thermal limit, no battery governor and no other tabs.
- Memory pressure (a 4 GB device with several tabs open) cannot be produced
  by the proxy.
- One machine, one Chromium version. A figure is the median of nothing: each
  was measured once, on a machine with another heavy job running.

### Protocol (for whoever has the device)

1. Close every other application and tab. Plug in. Record the device, the
   browser and version, the screen size and device pixel ratio, and the
   RAM.
2. Serve the repository (`npm run serve`) or open the published site. For the
   probe on a device that cannot run Node, use remote debugging from a laptop
   and run the probe's page function through the console; the quality tier's
   own decision is `quality.getTier()` after 30 seconds of the first scenario.
3. Frame times: for each probe scenario (binary-pair, solar-system,
   trappist-1-system, star-cluster, gw150914, tidal-disruption-event) record
   the mean interval between animation frames over 12 seconds at the tier the
   device chooses by itself (`auto`) and at `low`.
4. Time to first interaction: from a cold load (cache cleared) to the first
   scenario button responding; then the same with the service worker's cache
   warm and the network off.
5. An investigation walk (Kepler's Laws, every step), an Observatory session
   (open a fixture, run the measure and fit panels) and one experiment
   (Experiments, default trials): record the longest single freeze you can see
   or feel, and the long animation frames the console reports.
6. Memory: the used JavaScript heap (DevTools Memory, after a collection) at
   the start and after the walk.
7. Fill the two tables, put the raw notes beside them, and compare with the
   chromebook-proxy and phone-proxy profiles in tools/perf-thresholds.json.
   Correct the "honest estimate" above wherever a row disagrees.

| Chromebook (to be filled from real hardware) | Mean frame, auto tier | Mean frame, low tier | Tier chosen | Time to first interaction (cold / warm offline) | Used heap (start / after walk) |
|---|---|---|---|---|---|
| binary-pair | | | | | |
| solar-system | | | | | |
| trappist-1-system | | | | | |
| star-cluster | | | | | |
| gw150914 | | | | | |
| tidal-disruption-event | | | | | |
| Kepler's Laws walk, longest freeze | | | | | |
| Observatory session, longest freeze | | | | | |
| Experiment, longest freeze | | | | | |

| Phone (to be filled from real hardware) | Mean frame, auto tier | Mean frame, low tier | Tier chosen | Time to first interaction (cold / warm offline) | Used heap (start / after walk) |
|---|---|---|---|---|---|
| binary-pair | | | | | |
| solar-system | | | | | |
| trappist-1-system | | | | | |
| star-cluster | | | | | |
| gw150914 | | | | | |
| tidal-disruption-event | | | | | |
| Kepler's Laws walk, longest freeze | | | | | |
| Observatory session, longest freeze | | | | | |
| Experiment, longest freeze | | | | | |

---

## Mobile: what the emulation covers (Prompt 283)

`e2e/mobileSweep.spec.js` runs the whole touch pattern (DESIGN_SYSTEM.md,
Touch measurement) at a phone, 375 x 812 CSS pixels, and a tablet, 768 x 1024,
in Chromium with touch emulation: touch events, a coarse pointer, the viewport
and a phone's user agent. **No real device was measured.** What it did measure:

- **Targets.** 45 screens at each size (the 32 pages and 7 states of the walk
  inventory, the lesson panel at two steps, the Observatory with an image open,
  the 3-D lab running, the mission lab computed, the settings dialog): 3,015
  targets at the phone and 3,271 at the tablet, none under 24 CSS pixels that
  no exception covers. At the phone 2,148 are at size, 631 pass 2.5.8's spacing
  exception (a 24 pixel circle on them meets no other target), 236 are links in
  a sentence (the inline exception) and none is a browser-drawn control; the
  rule and the counts are in `tools/touch-targets.json`. 1,286 targets at the
  phone are under 44 pixels (links in lists and the Teach pages' contents
  rows): that size is held only where `e2e/responsiveLayout.spec.js` names the
  region.
- **Precision by finger.** Eight point sources and a disc on a seeded
  256-pixel frame, the tap landing up to 8 CSS pixels from where it was aimed:
  the pad brought the draft within 1 image pixel (worst 0.98 px, 19 presses in
  all) and Refine put every source within 0.03 px of the truth and the disc's
  radius within 0.1 percent; Prompt 178's bounds are 0.5 px and 2 percent. The
  frame has 0.75 image pixels to the CSS pixel; a frame four times larger, as
  the gate's was, has 3 and would lean on the pad harder.
- **Workflows.** The ten student workflows and five instrument workflows
  (`tools/mobile-workflows.json`) by touch, in both languages, at both sizes.

What emulation does not cover: a real fingertip's contact area and the error
of a real thumb, so the 8 pixel miss above is an assumption and not a
measurement; a device's pixel density and the glare, grip and motion of use;
the on-screen keyboard's change to the visual viewport; the browser's own
chrome and its back gesture; the touch latency and scroll physics of a device;
iOS Safari and Firefox on Android, which were not run (WebKit and Gecko lay out
touch differently); and the CPU and memory of a phone, which the throttled
proxies above only approximate. **No real device was measured: the claim that
the touch instruments work on a real phone or tablet is UNKNOWN in
`tools/evidence-status.json`** (a person with a device is owner-led work,
Roadmap III Appendix A).

## Where a frame goes: raster and composite apart from script

`npm run perf -- --trace` (Prompt 112, part 3) records a Chromium trace with
Playwright and the browser's long-animation-frame entries over each sample.
`tools/perf-trace.mjs` reads them: milliseconds per animation frame in the main
thread's script, layout, paint and commit, and in the compositor and Viz
threads, the raster tasks and the GPU process; and how busy each thread was.
The trace bucket rules are unit-tested on synthetic traces
(`tests/perfTrace.test.js`).

**Frame-time percentiles.** Beside the mean, the probe keeps each frame's own
time (the gap between animation frames) and reports the p50, p95 and maximum
over the frames that begin after a one second warm-up, by nearest rank (the value at rank
ceil(p/100 x n) of the sorted times, always a measured frame), with the number
of frames used: `frame p50 7.50ms, p95 25.60ms, max 30.30ms over 214 frames`.
`--json` adds `framePercentiles` (`frames`, `warmupMs`, `p50`, `p95`, `max`) to
each result. The mean still covers the whole `--seconds` window and is
unchanged, and no threshold in `tools/perf-thresholds.json` changed. With
`--seconds 1` or less no frame is left after the warm-up and the percentiles
read n/a. The function is unit-tested (`tests/framePercentiles.test.js`).
**No energy is measured.** Script, raster and GPU busy time stay in the output
as a proxy for energy use and nothing more.

Measured on the i5-10500 with GPU rasterisation through ANGLE, 1440x900,
5-second samples (milliseconds per animation frame; busy is the share of the
window):

| Profile and scenario | Frame | Script | Layout + paint + commit | Compositor + Viz | Raster tasks | GPU process | Main busy | GPU busy |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| desktop, full: Solar System | 1.58 | 0.83 | 0.34 | 0.82 | 0.00 | 1.53 | 95% | 97% |
| desktop, full: Star Cluster | 19.55 | 11.46 | 2.42 | 1.98 | 0.01 | 8.39 | 99% | 43% |
| desktop, full: GW150914 | 0.64 | 0.32 | 0.20 | 0.63 | 0.00 | 0.61 | 89% | 95% |
| 4x CPU, low: Solar System | 7.56 | 3.83 | 2.44 | 1.59 | 0.01 | 2.44 | 95% | 32% |
| 4x CPU, low: Star Cluster | 15.25 | 9.55 | 3.45 | 1.75 | 0.01 | 2.80 | 97% | 18% |
| phone proxy (375x812, dpr 2, 4x, low): Solar System | 5.29 | 3.30 | 0.81 | 1.22 | 0.00 | 1.94 | 94% | 37% |
| phone proxy: Star Cluster | 10.41 | 8.23 | 1.31 | 1.28 | 0.00 | 1.93 | 97% | 19% |

What it shows:

- **Light scenes are not script-bound on the desktop profile.** On the Solar
  System and GW150914 the main thread and the GPU process are both about 90 to
  97% busy: the loop's rate is the pipeline's, and the 0.6 to 1.6 ms frame
  times in the probe are a presentation throughput number. A saving in the
  scene's JavaScript there would move the figure much less than its share of
  the frame suggests. Star Cluster is script-bound (11.5 of 19.6 ms; the GPU
  is 43% busy).
- **Raster tasks are zero.** Canvas drawing is executed in the GPU process, not
  as compositor tile raster, so the "GPU process" column is where canvas cost
  sits and the raster column measures only DOM and CSS surfaces, which are
  negligible.
- **A throttle that scales only the main thread.** The 4x profile multiplies
  script by 4.6 and layout and paint by about 9 on the Solar System (the low
  tier's smaller canvas is in those rows too), and leaves the compositor and GPU
  nearly where they were. On a real device the second group slows too.
- **Style, layout and paint** are a third of the script cost under the throttle
  (2.4 ms of 7.6 on the Solar System, 1440x900): the readout and panels
  restyle in the animation loop. Not acted on here; it is where the next
  measured saving on this profile would come from.

What it can and cannot show. It can say which thread a frame is waiting for,
whether a change moved script, layout or GPU time, and whether a long
animation frame was script or render (the long-animation-frame entries carry
each script's duration and the frame's render start). It cannot say what a
display presents (vsync is disabled), what another GPU's fill rate does (there
is one, integrated, and it is not the device's), anything about thermal or
power limits, or compositor cost for content the page does not have: DOM
surfaces are almost absent from the measured scenes. In headless Chromium
without a GPU the GPU process is software rasterisation, so the GPU column
becomes a CPU number. The long-animation-frame entries need a frame of 50 ms or
more, which an uncapped loop on this machine rarely produces; they are for the
throttled profiles and for the census below. A trace of an uncapped light
scene is hundreds of megabytes a minute, so the probe refuses to parse one
over 400 MB (use a shorter `--seconds`). Chromium's trace event names are not
a stable interface: the thread totals are the figure to trust, the buckets by
event name are a reading of today's vocabulary.

---

## Memory

The probe samples the used JavaScript heap after a forced collection before and
after every scenario (`heap` in each row). On this machine the heap sits at 4.4
to 9.3 MB across the six scenarios and the three profiles with no growth from
scenario to scenario (a scenario's first visit loads its code: the first Solar
System visit on the desktop profile went from 4.9 to 9.3 MB and the next
scenario's collection brought it back to 6.0).

Panels are checked for leaks by the census in `e2e/lessonPerformance.spec.js`:
each of fifteen application panels is opened and closed twenty times; the
listeners on anything still in the document may not grow, and after a forced
collection (a DevTools command, so Chromium only) no removed panel may be held
in memory beyond the first cycles' count. A control in the same file proves the
memory check sees a removed element that something still holds and lets go of
one nothing does. Result: no growth on the fifteen panels. The census did find
one leak outside them: selecting a body in the object inspector registers four
listeners that are never removed (the two inspector tabs, the overlay and the
document, in `setupEnergyTab` and `setupOverlayMinimize` in `js/ui.js`), 80 over
twenty selections, so each click on the Energy tab runs every handler stacked
so far. It is not fixed in this change because `js/ui.js` was off limits to it
(other pull requests edit that file); the repair and its regression test are
specified in the follow-up task, and the object inspector is deliberately not in
the passing list.

---

## Main-thread work above a budget

Two budgets, on the 4x proxy: work that recurs every frame gets 8 ms of script
(half of a 60 fps frame), and one task started by the reader gets 50 ms, the
browser's own long-task threshold. Anything over has to yield to the page or run
in a Worker. `node tools/longtask-census.mjs --cpu 4` drives the application,
the Observatory and the Studio through a short session and lists the long
animation frames with the scripts that ran in them.

On the 4x proxy it finds start-up (the document-ready handler, 595 ms: the
start-up budget's concern, not a computation), first mounts of lazily loaded
panels (the Observatory's measure and compare panels, 155 and 256 ms, module
evaluation and the first draw of a panel, with nothing to hand to a Worker), and
the simulation's own frames in the heaviest scenarios (110 to 150 ms in
Star Cluster, which the quality tier exists for). It found one computation that
belongs in a Worker and was not in one: the schedule comparison in the radial
velocity panel searched both arms' periods on the page.

- The sandbox RV workspace (period search, fit and Monte Carlo) was moved by
  Prompt 66 and already runs in the inference Worker (`js/inference/rvClient.js`).
- The schedule comparison (`js/rvCompare.js`) now runs its two period searches
  in that Worker, side by side (`js/rvCompareSearch.js`, through
  `buildComparison`), and falls back to searching on the page if a Worker cannot
  start. The numbers are the page's own: the unit test compares the two
  comparisons as JSON, digit for digit. Longest gap between animation frames
  while the comparison was computed, in the page:

| Schedule | 1x, on the page | 1x, in the Worker | 4x, on the page | 4x, in the Worker |
|---|---:|---:|---:|---:|
| 12 epochs over 60 days | 50 ms | 50 ms | 100 ms | 67 ms |
| 100 epochs over a year | 83 ms | 50 ms | 300 ms | 133 ms |
| 400 epochs over ten years | 650 ms | 83 ms | 2600 ms | 383 ms |

The time to the answer rises for the small schedules (a Worker costs about a
hundred milliseconds to start and fetch its module: 19 to 116 ms at 12 epochs
unthrottled) and falls at the largest, from 2.6 s to 1.0 s on the 4x proxy and
from 0.63 s to 0.56 s unthrottled (the proxy slows the page, not the Worker).
What falls most is the freeze. The remainder at the largest size is the arms'
window calculation and the copy of the 20,000-point result, both still on the
page.

The GLS and BLS period searches in the Observatory's measure panel stay where
they are: D-KERNEL-06 decided that neither moves to a Worker, because both
already yield to the page every 12 ms. The race the move could open (a result
arriving after the reader changed a setting) is guarded by the same generation
counter, which is checked again after the await; the radial velocity and
schedule specs pass unchanged. The clock-dilation method was not needed: the
order is by counter, not by time.

---

## The precache, in tiers

Today (`tools/build-service-worker.mjs`): the install fetches the core list and
then the optional list in the same install, 1,004 files and 17.7 MB raw, about
6.0 MB gzipped, of which 4.6 MB is core and 1.4 MB optional. Core is fatal (one
missing file and the version does not activate); optional is tolerated; the
Spanish lesson bodies are not precached and are warmed when the interface
language is switched; some paths are never precached.
The three measurement and claim investigations of Prompt 190 (`js/data/investigations/**/measurement-sequence.js`, the per-id files that re-export them, `js/claimWidgets.js` and its words) are among them (D-R10-67): they open offline only after one online use, and the instructors' portal, which imports the lesson barrel, needs the network until those files have been fetched once.

What a visit touches, from `node tools/precache-tour.mjs` (service workers
blocked, six short tours; gzipped):

| Tour | Requests | Of them in core | In optional | Not precached |
|---|---:|---:|---:|---|
| Application: four scenarios, three investigations, Spanish | 174 | 174 | 0 | none |
| Observatory, fixture and six panels | 147 | 145 | 1 | the directory URL (the page is an optional entry) |
| Studio | 46 | 45 | 0 | the directory URL: the page is not precached |
| Composer | 35 | 34 | 0 | the directory URL: the page is not precached |
| Course page | 23 | 22 | 0 | the directory URL (the page is an optional entry) |
| 3-D lab | 31 | 10 | 20 | the directory URL (the page is an optional entry) |

The application tour touched 1.5 MB of the 4.6 MB of core and all six tours
together 2.1 MB. Never touched by any tour: the lesson bodies not opened
(0.6 MB: every English body is precached on purpose, see above), the
instructor content, expectations and flow modules (0.22 MB, imported by the
answer-key and activity-document paths and by the instructor page, which is
not precached), three.js (0.12 MB, the 3-D view) and Chart.js (0.06 MB, the
inspector's energy chart, which this tour never opened), the sky and
gravitational-wave data modules, and the course, experiments-bench and
dark-matter modules.

What a first offline visit needs is therefore the shell, the stylesheets, the
fonts, the module graph of the page being used and the data that page opens;
nothing the tours fetched fell outside the precache. The document pages other
than the application not in the list are not stored when visited (see
"Offline at scale" below: this paragraph said they were runtime-cached, and
the worker never did that for a document). A first offline visit to the Studio
or the Composer worked only because they became optional entries.

**Decision: no change to the precache in this pass.** The tiers stay as they
are (core, optional, locale-warmed, never) and are the ones documented above.
Moving entries is a change to the service worker's lists, which every reader's
install depends on; the evidence supports two candidates and neither is
settled enough to ship without a decision:

1. Make the Studio, Composer and course builder pages optional entries, as the
   Observatory, the catalog and the course home already are. They are 4.6, 5.1
   and 5.0 KB gzipped and their modules are already core, so a class that
   installed the application could open them offline.
2. A third tier, installed after activation when the browser is idle, for what
   the tours never touch and a student rarely needs in the first minute: the
   instructor modules (0.22 MB), three.js (0.12 MB) and the optional 3-D lab,
   mission, sky, Library and data-table entries (about 0.55 MB). About 0.9 MB of
   the 6.0 MB (15%) would leave the install, at the cost that the 3-D view and
   the instructor documents are not offline until the tier has finished. The
   scenario thumbnails (0.64 MB) stay in the install: the offline spec depends
   on them.

Both were proposed as D-PERF-02. Carl approved them on 2026-10-14, to be
implemented later with the offline specs green; neither is implemented yet.

## Offline at scale (Prompt 284)

The tiers of Prompt 147 were measured when the site had a third of the content.
This section is what the same tools say now, what the tour found, and what was
added to meet the larger site.

### The tiers, re-measured

Prompt 147 committed the first-visit tier at 5,175,296 B gzip and the idle tier
at 1,517,568 B. With the content as it is now (measured under Node 22 at the
head of this prompt, level 6 gzip):

| Tier | Files | Gzip | 147's ceiling | Ceiling now |
| --- | ---: | ---: | ---: | ---: |
| First visit (core and optional) | 953 | 5,393,276 B | 5,175,296 B | 5,395,174 B (Prompt 285) |
| Idle | 210 | 1,696,067 B | 1,517,568 B | 1,696,781 B |

Both ceilings have been raised since by later prompts, each by its measured
overrun and a register row; the first visit is 4.2% and the idle tier 11.8% over
what 147 committed. This prompt moved 1.1 KB from the idle tier into the first
visit (`js/library/progress.js`) and made the offline note a little longer on
the pages the first visit holds, 4,291 B in all (D-R10-284-02). The install is
still the shell, the modules the application and its labs need, and the pages
that are worth having on a first visit: about 5.4 MB, 17 s at 3 Mbps.

### Every page, measured

`node tools/offline-pages.mjs` opens every HTML page of the tree (178) in
headless Chromium with service workers blocked, scrolls it once so the lazy
pictures load, waits for it to go quiet, and sets every same-origin request it
made against `sw-manifest.js`. It writes `tools/offline-pages.json`;
`tests/offlinePages.test.js` holds that record to the manifest (a page or a
request in another tier than the record says, or a page with no row, fails), and
`e2e/offlineII.spec.js` opens each page that promises offline with the network
gone and fails on any request that does not come back. The table is generated
from the record.

<!--fact-block:pagePromises-->
| Promise | Pages | What it means |
| --- | --- | --- |
| From the first visit | `/catalog/`, `/course/`, `/`, `/observatory/`, `/studio/course/`, `/studio/`, `/studio/lesson/` | The page and every file the tour saw it fetch are in the first-visit install: it opens with no network as soon as the install has finished. |
| After the first visit settles | `/3d/`, `/library/`, `/mission/lab/`, `/my-work/`, `/sky/` | The page, or a file it fetches, is in the idle tier, which arrives after the install, on idle, and not on a save-data connection. The offline note says so. |
| Needs a connection | 12 pages: `/compute/`, `/evaluation/`, `/experiments/`, `/figure/`, `/glossary/`, `/instructors/`, `/instructors/submissions/`, `/lab3d/`, `/mission/`, `/model/`, `/studio/course/packs/`, `/validation/` | The page is in no tier. The worker never stores a document it was not given, so offline it sends the reader to the application. |
| Needs a connection (teaching and adoption pages) | 154 pages under `/teaching/` | The same, one page at a time. |
<!--/fact-block-->

What the tour found, and what was done about it:

- **The course home asked for an idle file.** `courseHome.js`, in the
  first-visit install, imports `js/library/progress.js`, which sat in the
  Library's idle group, so the course home failed offline until the idle tier
  finished, and the offline note called it saved. The file now leaves the idle
  group (`tools/build-service-worker.mjs`): about 1.1 KB gzip moves from the idle
  tier to the first visit (D-R10-284-02).
- **The offline note named idle pages as saved.** The 3-D lab, the mission lab,
  the Sky Lab and the Library are in the idle tier, which arrives after the
  install, on idle, and not on a connection set to save data, so "These pages
  are saved on this device" was untrue for them for the first minute, and for
  good under Save-Data. The note now lists the first-visit pages as saved and the
  idle pages after "These follow once the first visit has finished installing".
  That is a visible change on every page (the note is in each page's shell,
  which `node tools/shell.mjs --write` stamps), in both languages.
- **My work reads an idle file and does without it.** It is in the install
  and opens from the first visit; the Library index it reads for titles and
  sequence progress (`library/library.json`) is idle, and until it arrives the
  page lists items under their ids. `tests/offlinePages.test.js` names this as
  the one exception and `e2e/offlineII.spec.js` opens the page without the
  index.
- **A visited page was never kept.** This document, the offline note and the
  accessibility notes all said a page outside the list "works only if you have
  opened it before", and that the document pages were runtime-cached. The worker
  has never done that for a document: a navigation is answered from the
  precache or the network (so that no build's shell mixes with another's), and
  only the files a page fetches are kept as they are fetched. Measured: the
  model page, visited and then reloaded with no network, was the application's
  shell at the model page's address, unstyled, with nothing loading, because
  the shell's relative paths resolved under `/model/`. Two repairs. The worker
  now redirects such a navigation to the application at the scope's root
  (`sw.js`), where it opens whole, and the offline note says "Any other page
  needs a connection, and offline you are taken to the application instead".
  The 166 pages in no tier (the adoption and teaching pages, the model,
  validation, evaluation, instructors and compute pages, and others) promise
  nothing offline, and say so. Making them offline-capable is a different
  decision: it would store a document from one build beside the modules of
  another, which is what the worker's navigation rule exists to prevent.

### Parts, and the room they need

`js/offlineParts.js` has no adopter yet, so no reader sees a "make available
offline" control; the contract is what the first dataset large enough to need it
adopts, and it meets the larger site's numbers. The parts of one dataset are
fetched smallest first (`fetchOrder`), so a connection or a disk that gives out
leaves the most whole parts; before any part of 8 MiB or more (`LARGE_PART_BYTES`)
the browser's estimate is read again and a part that would leave less than the
storage module's reserve (5 MiB or a tenth of the quota, `reserveBytes`) is not
started: it is named in `skipped`, and the smaller ones already stored stay.

### The footprint ceiling and eviction

`indexedDbAndCacheBytes` in `tools/data-budget.json` is 200 MiB. The precache is
stored uncompressed in Cache Storage (19.9 MB raw, 18.9 MiB), the archive's cached answers
are held to 64 MiB or 400 answers (`js/archive/cache.js`, least recently used
first), and that leaves 117 MiB for the reader's parts and the Catalog's
installed extensions (each at most 16 MiB unpacked, `js/catalog/archive.js`), which the application does not
prune: the worker keeps the parts cache across versions and the reader removes
it. `tests/offlineFootprint.test.js` holds that arithmetic (the room left is at
least two large parts), offers the archive store the ceiling's worth of answers
(200 MiB in 1 MiB answers) and checks that it holds to its cap and keeps the
newest, and checks from STORAGE.md's matrix that every record in a store the
eviction reaches (the archive database, the catalog database, Cache Storage) is
evictable and no durable record is. `e2e/offlineII.spec.js` does it in a
browser on the real IndexedDB with the largest answer the page accepts (512 kB),
leaves student work in localStorage byte for byte, and records the time. The
eviction reads every row on each write, so its cost grows with the cap: measured in that spec at the cap with the
largest answer the page accepts (512 kB) it is about 0.1 s a write (headless
Chromium on a loaded Mac), against an archive request that takes seconds, and
the spec fails above 0.5 s.

### What comes back after an offline reload

- A lesson reopens at its step, because progress and the one resume record
  (Prompt 163) are in localStorage; the Library's "Continue" link and Home's
  offer read the same record offline.
- The Observatory's open Gaia archive observation: when one opens, the page
  notes its source, band and object in the history entry's state (`obsOpen`:
  it survives a reload and goes with the entry; no storage key, no data), and a reload reads the
  answer back from the archive store, never from the network, even when the
  copy is old, and says so ("Reopened after the reload from the copy kept on
  this device"). What returns is the observation as it was opened, not the
  changes made to it since. Opening any other observation drops the note; a
  store that no longer holds the answer leaves the page as it opened.
- The update chip (`js/offline.js`) is unchanged: a waiting version never
  swaps under the page, and `tests/buildIntegrity.test.js` and
  `e2e/serviceWorkerUpdate.spec.js` still hold it with the tiers as they are.

### My work on a phone

Export: on a touch device whose browser can share a file
(`navigator.canShare({files})`), the backup goes to the share sheet (where
"Save to Files" and a drive's app are); elsewhere it is a download. A closed
sheet makes no file and does not count as a backup, so it cannot unlock a
deletion. Import: the file picker takes `application/json` and `.json`, and
before the import is applied the preview says how much it would store and how
much this browser can still give, from the storage module's estimate (a phone's
quota can be small); with too little room the line says so (the import is then refused
record by record, as it always was), and a browser that does not say says so. Emulated in `e2e/offlineII.spec.js` on a Pixel 7 and an
iPhone 14 profile. Emulation is a proxy, and the claim stays open:

No real iOS or Android device has been used for the backup's share sheet or file picker.

The row is UNKNOWN in `tools/evidence-status.json`; the real-device protocol
above is the way to settle it.

## Warm start and offline for a lesson (Prompt 313)

What the second visit to a lesson costs, which requests the worker answers and
which reach the network, and what a lesson does with the network gone. Measured
under Prompt 298's profile (`mid-range-phone`: 412 x 915, CPU 6x, 1.6 Mbps down,
150 ms, low quality tier), headless Chromium 156 over `tools/static-server.mjs
--gzip --cache-headers` (the host's `max-age=600`), the service worker allowed,
three runs per cell, median, on a shared Mac (load 5 to 13). **A proxy**: not a
phone, not HTTP/2, not the live site. "Usable" is the harness's definition
(the lesson's Next button visible). The warm visit is the third load of the
context, after the install and the idle tier had finished.

### Warm against cold

| Lesson | Cold, s | Warm, s | Warm as a fraction of cold | Offline, s (HTTP cache off) |
|---|---:|---:|---:|---:|
| `keplers-laws`, live scene | 15.5 | 7.5 | 48% | 7.3 |
| `ios-fire`, instrument | 14.5 | 7.6 | 53% | 7.8 |
| `color-and-temperature`, staged stars | 13.9 | 7.5 | 54% | 7.3 |
| `keplers-laws` in Spanish | 14.3 | 8.0 | 56% | 8.6 |

After the change below, `keplers-laws` measured 14.9 s cold and 8.5 s warm (57%,
one run at 7.3 and one at 8.8 either side of the median) and 8.1 s warm in
Spanish (57%): inside the run-to-run spread of the table above, as expected,
because the change removes requests and not time. **The 40% target is not met,
and the cause is measured: it is not the network.**

- Every request of a warm English visit is answered by the worker from its
  cache: 153 of 153 for `keplers-laws`, 154 of 154 for `color-and-temperature`,
  155 of 155 for `ios-fire`, with 0 bytes on the wire. The only request that
  reaches the server is the browser's own check of `sw.js` (one or two). The
  worker's answer takes a median of 3 ms (at most 42 ms) per request.
- What remains is the main thread at CPU 6x. A trace of a warm `keplers-laws`
  load shows the main thread busy for 7.1 s of the 7.2 s to usable (cold: 9.2 s
  busy of 14.1 s), with module compilation a few tens of milliseconds because
  the browser already holds the compiled code. The time is the lesson engine and
  its 135 modules running and the first layouts and commits, and it is the same
  with or without a network. A faster warm visit is a smaller start-up, which is
  the work of the idle-work, scene-cost and render prompts, not of a cache tier.

### The cache-versus-network table

| What | Served from the worker's cache | Reached the network | Revalidated |
|---|---|---|---|
| English lesson, warm (`keplers-laws`, `ios-fire`, `color-and-temperature`): 153 to 155 page requests | all | 0 (`sw.js` update check only) | 0 |
| Spanish lesson, warm, before this change: 155 page requests | all | **129** (the 127 translated lesson files, fetched past the browser's cache by `warm-locale` on every open, and `sw.js`) | 0 on the page's own requests |
| Spanish lesson, warm, after: 155 page requests | all | 2 (`sw.js`) | 0 |
| A lesson outside the precache (see below), second visit | all that were fetched the first time | 0 | one background request per file served, for a file no list names |

The repair (D-R4-313-01): the page asks the worker to warm a language on every
open in that language, on the controller change and on every language switch, and
the worker fetched all of the list again each time with the browser's cache
bypassed. It now fetches only what its cache lacks, as the idle tier does, and a
warmed file is served cache first like a precached one. That is only safe
because the warmed files are now part of the version: the cache name hashes
them, so editing a translated lesson changes the name and the next install
replaces the cache. Nothing is added to any tier (no byte of `sw-manifest.js`
changes but the version string), and `tests/warmStart.test.js` runs `sw.js`
against a fake cache and network to hold both behaviours.

### What a student can rely on offline for a lesson

From `e2e/offline.spec.js` and a sweep of six lessons (service worker active,
install and idle tier finished, network cut, the browser's cache off):

| Lesson | Never opened before the drop | Opened once before the drop |
|---|---|---|
| In the precache, staged stars (`color-and-temperature`, `tides`) | opens with its scene and steps on | opens with its scene and steps on |
| In the precache, live setup scenario (`keplers-laws`) | opens with its scene and steps on | opens with its scene and steps on |
| Outside the precache (`ios-fire`, `a-binary-stars-orbit`, `measuring-the-moon`) | **does not open**: the worker answers 504 for the lesson file | opens with its scene; five to six steps taken offline without having been taken online all worked, because the lesson's instrument files arrive with the first screens |
| Any of the above, in Spanish, after the language was chosen online | as English | as English |

A lesson outside the precache is one of the families the first-visit ceiling kept
out (`NEVER_PRECACHED` in `tools/build-service-worker.mjs`: the measurement and
claim lessons of D-R10-67 and the later families it lists). They stay out: the
first-visit tier has no room and a tier is not raised here. They open offline
only after one online use, which is the standing statement of D-R10-284-06 and
is unchanged.

Unchanged open items of D-R10-284-06: 166 pages need a connection (no document
is stored when visited); Save-Data keeps the idle tier off.

**Knowing when the first install has finished.** The pages above open offline
as soon as the install has finished, which is later than the lesson is usable.
`js/offline.js` says so once: when the worker that has just installed for the
first time takes the page and its own status reply says `coreComplete`, the
shared toast and its polite live region (`offlineReady` in `js/notify.js`,
passed in by `js/main.js`, since a services module imports no toast) say, in
English or Spanish, that Gravitas can now be opened without a connection. Nothing is stored: only the
page that opened with no worker at all asks, so a later visit, an upgrade and a
forced reload say nothing, and a browser with no worker is told nothing. If the
first install is rejected, the console says the offline copy could not be
completed and that the next visit tries again (an upgrade that is rejected still
says the current version is complete); the student sees nothing either way.
Tested by `tests/offlineReady.test.js` and `e2e/offlineReady.spec.js`.

### A keep-this-lesson control, priced and not built

For a lesson outside the precache, keeping it means fetching the files its first
screens would fetch, from the worker (a message like `warm-locale`), into the
version cache: one request per file and no new tier. Measured by loading the
lesson with the worker blocked and walking up to eight steps, gzip level 6:

| Lesson | Files outside every tier | Raw | Gzip |
|---|---:|---:|---:|
| `ios-fire` | 10 | 113 KB | 33.6 KB |
| `a-binary-stars-orbit` | 21 | 831 KB | 334.6 KB |
| `measuring-the-moon` | 21 | 831 KB | 334.6 KB |

The last two share one imaging family (the second costs only its own lesson
file once the first is kept); in Spanish each adds its translated lesson file.
The same files in the first-visit tier would add 334.6 KB to every reader's
install where there is almost no room (5,422,931 of 5,423,572 B gzip measured
here under Node 22; CI's figure is the gate); `js/offlineParts.js` is for
digest-named data, not lesson modules, so a control would use the version cache.
No control is built (D-PERF-05).

## Reduced computation and automated profiles (Prompt 285)

The low tier used to reduce drawing. It now also reduces computation, and three
automated profiles hold the workflows to time and memory budgets in CI. All of it
is proxy evidence; the real-device tables remain empty and the claim is UNKNOWN
(`low-end-profiles` in `tools/evidence-status.json`).

### What the low tier computes

`computation` in `tools/perf-thresholds.json` is the one table; `js/quality.js`
(`COMPUTE_TIERS`, `computeValue`, `computeNote`) mirrors it because a static page
cannot read `tools/`, and `tests/computeTier.test.js` holds the two equal and holds
every key to the one file that reads it. A kernel never reads the tier: it takes its
size as an argument and gives the same numbers for the same argument on both
tiers. The caller asks for the size, and a result computed at the low tier says so.

| Key | Full | Low | Read in | Low tier's tolerance (stated before the validators ran) |
| --- | ---: | ---: | --- | --- |
| `bootstrapDraws` | 1000 | 300 | ensemble record (`js/experiments/ensemble/record.js`) | bootstrap standard error within 15 percent of the full tier's; measured worst of 12 seeds 8.6 percent |
| `monteCarloDraws` | 20,000 | 5000 | the orbit widget's mass sum (`massSum` option `draws`) | interval ends within 3 percent of the interval's width; measured worst 2.7 percent |
| `profilePoints` | 11 | 7 | the Observatory fit panel's profile grid | interval ends within 5 percent of the half-width; measured worst 3.3 percent (the 11-point grid already refines its crossings) |
| `workerConcurrency` | 8 | 2 | the page ledger (`imageImport.js`) | none: changes time, never a number |
| `workerMemoryBytes` | 1 GB | 256 MB | the page ledger (`imageImport.js`) | none: changes what waits, never a number |

The worker caps are the experiment profiles' figures (and `tools/data-budget.json`
holds the low-end ones; a test holds them equal). A fit computed at the low tier
says so in three places: the panel's line ("Computed at the low tier: 7 profile
points where the full tier uses 11", with the button "Compute at the full tier"),
the exported document (`computation`), and the envelope's `provenance.computation`
(absent at the full tier, so a full-tier envelope is byte for byte what it was; the
fit record's settings already name the point count). An ensemble record states its
`draws`; the orbit tool's `method` string names the draws it used.

A reader can force the full tier: the setting `quality_tier` on the simulation page,
`?quality=full` (or `low`) on a page that does not render the simulation, and the
button beside a reduced fit. Nothing is stored.

**The classifier and the pages that never run it.** The classifier measures frame
intervals, and only the simulation's render loop feeds it. The Observatory and
the other pages that compute without drawing the simulation never decide:
`qualityReport().decided` is false there, because an idle page's frame rate says
nothing about the machine (compositing alone holds 60 fps on a slow laptop), so a
frame classifier on those pages would be a guess. What they do instead (D-R4-303-02,
which closes D-R10-285-03): the application page writes the tier it decided to one
sessionStorage key, `gravitas_quality` (`{tier, at}`, STORAGE.md), and a page
that does not render the simulation reads it once (`adoptVerdict`, `js/qualityVerdict.js`,
called by the Observatory's fit panel and image import before they compute) and never exceeds it: a stored `low` makes it compute at the low tier (and its
results say so), a stored `full` changes nothing. An entry that is not a known tier,
is older than an hour or is dated in the future is ignored, as is blocked storage; with
no entry the page behaves as it did before and computes at the full tier unless
`?quality=low` is given. `?quality=full` on the address still wins on that page.
Nothing leaves the browser, and the key goes with the tab. Tests hold the edge
(`tests/qualityVerdict.test.js`): blocked, present, stale and malformed storage; the
application page ignoring the key; a page with no frames reporting `decided: false`;
frames inside the warm-up deciding nothing; a 150 fps machine still judged.

**Re-measured on the new workloads.** The thresholds (below 32 fps to demote, above
48 for eight seconds to promote) were not changed. On the heaviest scene the
classifier decides at all three profiles:

| Profile | Star Cluster, median rate at the verdict (full tier) | Verdict |
| --- | ---: | --- |
| throttled-desktop | 10.0 fps | low |
| low-end-laptop | 4.6 fps | low |
| mid-range-phone | 7.5 fps | low |

### Memory

The image panel lets go of its planes and canvases when the page hides it for
another kind of observation (`release` in `js/observatory/imageMarks.js`, on the
panel's `hidden` attribute); the marks stay,
and the same image shown again is the same image with its marks. What is dropped is
the panel's own hold on the planes (a copy where the column was not already a
Float64Array) and the canvases' backing stores: the observation object keeps its
columns, so this is small, and it is the case that costs memory. The page's
Workers are held to the tier's aggregate cap on the page ledger. A smaller drawn
frame (512 pixels) for the low tier was not adopted: the marks module's size gate
(`tests/imageMeasureBudget.test.js`, 25,600 B) leaves no room for the tier's import,
and the drawn copy costs the eye, not a number (D-R10-285-05). The archive's
eviction is Prompt 284's. The spec opens the largest table (NGC 2420 photometry),
the largest picture (HiRISE Cerberus Fossae, 640 x 480), then the table again, and
holds the used JavaScript heap after a forced collection to a budget on each profile:

| Profile | Heap after a forced collection | Budget |
| --- | ---: | ---: |
| throttled-desktop | 3.5 MB | 8 MB |
| low-end-laptop | 4.1 MB | 9 MB |
| mid-range-phone | 4 MB | 8 MB |

The heap is small because the Observatory's data is small. The budget is there to
catch a regression that keeps frames and tables it should have let go. The ledger
is held inside the data budget's decoded-image and worker ceilings.

### The three profiles

`e2e/deviceProfiles.spec.js` runs six workflows (the start of the application, the
author's preview of a lesson, the page a student opens from a lesson link, an image
mark, a fit, a 3-D run) under three profiles
(`deviceProfiles` in `tools/perf-thresholds.json`): the throttled desktop as it has
always been run here (CPU 4x), a low-end laptop (CPU 6x, 10 Mbps and 40 ms, a
512 MB heap ceiling, low tier) and a mid-range phone (412 x 915 at 2.625, touch, CPU
6x, 1.6 Mbps and 150 ms, a 384 MB heap ceiling, low tier). Each is a Chromium
launched with the heap flag and throttled over the DevTools protocol. Times in
seconds, time to usable then interaction, with the budget (three times the measured
value, at least 4 s) in brackets; measured 2026-11-11 on the planning Mac (the student-link row is the median of three runs, 2026-11-13):

| Workflow | throttled-desktop usable / interaction (budget) | low-end-laptop usable / interaction (budget) | mid-range-phone usable / interaction (budget) |
| --- | ---: | ---: | ---: |
| Start | 4.6 s / 3.7 s (13.8 / 11.1) | 6.1 s / 4.5 s (18.5 / 13.5) | 21.9 s / 3.3 s (65.9 / 9.9) |
| Author lesson preview (`/?author=tides&step=1`, plain server) | 23.1 s / 1.7 s (69.4 / 5.2) | 37.0 s / 1.4 s (111.0 / 4.1) | 81.8 s / 0.8 s (245.4 / 4.0) |
| Student lesson link (`/#investigation=keplers-laws`, compressed server) | 3.4 s / 1.6 s (10.3 / 5.0) | 6.4 s / 1.7 s (19.3 / 5.2) | 15.2 s / 0.8 s (45.8 / 4.0) |
| Image mark | 1.8 s / 1.0 s (5.3 / 4.0) | 3.0 s / 1.3 s (9.2 / 4.0) | 6.3 s / 2.3 s (18.9 / 6.8) |
| Fit | 2.3 s / 11.9 s (6.8 / 35.8) | 3.9 s / 9.1 s (11.7 / 27.5) | 9.5 s / 19.2 s (28.6 / 57.5) |
| 3-D run | 0.5 s / 0.4 s (4.0 / 4.0) | 1.1 s / 1.1 s (4.0 / 4.0) | 3.4 s / 2.1 s (10.3 / 6.3) |

**These are proxies.** The CPU throttle slows the page's main thread and nothing
else, so the fit and the 3-D run, which are Workers, run at the host's speed; the
heap flag bounds JavaScript memory and not decoded images, canvases or GPU memory;
the network shape is a rate and a delay, not a radio. The author's preview on the
phone profile (82 s to usable) is the largest figure here, and it is the author's
route over an uncompressed server; the route a student opens, over compressed
transport, is a fraction of it (the `studentLesson` row, and `STUDENT_ROUTE_BASELINE.md`
for every route, cold, warm and offline). **The real-device profiles (`real-chromebook`, `real-phone`)
stay empty and the claim stays UNKNOWN: no laptop or phone was measured.** A
repeated run varied by up to a factor of two with the machine's load, which is why a
budget has room; CI is the gate for them.

## Performance budget for the richer drawing phase (written before any "after" measurement)

This section fixes what the drawing work that follows the rocky-world drawing
(#848) may cost, before anyone has measured the build that carries it. A budget
written after the numbers exist is a description, not a budget.

**Which allocation applies.** The headroom allocation of `docs/BUDGET_POLICY_II.md`
(its Part 2: the allocation of the saved weight, the appearance allocation and
the rendering budget) is a proposal awaiting the maintainer; no row adopts it
and its headroom ledger file was never created. It is **not** adopted, so it
does not apply. The ceilings in force stand (`tools/budget-policy.json`, mode
`"exact"`, and `tools/route-budgets.json`), and the budget below applies on top
of them. If the proposal is adopted later, it governs byte spending from then on
and does not change the frame-time budget here.

**The budget.**

| Quantity | Budget |
| --- | --- |
| Full tier, mean frame time | At most 1.10 times the pre-change value on each scene. A scene already at or above 16.7 ms before the change gets 1.00. |
| Low tier, mean frame time | 1.00, within the measured spread of the same scene run three times. |
| Heap after a forced collection | At most 1 MB more than before the change. |
| Route bytes | Inside the ceiling in `tools/route-budgets.json`. |

**The baseline.** The pre-change value is the build of v4 commit `a32511b52`, the
commit just before the rocky-world drawing merged as #848. It is built in a
separate worktree and served on its own port (set `GRAVITAS_E2E_PORT`, as in
CONTRIBUTING.md, and give the probe's static server a port no other checkout
uses), so the two builds are never confused. Compare the baseline and the changed
build on the same machine, one after the other, with the same settings and no
other heavy job.

**The scenes.** The reference scenes of the earlier performance work, as the
profiles in `tools/perf-thresholds.json` list them (`binary-pair`,
`solar-system`, `trappist-1-system`, `star-cluster`, `gw150914`,
`tidal-disruption-event`, and the scene records of the sandbox and crowded-scene
profiles), plus `earth-moon-system`, `star-cluster`, `kuiper-belt`,
`compact-object-zoo`, `binary-bh`, `ring-gap` and `pulsar-system`. Tiers: low and
full.

**The three device profiles.** Each runs with `--seconds 5 --trace --json`:

| Profile | Settings |
| --- | --- |
| Throttled desktop | `--cpu 4` (no `--tier`: see below) |
| Low-end laptop | `--cpu 6 --tier low --viewport 1366x768` |
| Mid-range phone | `--cpu 6 --tier low --viewport 412x915 --dpr 2.625` |

The throttled desktop passes no `--tier`, so the probe leaves the tier alone
(`tier auto` in its output and its JSON): a scenario's tier is whatever the
classifier has chosen when the sample is taken, which can differ between runs,
and a scene record (`--scene`) runs at the tier the record pinned, which is
`full` in every record in `tests/fixtures/scene-records/`. The other two profiles
pin `low`; `--tier full` and `--tier low` are the two tiers measured above.

**Runs.** Three runs per scene and profile. Report the median with the spread
(the lowest and highest of the three). The low-tier budget is judged against
that spread.

**What this is not.** These are proxies on one machine, and the real-device
profiles stay empty. No energy is measured: script, raster and GPU busy per
second are a proxy for energy use, nothing more. Local gzip figures are not CI's,
so no byte ceiling is set from them.

## Running the tests

```bash
npm test -- tests/quality.test.js          # the classifier, 24 tests
npm test -- tests/buildIntegrity.test.js   # the precache manifest is current
npx playwright test offline --project=chromium   # offline and throttled, 7 tests
npm test -- tests/perfTrace.test.js        # the trace buckets and the recorded thresholds
npm test -- tests/computeTier.test.js      # the tier's computation sizes, the kernels at both tiers, the classifier edge
npx playwright test deviceProfiles --project=chromium   # the three device profiles, their budgets and the memory budget
npm run perf:routes                        # the student's routes cold, first visit, warm and offline (STUDENT_ROUTE_BASELINE.md)
npm run perf:walks                         # a lesson link to its first accepted reading, six lessons, two profiles
npm run perf -- --trace --tier low --cpu 4 # frame times with raster and composite apart from script
node tools/longtask-census.mjs --cpu 4     # main-thread work above the budgets
node tools/precache-tour.mjs               # what a visit fetches against the precache
node tools/offline-pages.mjs               # every page against the manifest, writes tools/offline-pages.json
npm test -- tests/offlinePages.test.js tests/offlineFootprint.test.js tests/offlineParts.test.js
npx playwright test offlineII --project=chromium   # every page offline, restoration, eviction, the phone paths
```

The offline spec opts back in to service workers; the rest of the suite blocks
them, because a cache is a variable and only these tests want one.

<!-- Listed in DOCUMENTS.md. -->
