# The frame cost of the richer drawing on black hole scenes (scene group C)

Measurements only. No source file, threshold or ceiling was changed and no overrun was fixed. The budget judged is the one committed before any measurement in `OFFLINE_AND_LOW_END.md`, section "Performance budget for the richer drawing phase" (decision D-R4-PERF-01); it is applied as written and not reinterpreted. Other scene groups are measured separately.

## What was compared

| Build | Commit | Role |
| --- | --- | --- |
| Baseline | `a32511b52` (v4, the commit before the rocky-world drawing merged) | pre-change value |
| Tip | `d43e11e46` (v4 head when this started, fetched and confirmed) | changed build |

Both ran in separate detached worktrees on the same machine. The probe serves the repository tree itself, so nothing was built.

## Machine and conditions

- Cloud VM, 4 vCPU (Intel Xeon @ 2.30 GHz), 16 GB memory, Linux 6.18.
- Chromium 158.0.8127.88 headless (Playwright 1.63.0), the probe's own flags (`--use-gl=angle`, software rendering on this VM, `--disable-gpu-vsync`, `--disable-frame-rate-limit`).
- Node v22.23.5 (not Node 24).
- One probe at a time; builds interleaved (baseline, tip, baseline, tip) within every run, nothing else heavy running. 60 probe invocations, 19:50 to 20:25 UTC on 2026-12-08.
- The tier is pinned in the full and low settings and in the laptop and phone settings. The throttled desktop setting follows the brief (`--cpu 4` only), so its tier is the probe's default (`auto`): the classifier's for a scenario, which can differ between runs (one source of its wide spread), and the record's own pinned tier (`full`) for a scene record.

## Instrument

