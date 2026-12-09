# The frame cost of the richer drawing: scene group A

This page records measurements only. It changes no source, threshold or ceiling, and it recovers no cost. The budget it is judged against was written before any measurement, in `OFFLINE_AND_LOW_END.md` ("Performance budget for the richer drawing phase") and is not edited here.

## What was compared

| Build | v4 commit | How it was made |
| --- | --- | --- |
| Baseline | `a32511b52` (the commit before the rocky-world drawing merged) | its own worktree |
| Tip | `d43e11e46` (v4 head when the measurement began) | its own worktree |

Scene group A: the scenarios `binary-pair`, `solar-system`, `trappist-1-system` and `earth-moon-system` (all four names exist at the baseline), and the scene records `tests/fixtures/scene-records/solar-system-midnight-1366.json` and `galilean-resonance-midnight-1366.json` (both exist at the baseline, so none was copied). No scenario is NOT AT BASELINE.

## Instrument and uncommitted copies

Both builds were measured by the same instrument. These copies were made in the baseline worktree only and never committed:

- `tools/perf-probe.mjs` and `tools/perf-trace.mjs` from the tip (the baseline's predate the percentile output).
- In the baseline copy of the probe, `const PORT = 8126;` was changed to `8127`, so the two builds never shared a port.

The baseline keeps its own `tools/scene-capture.mjs`, which differs from the tip's; it was not replaced. No build step was needed: the probe serves the repository and loads the real app. `node_modules` was installed once from the tip's lockfile and shared by both worktrees through a symlink.

## Machine and conditions

- Cloud virtual machine, Intel Xeon 2.30 GHz, 4 CPUs, 16 GB memory, Linux 6.18.
- Node 22.23.5 (not Node 24), Playwright 1.64.0, Chrome for Testing 158.0.8127.88 headless shell (the installed build, reached through a directory of symlinks set as `PLAYWRIGHT_BROWSERS_PATH`, because the lockfile's Playwright expects an adjacent build number).
- Headless Chromium with software raster on a virtual machine. Its animation loop is not paced to a display, so frame times are short and are comparable only between the two builds on this machine.
- One probe at a time, nothing else heavy running. Order interleaved: baseline, tip, baseline, tip, for every scene and setting, three pairs each. 180 runs, none failed.
- `--cpu` is a CPU throttle in Chromium and the only throttle used. There is no GPU, no radio and no real device here, and a single machine. No energy was measured: script, raster and GPU busy milliseconds per second are a proxy and nothing more.
- The settings without `--tier` (the throttled desktop) use the automatic tier for a scenario, and the record's own pinned tier (`full` in every scene record) for a scene record. The probe's JSON records the request as `auto`.

## Commands

Each is `node tools/perf-probe.mjs <scenario or --scene PATH> --seconds 5 --trace --json OUT` plus:

| Setting | Added flags |
| --- | --- |
| (a) full | `--tier full` |
| (b) low | `--tier low` |
| (c) throttled desktop | `--cpu 4` |
| (d) low-end laptop | `--cpu 6 --tier low --viewport 1366x768` |
| (e) mid-range phone | `--cpu 6 --tier low --viewport 412x915 --dpr 2.625` |

Scene records run with their own window unless `--viewport` is given. The raw files are in `docs/performance/rich-scene-cost-a/`, named `baseline__` or `tip__`, then the scene, the setting and the run number. Each is the probe's `--json` output unchanged.

## How each verdict is judged

- Full tier (settings a and c): tip median mean frame time at most 1.10 times the baseline median; 1.00 when the baseline median is already 16.7 ms or more. Setting c is judged by this rule because its tier is automatic.
- Low tier (settings b, d and e): PASS when the tip median is not above the baseline's highest of three runs.
- Heap after a forced collection: tip median at most 1 MB above the baseline median.
- Route bytes: NOT RUN. This page measures frame time and heap only. CI's route smoke and the merge queue's figures cover the ceilings in `tools/route-budgets.json`.

## Result in brief

30 scene and setting verdicts for frame time: 17 PASS and 13 OVER. Heap after a forced collection: 30 of 30 PASS (the largest rise is 0.21 MB against the 1 MB limit). No scene is NO BASELINE.

| Setting | OVER | Which |
| --- | --- | --- |
| (a) full | 1 of 6 | binary-pair (ratio 1.102 against 1.10) |
| (b) low | 3 of 6 | binary-pair, solar-system, solar-system-midnight-1366 |
| (c) throttled desktop | 5 of 6 | every scene but galilean-resonance-midnight-1366; five baselines are above 16.7 ms, so the limit is 1.00 |
| (d) low-end laptop | 2 of 6 | trappist-1-system, solar-system-midnight-1366 |
| (e) mid-range phone | 2 of 6 | solar-system, solar-system-midnight-1366 |

Plain readings, with no change to the budget:

- The solar system scenes are the ones that rise most: solar-system-midnight-1366 reads 1.38 times the baseline median on the low-end laptop and solar-system 1.27 times on the phone profile.
- Several OVER verdicts are inside the run-to-run spread. For example the low-tier solar-system tip median is 5.19 ms against a baseline highest of 5.16 ms, and the full-tier binary-pair ratio is 1.102 against 1.10 with the two builds' ranges overlapping. They are recorded as OVER because the budget says so.
- galilean-resonance-midnight-1366 reads faster at the tip on the low tier, the laptop and the phone. This was not investigated.
- Spreads are wide on the throttled settings (a lowest-to-highest range of 20 to 40 percent of the median is common), so three runs cannot separate small differences.
- Script, raster and GPU busy figures are medians per second of the 5 second window. They show no large shift in raster or GPU; script rises by about 2 to 10 percent on most scenes. They are not energy.

## Tables

### Full tier (--tier full)

Mean frame time in ms: median of three runs (lowest to highest). p50, p95, max and frames are medians of the three runs. Heap is after a forced collection. Busy figures are ms per second.

| Scene | Build | Mean frame ms | Lowest-highest | p50 | p95 | max | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| binary-pair | baseline (n=3) | 7.18 | 6.53-8.02 | 5.50 | 11.50 | 26.6 | 600 | 5.44 | 141 | 1.0 | 20.6 |
| binary-pair | tip (n=3) | 7.91 | 6.86-8.69 | 6.20 | 13.20 | 27.4 | 540 | 5.46 | 139 | 0.8 | 17.9 |
| solar-system | baseline (n=3) | 8.77 | 8.59-8.96 | 6.70 | 14.60 | 33.7 | 486 | 5.89 | 170 | 0.8 | 12.2 |
| solar-system | tip (n=3) | 8.96 | 8.75-10.05 | 7.40 | 13.30 | 28.5 | 486 | 6.06 | 183 | 0.9 | 11.3 |
| trappist-1-system | baseline (n=3) | 8.12 | 8.08-8.26 | 6.50 | 12.80 | 27.9 | 524 | 5.48 | 136 | 1.0 | 15.1 |
| trappist-1-system | tip (n=3) | 8.61 | 8.23-9.44 | 6.70 | 14.30 | 34.8 | 500 | 5.51 | 134 | 0.9 | 14.1 |
| earth-moon-system | baseline (n=3) | 5.02 | 4.80-5.30 | 3.60 | 8.60 | 22.9 | 860 | 5.39 | 112 | 1.7 | 52.2 |
| earth-moon-system | tip (n=3) | 4.93 | 4.71-4.96 | 3.40 | 9.10 | 15.9 | 874 | 5.38 | 111 | 2.0 | 58.2 |
| solar-system-midnight-1366 | baseline (n=3) | 6.71 | 6.06-7.43 | 5.80 | 11.30 | 22.2 | 606 | 6.10 | 185 | 0.9 | 16.7 |
| solar-system-midnight-1366 | tip (n=3) | 6.78 | 6.26-7.79 | 6.30 | 10.60 | 18.7 | 598 | 6.26 | 197 | 0.9 | 12.3 |
| galilean-resonance-midnight-1366 | baseline (n=3) | 5.56 | 5.44-5.61 | 4.60 | 9.30 | 21.3 | 726 | 7.43 | 182 | 0.9 | 29.2 |
| galilean-resonance-midnight-1366 | tip (n=3) | 6.00 | 5.67-6.17 | 4.90 | 11.00 | 29.2 | 653 | 7.44 | 184 | 1.0 | 28.2 |

**Verdicts**

| Scene | Frame time | Rule and numbers | Heap (limit +1 MB) |
| --- | --- | --- | --- |
| binary-pair | OVER | ratio 1.102 vs limit 1.10 | PASS +0.02 MB |
| solar-system | PASS | ratio 1.022 vs limit 1.10 | PASS +0.17 MB |
| trappist-1-system | PASS | ratio 1.060 vs limit 1.10 | PASS +0.02 MB |
| earth-moon-system | PASS | ratio 0.983 vs limit 1.10 | PASS -0.01 MB |
| solar-system-midnight-1366 | PASS | ratio 1.010 vs limit 1.10 | PASS +0.16 MB |
| galilean-resonance-midnight-1366 | PASS | ratio 1.080 vs limit 1.10 | PASS +0.02 MB |

### Low tier (--tier low)

Mean frame time in ms: median of three runs (lowest to highest). p50, p95, max and frames are medians of the three runs. Heap is after a forced collection. Busy figures are ms per second.

| Scene | Build | Mean frame ms | Lowest-highest | p50 | p95 | max | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| binary-pair | baseline (n=3) | 5.35 | 5.18-5.40 | 5.00 | 8.60 | 23.8 | 805 | 4.97 | 136 | 1.1 | 46.1 |
| binary-pair | tip (n=3) | 5.74 | 5.53-6.59 | 5.10 | 9.50 | 24.7 | 744 | 5.06 | 143 | 1.2 | 44.1 |
| solar-system | baseline (n=3) | 5.08 | 5.04-5.16 | 4.70 | 8.20 | 19.8 | 847 | 5.68 | 207 | 1.3 | 46.4 |
| solar-system | tip (n=3) | 5.19 | 5.11-6.26 | 4.70 | 8.00 | 33.1 | 830 | 5.89 | 223 | 1.1 | 39.7 |
| trappist-1-system | baseline (n=3) | 6.27 | 6.16-6.69 | 5.80 | 9.80 | 21.8 | 682 | 5.09 | 150 | 1.4 | 38.1 |
| trappist-1-system | tip (n=3) | 6.50 | 5.38-7.71 | 5.80 | 10.30 | 30.2 | 656 | 5.17 | 160 | 1.4 | 29.7 |
| earth-moon-system | baseline (n=3) | 4.20 | 4.06-4.65 | 3.80 | 7.40 | 16.8 | 1025 | 4.94 | 133 | 2.2 | 73.1 |
| earth-moon-system | tip (n=3) | 4.55 | 4.05-5.02 | 4.20 | 7.80 | 19.5 | 954 | 5.01 | 147 | 2.1 | 63.1 |
| solar-system-midnight-1366 | baseline (n=3) | 4.56 | 4.27-4.67 | 4.50 | 7.00 | 12.4 | 921 | 5.97 | 214 | 1.3 | 50.9 |
| solar-system-midnight-1366 | tip (n=3) | 4.96 | 4.60-5.05 | 4.70 | 7.30 | 12.7 | 847 | 6.07 | 235 | 1.3 | 46.0 |
| galilean-resonance-midnight-1366 | baseline (n=3) | 4.44 | 4.03-4.61 | 4.60 | 7.10 | 15.2 | 907 | 7.16 | 181 | 1.3 | 52.6 |
| galilean-resonance-midnight-1366 | tip (n=3) | 3.77 | 3.70-3.88 | 3.90 | 6.20 | 13.1 | 1077 | 7.24 | 192 | 1.7 | 68.9 |

**Verdicts**

| Scene | Frame time | Rule and numbers | Heap (limit +1 MB) |
| --- | --- | --- | --- |
| binary-pair | OVER | tip median 5.74 vs baseline highest 5.40 (ratio to baseline median 1.073) | PASS +0.09 MB |
| solar-system | OVER | tip median 5.19 vs baseline highest 5.16 (ratio to baseline median 1.022) | PASS +0.21 MB |
| trappist-1-system | PASS | tip median 6.50 vs baseline highest 6.69 (ratio to baseline median 1.036) | PASS +0.08 MB |
| earth-moon-system | PASS | tip median 4.55 vs baseline highest 4.65 (ratio to baseline median 1.084) | PASS +0.07 MB |
| solar-system-midnight-1366 | OVER | tip median 4.96 vs baseline highest 4.67 (ratio to baseline median 1.087) | PASS +0.10 MB |
| galilean-resonance-midnight-1366 | PASS | tip median 3.77 vs baseline highest 4.61 (ratio to baseline median 0.848) | PASS +0.08 MB |

### Throttled desktop (--cpu 4)

Mean frame time in ms: median of three runs (lowest to highest). p50, p95, max and frames are medians of the three runs. Heap is after a forced collection. Busy figures are ms per second.

| Scene | Build | Mean frame ms | Lowest-highest | p50 | p95 | max | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| binary-pair | baseline (n=3) | 26.94 | 23.11-30.69 | 22.10 | 36.70 | 55.6 | 168 | 4.80 | 183 | 0.4 | 1.2 |
| binary-pair | tip (n=3) | 28.22 | 20.26-29.98 | 21.90 | 35.50 | 107.7 | 162 | 4.84 | 181 | 0.4 | 0.9 |
| solar-system | baseline (n=3) | 31.49 | 27.48-32.02 | 26.40 | 41.90 | 61.4 | 144 | 5.12 | 261 | 0.4 | 1.0 |
| solar-system | tip (n=3) | 32.82 | 32.16-34.26 | 28.60 | 44.90 | 59.6 | 139 | 5.26 | 272 | 0.4 | 0.9 |
| trappist-1-system | baseline (n=3) | 30.82 | 25.54-36.03 | 25.30 | 40.00 | 106.5 | 146 | 4.83 | 185 | 0.3 | 1.1 |
| trappist-1-system | tip (n=3) | 33.07 | 32.58-34.29 | 29.50 | 46.60 | 121.6 | 136 | 4.92 | 184 | 0.3 | 0.9 |
| earth-moon-system | baseline (n=3) | 17.89 | 16.11-18.95 | 12.20 | 31.90 | 113.8 | 250 | 4.72 | 201 | 0.7 | 2.2 |
| earth-moon-system | tip (n=3) | 19.40 | 18.29-19.55 | 14.40 | 32.20 | 54.5 | 229 | 4.77 | 199 | 0.6 | 1.6 |
| solar-system-midnight-1366 | baseline (n=3) | 63.41 | 62.53-76.57 | 63.40 | 80.00 | 94.7 | 63 | 5.57 | 178 | 0.3 | 0.1 |
| solar-system-midnight-1366 | tip (n=3) | 65.47 | 57.55-67.49 | 64.60 | 85.10 | 103.4 | 62 | 5.78 | 196 | 0.2 | 0.1 |
| galilean-resonance-midnight-1366 | baseline (n=3) | 52.18 | 43.06-60.28 | 54.40 | 67.10 | 72.5 | 78 | 6.12 | 198 | 0.3 | 0.1 |
| galilean-resonance-midnight-1366 | tip (n=3) | 47.21 | 42.56-52.64 | 48.50 | 62.60 | 69.5 | 88 | 6.20 | 199 | 0.3 | 0.1 |

**Verdicts**

| Scene | Frame time | Rule and numbers | Heap (limit +1 MB) |
| --- | --- | --- | --- |
| binary-pair | OVER | ratio 1.048 vs limit 1.00 | PASS +0.04 MB |
| solar-system | OVER | ratio 1.042 vs limit 1.00 | PASS +0.15 MB |
| trappist-1-system | OVER | ratio 1.073 vs limit 1.00 | PASS +0.08 MB |
| earth-moon-system | OVER | ratio 1.085 vs limit 1.00 | PASS +0.05 MB |
| solar-system-midnight-1366 | OVER | ratio 1.032 vs limit 1.00 | PASS +0.21 MB |
| galilean-resonance-midnight-1366 | PASS | ratio 0.905 vs limit 1.00 | PASS +0.08 MB |

### Low-end laptop (--cpu 6 --tier low --viewport 1366x768)

Mean frame time in ms: median of three runs (lowest to highest). p50, p95, max and frames are medians of the three runs. Heap is after a forced collection. Busy figures are ms per second.

| Scene | Build | Mean frame ms | Lowest-highest | p50 | p95 | max | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| binary-pair | baseline (n=3) | 30.93 | 29.25-38.18 | 30.10 | 46.50 | 52.5 | 132 | 4.73 | 205 | 0.3 | 0.2 |
| binary-pair | tip (n=3) | 34.02 | 29.79-35.72 | 33.20 | 50.00 | 65.7 | 120 | 4.79 | 213 | 0.3 | 0.2 |
| solar-system | baseline (n=3) | 44.67 | 40.40-44.90 | 47.00 | 59.80 | 69.1 | 91 | 5.00 | 295 | 0.3 | 0.1 |
| solar-system | tip (n=3) | 44.21 | 40.99-49.35 | 45.20 | 54.90 | 76.5 | 93 | 5.18 | 304 | 0.3 | 0.2 |
| trappist-1-system | baseline (n=3) | 37.32 | 36.35-41.20 | 41.80 | 52.20 | 66.5 | 104 | 4.79 | 208 | 0.3 | 0.2 |
| trappist-1-system | tip (n=3) | 41.38 | 39.39-52.41 | 43.30 | 53.00 | 68.0 | 98 | 4.86 | 211 | 0.3 | 0.2 |
| earth-moon-system | baseline (n=3) | 23.87 | 20.16-26.51 | 22.50 | 39.20 | 49.0 | 170 | 4.65 | 217 | 0.7 | 0.3 |
| earth-moon-system | tip (n=3) | 24.66 | 23.47-27.94 | 24.10 | 36.40 | 52.6 | 163 | 4.74 | 224 | 0.5 | 0.3 |
| solar-system-midnight-1366 | baseline (n=3) | 45.82 | 42.79-62.58 | 47.70 | 67.60 | 86.0 | 89 | 5.18 | 290 | 0.3 | 0.2 |
| solar-system-midnight-1366 | tip (n=3) | 63.42 | 47.13-68.65 | 62.80 | 85.10 | 89.6 | 62 | 5.33 | 274 | 0.3 | 0.1 |
| galilean-resonance-midnight-1366 | baseline (n=3) | 54.85 | 46.52-55.73 | 56.70 | 70.80 | 81.7 | 73 | 5.69 | 290 | 0.3 | 0.1 |
| galilean-resonance-midnight-1366 | tip (n=3) | 41.89 | 40.72-47.27 | 44.40 | 67.10 | 88.6 | 96 | 5.84 | 329 | 0.3 | 0.1 |

**Verdicts**

| Scene | Frame time | Rule and numbers | Heap (limit +1 MB) |
| --- | --- | --- | --- |
| binary-pair | PASS | tip median 34.02 vs baseline highest 38.18 (ratio to baseline median 1.100) | PASS +0.06 MB |
| solar-system | PASS | tip median 44.21 vs baseline highest 44.90 (ratio to baseline median 0.990) | PASS +0.18 MB |
| trappist-1-system | OVER | tip median 41.38 vs baseline highest 41.20 (ratio to baseline median 1.109) | PASS +0.07 MB |
| earth-moon-system | PASS | tip median 24.66 vs baseline highest 26.51 (ratio to baseline median 1.033) | PASS +0.09 MB |
| solar-system-midnight-1366 | OVER | tip median 63.42 vs baseline highest 62.58 (ratio to baseline median 1.384) | PASS +0.16 MB |
| galilean-resonance-midnight-1366 | PASS | tip median 41.89 vs baseline highest 55.73 (ratio to baseline median 0.764) | PASS +0.15 MB |

### Mid-range phone (--cpu 6 --tier low --viewport 412x915 --dpr 2.625)

Mean frame time in ms: median of three runs (lowest to highest). p50, p95, max and frames are medians of the three runs. Heap is after a forced collection. Busy figures are ms per second.

| Scene | Build | Mean frame ms | Lowest-highest | p50 | p95 | max | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| binary-pair | baseline (n=3) | 14.10 | 11.75-15.43 | 12.00 | 32.00 | 34.4 | 284 | 4.84 | 299 | 0.4 | 0.1 |
| binary-pair | tip (n=3) | 13.93 | 13.67-15.71 | 12.50 | 29.30 | 35.0 | 303 | 4.94 | 312 | 0.3 | 0.1 |
| solar-system | baseline (n=3) | 19.30 | 17.25-23.84 | 18.70 | 33.90 | 46.4 | 209 | 5.10 | 396 | 0.3 | 0.1 |
| solar-system | tip (n=3) | 24.58 | 22.72-30.02 | 24.00 | 34.20 | 55.6 | 167 | 5.27 | 401 | 0.2 | 0.1 |
| trappist-1-system | baseline (n=3) | 23.88 | 20.65-24.77 | 23.20 | 34.80 | 46.7 | 171 | 4.82 | 312 | 0.2 | 0.1 |
| trappist-1-system | tip (n=3) | 22.04 | 20.57-23.83 | 21.70 | 34.60 | 49.6 | 183 | 4.94 | 321 | 0.3 | 0.1 |
| earth-moon-system | baseline (n=3) | 10.83 | 10.63-11.42 | 9.30 | 16.10 | 32.2 | 389 | 4.75 | 310 | 0.4 | 0.1 |
| earth-moon-system | tip (n=3) | 10.31 | 10.19-12.26 | 8.80 | 16.20 | 44.0 | 401 | 4.85 | 313 | 0.4 | 0.1 |
| solar-system-midnight-1366 | baseline (n=3) | 23.11 | 21.54-25.27 | 23.30 | 34.50 | 57.2 | 176 | 5.20 | 372 | 0.2 | 0.1 |
| solar-system-midnight-1366 | tip (n=3) | 27.69 | 22.84-30.26 | 25.90 | 40.70 | 51.6 | 152 | 5.40 | 384 | 0.2 | 0.1 |
| galilean-resonance-midnight-1366 | baseline (n=3) | 17.82 | 16.12-21.64 | 17.30 | 32.60 | 42.3 | 234 | 6.20 | 421 | 0.2 | 0.1 |
| galilean-resonance-midnight-1366 | tip (n=3) | 13.70 | 13.64-16.75 | 13.60 | 30.30 | 35.6 | 289 | 6.34 | 441 | 0.3 | 0.1 |

**Verdicts**

| Scene | Frame time | Rule and numbers | Heap (limit +1 MB) |
| --- | --- | --- | --- |
| binary-pair | PASS | tip median 13.93 vs baseline highest 15.43 (ratio to baseline median 0.987) | PASS +0.10 MB |
| solar-system | OVER | tip median 24.58 vs baseline highest 23.84 (ratio to baseline median 1.274) | PASS +0.17 MB |
| trappist-1-system | PASS | tip median 22.04 vs baseline highest 24.77 (ratio to baseline median 0.923) | PASS +0.11 MB |
| earth-moon-system | PASS | tip median 10.31 vs baseline highest 11.42 (ratio to baseline median 0.952) | PASS +0.10 MB |
| solar-system-midnight-1366 | OVER | tip median 27.69 vs baseline highest 25.27 (ratio to baseline median 1.198) | PASS +0.20 MB |
| galilean-resonance-midnight-1366 | PASS | tip median 13.70 vs baseline highest 21.64 (ratio to baseline median 0.769) | PASS +0.14 MB |
## What was not run

- Route bytes and every ceiling in `tools/route-budgets.json`: NOT RUN here (CI and the merge queue relay the exact figures).
- Scenes outside group A (`star-cluster`, `gw150914`, `tidal-disruption-event`, `kuiper-belt`, `compact-object-zoo`, `binary-bh`, `ring-gap`, `pulsar-system` and the remaining scene records): NOT RUN, left to the other parts of this task.
- Real devices, a real GPU, a real radio, and energy: NOT RUN.
- The probe's percentile and threshold tests, and any drawing-style comparison (`--drawing-style`): NOT RUN.

## Limits

CPU throttle only, one machine, one virtual CPU model, headless software raster, three runs per cell. Local figures from this page are not CI's.
