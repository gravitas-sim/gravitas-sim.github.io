# The frame cost of the richer drawing on crowded scenes (group B)

Measurements only. This file records what the build of v4 at `d43e11e46` costs
on four crowded scenes, against the build of v4 at `a32511b52` (the commit just
before the rocky-world drawing merged as #848). It changes no source, no
threshold and no ceiling, and it recovers nothing. The budget it is judged
against was written before any measurement, in
[OFFLINE_AND_LOW_END.md](../../OFFLINE_AND_LOW_END.md) ("Performance budget for
the richer drawing phase"); it is applied here as written.

Other scene groups are measured separately, on other machines. These numbers
are not comparable with theirs.

## Verdict summary

- **Heap after a forced collection:** PASS on every scene and setting. The
  largest difference is +0.21 MB, against a budget of 1 MB.
- **Route bytes:** NOT RUN. Nothing in this change touches a published file;
  the merge queue relays CI's exact figures. No size ceiling is set from local
  numbers.
- **Frame time:** the tip is slower than the baseline by more than the budget
  allows in several scene and setting pairs (listed below as OVER). The runs are
  noisy: in many pairs the lowest-to-highest spread of the three runs is wider
  than the gap between the medians, so most OVER rows are not separable from
  machine noise on one machine and three runs. The two clearest ones are
  star-cluster at the full tier (every tip run is above every baseline run) and
  the star-cluster scene record on the phone profile (tip's lowest run 21.80
  ms against the baseline's median 19.53 ms).
- **No overrun was fixed or explained away here.** Recovery is another
  session's task.

| Setting | OVER | PASS |
|---|---|---|
| (a) Full tier | star-cluster (ratio 1.141, limit 1.00 because the baseline is 18.37 ms) | 5 of 6 |
| (b) Low tier | pulsar-system (tip 4.89 ms above baseline highest 4.72 ms) | 5 of 6 |
| (c) Throttled desktop, CPU x4 | star-cluster record, kuiper-belt record, compact-object-zoo, pulsar-system | 2 of 6 |
| (d) Low-end laptop | kuiper-belt (tip 46.34 ms above baseline highest 45.13 ms) | 5 of 6 |
| (e) Mid-range phone | star-cluster record (tip 24.69 ms above baseline highest 23.65 ms), kuiper-belt (20.80 above 20.69), pulsar-system (14.46 above 13.67) | 3 of 6 |

NO BASELINE: none. Every scenario name exists at the baseline, so a budget ratio
applies to all of them.

## What was measured

Scenes of group B, the crowded ones. At the full tier the star cluster holds 255
bodies and the Kuiper belt 309; at the low tier there are far fewer by design,
so the low-tier rows compare a much lighter scene.

| Row name | How it was run |
|---|---|
| `star-cluster`, `kuiper-belt`, `compact-object-zoo`, `pulsar-system` | the probe's scenarios by name, all four in one probe call |
| `record star-cluster` | `--scene tests/fixtures/scene-records/star-cluster-midnight-1366.json` |
| `record kuiper-belt` | `--scene tests/fixtures/scene-records/kuiper-belt-midnight-1366.json` |

A scene record is run at its own viewport (1366 wide) unless `--viewport` is
given, and with its own tier unless `--tier` is given; the scenarios use the
probe's default 1440x900. Setting (c) pins no tier (`auto`): a scene record then runs at its own pinned
tier (`full`), and for a scenario the tier it resolved to is not recorded here; it is judged by the full-tier ratio rule,
the closest reading of the budget for an unpinned desktop run.

Settings, each with `--seconds 5 --trace --json`:

| Setting | Flags |
|---|---|
| (a) Full tier | `--tier full` |
| (b) Low tier | `--tier low` |
| (c) Throttled desktop | `--cpu 4` |
| (d) Low-end laptop | `--cpu 6 --tier low --viewport 1366x768` |
| (e) Mid-range phone | `--cpu 6 --tier low --viewport 412x915 --dpr 2.625` |

Three runs of each scene and setting on each build, interleaved (baseline, tip,
baseline, tip, ...) so drift cancels, one probe at a time, nothing else heavy
running.

## Method and instrument

- **Machine:** cloud VM, 4 vCPUs (Intel Xeon @ 2.30 GHz), 16 GB memory (15 GiB
  as the OS reports it), Linux 6.18, headless Chromium 158.0.8127.88 through
  Playwright 1.63.0 (the repository pins 1.64.0; the installed one was used),
  Node v22.23.5 (not Node 24). Software rendering, no GPU.
- **Two worktrees:** baseline at `a32511b52`, tip at `d43e11e463dd92ab42e10ec25555a366764869bb`
  (v4 head when the work started). Dependencies came from one shared Playwright
  install linked into both as `node_modules`; no build step is needed, the probe
  serves the repository as it is.
- **Uncommitted tool copies in the baseline:** `tools/perf-probe.mjs` and
  `tools/perf-trace.mjs` were copied from the tip, so both builds are measured
  by the same instrument (the baseline's own probe has no percentile output).
  In the baseline copy only `const PORT = 8126;` was changed, to 8127. Nothing
  was committed to the baseline. The two scene records are byte-identical at the
  two commits, so none was copied.
- **Mean frame time** is the probe's `frame` figure over the whole 5 s window.
  Percentiles (p50, p95, max) are nearest rank over the frames after a 1 s
  warm-up, and the frame count is those frames. Heap is the used JavaScript heap
  after a forced collection, after the scenario. Script, raster and GPU are the
  trace's busy milliseconds per second of the window.
- **No energy was measured.** Script, raster and GPU busy time are a proxy.
- Tables show the median of the three runs, with the lowest and highest of the
  three for the mean frame time.

## Commands

From a worktree (`$BUILD` is the baseline or the tip checkout), per run and
setting, with the setting's flags above:

```bash
node tools/perf-probe.mjs star-cluster kuiper-belt compact-object-zoo pulsar-system \
  --seconds 5 --trace <setting flags> --json OUT.scenarios.<build>.r<N>.json
node tools/perf-probe.mjs --scene tests/fixtures/scene-records/star-cluster-midnight-1366.json \
  --seconds 5 --trace <setting flags> --json OUT.rec-star-cluster.<build>.r<N>.json
node tools/perf-probe.mjs --scene tests/fixtures/scene-records/kuiper-belt-midnight-1366.json \
  --seconds 5 --trace <setting flags> --json OUT.rec-kuiper-belt.<build>.r<N>.json
```

The order was, for each run N in 1 to 3 and each setting (a) to (e): baseline,
then tip, each doing the three commands above. The 90 raw files are in
`docs/performance/rich-scene-cost-b/`, named
`<setting>.<scenarios|rec-scene>.<base|tip>.r<N>.json`.

## Rules applied

- Full tier, (a) and (c): the tip's median mean frame time at most 1.10 times the
  baseline's median; 1.00 where the baseline median is 16.7 ms or more.
- Low tier, (b), (d), (e): PASS if the tip median is not above the baseline's
  highest run of the three.
- Heap: the tip median at most 1 MB above the baseline median.

## Results

### (a) Full tier

Judged by the full-tier ratio rule (tip mean at most 1.10 times the baseline median; 1.00 where the baseline median is 16.7 ms or more). Heap rule: tip median at most 1 MB above the baseline median.

| Scene | Baseline mean ms: median (low-high) | Tip mean ms: median (low-high) | Ratio | Frame-time verdict | Heap after GC MB base / tip (diff) | Heap verdict |
|---|---|---|---|---|---|---|
| record kuiper-belt | 9.91 (7.40-11.01) | 9.81 (7.48-9.84) | 0.991 | PASS (limit 1.10) | 9.36 / 9.01 (-0.35) | PASS |
| record star-cluster | 9.53 (9.44-12.17) | 10.15 (10.13-11.10) | 1.065 | PASS (limit 1.10) | 7.25 / 7.29 (+0.03) | PASS |
| star-cluster | 18.37 (17.90-18.74) | 20.96 (19.52-22.26) | 1.141 | OVER (limit 1.00) | 6.80 / 6.80 (-0.00) | PASS |
| kuiper-belt | 8.67 (7.77-8.73) | 9.29 (8.94-10.23) | 1.071 | PASS (limit 1.10) | 8.99 / 8.79 (-0.19) | PASS |
| compact-object-zoo | 9.36 (8.80-10.48) | 9.38 (9.32-9.88) | 1.002 | PASS (limit 1.10) | 6.28 / 6.41 (+0.13) | PASS |
| pulsar-system | 7.36 (7.20-7.64) | 7.37 (7.07-7.69) | 1.002 | PASS (limit 1.10) | 6.32 / 6.43 (+0.10) | PASS |

Detail, medians of the runs:

| Scene | Build | Runs | p50 ms | p95 ms | max ms | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|
| record kuiper-belt | baseline | 3 | 8.80 | 15.80 | 29.7 | 407 | 9.36 | 378.0 | 1.1 | 4.4 |
| record kuiper-belt | tip | 3 | 8.60 | 15.80 | 28.2 | 417 | 9.01 | 389.1 | 1.0 | 7.6 |
| record star-cluster | baseline | 3 | 7.60 | 17.00 | 31.3 | 430 | 7.25 | 326.5 | 1.0 | 3.9 |
| record star-cluster | tip | 3 | 8.40 | 17.50 | 29.6 | 397 | 7.29 | 332.3 | 1.1 | 2.5 |
| star-cluster | baseline | 3 | 16.10 | 33.10 | 46.6 | 224 | 6.80 | 321.7 | 0.6 | 1.3 |
| star-cluster | tip | 3 | 22.60 | 35.40 | 49.1 | 183 | 6.80 | 327.7 | 0.7 | 1.4 |
| kuiper-belt | baseline | 3 | 7.70 | 13.10 | 30.9 | 460 | 8.99 | 355.4 | 1.1 | 6.5 |
| kuiper-belt | tip | 3 | 8.00 | 13.80 | 32.4 | 446 | 8.79 | 369.9 | 1.0 | 8.7 |
| compact-object-zoo | baseline | 3 | 7.70 | 16.00 | 27.9 | 438 | 6.28 | 225.1 | 1.0 | 3.2 |
| compact-object-zoo | tip | 3 | 8.00 | 16.20 | 31.1 | 433 | 6.41 | 229.1 | 1.1 | 6.9 |
| pulsar-system | baseline | 3 | 6.60 | 11.90 | 17.3 | 525 | 6.32 | 151.0 | 1.1 | 14.2 |
| pulsar-system | tip | 3 | 6.40 | 11.60 | 24.6 | 543 | 6.43 | 156.8 | 1.0 | 16.2 |

### (b) Low tier

Judged by the low-tier spread rule (PASS if the tip median is not above the baseline's highest run). Heap rule: tip median at most 1 MB above the baseline median.

| Scene | Baseline mean ms: median (low-high) | Tip mean ms: median (low-high) | Ratio | Frame-time verdict | Heap after GC MB base / tip (diff) | Heap verdict |
|---|---|---|---|---|---|---|
| record kuiper-belt | 5.67 (5.42-6.32) | 5.84 (5.53-7.52) | 1.030 | PASS (tip median <= baseline highest) | 5.70 / 5.90 (+0.20) | PASS |
| record star-cluster | 5.30 (5.08-5.71) | 5.69 (5.41-7.25) | 1.074 | PASS (tip median <= baseline highest) | 5.73 / 5.89 (+0.16) | PASS |
| star-cluster | 11.53 (9.74-13.24) | 12.58 (10.96-12.97) | 1.092 | PASS (tip median <= baseline highest) | 6.34 / 6.47 (+0.13) | PASS |
| kuiper-belt | 5.86 (5.69-7.13) | 6.23 (6.03-6.29) | 1.065 | PASS (tip median <= baseline highest) | 6.11 / 6.28 (+0.17) | PASS |
| compact-object-zoo | 5.83 (5.70-6.57) | 6.51 (6.39-8.19) | 1.118 | PASS (tip median <= baseline highest) | 5.83 / 5.88 (+0.06) | PASS |
| pulsar-system | 4.64 (4.39-4.72) | 4.89 (4.54-5.67) | 1.052 | OVER (tip median 4.89 > baseline highest 4.72) | 6.02 / 6.21 (+0.19) | PASS |

Detail, medians of the runs:

| Scene | Build | Runs | p50 ms | p95 ms | max ms | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|
| record kuiper-belt | baseline | 3 | 5.10 | 8.40 | 14.3 | 720 | 5.70 | 234.3 | 1.4 | 25.3 |
| record kuiper-belt | tip | 3 | 5.20 | 8.80 | 14.8 | 698 | 5.90 | 241.5 | 1.8 | 24.7 |
| record star-cluster | baseline | 3 | 4.80 | 7.90 | 13.5 | 791 | 5.73 | 260.0 | 1.6 | 37.2 |
| record star-cluster | tip | 3 | 5.20 | 8.50 | 13.3 | 753 | 5.89 | 269.9 | 1.8 | 36.1 |
| star-cluster | baseline | 3 | 11.10 | 17.70 | 34.2 | 342 | 6.34 | 380.9 | 1.0 | 5.4 |
| star-cluster | tip | 3 | 11.00 | 22.90 | 37.1 | 327 | 6.47 | 382.7 | 0.8 | 5.2 |
| kuiper-belt | baseline | 3 | 5.20 | 8.70 | 17.6 | 689 | 6.11 | 207.8 | 1.3 | 32.8 |
| kuiper-belt | tip | 3 | 5.70 | 9.20 | 13.3 | 654 | 6.28 | 221.0 | 1.3 | 33.0 |
| compact-object-zoo | baseline | 3 | 5.30 | 9.20 | 17.6 | 697 | 5.83 | 281.3 | 1.7 | 31.6 |
| compact-object-zoo | tip | 3 | 6.10 | 10.20 | 20.8 | 629 | 5.88 | 291.7 | 2.0 | 35.7 |
| pulsar-system | baseline | 3 | 4.80 | 7.70 | 12.0 | 867 | 6.02 | 189.3 | 1.6 | 61.1 |
| pulsar-system | tip | 3 | 4.90 | 8.00 | 12.9 | 828 | 6.21 | 198.6 | 1.6 | 65.5 |

### (c) Throttled desktop, CPU x4

Judged by the full-tier ratio rule (tip mean at most 1.10 times the baseline median; 1.00 where the baseline median is 16.7 ms or more). Heap rule: tip median at most 1 MB above the baseline median.

| Scene | Baseline mean ms: median (low-high) | Tip mean ms: median (low-high) | Ratio | Frame-time verdict | Heap after GC MB base / tip (diff) | Heap verdict |
|---|---|---|---|---|---|---|
| record kuiper-belt | 48.46 (43.33-65.15) | 62.77 (54.45-76.39) | 1.295 | OVER (limit 1.00) | 6.43 / 6.45 (+0.02) | PASS |
| record star-cluster | 72.50 (65.94-75.40) | 83.42 (79.85-83.95) | 1.151 | OVER (limit 1.00) | 6.08 / 6.28 (+0.20) | PASS |
| star-cluster | 63.33 (47.27-76.12) | 52.80 (46.92-72.18) | 0.834 | PASS (limit 1.00) | 5.55 / 5.50 (-0.05) | PASS |
| kuiper-belt | 30.70 (27.97-36.30) | 27.36 (25.08-31.26) | 0.891 | PASS (limit 1.00) | 5.18 / 5.29 (+0.12) | PASS |
| compact-object-zoo | 29.56 (25.61-30.70) | 30.25 (28.18-33.35) | 1.024 | OVER (limit 1.00) | 5.41 / 5.57 (+0.16) | PASS |
| pulsar-system | 16.25 (14.36-17.07) | 20.19 (17.74-21.91) | 1.243 | OVER (limit 1.10) | 5.55 / 5.66 (+0.11) | PASS |

Detail, medians of the runs:

| Scene | Build | Runs | p50 ms | p95 ms | max ms | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|
| record kuiper-belt | baseline | 3 | 47.90 | 66.50 | 80.5 | 87 | 6.43 | 308.9 | 0.3 | 0.1 |
| record kuiper-belt | tip | 3 | 61.70 | 79.50 | 95.5 | 64 | 6.45 | 305.9 | 0.2 | 0.1 |
| record star-cluster | baseline | 3 | 70.90 | 85.80 | 103.7 | 57 | 6.08 | 288.8 | 0.2 | 0.2 |
| record star-cluster | tip | 3 | 80.20 | 104.40 | 110.4 | 49 | 6.28 | 310.8 | 0.2 | 0.0 |
| star-cluster | baseline | 3 | 52.90 | 97.70 | 160.1 | 72 | 5.55 | 391.4 | 0.3 | 0.9 |
| star-cluster | tip | 3 | 49.70 | 78.80 | 142.8 | 82 | 5.50 | 367.3 | 0.3 | 1.1 |
| kuiper-belt | baseline | 3 | 29.10 | 45.80 | 53.3 | 132 | 5.18 | 225.4 | 0.4 | 0.2 |
| kuiper-belt | tip | 3 | 27.40 | 35.40 | 48.7 | 149 | 5.29 | 229.2 | 0.4 | 0.2 |
| compact-object-zoo | baseline | 3 | 27.90 | 44.70 | 51.6 | 141 | 5.41 | 307.8 | 0.4 | 0.2 |
| compact-object-zoo | tip | 3 | 29.30 | 45.70 | 50.8 | 135 | 5.57 | 304.9 | 0.5 | 0.1 |
| pulsar-system | baseline | 3 | 13.60 | 31.30 | 35.1 | 252 | 5.55 | 233.3 | 0.6 | 0.6 |
| pulsar-system | tip | 3 | 17.20 | 34.50 | 45.9 | 201 | 5.66 | 239.3 | 0.6 | 0.5 |

### (d) Low-end laptop

Judged by the low-tier spread rule (PASS if the tip median is not above the baseline's highest run). Heap rule: tip median at most 1 MB above the baseline median.

| Scene | Baseline mean ms: median (low-high) | Tip mean ms: median (low-high) | Ratio | Frame-time verdict | Heap after GC MB base / tip (diff) | Heap verdict |
|---|---|---|---|---|---|---|
| record kuiper-belt | 42.04 (35.30-43.79) | 39.07 (36.05-55.69) | 0.929 | PASS (tip median <= baseline highest) | 4.93 / 5.01 (+0.08) | PASS |
| record star-cluster | 39.25 (34.97-50.34) | 35.07 (34.45-53.92) | 0.893 | PASS (tip median <= baseline highest) | 5.02 / 5.19 (+0.16) | PASS |
| star-cluster | 72.87 (70.65-74.86) | 74.64 (63.50-75.70) | 1.024 | PASS (tip median <= baseline highest) | 5.23 / 5.42 (+0.19) | PASS |
| kuiper-belt | 44.67 (42.44-45.13) | 46.34 (37.33-49.57) | 1.037 | OVER (tip median 46.34 > baseline highest 45.13) | 4.99 / 5.15 (+0.16) | PASS |
| compact-object-zoo | 48.51 (44.57-65.34) | 47.01 (39.90-49.88) | 0.969 | PASS (tip median <= baseline highest) | 5.27 / 5.43 (+0.16) | PASS |
| pulsar-system | 32.51 (30.60-35.98) | 30.85 (26.97-35.87) | 0.949 | PASS (tip median <= baseline highest) | 5.29 / 5.50 (+0.21) | PASS |

Detail, medians of the runs:

| Scene | Build | Runs | p50 ms | p95 ms | max ms | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|
| record kuiper-belt | baseline | 3 | 46.20 | 55.10 | 65.8 | 94 | 4.93 | 236.3 | 0.3 | 0.1 |
| record kuiper-belt | tip | 3 | 44.30 | 53.30 | 68.6 | 101 | 5.01 | 239.6 | 0.3 | 0.1 |
| record star-cluster | baseline | 3 | 40.50 | 56.90 | 79.5 | 104 | 5.02 | 281.2 | 0.3 | 0.2 |
| record star-cluster | tip | 3 | 36.00 | 52.00 | 71.8 | 114 | 5.19 | 281.6 | 0.4 | 0.1 |
| star-cluster | baseline | 3 | 75.00 | 105.40 | 131.9 | 53 | 5.23 | 394.6 | 0.3 | 0.2 |
| star-cluster | tip | 3 | 78.70 | 107.90 | 123.4 | 51 | 5.42 | 400.4 | 0.2 | 0.2 |
| kuiper-belt | baseline | 3 | 45.80 | 65.50 | 69.6 | 91 | 4.99 | 247.0 | 0.3 | 0.2 |
| kuiper-belt | tip | 3 | 48.20 | 65.50 | 78.5 | 87 | 5.15 | 251.8 | 0.3 | 0.1 |
| compact-object-zoo | baseline | 3 | 48.30 | 65.50 | 80.1 | 88 | 5.27 | 317.2 | 0.3 | 0.1 |
| compact-object-zoo | tip | 3 | 48.40 | 62.50 | 75.8 | 87 | 5.43 | 305.2 | 0.4 | 0.1 |
| pulsar-system | baseline | 3 | 31.70 | 48.20 | 89.4 | 128 | 5.29 | 248.8 | 0.4 | 0.2 |
| pulsar-system | tip | 3 | 31.20 | 46.00 | 76.0 | 129 | 5.50 | 242.3 | 0.4 | 0.2 |

### (e) Mid-range phone

Judged by the low-tier spread rule (PASS if the tip median is not above the baseline's highest run). Heap rule: tip median at most 1 MB above the baseline median.

| Scene | Baseline mean ms: median (low-high) | Tip mean ms: median (low-high) | Ratio | Frame-time verdict | Heap after GC MB base / tip (diff) | Heap verdict |
|---|---|---|---|---|---|---|
| record kuiper-belt | 16.48 (15.34-19.17) | 18.52 (17.89-23.51) | 1.124 | PASS (tip median <= baseline highest) | 5.12 / 5.17 (+0.05) | PASS |
| record star-cluster | 19.53 (18.21-23.65) | 24.69 (21.80-24.93) | 1.264 | OVER (tip median 24.69 > baseline highest 23.65) | 5.16 / 5.25 (+0.09) | PASS |
| star-cluster | 21.97 (21.49-24.39) | 24.16 (22.74-35.80) | 1.100 | PASS (tip median <= baseline highest) | 5.00 / 5.12 (+0.12) | PASS |
| kuiper-belt | 20.41 (20.38-20.69) | 20.80 (20.66-32.68) | 1.019 | OVER (tip median 20.80 > baseline highest 20.69) | 5.15 / 5.29 (+0.14) | PASS |
| compact-object-zoo | 22.69 (21.69-29.53) | 26.44 (25.83-30.20) | 1.165 | PASS (tip median <= baseline highest) | 5.42 / 5.58 (+0.16) | PASS |
| pulsar-system | 13.18 (13.16-13.67) | 14.46 (14.01-17.26) | 1.097 | OVER (tip median 14.46 > baseline highest 13.67) | 5.41 / 5.54 (+0.13) | PASS |

Detail, medians of the runs:

| Scene | Build | Runs | p50 ms | p95 ms | max ms | Frames | Heap MB | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|
| record kuiper-belt | baseline | 3 | 15.30 | 33.30 | 42.7 | 244 | 5.12 | 419.0 | 0.4 | 0.1 |
| record kuiper-belt | tip | 3 | 18.20 | 34.70 | 45.6 | 216 | 5.17 | 413.0 | 0.3 | 0.1 |
| record star-cluster | baseline | 3 | 17.90 | 34.20 | 51.0 | 220 | 5.16 | 445.4 | 0.3 | 0.1 |
| record star-cluster | tip | 3 | 24.70 | 34.90 | 47.5 | 163 | 5.25 | 457.8 | 0.3 | 0.1 |
| star-cluster | baseline | 3 | 21.30 | 34.80 | 46.8 | 191 | 5.00 | 445.1 | 0.3 | 0.1 |
| star-cluster | tip | 3 | 23.20 | 34.40 | 51.6 | 175 | 5.12 | 453.8 | 0.3 | 0.1 |
| kuiper-belt | baseline | 3 | 20.70 | 34.40 | 38.0 | 195 | 5.15 | 388.1 | 0.3 | 0.0 |
| kuiper-belt | tip | 3 | 21.20 | 34.50 | 35.5 | 190 | 5.29 | 389.5 | 0.3 | 0.0 |
| compact-object-zoo | baseline | 3 | 22.30 | 34.50 | 50.4 | 183 | 5.42 | 455.2 | 0.2 | 0.0 |
| compact-object-zoo | tip | 3 | 25.70 | 40.80 | 52.2 | 156 | 5.58 | 484.3 | 0.2 | 0.0 |
| pulsar-system | baseline | 3 | 12.30 | 29.20 | 68.1 | 301 | 5.41 | 378.0 | 0.4 | 0.0 |
| pulsar-system | tip | 3 | 13.30 | 31.00 | 62.3 | 280 | 5.54 | 393.3 | 0.4 | 0.0 |

## Limits

- One machine, one shared cloud VM with four vCPUs and software rendering; no
  GPU, no radio, no battery, no real device. The CPU throttle is Chromium's
  emulation only.
- Three runs per cell. The spread is often wider than the difference between the
  builds, especially under CPU throttle (c to e). A PASS or OVER here is the
  budget's rule applied to those three runs, not a proof of a real change.
- The four scenarios share one browser page within a probe call, in a fixed
  order, for both builds.
- Node 22 and Playwright 1.63.0, not the repository's pinned versions.
- Route bytes and CI figures: NOT RUN.
- No real-device profile was run; those stay empty.

## What was not run

Route bytes against `tools/route-budgets.json` (CI relays them); the other
scene groups (measured elsewhere); any recovery of an overrun.

## Proposed next action

Re-run the pairs marked OVER with more runs (for example nine) on a quiet
machine to separate them from noise, then, for those that hold, find what the
richer drawing spends on star-cluster at the full tier, where every tip run is
above every baseline run.
