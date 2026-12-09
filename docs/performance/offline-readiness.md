# How the app installs, upgrades and reopens offline

> **Status: criteria only.** This page was first committed before any measurement was taken, so that the pass lines below cannot have been chosen after the numbers were seen. The measurements and conclusions are added by later commits on the same branch and are written below the line that says so. Nothing on this page changes the service worker, the precache manifest, a cache policy, a budget or a release gate.

## The question

`sw.js` installs a version in three tiers: 939 **core** entries (14,707,450 raw bytes), 133 **optional** entries (1,042,874) and 233 **idle** entries (5,167,858), 1,305 files and 20,918,182 raw bytes in all (the committed manifest; the stamped pages of a staged tree add 91 bytes). The 20.9 MB is the raw size of all three tiers. It is not what an install puts on the wire, and it says nothing about network saturation. The policy is deliberate and documented in `sw.js` and in [OFFLINE_AND_LOW_END.md](../../OFFLINE_AND_LOW_END.md): a version is **coherent or absent**. One failed core file rejects the install and deletes the half-built cache, and the old worker stays in charge; one failed optional file costs a picture and not the version; the idle tier is filled separately, later, and only fetches what the cache lacks.

What is not known, and what this page measures where a cloud runner can:

1. How long a student waits, on a fresh browser and on an upgrade from a prior worker, for the page to be **usable**, for the worker to **activate**, and for the app to be **ready offline** as it documents; and how much the install takes from the page's own load while it runs.
2. What the install puts on the wire, by tier and by phase, and at what request rate.
3. What a single transient failure (one 503) on one core file and on one optional file does, on a fresh install and on an upgrade, and whether the next clean visit recovers.
4. Whether the documented offline claim holds at the moment it is made, for one agreed student route.