The baseline's probe predates the percentile output. Both builds were measured with the tip's `tools/perf-probe.mjs` and `tools/perf-trace.mjs`, copied into the baseline worktree and never committed. In the baseline copy only the port was changed (`const PORT = 8127;`; the tip uses 8126). `tools/scene-capture.mjs` was NOT copied (the tip's version imports a function the baseline lacks); the baseline's own was used. The scene records exist at both commits, so none were copied. No other file of either worktree was touched. Playwright was linked from the machine's global install into each worktree's `node_modules`.

A second, uncommitted copy of the probe printed which black hole modules had been fetched. Both builds loaded `js/blackHole/render.js` and `js/blackHole/appearance.js` before the sample in every scenario and record tested, including `solar-system`, so on this probe the black hole renderer is not loaded lazily by the scene and is not a variable between the scenes. This is stated as observed, not as a statement about the app's lazy-loading design.

## Commands

For each setting, run 1 to 3, in this order (paths relative to each worktree; `S` is the setting's flags):

```
node tools/perf-probe.mjs gw150914 tidal-disruption-event binary-bh ring-gap --seconds 5 --trace S --json OUT   # baseline, then tip
node tools/perf-probe.mjs --scene tests/fixtures/scene-records/black-hole-lab-midnight-1366.json \
  --scene tests/fixtures/scene-records/circumbinary-planet-lab-midnight-1366.json --seconds 5 --trace S --json OUT   # baseline, then tip
```

| Setting | S |
| --- | --- |
| full | `--tier full` |
| low | `--tier low` |
| cpu4 (throttled desktop) | `--cpu 4` |
| laptop (low-end laptop) | `--cpu 6 --tier low --viewport 1366x768` |
| phone (mid-range phone) | `--cpu 6 --tier low --viewport 412x915 --dpr 2.625` |

All four scenario names were accepted by both builds, so none is NOT AT BASELINE and every scene has a baseline ratio. Scenes in the tables: `gw150914`, `tidal-disruption-event`, `binary-bh`, `ring-gap` (scenarios) and `black-hole-lab-midnight-1366`, `circumbinary-planet-lab-midnight-1366` (scene records; the viewport is the record's unless `--viewport` is given). Raw output is kept in `docs/performance/rich-scene-cost-c/<setting>/<build>-<scenarios|records>-run<N>.json` (`base` is the baseline), 60 files.

## How to read the tables

Mean frame time is the probe's mean over the whole 5 s window: median of three runs, with the lowest and highest. p50, p95, max and the frame count are the medians of the three runs, over frames after a 1 s warm-up. Heap is used JavaScript heap after a forced collection, after the sample. Script, raster and GPU are ms of trace time per second of the sample; they are a proxy for energy use and **no energy was measured**.

Verdicts apply the budget literally. Full tier and the throttled desktop (a full-style ratio setting): tip median over baseline median at most 1.10, or 1.00 where the baseline median is 16.7 ms or more. Low tier, laptop and phone (low tier): PASS when the tip median is not above the baseline's highest run. Heap: tip at most 1 MB above baseline. The throttled desktop is not a tier named in the budget table; it was judged by the ratio rule, as the brief reads the budget for runs that are not pinned low. Route bytes were not measured here (NOT RUN; the merge queue relays CI's).

## Measurements

### Full tier (--tier full)

Mean frame time in ms: median of three runs (lowest to highest). Percentiles, frame count, heap after a forced collection and busy time are medians of the three runs; busy time is ms of trace time per second of the sample.

| Scene | Build | Mean median | Lowest | Highest | p50 | p95 | max | Frames | Heap after GC (MB) | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gw150914 | baseline | 5.77 | 5.40 | 6.13 | 3.8 | 12.5 | 25.2 | 743 | 5.2 | 143 | 1 | 45 |
| gw150914 | tip | 6.13 | 5.37 | 6.14 | 4.1 | 13.0 | 28.4 | 705 | 5.3 | 153 | 1 | 48 |
| tidal-disruption-event | baseline | 12.30 | 11.96 | 12.48 | 10.0 | 17.3 | 33.6 | 323 | 5.6 | 125 | 1 | 1 |
| tidal-disruption-event | tip | 12.74 | 11.75 | 13.70 | 10.8 | 26.9 | 33.7 | 314 | 5.7 | 132 | 1 | 2 |
| binary-bh | baseline | 11.24 | 10.53 | 11.49 | 9.5 | 15.4 | 32.1 | 360 | 6.2 | 173 | 1 | 1 |
| binary-bh | tip | 11.33 | 10.56 | 11.35 | 9.6 | 15.0 | 35.2 | 366 | 6.3 | 180 | 1 | 2 |
| ring-gap | baseline | 10.73 | 9.50 | 11.13 | 9.3 | 15.4 | 35.5 | 377 | 9.4 | 446 | 1 | 3 |
| ring-gap | tip | 10.72 | 9.65 | 12.18 | 9.7 | 16.5 | 42.1 | 370 | 9.6 | 458 | 1 | 2 |
| black-hole-lab-midnight-1366 | baseline | 9.89 | 9.22 | 9.89 | 8.7 | 13.2 | 20.1 | 406 | 5.6 | 207 | 1 | 2 |
| black-hole-lab-midnight-1366 | tip | 9.60 | 9.43 | 9.79 | 8.5 | 13.2 | 27.4 | 417 | 5.7 | 206 | 1 | 1 |
| circumbinary-planet-lab-midnight-1366 | baseline | 8.16 | 8.14 | 8.92 | 7.3 | 13.3 | 32.7 | 494 | 7.6 | 207 | 1 | 21 |
| circumbinary-planet-lab-midnight-1366 | tip | 7.85 | 7.78 | 7.91 | 7.1 | 12.0 | 28.0 | 509 | 7.6 | 211 | 1 | 21 |

### Low tier (--tier low)

Mean frame time in ms: median of three runs (lowest to highest). Percentiles, frame count, heap after a forced collection and busy time are medians of the three runs; busy time is ms of trace time per second of the sample.

| Scene | Build | Mean median | Lowest | Highest | p50 | p95 | max | Frames | Heap after GC (MB) | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gw150914 | baseline | 4.36 | 3.76 | 4.70 | 4.0 | 7.9 | 16.3 | 986 | 4.9 | 138 | 2 | 64 |
| gw150914 | tip | 4.90 | 4.30 | 5.20 | 4.3 | 8.8 | 23.7 | 873 | 4.9 | 148 | 2 | 65 |
| tidal-disruption-event | baseline | 6.70 | 6.32 | 6.82 | 6.0 | 10.1 | 18.0 | 603 | 5.2 | 132 | 1 | 23 |
| tidal-disruption-event | tip | 6.87 | 6.72 | 7.46 | 6.5 | 10.3 | 28.6 | 578 | 5.3 | 140 | 1 | 22 |
| binary-bh | baseline | 5.85 | 5.55 | 6.05 | 5.5 | 9.3 | 35.3 | 663 | 5.8 | 237 | 1 | 30 |
| binary-bh | tip | 6.20 | 6.14 | 6.95 | 5.7 | 9.8 | 25.7 | 642 | 6.1 | 240 | 2 | 34 |
| ring-gap | baseline | 6.31 | 6.18 | 7.64 | 5.8 | 9.9 | 22.2 | 649 | 9.4 | 528 | 2 | 23 |
| ring-gap | tip | 7.46 | 6.88 | 7.70 | 6.5 | 10.8 | 26.7 | 559 | 9.0 | 561 | 1 | 18 |
| black-hole-lab-midnight-1366 | baseline | 5.75 | 4.94 | 5.98 | 5.3 | 9.0 | 21.2 | 729 | 5.4 | 229 | 2 | 39 |
| black-hole-lab-midnight-1366 | tip | 5.13 | 4.72 | 6.12 | 4.9 | 7.8 | 23.9 | 793 | 5.4 | 219 | 2 | 44 |
| circumbinary-planet-lab-midnight-1366 | baseline | 4.61 | 3.56 | 4.61 | 4.5 | 7.5 | 21.6 | 873 | 7.2 | 181 | 3 | 85 |
| circumbinary-planet-lab-midnight-1366 | tip | 3.94 | 3.71 | 4.53 | 3.9 | 6.4 | 15.7 | 1024 | 7.3 | 174 | 2 | 75 |

### Throttled desktop (--cpu 4)

Mean frame time in ms: median of three runs (lowest to highest). Percentiles, frame count, heap after a forced collection and busy time are medians of the three runs; busy time is ms of trace time per second of the sample.

| Scene | Build | Mean median | Lowest | Highest | p50 | p95 | max | Frames | Heap after GC (MB) | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gw150914 | baseline | 16.69 | 15.19 | 23.37 | 11.9 | 30.1 | 69.5 | 266 | 4.7 | 219 | 1 | 2 |
| gw150914 | tip | 21.09 | 19.04 | 23.43 | 14.3 | 33.4 | 97.8 | 218 | 4.7 | 223 | 0 | 2 |
| tidal-disruption-event | baseline | 40.79 | 31.93 | 45.43 | 44.7 | 52.9 | 63.1 | 97 | 4.9 | 175 | 0 | 0 |
| tidal-disruption-event | tip | 45.22 | 36.75 | 52.26 | 47.6 | 65.4 | 69.5 | 91 | 5.0 | 177 | 0 | 0 |
| binary-bh | baseline | 32.00 | 25.18 | 42.73 | 33.1 | 46.7 | 65.4 | 125 | 5.2 | 260 | 0 | 0 |
| binary-bh | tip | 35.91 | 29.29 | 38.04 | 37.8 | 51.8 | 65.3 | 111 | 5.2 | 265 | 0 | 0 |
| ring-gap | baseline | 97.90 | 94.14 | 105.97 | 94.5 | 122.2 | 133.7 | 43 | 6.4 | 749 | 0 | 0 |
| ring-gap | tip | 97.57 | 95.82 | 97.83 | 95.5 | 117.7 | 127.5 | 42 | 6.5 | 748 | 0 | 0 |
| black-hole-lab-midnight-1366 | baseline | 70.27 | 67.67 | 71.96 | 71.9 | 87.1 | 90.8 | 57 | 5.5 | 199 | 0 | 0 |
| black-hole-lab-midnight-1366 | tip | 73.32 | 67.77 | 74.92 | 74.5 | 91.4 | 101.6 | 55 | 5.6 | 211 | 0 | 0 |
| circumbinary-planet-lab-midnight-1366 | baseline | 52.16 | 47.64 | 59.54 | 54.3 | 72.9 | 94.0 | 74 | 6.6 | 216 | 0 | 0 |
| circumbinary-planet-lab-midnight-1366 | tip | 47.95 | 47.10 | 50.10 | 48.8 | 68.8 | 75.6 | 86 | 6.7 | 215 | 0 | 0 |

### Low-end laptop (--cpu 6 --tier low --viewport 1366x768)

Mean frame time in ms: median of three runs (lowest to highest). Percentiles, frame count, heap after a forced collection and busy time are medians of the three runs; busy time is ms of trace time per second of the sample.

| Scene | Build | Mean median | Lowest | Highest | p50 | p95 | max | Frames | Heap after GC (MB) | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gw150914 | baseline | 19.43 | 17.37 | 24.19 | 16.8 | 34.0 | 53.1 | 206 | 4.6 | 221 | 0 | 1 |
| gw150914 | tip | 19.13 | 18.67 | 20.33 | 15.5 | 34.5 | 49.8 | 212 | 4.7 | 229 | 0 | 1 |
| tidal-disruption-event | baseline | 56.62 | 46.20 | 68.78 | 55.0 | 83.4 | 110.8 | 73 | 4.8 | 185 | 0 | 0 |
| tidal-disruption-event | tip | 52.49 | 44.66 | 56.37 | 53.6 | 69.6 | 82.9 | 76 | 4.9 | 181 | 0 | 0 |
| binary-bh | baseline | 38.94 | 37.38 | 57.00 | 40.0 | 52.0 | 70.0 | 107 | 5.1 | 273 | 0 | 0 |
| binary-bh | tip | 45.74 | 39.55 | 51.87 | 47.7 | 65.4 | 83.8 | 86 | 5.2 | 281 | 0 | 0 |
| ring-gap | baseline | 142.22 | 137.68 | 144.83 | 142.8 | 172.2 | 173.5 | 29 | 6.1 | 771 | 0 | 0 |
| ring-gap | tip | 142.07 | 140.65 | 155.04 | 149.3 | 173.9 | 183.4 | 29 | 6.2 | 772 | 0 | 0 |
| black-hole-lab-midnight-1366 | baseline | 35.07 | 29.60 | 41.92 | 36.7 | 50.0 | 81.7 | 113 | 4.9 | 256 | 0 | 0 |
| black-hole-lab-midnight-1366 | tip | 34.16 | 32.90 | 38.97 | 33.9 | 52.0 | 67.1 | 116 | 5.0 | 266 | 0 | 0 |
| circumbinary-planet-lab-midnight-1366 | baseline | 29.80 | 29.30 | 36.38 | 31.0 | 51.7 | 67.8 | 130 | 6.3 | 302 | 0 | 0 |
| circumbinary-planet-lab-midnight-1366 | tip | 32.11 | 25.59 | 37.31 | 31.3 | 48.3 | 69.2 | 124 | 6.4 | 300 | 0 | 0 |

### Mid-range phone (--cpu 6 --tier low --viewport 412x915 --dpr 2.625)

Mean frame time in ms: median of three runs (lowest to highest). Percentiles, frame count, heap after a forced collection and busy time are medians of the three runs; busy time is ms of trace time per second of the sample.

| Scene | Build | Mean median | Lowest | Highest | p50 | p95 | max | Frames | Heap after GC (MB) | Script ms/s | Raster ms/s | GPU ms/s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gw150914 | baseline | 9.81 | 8.41 | 10.04 | 8.5 | 15.2 | 32.9 | 421 | 4.7 | 338 | 1 | 0 |
| gw150914 | tip | 9.96 | 7.79 | 10.34 | 9.0 | 15.0 | 31.7 | 404 | 4.9 | 353 | 0 | 0 |
| tidal-disruption-event | baseline | 31.07 | 28.36 | 32.53 | 30.4 | 48.9 | 54.7 | 127 | 4.9 | 226 | 0 | 0 |
| tidal-disruption-event | tip | 29.40 | 29.29 | 32.02 | 29.3 | 47.3 | 51.8 | 136 | 5.0 | 236 | 0 | 0 |
| binary-bh | baseline | 24.82 | 24.02 | 31.74 | 25.9 | 33.6 | 43.7 | 160 | 5.2 | 361 | 0 | 0 |
| binary-bh | tip | 25.76 | 24.63 | 32.61 | 25.6 | 32.0 | 63.7 | 155 | 5.4 | 355 | 0 | 0 |
| ring-gap | baseline | 118.88 | 115.48 | 142.98 | 116.8 | 166.4 | 177.3 | 35 | 6.2 | 873 | 0 | 0 |
| ring-gap | tip | 116.34 | 115.27 | 120.56 | 117.0 | 146.1 | 150.6 | 36 | 6.3 | 877 | 0 | 0 |
| black-hole-lab-midnight-1366 | baseline | 26.80 | 21.44 | 29.17 | 25.7 | 44.2 | 52.6 | 152 | 5.0 | 353 | 0 | 0 |
| black-hole-lab-midnight-1366 | tip | 22.85 | 22.56 | 23.15 | 23.4 | 30.7 | 43.2 | 174 | 5.0 | 338 | 0 | 0 |
| circumbinary-planet-lab-midnight-1366 | baseline | 13.61 | 12.00 | 14.69 | 11.8 | 28.3 | 43.9 | 304 | 6.6 | 471 | 0 | 0 |
| circumbinary-planet-lab-midnight-1366 | tip | 12.23 | 12.09 | 12.93 | 11.5 | 17.4 | 42.7 | 330 | 6.8 | 462 | 0 | 0 |

## Budget verdicts

Seven of 30 frame-time judgements are OVER; all 30 heap judgements pass (largest change +0.31 MB). `ratio` is tip median over baseline median.

| Setting | Scene | Frame-time judgement | Verdict | Heap change (MB) | Heap verdict |
|---|---|---|---|---|---|
| full | gw150914 | ratio 1.063 vs limit 1.10 (ratio 1.063) | PASS | +0.12 | PASS |
| full | tidal-disruption-event | ratio 1.036 vs limit 1.10 (ratio 1.036) | PASS | +0.08 | PASS |
| full | binary-bh | ratio 1.009 vs limit 1.10 (ratio 1.009) | PASS | +0.10 | PASS |
| full | ring-gap | ratio 1.000 vs limit 1.10 (ratio 1.000) | PASS | +0.15 | PASS |
| full | black-hole-lab-midnight-1366 | ratio 0.971 vs limit 1.10 (ratio 0.971) | PASS | +0.12 | PASS |
| full | circumbinary-planet-lab-midnight-1366 | ratio 0.962 vs limit 1.10 (ratio 0.962) | PASS | +0.01 | PASS |
| low | gw150914 | tip median 4.90 vs baseline highest 4.70 (ratio 1.124) | OVER | -0.02 | PASS |
| low | tidal-disruption-event | tip median 6.87 vs baseline highest 6.82 (ratio 1.025) | OVER | +0.10 | PASS |
| low | binary-bh | tip median 6.20 vs baseline highest 6.05 (ratio 1.060) | OVER | +0.31 | PASS |
| low | ring-gap | tip median 7.46 vs baseline highest 7.64 (ratio 1.182) | PASS | -0.39 | PASS |
| low | black-hole-lab-midnight-1366 | tip median 5.13 vs baseline highest 5.98 (ratio 0.892) | PASS | +0.07 | PASS |
| low | circumbinary-planet-lab-midnight-1366 | tip median 3.94 vs baseline highest 4.61 (ratio 0.856) | PASS | +0.11 | PASS |
| cpu4 | gw150914 | ratio 1.264 vs limit 1.10 (ratio 1.264) | OVER | +0.06 | PASS |
| cpu4 | tidal-disruption-event | ratio 1.109 vs limit 1.00 (ratio 1.109) | OVER | +0.06 | PASS |
| cpu4 | binary-bh | ratio 1.122 vs limit 1.00 (ratio 1.122) | OVER | +0.05 | PASS |
| cpu4 | ring-gap | ratio 0.997 vs limit 1.00 (ratio 0.997) | PASS | +0.09 | PASS |
| cpu4 | black-hole-lab-midnight-1366 | ratio 1.043 vs limit 1.00 (ratio 1.043) | OVER | +0.12 | PASS |
| cpu4 | circumbinary-planet-lab-midnight-1366 | ratio 0.919 vs limit 1.00 (ratio 0.919) | PASS | +0.06 | PASS |
| laptop | gw150914 | tip median 19.13 vs baseline highest 24.19 (ratio 0.985) | PASS | +0.07 | PASS |
| laptop | tidal-disruption-event | tip median 52.49 vs baseline highest 68.78 (ratio 0.927) | PASS | +0.13 | PASS |
| laptop | binary-bh | tip median 45.74 vs baseline highest 57.00 (ratio 1.175) | PASS | +0.08 | PASS |
| laptop | ring-gap | tip median 142.07 vs baseline highest 144.83 (ratio 0.999) | PASS | +0.08 | PASS |
| laptop | black-hole-lab-midnight-1366 | tip median 34.16 vs baseline highest 41.92 (ratio 0.974) | PASS | +0.10 | PASS |
| laptop | circumbinary-planet-lab-midnight-1366 | tip median 32.11 vs baseline highest 36.38 (ratio 1.077) | PASS | +0.11 | PASS |
| phone | gw150914 | tip median 9.96 vs baseline highest 10.04 (ratio 1.015) | PASS | +0.16 | PASS |
| phone | tidal-disruption-event | tip median 29.40 vs baseline highest 32.53 (ratio 0.946) | PASS | +0.12 | PASS |
| phone | binary-bh | tip median 25.76 vs baseline highest 31.74 (ratio 1.038) | PASS | +0.12 | PASS |
| phone | ring-gap | tip median 116.34 vs baseline highest 142.98 (ratio 0.979) | PASS | +0.14 | PASS |
| phone | black-hole-lab-midnight-1366 | tip median 22.85 vs baseline highest 29.17 (ratio 0.853) | PASS | +0.03 | PASS |
| phone | circumbinary-planet-lab-midnight-1366 | tip median 12.23 vs baseline highest 14.69 (ratio 0.898) | PASS | +0.16 | PASS |


Reading the OVER rows with the spread (not a reinterpretation of the budget):

- Full tier: every scene passes; the largest ratio is `gw150914` at 1.063.
- Low tier (1366 desktop window, no throttle): `gw150914` (4.90 against 4.70 ms), `tidal-disruption-event` (6.87 against 6.82 ms) and `binary-bh` (6.20 against 6.05 ms) have a tip median above the baseline's highest run. The absolute differences are 0.05 to 0.2 ms, at frame times near 5 to 7 ms.
- Throttled desktop (`--cpu 4`, tier auto): `gw150914`, `tidal-disruption-event`, `binary-bh` and `black-hole-lab-midnight-1366` are over their ratio. The three runs of each build overlap heavily (for example `gw150914` baseline 15.19 to 23.37 ms and tip 19.04 to 23.43 ms), so the single-machine, three-run figure cannot separate a real cost from drift there; the verdict is recorded as the budget gives it.
- Laptop and phone settings: no OVER. The very large frame times (for example `ring-gap` at 142 ms on the laptop profile) are the throttled software-rendered VM, not a device figure.

## Limits

- CPU throttle only; no GPU, no radio, no real device. The VM renders in software, so raster and GPU busy time are near zero and say nothing about a phone's GPU.
- One machine, three runs per cell, one 5 s window each; a shared cloud VM drifts. Interleaving cancels slow drift but not run-to-run noise, which the lowest-highest columns show.
- No energy was measured.
- Tier `auto` in the throttled desktop setting; the realised tier of a scenario is not recorded in the probe's JSON (a scene record runs at its pinned `full`).
- Local Node 22 and this Chromium's numbers are not CI's. No byte ceiling is set from them and route bytes are NOT RUN.
- The tip adds more than the rich drawing (everything merged after `a32511b52`), so a ratio is the cost of the whole interval, not of one change. The probe's `--drawing-style` flag exists only at the tip, so a schematic-against-rich split on the same build is NOT RUN here.
- Scene groups A and B are measured elsewhere.

## Raw data

`docs/performance/rich-scene-cost-c/` holds every `--json` file (five setting folders). Nothing in `tools/` or any threshold file changed.
