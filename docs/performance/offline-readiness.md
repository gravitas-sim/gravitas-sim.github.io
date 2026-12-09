# How the app installs, upgrades and reopens offline

> **Status: measured, 2026-12-09.** The pass lines in [Criteria](#criteria) were committed first (`32171409`), before any measurement was taken, and are reproduced here as they were committed; what was measured, what changed in the instrument after the criteria were written, and the verdict per scenario follow them under [Results](#results). Nothing on this page changes the service worker, the precache manifest, a cache policy, a budget or a release gate. The proposals at the end are proposals.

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

## Results

### Result in brief

**Verdict per scenario, against the pass lines as committed.** Two readings are given because the instrument's count of "requests that reached the server" turned out to include the worker's own idle-tier fetches that were already in flight when the network was cut (see [What changed after the criteria were committed](#what-changed-after-the-criteria-were-committed)). The second column is the criteria as committed; the third counts only requests the reopened page itself made, which is what the criteria were written to protect.

| Scenario | As committed | Reopened page's own requests only | What missed, and why |
| --- | --- | --- | --- |
| S1 fresh install (4 profiles, 18 runs) | **FAIL** | **FAIL** | C1.4 only, in every run: the install's body is 5,692,725 bytes as served here against the ceiling of 5,655,080 (+37,645 B, +0.67 percent). Every other criterion held in every run: the worker activated and was ready, 1,072 entries cached, no failed request, `usable` inside the committed budget, warm offline reopen with no server request (18 of 18). |
| S2 offline at the instant `ready` (15 runs, plus 7 in a first pass) | **FAIL** | **PASS** | C2.1: in 3 of 7 healthy runs of the first pass, 1 of 5 laptop runs and 3 of 3 phone runs, 1 to 6 requests reached the server after the cut; every one was an idle-tier fetch the worker had started before the cut, none was made by the reopened page. **The route opened offline in 22 of 22 runs.** The healthy re-run (7 runs) had no stray request. |
| S3 upgrade from a prior worker (13 runs) | **PASS** | **PASS** | none |
| S4 core 503, fresh install (10 runs) | **FAIL** | **PASS** | C4.5 in 1 of 5 laptop runs: 2 idle-tier fetches in flight when the network was cut. Every other criterion held in all 10 runs. |
| S5 optional 503, fresh install (10 runs) | **FAIL** | **PASS** | C5.3 in 1 of 5 laptop runs: 6 idle-tier fetches in flight when the network was cut. Every other criterion held in all 10 runs. |
| S6 core 503 during an upgrade (10 runs) | **PASS** | **PASS** | none |

The healthy-profile runs of S1, S3, S4, S5 and S6 and the first pass of S2 were recorded before the instrument logged the page-only count (`reachedPage`); none of them had a stray request except the first pass of S2, so for those the second reading falls back to the first. The first pass of S2 is kept in `raw/first-pass/`.

The other results, in brief:

- **The install does not delay the lesson.** `usable` on the first visit with the worker installing beside the page, against the same route with the worker blocked (S0), on the same modelled link: 0.4 s against 0.4 s (healthy), 3.3 s (3.2 to 3.4) against 3.2 s (3.0 to 3.4) (laptop), 8.7 s (8.6 to 8.7) against 8.8 s (8.6 to 8.9) (phone). The ranges overlap in every profile.
- **Readiness comes much later than usability, and nothing tells the student or the teacher when it arrives.** `ready` (documented offline readiness) median: 2.5 s (healthy), 22.9 s (laptop link, 10 Mbit/s and 40 ms), 41.0 s (the same with 80 ms), 80.2 s (phone link, 1.6 Mbit/s and 150 ms); that is 2.0, 19.6, 36.8 and 71.5 s after `usable`. A search of `js/` and the page markup found no place where the application says the install has finished; the offline note on a few pages appears only once the browser is already offline.
- **At the laptop and phone links the install is bound by round trips and request count more than by bytes.** The install is 1,072 requests and 5,693 kB; at 10 Mbit/s the bytes alone take 4.6 s, and `ready` took 22.9 s; doubling the RTT from 40 to 80 ms moved it to 41.0 s. The server saw 3 requests in flight at a time during core and optional, and 61 requests a second at the laptop link. This is on an HTTP/1.1 server; the live host speaks HTTP/2 (header check below), so the shape on the live host is not established.
- **An upgrade installs a whole new set.** The new worker made 939 core and 133 optional requests, none conditional, 5,693 kB: the same bytes as a fresh install. It then waited, the old version kept the page, and accepting the update reloaded the page once onto the new version (13 of 13 runs).
- **A new version is not found while `sw-manifest.js` is fresh in the browser's HTTP cache.** `sw.js` itself is byte-identical across the two builds (only the manifest changes between releases), the host's cache headers make the manifest fresh for ten minutes, and the browser reads an imported script from its HTTP cache: with the manifest fresh the update check found nothing in 13 of 13 runs; after the HTTP cache was emptied (the ten minutes having passed) it was found in 13 of 13. With the registration made with `updateViaCache: 'none'` (an experiment inside the probe, not a change to the application) it was found with the manifest still fresh in 6 of 6.
- **One transient failure on a core file costs a second complete download, and the student is not told.** The failed install fetched every core entry before it gave up (4,757 kB wasted; it gave up at 2.2 s healthy and 26.2 s at the laptop link); no partial cache survived (0 of 10); the lesson was usable (10 of 10); the next clean visit installed the version (10 of 10) at the cost of another 5,693 kB and 21.7 s at the laptop link. The only trace is a console warning that says "the current one is still complete", which is not true of a first install.
- **A failed optional file is not repaired by a clean visit.** The version activated with 939 core and 132 optional entries in 10 of 10 runs and the route opened offline; the missing file (`/catalog/catalog.json`) was still missing after a clean visit and was cached by the first online request for it.
- **A failed core file during an upgrade leaves the old version whole and serving** (10 of 10): the new cache did not persist, the old worker and its revision remained, the route reopened offline from the old version, and the next update check installed the new one and left it waiting.
- **No size threshold and no redesign is proposed from these results.** The manifest's 20.9 MB is the raw size of all three tiers; the install is 5.7 MB on the wire as served here and the idle tier a further 1.75 MB.

### What was run

- **Tree.** `tools/prepare-pages.mjs --commit <sha> --out <dir>` for the tip `bb9c3784d448d5d39624831b152d6ca57c38fbc9` (version `gravitas-686a9865d8c4`) and for the prior build `25f359989e0ee359dead1129b3e05d55a99ad055` (version `gravitas-9f9c9a678435`). Both staged and checked by the script ("Safe to publish"). The branch's later commits touch only `docs/` and `DECISION_REGISTER.md`, which no tier of the precache lists, so the version is the same on the branch head. The tiers reproduce the figures quoted at the top of this page (`tiers.json`): 939 core files (14,707,541 raw bytes: the committed 14,707,450 and 91 bytes of stamping), 133 optional (1,042,874) and 233 idle (5,167,858); gzip level 6 of every file, as `tools/data-budget.mjs` counts it, 4,780,868 / 874,270 / 1,753,839 bytes; as the server of this probe sends them (text compressed, images, fonts and icons as they are), 4,780,755 / 911,970 / 1,753,839 bytes.
- **Instrument.** `docs/performance/offline-readiness/probe.mjs` (the shaping layer, the page-side hook, the scenarios), `run-all.sh` (the matrix, one probe at a time) and `summarise.mjs` (every table and verdict below, printed from the raw files; nothing is typed by hand). `tools/static-server.mjs` in its `--gzip --cache-headers` mode serves the staged tree behind the shaping layer; `tools/route-harness.mjs` supplies the committed profiles, the context, the CPU throttle and the `usable` definition.
- **Toolchain and machine.** Node 22.23.5; Playwright 1.63.0 (the repository pins 1.64.0, whose browser build was not installed here) driving the pre-installed Chrome for Testing 158.0.8127.88 headless shell, software raster; Linux 6.18 x86_64 on a shared cloud virtual machine, 4 vCPU Intel Xeon at 2.3 GHz, 15 GB. A cloud runner is not a school: its run-to-run spread is what is reported, and nothing is inferred about a school's machines or network.
- **Commands.**

```bash
node tools/prepare-pages.mjs --commit bb9c3784d448d5d39624831b152d6ca57c38fbc9 --out "$STAGE/stage-tip"
node tools/prepare-pages.mjs --commit 25f359989e0ee359dead1129b3e05d55a99ad055 --out "$STAGE/stage-prior"
docs/performance/offline-readiness/run-all.sh "$STAGE/stage-tip" "$STAGE/stage-prior" docs/performance/offline-readiness/raw
UVC=none node docs/performance/offline-readiness/probe.mjs --tip "$STAGE/stage-tip" --prior "$STAGE/stage-prior" \
  --scenario s3 --profile healthy --runs 3 --out docs/performance/offline-readiness/raw-update-via-cache-none   # and --profile low-end-laptop
node docs/performance/offline-readiness/summarise.mjs docs/performance/offline-readiness/raw
node docs/performance/offline-readiness/tiers.mjs "$STAGE/stage-tip" > docs/performance/offline-readiness/tiers.json
```

- **How many runs.** The matrix is 91 runs, one new browser context each, in one browser process per scenario and profile, one at a time. N per cell is in the first column of each table below (healthy 5 to 7, laptop 5, phone 3, `classroom-80` 3). Beyond the matrix: S2 on the healthy profile was run again (7 runs) after the probe gained a count, and S3 under `updateViaCache: 'none'` was run on the healthy and laptop profiles (3 runs each). All 91 matrix runs completed; none was discarded, and none timed out. One pilot run of S5 on the healthy profile, before the matrix, did not reach `usable` within its 40 s cap; three further runs of it and the five matrix runs did not repeat it, and its cause is not known.
- **Spread.** Spread is reported as the lowest and highest run. At N of 3 to 7 no interval is claimed. The runs were repeatable on this machine at the laptop and phone links (readiness 22.5 to 23.3 s and 80.1 to 80.4 s, 3 and 0.4 percent of the median) and looser on the healthy profile, where the 2 to 3 s install is a few percent of a second apart (2.3 to 3.1 s).

### What changed after the criteria were committed

The criteria above are unchanged in this file. Five things changed in the instrument or its reading after they were committed, each disclosed here:

1. **The browser's own update checks are not counted as requests reached by a reopened page.** A first pilot showed `sw.js` revalidations reaching the server while the context was offline: Chromium's offline emulation does not stop the browser's own update check of the worker script. The probe logs those (`reachedScripts`, in 24 of the 89 offline reopens that carry the field) apart from the count the criteria read. Every verdict above applies this exclusion, in both readings.
2. **How an update is found.** The criteria say "after the update is found". The first pilot showed it is not found while the manifest is fresh in the browser's HTTP cache (the host's ten-minute cache header, which the repository's server mode reproduces). The probe records that first attempt (S3's "update found with the manifest fresh") and then empties the HTTP cache and calls `registration.update()` to model the ten minutes having passed; the criteria are unchanged, and the finding is reported.
3. **A second reading of the verdicts.** The first matrix showed idle-tier fetches that the worker had begun before the network was cut reaching the server after the cut (the idle tier starts as soon as the page is controlled and idle, which is the same moment as `ready`). The criteria's "no request reaches the server while it does" was read, in the committed verdicts, as every request that is not a browser update check; the second reading counts only requests the reopened page made. Both are shown; the committed text is not edited.
4. **Two log fields were added while the matrix was running** (`reachedInstall` and `reachedPage` on each offline reopen), swapped in between scenarios after a syntax check. They change what is logged and nothing the probe does. Runs recorded before the swap do not carry them (the healthy-profile runs of S1, S3, S4, S5, S6 and the first pass of S2); those cells fall back to the first reading. S2 on the healthy profile was run again afterwards so that the cell has the count; the first pass stays in `raw/first-pass/`.
5. **An experiment that is not in the criteria.** S3 under `updateViaCache: 'none'` (the probe passes the option to `register`), run to test the finding on update discovery. Its raw files and verdicts are separate (`raw-update-via-cache-none/`, `verdicts-update-via-cache-none.json`); its S3 criteria held in 6 of 6 runs. The probe's own "activated before accept" flag counted the first install's worker in those runs (the page was not reloaded first), so the summary reads the update worker's own states instead.

## Measurements

Every table is the output of `summarise.mjs` over `raw/`, one row per profile, median with the lowest to the highest run in brackets. Times are seconds from the start of the navigation of the first load, read in the page, unless a column says otherwise. "Body" bytes are compressed body bytes the server sent, from the shaping layer's log (headers are given beside it for the install). The link is the model of [Conditions](#conditions): the profile's bandwidth and RTT, applied to the page and the worker alike.

### Times (seconds from the start of the navigation; median, lowest to highest)

| Scenario | Profile | N | Usable | Installed | Activated | Ready offline | Ready minus usable | Idle complete |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- |
| S0 | healthy | 7 | 0.4 (0.4 to 0.8) | n/a | n/a | n/a | n/a | n/a |
| S0 | low-end-laptop | 5 | 3.2 (3.0 to 3.4) | n/a | n/a | n/a | n/a | n/a |
| S0 | mid-range-phone | 3 | 8.8 (8.6 to 8.9) | n/a | n/a | n/a | n/a | n/a |
| S1 | healthy | 7 | 0.4 (0.4 to 0.5) | 2.4 (2.3 to 3.0) | 2.4 (2.3 to 3.0) | 2.5 (2.3 to 3.1) | 2.0 (1.9 to 2.5) | 2.9 (2.8 to 3.7) |
| S1 | low-end-laptop | 5 | 3.3 (3.2 to 3.4) | 22.5 (22.2 to 22.9) | 22.6 (22.2 to 22.9) | 22.9 (22.5 to 23.3) | 19.6 (19.2 to 20.0) | 28.8 (27.9 to 30.6) |
| S1 | mid-range-phone | 3 | 8.7 (8.6 to 8.7) | 80.2 (79.9 to 80.4) | 80.2 (79.9 to 80.4) | 80.2 (80.1 to 80.4) | 71.5 (71.5 to 71.7) | 93.5 (93.4 to 93.9) |
| S1 | classroom-80 | 3 | 4.2 (4.1 to 4.2) | 40.7 (40.6 to 41.0) | 40.7 (40.6 to 41.0) | 41.0 (40.9 to 41.4) | 36.8 (36.7 to 37.4) | 49.0 (48.8 to 50.7) |
| S2 | healthy | 7 | 0.4 (0.3 to 0.5) | 2.1 (2.0 to 2.7) | 2.1 (2.0 to 2.7) | 2.2 (2.1 to 2.8) | 1.9 (1.8 to 2.3) | n/a |
| S2 | low-end-laptop | 5 | 3.3 (3.2 to 3.8) | 22.7 (22.2 to 23.2) | 22.7 (22.2 to 23.2) | 22.8 (22.6 to 23.5) | 19.5 (19.2 to 20.1) | n/a |
| S2 | mid-range-phone | 3 | 8.8 (8.8 to 8.8) | 80.2 (80.1 to 80.6) | 80.2 (80.1 to 80.6) | 80.2 (80.1 to 80.6) | 71.4 (71.3 to 71.8) | n/a |

### The first-visit install on the wire (S1; compressed body bytes of the worker's own requests)

| Profile | N | Core requests / body kB | Optional requests / body kB | Install body kB (core + optional) | Response headers kB | Idle tier requests / body kB | Requests the page itself made (first visit, all tiers) |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| healthy | 7 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 174 (174 to 174) |
| low-end-laptop | 5 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 179 (179 to 179) |
| mid-range-phone | 3 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 179 (179 to 179) |
| classroom-80 | 3 | 939 / 4,781 | 133 / 912 | 5,693 (5,693 to 5,693) | 288 | 233 / 1,754 | 179 (179 to 179) |

### Request rate of the install, by tier (S1; requests per second, median over runs)

| Profile | Tier | Requests | Span (s) | Mean req/s | Peak req/s in any 1 s | Peak concurrent |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| healthy | core | 939 | 1.7 | 567.9 | 515 | 3 |
| healthy | optional | 133 | 0.2 | 724 | 133 | 3 |
| healthy | idle | 233 | 0.4 | 526.8 | 233 | 6 |
| low-end-laptop | core | 939 | 15.5 | 60.7 | 66 | 3 |
| low-end-laptop | optional | 133 | 2.2 | 60.9 | 66 | 3 |
| low-end-laptop | idle | 233 | 2.8 | 83.5 | 108 | 6 |
| mid-range-phone | core | 939 | 58.2 | 16.1 | 21 | 3 |
| mid-range-phone | optional | 133 | 8.2 | 16.2 | 19 | 3 |
| mid-range-phone | idle | 233 | 12.8 | 18.2 | 30 | 6 |
| classroom-80 | core | 939 | 27.9 | 33.7 | 36 | 3 |
| classroom-80 | optional | 133 | 4.0 | 33.5 | 36 | 3 |
| classroom-80 | idle | 233 | 4.4 | 53 | 60 | 6 |

### Warm revisit and warm offline reopen (S1)

| Profile | Online revisit: requests to the server (median) | Online revisit usable (s) | Offline reopen usable (s), HTTP cache off | Requests that reached the server offline |
| --- | ---: | --- | --- | ---: |
| healthy | 0 | 0.5 (0.4 to 0.5) | 0.5 (0.5 to 0.6) | 0, 0, 0, 0, 0, 0, 0 |
| low-end-laptop | 0 | 2.4 (2.3 to 2.4) | 2.2 (2.1 to 2.3) | 0, 0, 0, 0, 0 |
| mid-range-phone | 0 | 2.7 (2.6 to 3.6) | 2.6 (2.6 to 3.7) | 0, 0, 0 |
| classroom-80 | 0 | 2.3 (2.2 to 2.4) | 2.0 (2.0 to 2.1) | 0, 0, 0 |

### Offline at the first instant `ready` holds (S2)

| Profile | N | Opened offline | Reopen usable (s) | Cut after `ready` (ms) | Requests that reached the server |
| --- | ---: | ---: | --- | --- | --- |
| healthy | 7 | 7 of 7 | 0.5 (0.5 to 0.8) | 0 (0 to 0) | 0, 0, 0, 0, 0, 0, 0 |
| low-end-laptop | 5 | 5 of 5 | 2.8 (2.3 to 3.2) | 0 (0 to 0) | 0, 2, 0, 0, 0 |
| mid-range-phone | 3 | 3 of 3 | 2.7 (2.6 to 3.3) | 0 (0 to 0) | 6, 6, 6 |

### Upgrade from the prior worker (S3)

| Profile | N | Update found with the manifest fresh in the HTTP cache | Check to `installed` (s) | Core / optional requests | Install body kB | Conditional requests | Accept to usable on the new version (s) | Page loads after accept |
| --- | ---: | --- | --- | --- | --- | ---: | --- | --- |
| healthy | 5 | false, false, false, false, false | 2.2 (1.9 to 2.7) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 1.6 (1.5 to 1.7) | 1, 1, 1, 1, 1 |
| low-end-laptop | 5 | false, false, false, false, false | 17.8 (17.6 to 18.2) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 3.8 (3.6 to 3.9) | 1, 1, 1, 1, 1 |
| mid-range-phone | 3 | false, false, false | 67.0 (66.8 to 67.3) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 7.5 (7.1 to 8.2) | 1, 1, 1 |

### One transient 503 (S4 core, S5 optional, S6 core during an upgrade)

| Scenario | Profile | N | Fault fired | Worker after the fault | Cache after the fault | Route usable that visit (s) | Recovery: clean visit reaches ready / waiting (s) | Recovery body kB | Failed attempt body kB | Failed attempt gave up at (s) |
| --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| S4 | healthy | 5 | 1, 1, 1, 1, 1 | 5 redundant, 0 activated | 0, 0, 0, 0, 0 cache(s) | 0.4 (0.4 to 0.6) | 2.2 (2.2 to 2.3) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | 2.2 (2.0 to 2.9) |
| S4 | low-end-laptop | 5 | 1, 1, 1, 1, 1 | 5 redundant, 0 activated | 0, 0, 0, 0, 0 cache(s) | 3.0 (2.8 to 3.3) | 21.7 (20.3 to 22.2) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | 26.2 (25.5 to 27.0) |
| S5 | healthy | 5 | 1, 1, 1, 1, 1 | 0 redundant, 5 activated | 1, 1, 1, 1, 1 cache(s) | 0.4 (0.4 to 0.6) | 0.2 (0.2 to 0.2) | 0 (0 to 0) | 5,685 (5,685 to 5,685) | n/a |
| S5 | low-end-laptop | 5 | 1, 1, 1, 1, 1 | 0 redundant, 5 activated | 1, 1, 1, 1, 1 cache(s) | 2.9 (2.9 to 3.2) | 0.4 (0.2 to 0.4) | 0 (0 to 0) | 5,685 (5,685 to 5,685) | n/a |
| S6 | healthy | 5 | 1, 1, 1, 1, 1 | old kept: 5 of 5 | 1, 1, 1, 1, 1 cache(s) | n/a | 2.1 (2.0 to 2.1) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | not recorded |
| S6 | low-end-laptop | 5 | 1, 1, 1, 1, 1 | old kept: 5 of 5 | 1, 1, 1, 1, 1 cache(s) | n/a | 17.7 (17.6 to 17.9) | 5,693 (5,693 to 5,693) | 4,757 (4,757 to 4,757) | not recorded |

### Verdicts (every criterion, every run)

| Scenario | Profile | N | Verdict as committed | Criteria missed in at least one run | Runs with a miss | Verdict counting only requests the reopened page made | Still missed |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| S1 | healthy | 7 | **FAIL** | C1.4 | 1, 2, 3, 4, 5, 6, 7 | **FAIL** | C1.4 |
| S1 | low-end-laptop | 5 | **FAIL** | C1.4 | 1, 2, 3, 4, 5 | **FAIL** | C1.4 |
| S1 | mid-range-phone | 3 | **FAIL** | C1.4 | 1, 2, 3 | **FAIL** | C1.4 |
| S1 | classroom-80 | 3 | **FAIL** | C1.4 | 1, 2, 3 | **FAIL** | C1.4 |
| S2 | healthy | 7 | **PASS** | none | none | **PASS** | none |
| S2 | low-end-laptop | 5 | **FAIL** | C2.1 | 2 | **PASS** | none |
| S2 | mid-range-phone | 3 | **FAIL** | C2.1 | 1, 2, 3 | **PASS** | none |
| S3 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S3 | low-end-laptop | 5 | **PASS** | none | none | **PASS** | none |
| S3 | mid-range-phone | 3 | **PASS** | none | none | **PASS** | none |
| S4 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S4 | low-end-laptop | 5 | **FAIL** | C4.5 | 5 | **PASS** | none |
| S5 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S5 | low-end-laptop | 5 | **FAIL** | C5.3 | 2 | **PASS** | none |
| S6 | healthy | 5 | **PASS** | none | none | **PASS** | none |
| S6 | low-end-laptop | 5 | **PASS** | none | none | **PASS** | none |

**Reading the tables.**

- *S0 and S1.* S0 is the route with the worker blocked; its `usable` is the baseline the worker's install is compared with. The "Requests the page itself made" column is the probe's count over the whole first visit and is not the route harness's request count at `usable` (the quantity the third checkpoint's request-count bar is about); the two are not comparable and this page makes no statement about that bar.
- *Rates.* The mean is requests over the tier's own span; the peak is the most request starts in any one second; concurrency is the most requests in flight at the server at once. At the healthy profile the server is a loopback and the rate is only what the worker and the server manage; at the other profiles the link sets it.
- *Warm revisit.* With the version installed and the host's cache headers on, an online revisit reached the server 0 times in 18 of 18 runs (the shell is served by the worker; the browser did not revalidate `sw.js` on that navigation, which was not investigated).
- *S3.* "Check to `installed`" is measured from the `registration.update()` call. The "Update found with the manifest fresh" column is the first attempt, before the HTTP cache is emptied (see change 2).
- *S4 to S6.* "Failed attempt body" is the install's own requests up to the failure. The clean visit in S4 is a new navigation in the same context; in S6 it is the next update check.

### The update check with `updateViaCache: 'none'` (experiment)

| Profile | N | Update found with the manifest fresh in the HTTP cache | Check to `installed` (s) | Core / optional requests | Install body kB | Conditional requests | Accept to usable on the new version (s) | Page loads after accept |
| --- | ---: | --- | --- | --- | --- | ---: | --- | --- |
| healthy | 3 | true, true, true | 2.3 (2.3 to 2.3) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 1.5 (1.5 to 1.6) | 1, 1, 1 |
| low-end-laptop | 3 | true, true, true | 17.9 (17.6 to 18.2) | 939 / 133 | 5,693 (5,693 to 5,693) | 0 | 3.6 (3.4 to 3.9) | 1, 1, 1 |

The same build pair, the same triggering (`registration.update()` with the browser's HTTP cache left as it was). Under the browser's default the check found nothing in 13 of 13 runs until the HTTP cache was emptied; with the option it found the update in 6 of 6, by revalidating `sw-manifest.js` against the server (a conditional request that was answered 200 because the manifest had changed) instead of reading the cached copy.

### The host's headers (one check, not a measurement)

A single `HEAD` request on 2026-12-09 to the project's own host, to see whether the repository's cache-header mode matches what is sent: `sw.js` and `sw-manifest.js` answer `cache-control: max-age=600` over HTTP/2, `sw.js` with `content-encoding: gzip`; `favicon.ico` is sent compressed (2,605 bytes against 15,406 raw) and an `image/webp` file as it is (4,688 bytes, the raw size). This server sends the icon uncompressed, so the install's body on the live host is likely smaller than the figure above by about 13 kB, which still leaves it above the ceiling; the install itself was not run against the live host.

## Verdict per scenario

Each verdict is against the pass lines under [Criteria](#criteria), N of N. A verdict applies to this runner, this many runs and the modelled link.

- **S1, fresh install: FAIL on C1.4 alone, in all 18 runs.** The criterion asked that the compressed body of the first-visit install, as this server sends it, not exceed the committed ceiling `precacheFirstVisitGzipBytes` (5,655,080 B). It was 5,692,725 B. The two figures count different things: the ceiling is `tools/data-budget.mjs`'s gzip level 6 of every file in the tier, images and icons included (5,655,138 B on the staged tree, which is 58 B over its own ceiling because the stamped pages add a revision tag; 5,655,078 B on the committed tree, 2 B under), while the server sends images, fonts and icons as they are (123 WebP files compress by 24 kB under gzip but are not compressed on the wire here or, by the check above, on the live host) and compresses the text. Which figure a school receives depends on the host's rules by file type, which was checked for two files and not for all 1,072. No ceiling is changed here. All the other criteria held: C1.1 to C1.3 (activated and ready within the cap, 1,072 entries and the 939 core ones held, no failed request and nothing fetched outside the manifest), C1.5 (`usable` 3.3 s against the laptop's committed 19.3 s, 8.7 s against the phone's 45.8 s) and C2.2 (warm offline reopen with the HTTP cache off, no request to the server, 18 of 18).
- **S2, offline at the instant `ready` holds: FAIL as committed, PASS on the reopened page's own requests.** The route opened and reached `usable` offline in 22 of 22 runs (the first-pass healthy runs, the re-run, laptop and phone), at the first 25 ms poll that saw `ready`. The misses are the idle-tier fetches described above: the worker's idle install starts at the moment the criterion cuts the network. The documented claim, that a first-visit page opens with no network as soon as the install has finished, held in every run.
- **S3, upgrade from a prior worker: PASS** (healthy 5, laptop 5, phone 3 of 3). The new version installed with all 1,072 first-visit entries and did not activate by itself; the old version kept the page and opened the route offline while the new one waited; accepting through the update badge reloaded the page once and left the new revision and only the new cache; the route reopened offline from the new version; no cache held a partial core set.
- **S4, one core file fails once, fresh install: FAIL as committed on the laptop profile (C4.5, 1 of 5 runs, idle fetches in flight), PASS on the reopened page's own requests; PASS on the healthy profile.** The fault fired once in every run, the install was rejected (`redundant`, never `activated`, no controller), no `gravitas-` cache persisted, the route was usable on that visit, and a clean visit installed the version and reopened the route offline.
- **S5, one optional file fails once, fresh install: FAIL as committed on the laptop profile (C5.3, 1 of 5 runs, idle fetches in flight), PASS on the reopened page's own requests; PASS on the healthy profile.** The version activated with the core complete and 132 of 133 optional entries, and the route opened offline at `ready`. C5.4 is a finding and is recorded under Findings.
- **S6, one core file fails once during an upgrade: PASS** (healthy 5, laptop 5). The old worker stayed in charge in 10 of 10; the new cache was removed; the old cache was whole (939 core entries); the old revision kept running and the route reopened offline from it; the next update check installed the new version and left it waiting with the old one still serving.

## Findings

These are measurements, not verdicts, and none says the policy is wrong. The policy the worker implements is coherent or absent, and every scenario above kept it: no cache with a partial core set was observed once an install had finished or been rejected, in 91 runs plus the re-runs (an install in progress necessarily holds a partial cache under its own name, which nothing reads until it completes or is deleted).

1. **Readiness is invisible.** `ready` is reached 2.0 s (healthy), 19.6 s (laptop), 36.8 s (laptop, 80 ms) and 71.5 s (phone) after `usable`, and the application does not say when. Every offline claim in OFFLINE_AND_LOW_END.md is conditioned on "as soon as the install has finished", which a student or teacher cannot see. This is the gap behind the offline lesson that matters in a room: a class that goes offline in the first minute after opening the lesson on a slow link is going offline before the install has finished, and it will not know.
2. **The install is bound by round trips here.** Bytes alone at 10 Mbit/s: 4.6 s; measured `ready`: 22.9 s at 40 ms and 41.0 s at 80 ms; the install made about 60 requests a second with 3 in flight. The transfer table in OFFLINE_AND_LOW_END.md (about 6 s at 10 Mbps for the whole precache, 20 s at 3 Mbps, 39 s at 1.5 Mbps) counts bandwidth only. On an HTTP/2 host with many requests in flight the picture may be different; the measurement here is HTTP/1.1 and says so.
3. **One transient failure costs a second whole download, silently.** The worker fetches every core entry before it checks for failures, so one 503 on one core file wastes about 4.76 MB, and the retry (the next visit, or the next update check) is a full install of 5.69 MB. On the laptop link that is 26 s of wasted transfer and 22 s again. This is the cost of "whole or nothing" with no retry of the one entry; how often a core entry fails on a school network is not known.
4. **The first-install failure message is wrong for a first install.** The page logs "a new version failed to install and was discarded; the current one is still complete" when the first-ever install fails, where there is no current one. Nothing else is shown, and the update badge stays hidden (0 of 10 runs).
5. **An upgrade refetches everything.** Zero conditional requests: all 1,072 entries are fetched again with `cache: 'reload'` even though only a few files differ between two releases. It is what makes the new set whole, and it makes an upgrade cost what a fresh install costs (5,693 kB; 17.8 s at the laptop link, 67.0 s at the phone link, measured from the check). How often a school's devices upgrade is not known.
6. **A new version can sit unnoticed for as long as the manifest's cache lifetime.** With the host's `max-age=600` the browser reads the cached `sw-manifest.js`, and since `sw.js` does not change between releases the check finds nothing until the cached manifest expires. The delay is bounded by the header (ten minutes on the live host by the check above) and nothing is lost by it; the old version stays whole in the meantime. It is a finding about discovery time, not about coherence.
7. **A missing optional file stays missing until something asks for it.** The version is complete by its own definition; the missing file is only cached by the runtime path when a page requests it online. A clean visit does not retry it, as the idle tier does for itself. What the student loses is that file's surface offline (here the catalog data, `/catalog/catalog.json`, the first optional entry); how the Catalog page looks offline without it was not run.
8. **Offline is not completely offline for the browser's own checks.** Chromium's offline emulation lets `sw.js` revalidation through; the worker's in-flight idle fetches also reach the server. A real device with no network would see neither; this is an instrument effect and is why the two readings exist.

## Proposed follow-ups

These are proposals. None is implemented here, none is a release gate or a budget, each keeps offline lessons working and keeps one version at a time, and each needs a maintainer decision. They are ordered by how directly the measurements support them.

- **P-1. Say when the install has finished.** A quiet "Ready for offline use" signal, in the place the application already keeps the update badge, driven by the worker's own `status` reply (`coreComplete` after activation), and a way for a teacher to see it before a class goes offline. It makes the documented claim usable. *Measured support:* findings 1 and 2. *Cost:* application and translation changes, and an accessibility review; not a change to the worker.
- **P-2. Correct the first-install failure message,** and, if P-1 exists, show "not ready, will retry on the next visit" instead of nothing. *Support:* finding 4. *Cost:* wording in `js/offline.js` and its translations.
- **P-3. Retry only the entries that failed, inside the same install, before rejecting it.** One bounded retry of the failed core URLs after the groups have run keeps "whole or nothing" (the install still rejects and deletes its cache if the retry also fails) and turns a single transient failure from a 10.4 MB double install into a 5.7 MB one. *Support:* finding 3; *not supported:* that failures are frequent. It should wait for evidence from a school network of how often a core entry fails, which is the first item under [What is not run](#what-is-not-run); if the number is low it is not worth the change risk to the install path.
- **P-4. Include the optional tier in the idle tier's "only what the cache lacks" pass,** so a missing optional entry is fetched on a later visit as a missing idle entry is. It touches no core and no version rule. *Support:* finding 7. *Cost:* a small change to the `install-idle` handler in `sw.js`, which is cache policy and is therefore the maintainers' to weigh.
- **P-5. Register the worker with `updateViaCache: 'none'`** so that the update check revalidates `sw-manifest.js` instead of reading it from the HTTP cache. *Support:* finding 6 and the experiment: 6 of 6 against 0 of 13. *Cost:* one conditional request per update check; the install, the waiting and the swap are unchanged (the S3 criteria held in all 6 runs). *Why it may not be worth doing:* the delay it removes is at most the header's ten minutes, and nothing breaks while the manifest is stale. Not verified against the live host.
- **P-6. Documentation, for the document's owner:** the transfer table in OFFLINE_AND_LOW_END.md counts bandwidth only (finding 2); the first-visit figure the ceiling holds is gzip of every file while hosts send images as they are (S1); the headroom of `precacheFirstVisitGzipBytes` is 2 bytes on the committed tree and the staged tree is 58 bytes over (S1). No ceiling is moved by this page and none is proposed.
- **Considered and not proposed.** Reusing unchanged entries from the old cache on an upgrade (finding 5) would cut an upgrade's transfer, but it changes how a version is built and needs per-file hashes in the manifest: change risk is high and the frequency of upgrades on a school device is unknown. A size threshold or a cache redesign from the manifest's size: not supported by any measurement here.

## What is not run

- **A school's hardware and network: NOT RUN.** No representative classroom device, access point or school uplink is available to this runner. The profiles are the repository's committed device profiles, one of them with an RTT chosen by this page (`classroom-80`), and the link is a model of bandwidth and delay on loopback. *What a person with a school Wi-Fi would need to do:* on the actual classroom devices, over the room's Wi-Fi, open the site once with an empty profile (a private window or a freshly cleared site) to `/#investigation=keplers-laws`, and in the browser's developer tools (Application, Service workers and Cache Storage; Network) record the time from the navigation to the lesson being usable, to the worker's `activated`, and to the version's cache holding 1,072 entries, plus the number of failed requests (filter by status 4xx and 5xx); then switch the network off at that moment and reload. Repeat at least five times per device type and at different times of the school day, and once with a whole class opening the page together (below). Record the browser and version.
- **A class installing at once, on one shared link: NOT RUN.** The arithmetic from the measured per-student figures, which is arithmetic and not a measurement: each first visit makes 1,072 install requests and takes 5.69 MB of body (and 0.29 MB of response headers) from the host, plus 233 requests and 1.75 MB for the idle tier a little later, so 25 students at once make 26,800 install requests and 142 MB of body, against a link whose capacity and a host's behaviour this page cannot say.
- **How often a core entry fails on a school network: NOT RUN.** This is the number that decides whether P-3 is worth doing. Only a log from real sites can give it (for example, the count of install rejections the worker would record per hundred first visits).
- **The live host: NOT RUN** beyond the header check above. The install was not run against the live host, so HTTP/2, the host's edge cache, Brotli (the browser offers it and the repository's server does not use it), the files the host compresses and its failure behaviour are not measured.
- **Real devices and other engines: NOT RUN.** The CPU throttle slows the page's main thread only and the worker's thread runs at the host's speed; the memory ceiling is a launch flag. Only Chromium was used. Cache eviction under storage pressure, private-mode quotas, iOS and Safari behaviour were not tested.
- **Other scenarios the question names that were not run:** a fault on an idle-tier file, the Spanish lesson warm-up, the install interrupted by the network dropping part-way (the idle tier's "finish on the next open" behaviour was not exercised), a 3 Mbit/s profile (the one the documentation's own table quotes), what the Catalog page shows offline with its optional data file missing, and what the student sees on a page that is not in the first-visit tier when the install has not finished.

## Limits

- One machine, one browser, one build pair, N of 3 to 7 a cell; the spread of runs is the only uncertainty reported.
- The link model has bandwidth and delay and nothing else (no loss, no slow start, no jitter, no HTTP/2, no uplink limit), and it shapes the worker's traffic and the page's alike.
- The prior build is the previous merge but one on `v4`, so an upgrade here replaces a few files' content; its install is a full install either way (finding 5), so the result does not depend on how much changed.
- The statement under Conditions that a page-level throttle does not shape the worker's own fetches rests on the route harness's comment to that effect (`tools/route-harness.mjs`, in `loadOnce`) and was not tested here; the reason the link is modelled in front of the server is that it shapes both whatever the answer.
- Every figure is a measurement of this build on this runner. It is not a claim about the live site, a school, or a release.

## Files

`docs/performance/offline-readiness/`: `probe.mjs`, `run-all.sh`, `summarise.mjs`, `tiers.mjs`; `tiers.json` (the tier sizes three ways); `raw/` (one JSON per scenario and profile, with every run, the install's request series per second for S1, and `raw/first-pass/` for the first pass of S2 on the healthy profile); `raw-update-via-cache-none/` (the experiment); `results.md` and `results-update-via-cache-none.md` (the summaries as printed); `verdicts.json` and `verdicts-update-via-cache-none.json` (every criterion in every run, in both readings).