What it cannot settle (a school network, a school machine, how often a core file fails there) is listed under [What is not run](#what-is-not-run) once the measurements are in. There is no basis in the manifest size alone for a size threshold or a redesign of the cache, and none is proposed from it.

The third continuation checkpoint's request-count release bar for the lesson route (INTEGRATION.md, I-3) is a different measurement (requests to open a lesson, on the route harness) with its own owner and its own bar. This page does not touch it, does not restate it and does not move it.

## The route and the documented claim

**The agreed student route** is the Kepler's Laws lesson, `/#investigation=keplers-laws`: the standard route of `tools/route-harness.mjs` and of `STUDENT_ROUTE_BASELINE.md`. **Usable** is the harness's own definition for it: `#investigationNext` is visible, read from `performance.now()` in the page the first moment it holds.

**The documented offline claim** is the one in [OFFLINE_AND_LOW_END.md](../../OFFLINE_AND_LOW_END.md), "What each page promises offline": the pages of the first-visit install (core and optional) open with no network *as soon as the install has finished*; the idle-tier surfaces after the first visit has settled. The Kepler route is a first-visit page. So **ready offline** is operationalised here as: the worker has activated, the page is controlled by it (`navigator.serviceWorker.controller`), and the worker's own `status` reply says `coreComplete`. The claim is tested by cutting the network **at that instant** and reopening the route.

## Times, as they are read

All times are `performance.now()` in the page of the first load (the origin is the start of the navigation), so they are comparable with the route harness's. The worker's states are read in the page by a hook that wraps `navigator.serviceWorker.register` and listens to the `statechange` of the worker it returns.

| Name | What it is |
| --- | --- |
| `usable` | `#investigationNext` visible on the Kepler route (the harness's definition) |
| `installed` | the worker reached `installed`: core and optional are in its cache (install's `waitUntil` resolved) |
| `activated` | the worker reached `activated` (on a fresh install straight after `installed`; on an upgrade only after the update is accepted, because `sw.js` never calls `skipWaiting` unprompted) |
| `ready` | `activated`, controlled, and `coreComplete` from the status reply: the documented offline readiness |
| `idle complete` | `idleCached >= idleCount` in the status reply: the idle tier is in the cache |

## Conditions

**Server.** The staged tree (below) is served by `tools/static-server.mjs` in its `--gzip --cache-headers` mode, which is what `tools/route-harness.mjs` and `e2e/deviceProfiles.spec.js` use for the student route (gzip level 6, `Cache-Control: public, max-age=600`, ETag and 304), behind a small shaping layer written for this page that the page's own requests and the worker's pass through alike (see the next paragraph for why it is not Chromium's throttle). The layer logs every request (time, path, status, request headers that matter, body bytes, tier of the manifest the path belongs to) and can answer one chosen request once with a 503.

**Why a shaping layer and not the browser's throttle.** `Network.emulateNetworkConditions` on a page's DevTools session shapes the page's requests; the install's fetches are made by the worker, which is a different target, so a page-level throttle is not a statement about the install's transfer. The layer shapes everything that reaches the server: one shared downlink of R bit/s, written in 16 KB slices through a single queue, and one RTT of delay before the first byte of each response. It models bandwidth and latency only: no loss, no slow start, no radio, no uplink limit, HTTP/1.1 (Chromium opens six connections to the host) and not HTTP/2, which is what GitHub Pages speaks. The CPU throttle is Chromium's, on the page's main thread only (the worker's thread is not slowed): the repository's own `Emulation.setCPUThrottlingRate`, as in the route harness.

**Profiles.** The two non-trivial profiles are the repository's committed device profiles of `tools/perf-thresholds.json`, with the numbers used as written; nothing here is a measurement of a school.

| Profile | CPU | Link (down, RTT) | Viewport | Tier |
| --- | --- | --- | --- | --- |
| `healthy` | none | none (loopback) | 1440 x 900 | auto |
| `low-end-laptop` | 6x | 10 Mbit/s, 40 ms | 1366 x 768 | low |
| `mid-range-phone` | 6x | 1.6 Mbit/s, 150 ms | 412 x 915, touch | low |

One sensitivity profile is added because the number of requests makes the install latency-bound before it is bandwidth-bound: `classroom-80` is `low-end-laptop` with an 80 ms RTT (10 Mbit/s, 6x CPU). It is a **parameter choice, not a measurement of any school's network**, and is run for the fresh install only.

**Tree.** The tree under test is built the way the release builds it: `tools/prepare-pages.mjs` stages a commit (the commit's own tree via `git archive`, the four pages stamped, `sw-manifest.js` regenerated over the stamped bytes, the unpublished directories dropped). The raw `npm run build:ci` output in `dist/` has no worker and is not measured. The measured tip is `bb9c3784d448d5d39624831b152d6ca57c38fbc9` (v4). The prior worker of the upgrade scenarios is built from `25f359989e0ee359dead1129b3e05d55a99ad055` (v4, the merge of #875), the same way; its tree differs from the tip's in the files #877 and #878 changed, so its cache name differs and its manifest lists the same 939, 133 and 233 entries.

**Repeats.** N is stated per cell. Each run is a new browser context in one browser process (no profile, no cache, no registration carried over), one probe at a time. Median and the lowest and highest run are reported; with N of 3 to 7 the range is the honest spread and no interval is claimed. A cloud runner (4 vCPU Xeon, shared, software raster) is not a school; its run-to-run spread is reported and nothing about a school is inferred.

## Scenarios

| Id | Scenario | Profiles |
| --- | --- | --- |
| S0 | Reference: the route with the worker blocked (the harness's `cold`), on the same shaped link, to show what the install takes from the page | healthy, low-end-laptop, mid-range-phone |
| S1 | **Fresh install**: empty browser, first visit to the Kepler route, worker installing beside the page; then the idle tier | healthy, low-end-laptop, mid-range-phone, classroom-80 |
| S2 | **Documented readiness and warm reopen**: the network is cut at `ready`, the route is reopened; then again after the idle tier, with the browser's HTTP cache off | as S1 |
| S3 | **Upgrade from a prior worker**: the prior version installed, activated and settled; the server then serves the tip; the update is found, installed and waiting, then accepted | healthy, low-end-laptop, mid-range-phone |
| S4 | **One transient 503 on one core file, fresh install**, then a clean visit | healthy, low-end-laptop |
| S5 | **One transient 503 on one optional file, fresh install**, then a clean visit | healthy, low-end-laptop |
| S6 | **One transient 503 on one core file during an upgrade** (the old worker must be retained), then a clean visit | healthy, low-end-laptop |

**The transient 503.** The chosen path answers 503 to the first request that carries the install's `Pragma: no-cache` (`cache: 'reload'`) header, once, then behaves normally; the page's own requests for the same path are never the ones consumed. The core file is the first core entry of the manifest in its order (`./css/chrome.css`), as in the mocked-transport check that preceded this work; the optional file is the first optional entry. The run records that the fault fired exactly once.

## Criteria

A cell is **PASS** only if every criterion listed for it holds in **every** run of the cell (N of N). One run that fails a criterion fails the cell, and a scenario's conclusion is PASS only if every cell it was run in is PASS. A cell where a run cannot be completed within its cap (180 s for the healthy and laptop profiles, 300 s for the phone) fails the criterion that needed it. Items marked *report only* have no pass line: no committed budget exists for them and none is invented here.

**S0 and S1 and S2, first visit (profiles other than `healthy` for C1.5).**

- **C1.1** The worker reaches `activated` and `ready` within the cap.
- **C1.2** At `ready` the cache named for the version holds all 939 core entries and all 133 optional entries (1,072), and no entry outside the manifest was fetched by the install.
- **C1.3** Every request the install made returned 200 (no 4xx, 5xx or abort) on a run with no injected fault.
- **C1.4** The first-visit install's compressed body bytes (the core and optional tiers) are at or under the committed ceiling `precacheFirstVisitGzipBytes` of `tools/data-budget.json` (5,655,080 B). This checks that the shipped install is what the budget says it is, on the wire as served here; header bytes are not in it and are reported beside it.
- **C1.5** `usable` on the first visit, with the worker installing, is at or under the committed `studentLesson` time-to-usable budget of the profile in `tools/perf-thresholds.json` (19,300 ms for `low-end-laptop`, 45,800 ms for `mid-range-phone`). That budget is the route's own, set from a measurement with the page's network shaped and with the worker not competing; it is used here as the only committed bound for "usable", not as a gate. `healthy` has no budget of its own and is *report only*; so is `classroom-80`, whose RTT differs from the profile the budget was set under.
- **C2.1** *(documented readiness)* With the network cut at the first instant `ready` holds, reopening the Kepler route reaches `usable`, and no request reaches the server while it does.
- **C2.2** *(warm reopen)* After the idle tier is complete, with the network cut and the browser's HTTP cache disabled, the route reaches `usable` again, and no request reaches the server while it does.

*Report only for S0, S1, S2:* `usable`, `installed`, `activated`, `ready` and `idle complete` per run; the S0 and S1 `usable` difference; compressed body bytes, request count, mean and peak request rate (requests per second, in one-second windows) by phase (page, core, optional, idle) and request count of a warm revisit with the same version installed; the documented transfer figures of OFFLINE_AND_LOW_END.md against the measured `ready`.

**S3, upgrade from a prior worker.**

- **C3.1** After the update is found, the new worker reaches `installed` with all 1,072 first-visit entries in its cache, and does not activate by itself (no `skipWaiting` unprompted).
- **C3.2** While it waits, the old worker still controls the page: the page's revision marker (the stamped commit) and the cache named for the old version are unchanged, and a reload with the network cut opens the route from the old version.
- **C3.3** When the update is accepted, the controller changes once, the page reloads once, the page reports the new revision, and the old version's cache is deleted (the cache names beginning `gravitas-` are then the new version's alone, plus `gravitas-parts` if it exists).
- **C3.4** After the swap, a reload with the network cut opens the route from the new version.
- **C3.5** Every cache beginning `gravitas-` present at any observation point holds all 939 core entries of its own version (never a partial set), apart from the idle tier of the new version which is allowed to be incomplete until it has run.

*Report only for S3:* time from the update check to `installed`; from accept to `usable` on the new version; compressed body bytes and request count of the upgrade install, set beside the fresh install of S1 (the worker refetches every first-visit entry with `cache: 'reload'`; whether it fetches only what changed is part of the measurement).

**S4, one core file fails once, fresh install.**

- **C4.1** The fault fired exactly once, on the install's request.
- **C4.2** The install rejects: the worker becomes `redundant`, never `activated`, and the page has no controller.
- **C4.3** No `gravitas-` cache persists after the rejection (no partial cache).
- **C4.4** The route is nevertheless `usable` on that visit (the install's failure does not cost the lesson).
- **C4.5** A clean visit afterwards (a new navigation to the route in the same context, no fault left) reaches `ready` within the cap, with all 1,072 entries, and C2.1 then holds.

*Report only:* what the student is told (the console and the page's update badge), the bytes and time wasted by the failed install, and the bytes and time of the recovery.

**S5, one optional file fails once, fresh install.**

- **C5.1** The fault fired exactly once, on the install's request.
- **C5.2** The worker reaches `activated` and `ready` with the 939 core and 132 of the 133 optional entries, and the status reply says `coreComplete`.
- **C5.3** C2.1 holds for the Kepler route (it opens offline at `ready`).
- **C5.4** *(recovery)* After a clean visit, the failed file is either in the cache or its absence is recorded: whether a clean visit repairs it is a finding, not a pass line. What the missing file is used by (the surface that loses its picture) is recorded.

**S6, one core file fails once during an upgrade.**

- **C6.1** The fault fired exactly once, on the new worker's install request.
- **C6.2** The new worker becomes `redundant`; the old worker remains the controller; the cache named for the new version does not persist; the cache of the old version is complete (939 core entries).
- **C6.3** The page keeps running the old version and a reload with the network cut opens the Kepler route from it.
- **C6.4** A clean visit afterwards (the next update check, no fault left) installs the new version and leaves it waiting (`installed`, all 1,072 entries), with the old version still serving.

## What each verdict will mean

A PASS says the stated behaviour held on this runner, in this many runs, under this modelled link. It does not say it holds on a school network or a school machine. A FAIL says the criterion was missed in at least one run and names which; it is not by itself a reason to change the cache policy, and any proposed follow-up is written as a proposal that preserves both the offline lessons and the one-version-at-a-time guarantee.

---

*Everything below this line is written after the measurements.*
