# Settling the frame cost of the richer drawing

> **Update, 2026-12-09:** overrun item O-1 was settled by the maintainer as option A and implemented; see [After option A](#after-option-a-the-low-tier-draws-the-small-bodies-as-before-2026-12-09) at the end of this page, and the acceptance statement. The text above it is the page as measured and is not rewritten.

This page settles the frame-cost question for the richer drawing. It reads the three measurement pages ([group A](rich-scene-cost-a.md), [group B](rich-scene-cost-b.md), [group C](rich-scene-cost-c.md)), re-measures every cell they marked OVER with more runs, looks for the cause of what survives, and puts what survives to the maintainer as overrun items with two options each. It changes no source file, threshold or ceiling, implements neither option, and recovers nothing. The budget it judges against was written before any measurement, in [OFFLINE_AND_LOW_END.md](../../OFFLINE_AND_LOW_END.md) ("Performance budget for the richer drawing phase"); it is applied as written. The earlier waste search found nothing to recover (register rows D-R4-RWR-01 to 04), so nothing here depends on a recovery.

## Result in brief

- **The 30 OVER cells of groups A, B and C were re-measured with five interleaved runs per build.** Under the rule fixed for this step (a cell is REAL when the tip's median is over its budget and the tip's lowest run is above the baseline's highest run), **0 of 30 cells are REAL and 30 are NOISE.** Nine cells are over their budget by the median alone, and in none of them do the two builds' ranges separate. The spread of five runs on this machine is 10 to 40 percent of the median, so a single cell cannot show a shift smaller than that.
- **A paired reading says something the range rule cannot.** Across the 30 cells the tip is slower than the baseline by a geometric mean of 1.031 (95 percent interval 1.008 to 1.054), led by the solar-system cells. This is a small, shared shift, not a per-cell overrun, and it is reported as a measurement and not as a verdict.
- **Five of the 30 cells were followed further** (fifteen paired rounds, a rich-against-schematic comparison, and a bisect over the merged feature commits), chosen because the paired reading leaned them hardest. This selection was made after seeing the five-run result and is stated here so it is not mistaken for a pre-planned test. **Four of them, all in the solar-system family, are slower at the tip in 14 or 15 of 15 rounds (sign test p below 0.001), by 10 to 27 percent of the median under the throttle, and the cost first appears at `d5eadda23` (the comet, asteroid and debris drawing, #856), not at the rocky-world drawing (#848).** The fifth, the star cluster at the full tier, is not established: its tip-against-baseline result differs between passes.
- **The cost found is not the rich style.** The tip's schematic style and its low tier draw the #856 small-body marks too (the capture below shows it), so the budget's own fallback (draw a family only at the full tier and only in the rich style) would not take the cost away as the code stands. Two overrun items, O-1 and O-2, go to the maintainer below.
- **Device profiles:** `e2e/deviceProfiles.spec.js`, unchanged, passes 24 of 24, and every one of the 18 workflows is inside its committed time-to-usable and interaction budgets (the largest share of a budget used is 64 percent, the lesson step's interaction time on the throttled desktop, 3,222 of 5,000 ms).
- **Route bytes: indicative only.** Local build: initial download 800.5 KB against a ceiling of 800.6 KB, every route within its ceiling. The merge queue relays CI's exact figures; no ceiling was set or raised here.
- **Acceptance:** every scene and profile is inside the committed budget by the rule above, or carries an overrun item (O-1, O-2). The reading of "inside" and its limits are in [Acceptance statement](#acceptance-statement).

## What was compared

| Build | v4 commit | Role |
| --- | --- | --- |
| Baseline | `a32511b52` | the commit before the rocky-world drawing merged (#848) |
| Tip | `fa3771763` | v4 head when this was measured. `js/`, `css/`, `index.html` and `sw.js` are byte-identical to `d43e11e46`, the tip the three earlier pages measured, and they are unchanged at `3d981c9e9`, the v4 head this page was merged with (the only `js/` difference since is the text data of one investigation) |

Bisect builds, all first-parent merges of v4 (the merge commit, its number): `614298d03` (#848 rocky worlds), `7c07696fb` (#850 gas giants), `ebbb53f88` (#853 stars, white dwarfs and neutron stars), `e62683649` (#854 shared link rebuilds the world), `b59120027` (#855 readings from the sandbox tools), `d5eadda23` (#856 comets, asteroids and debris), `876ceefbb` (#859 the black hole picture) and `d9aa2519a` (#860 the drawing style).

## Machine, instrument and conditions

- Cloud virtual machine, Intel Xeon 2.10 GHz, 4 vCPUs, 15 GB, Linux 6.18. **It is not the machine of the earlier pages and is slower than it**: the same baseline reads for example 37.7 ms on the CPU x4 binary-pair here against 26.9 ms there, and 6.9 ms against 5.4 ms on the low tier. Compare figures within this page and with the earlier pages' ratios, never their milliseconds.
- Node 22.23.5 (not Node 24), Chrome for Testing 158.0.8127.88 headless shell, Playwright 1.63.0 for the probes (the repository pins 1.64.0 for the end-to-end run; its browser lookup was pointed at the installed build through a directory of symlinks). Software raster, no GPU.
- The same instrument measured every build: the tip's `tools/perf-probe.mjs` and `tools/perf-trace.mjs` (as at `fa3771763`; v4 has since corrected which frames the percentiles count, which does not touch the mean frame time every verdict here uses) copied into each older worktree and never committed, with the static-server port changed to 8127 in the copies. The older builds keep their own scene-capture and record tools; both scene records used exist at the baseline and are identical there.
- One probe at a time, nothing else heavy running. Builds were interleaved within each round: in the five-run pass the baseline ran before the tip in every round, in the bisect passes a build's place in the round was fixed in the first pass and rotated in the second and third (see Limits).
- `--cpu` is a CPU throttle in Chromium and the only throttle used. No GPU, no radio, no real device, one machine. No energy was measured: script, raster and GPU busy per second are a proxy for it and nothing more.
- Settings (each `--seconds 5 --trace --json`): full `--tier full`; low `--tier low`; throttled desktop `--cpu 4` (no `--tier`: automatic for a scenario, the record's own pinned tier, `full`, for a scene record); low-end laptop `--cpu 6 --tier low --viewport 1366x768`; mid-range phone `--cpu 6 --tier low --viewport 412x915 --dpr 2.625`. Scene records run at their own 1366 window unless a viewport is given.

## Step 1: the five-run re-measure

**Rule (set for this step).** For each OVER cell: five interleaved runs per build. The budget is the committed one: at the full tier and under the automatic tier (the full and CPU x4 settings) the tip's median mean frame time at most 1.10 times the baseline median, or 1.00 where the baseline median is at or above 16.7 ms (every CPU x4 baseline here is, so the limit is 1.00); at the low tier the tip's median not above the baseline's highest of five. A cell is **REAL** when the tip's median is over that budget **and** the tip's lowest run is above the baseline's highest run. It is **NOISE** when the ranges overlap or the median is within the budget. The 30 cells are the 13 of group A, the 10 of group B and the 7 of group C; the earlier pages' three-run findings are in the fourth column.

Commands, from a worktree (`$S` is the setting's flags):

```bash
node tools/perf-probe.mjs <scenario names> --seconds 5 --trace $S --json OUT        # scenarios of one setting in one call
node tools/perf-probe.mjs --scene tests/fixtures/scene-records/<id>.json \
  --seconds 5 --trace $S --json OUT                                                # scene records
```

Raw files: `docs/performance/rich-scene-cost/five-run/<setting>.<scen|rec>.<base|tip>.r<N>.json`. Every table below is printed by `node docs/performance/rich-scene-cost/analysis/summarise.mjs` from the raw files.

| Group | Setting | Scene | Earlier three-run finding | Baseline median (lowest-highest) | Tip median (lowest-highest) | Ratio | Limit | Over the budget | Ranges separated | Verdict | Heap change MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C | cpu4 | binary-bh | ratio 1.122 against 1.00 | 44.03 (41.39-58.26) | 45.29 (40.34-51.65) | 1.029 | 1.00 of baseline | yes | no | NOISE | +0.24 |
| A | cpu4 | binary-pair | ratio 1.048 against 1.00 | 37.68 (30.93-38.87) | 36.28 (31.77-38.70) | 0.963 | 1.00 of baseline | no | no | NOISE | +0.06 |
| C | cpu4 | black-hole-lab-midnight-1366 | ratio 1.043 against 1.00 | 84.56 (80.69-88.41) | 80.35 (75.18-90.17) | 0.950 | 1.00 of baseline | no | no | NOISE | +0.26 |
| B | cpu4 | compact-object-zoo | ratio 1.024 against 1.00 | 46.14 (43.23-50.81) | 44.31 (42.96-49.37) | 0.960 | 1.00 of baseline | no | no | NOISE | +0.18 |
| A | cpu4 | earth-moon-system | ratio 1.085 against 1.00 | 25.39 (23.73-29.42) | 21.67 (19.26-26.62) | 0.854 | 1.00 of baseline | no | no | NOISE | +0.26 |
| C | cpu4 | gw150914 | ratio 1.264 against 1.10 | 23.07 (19.77-25.52) | 25.43 (18.71-27.25) | 1.102 | 1.00 of baseline | yes | no | NOISE | +0.18 |
| B | cpu4 | kuiper-belt-midnight-1366 | ratio 1.295 against 1.00 | 77.43 (71.74-80.83) | 77.12 (71.96-83.88) | 0.996 | 1.00 of baseline | no | no | NOISE | +0.11 |
| B | cpu4 | pulsar-system | ratio 1.243 against 1.10 | 31.56 (28.49-34.17) | 30.17 (26.24-37.45) | 0.956 | 1.00 of baseline | no | no | NOISE | +0.19 |
| A | cpu4 | solar-system | ratio 1.042 against 1.00 | 38.01 (32.98-40.07) | 40.75 (38.12-44.54) | 1.072 | 1.00 of baseline | yes | no | NOISE | +0.18 |
| A | cpu4 | solar-system-midnight-1366 | ratio 1.032 against 1.00 | 72.99 (69.10-79.15) | 72.77 (71.99-79.48) | 0.997 | 1.00 of baseline | no | no | NOISE | +0.18 |
| B | cpu4 | star-cluster-midnight-1366 | ratio 1.151 against 1.00 | 94.50 (92.35-102.20) | 100.96 (93.04-109.91) | 1.068 | 1.00 of baseline | yes | no | NOISE | +0.23 |
| C | cpu4 | tidal-disruption-event | ratio 1.109 against 1.00 | 55.24 (53.58-60.64) | 55.88 (50.21-60.03) | 1.011 | 1.00 of baseline | yes | no | NOISE | +0.17 |
| A | cpu4 | trappist-1-system | ratio 1.073 against 1.00 | 36.61 (36.00-41.85) | 38.71 (34.11-46.15) | 1.057 | 1.00 of baseline | yes | no | NOISE | +0.18 |
| A | full | binary-pair | ratio 1.102 against 1.10 | 10.83 (9.95-11.84) | 11.61 (10.87-12.57) | 1.071 | 1.10 of baseline | no | no | NOISE | +0.13 |
| B | full | star-cluster | ratio 1.141 against 1.00 | 25.20 (23.10-28.40) | 28.23 (23.44-29.48) | 1.120 | 1.00 of baseline | yes | no | NOISE | +0.13 |
| B | laptop | kuiper-belt | tip 46.34 above baseline highest 45.13 | 69.20 (61.81-74.01) | 68.44 (62.69-77.28) | 0.989 | baseline highest | no | no | NOISE | +0.09 |
| A | laptop | solar-system-midnight-1366 | tip 63.42 above baseline highest 62.58 | 54.50 (51.11-64.04) | 65.81 (61.45-79.71) | 1.207 | baseline highest | yes | no | NOISE | +0.17 |
| A | laptop | trappist-1-system | tip 41.38 above baseline highest 41.20 | 60.80 (49.13-70.10) | 63.12 (55.72-72.08) | 1.038 | baseline highest | no | no | NOISE | +0.08 |
| C | low | binary-bh | tip 6.20 above baseline highest 6.05 | 8.08 (7.59-9.11) | 8.89 (8.01-9.89) | 1.099 | baseline highest | no | no | NOISE | +0.06 |
| A | low | binary-pair | tip 5.74 above baseline highest 5.40 | 6.89 (6.34-7.08) | 6.88 (6.49-7.26) | 0.999 | baseline highest | no | no | NOISE | +0.08 |
| C | low | gw150914 | tip 4.90 above baseline highest 4.70 | 5.06 (4.79-5.41) | 4.88 (4.74-5.31) | 0.964 | baseline highest | no | no | NOISE | +0.23 |
| B | low | pulsar-system | tip 4.89 above baseline highest 4.72 | 6.11 (5.88-6.83) | 6.46 (6.06-6.91) | 1.057 | baseline highest | no | no | NOISE | +0.15 |
| A | low | solar-system | tip 5.19 above baseline highest 5.16 | 6.90 (6.35-7.13) | 6.84 (6.44-7.94) | 0.992 | baseline highest | no | no | NOISE | +0.18 |
| A | low | solar-system-midnight-1366 | tip 4.96 above baseline highest 4.67 | 6.70 (6.07-7.19) | 6.92 (6.38-7.19) | 1.033 | baseline highest | no | no | NOISE | +0.17 |
| C | low | tidal-disruption-event | tip 6.87 above baseline highest 6.82 | 9.03 (8.47-10.46) | 9.32 (8.36-10.73) | 1.032 | baseline highest | no | no | NOISE | +0.19 |
| B | phone | kuiper-belt | tip 20.80 above baseline highest 20.69 | 34.29 (31.94-39.11) | 35.52 (30.74-39.16) | 1.036 | baseline highest | no | no | NOISE | +0.12 |
| B | phone | pulsar-system | tip 14.46 above baseline highest 13.67 | 23.20 (19.05-28.22) | 23.78 (16.95-30.12) | 1.025 | baseline highest | no | no | NOISE | +0.15 |
| A | phone | solar-system | tip 24.58 above baseline highest 23.84 | 34.53 (29.98-38.34) | 38.19 (34.64-39.64) | 1.106 | baseline highest | no | no | NOISE | +0.18 |
| A | phone | solar-system-midnight-1366 | tip 27.69 above baseline highest 25.27 | 36.19 (31.27-37.66) | 41.45 (35.73-43.21) | 1.145 | baseline highest | yes | no | NOISE | +0.18 |
| B | phone | star-cluster-midnight-1366 | tip 24.69 above baseline highest 23.65 | 32.36 (30.13-40.51) | 34.82 (32.52-35.58) | 1.076 | baseline highest | no | no | NOISE | +0.26 |

REAL: 0 of 30. NOISE: 30 of 30.

**REAL list: empty.** No cell passes the rule.

**NOISE list (30).** All 30 rows above. Of these, nine are over their budget by the median alone and are the ones to read with the later steps: CPU x4 binary-bh, gw150914, solar-system, star-cluster record, tidal-disruption-event and trappist-1-system; the full-tier star-cluster; the laptop solar-system record; and the phone solar-system record. The other 21 have a tip median at or under the budget in this pass. Heap after a forced collection passes everywhere (the largest rise is under +0.3 MB against the 1 MB limit).

### The paired reading

The rule above compares ranges. Runs were interleaved, so each round also gives a paired ratio (tip over baseline, same round, so slow drift of the machine cancels). This is a second look at the same five-run data, not a second rule.

| Setting | Scene | Paired ratio (geometric mean of tip over baseline, same round) | Rounds the tip was slower |
| --- | --- | --- | --- |
| laptop | solar-system-midnight-1366 | 1.229 | 5 of 5 |
| phone | solar-system-midnight-1366 | 1.135 | 4 of 5 |
| phone | solar-system | 1.119 | 5 of 5 |
| cpu4 | solar-system | 1.115 | 5 of 5 |
| low | binary-bh | 1.091 | 4 of 5 |
| full | binary-pair | 1.077 | 5 of 5 |
| laptop | trappist-1-system | 1.077 | 3 of 5 |
| full | star-cluster | 1.060 | 5 of 5 |
| cpu4 | trappist-1-system | 1.058 | 4 of 5 |
| cpu4 | star-cluster-midnight-1366 | 1.048 | 3 of 5 |
| cpu4 | gw150914 | 1.045 | 4 of 5 |
| low | solar-system | 1.044 | 2 of 5 |
| low | pulsar-system | 1.032 | 4 of 5 |
| low | tidal-disruption-event | 1.031 | 4 of 5 |
| phone | star-cluster-midnight-1366 | 1.022 | 4 of 5 |
| low | solar-system-midnight-1366 | 1.019 | 3 of 5 |
| cpu4 | solar-system-midnight-1366 | 1.019 | 3 of 5 |
| laptop | kuiper-belt | 1.014 | 3 of 5 |
| low | binary-pair | 1.012 | 2 of 5 |
| phone | kuiper-belt | 1.007 | 3 of 5 |
| cpu4 | kuiper-belt-midnight-1366 | 1.004 | 2 of 5 |
| cpu4 | binary-pair | 1.000 | 1 of 5 |
| phone | pulsar-system | 0.999 | 3 of 5 |
| cpu4 | binary-bh | 0.997 | 3 of 5 |
| low | gw150914 | 0.983 | 2 of 5 |
| cpu4 | tidal-disruption-event | 0.982 | 2 of 5 |
| cpu4 | pulsar-system | 0.975 | 2 of 5 |
| cpu4 | compact-object-zoo | 0.973 | 1 of 5 |
| cpu4 | black-hole-lab-midnight-1366 | 0.964 | 1 of 5 |
| cpu4 | earth-moon-system | 0.857 | 1 of 5 |

| Setting group | Cells | Geometric mean of the cells' paired ratios | 95 percent interval (bootstrap over cells) |
| --- | --- | --- | --- |
| all | 30 | 1.031 | 1.008-1.054 |
| full | 2 | 1.069 | 1.060-1.077 |
| cpu4 | 13 | 1.001 | 0.967-1.032 |
| low | 7 | 1.030 | 1.009-1.054 |
| laptop | 3 | 1.103 | 1.014-1.229 |
| phone | 5 | 1.055 | 1.007-1.105 |

The largest paired ratios are the solar-system cells (laptop record 1.229, phone record 1.135, phone solar-system 1.119, CPU x4 solar-system 1.115), each with the tip slower in 4 or 5 of 5 rounds. Six of the 13 CPU x4 cells sit below 1.0 and one at 1.000, which is what noise around 1.0 looks like; the CPU x4 group as a whole reads 1.001.

## Step 2: following the leaning cells

The five cells with the largest paired ratio and the clearest direction were run further: laptop record, phone record and phone scenario of the solar system, CPU x4 solar-system, and the full-tier star-cluster. This choice was made after seeing the five-run result.

### Fifteen paired rounds

Ten more interleaved rounds for those five cells, added to the first five (`paired-extension/`, rounds 6 to 15). Same rule for "over the budget", plus an exact two-sided sign test on the rounds in which the tip was slower.

| Setting | Scene | Rounds | Baseline median (lowest-highest) | Tip median (lowest-highest) | Ratio | Paired ratio | Rounds the tip was slower | Sign test, two-sided |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cpu4 | solar-system | 15 | 37.64 (32.18-43.50) | 41.69 (36.89-51.12) | 1.108 | 1.150 | 15 of 15 | p < 0.001 |
| full | star-cluster | 15 | 27.71 (23.10-32.63) | 29.48 (23.44-41.69) | 1.064 | 1.084 | 14 of 15 | p < 0.001 |
| laptop | solar-system-midnight-1366 | 15 | 51.67 (44.12-65.04) | 65.41 (61.45-79.71) | 1.266 | 1.254 | 15 of 15 | p < 0.001 |
| phone | solar-system | 15 | 32.87 (29.94-38.34) | 38.08 (33.74-41.00) | 1.158 | 1.125 | 14 of 15 | p < 0.001 |
| phone | solar-system-midnight-1366 | 15 | 35.12 (29.09-39.48) | 39.26 (35.73-43.62) | 1.118 | 1.153 | 14 of 15 | p < 0.001 |

The range rule still does not separate the builds in any of the five (the spread is wider than the shift). The paired evidence is overwhelming for all five: the tip is slower in 14 or 15 of 15 rounds, which a coin would do with probability below 0.001. By the budget as written: the laptop record (tip median 65.41 against the baseline's highest of 65.04), CPU x4 solar-system (ratio 1.108 against 1.00) and the full-tier star-cluster (1.064 against 1.00, baseline at 27.7 ms) are over. The two phone cells are 12 to 16 percent slower by the median, yet inside the low tier's "within the measured spread" rule by 0.2 ms (tip 38.08 against a baseline highest of 38.34, and 39.26 against 39.48).

### Is the rich style the cost? The tip's rich against its schematic style

Five rounds, the tip only, `--drawing-style rich` against `--drawing-style schematic` at the same tier and setting (`style/`). **At the low tier the two styles are the same drawing**: `resolveDrawing` in `js/drawingStyle.js` returns the schematic drawing for the low tier whatever the style is set to, so the laptop and phone rows below compare a build with itself and show the noise of this comparison (paired 0.97 to 1.07).

| Setting | Scene | Rich median (lowest-highest) | Schematic median (lowest-highest) | Ratio | Paired ratio | Rounds rich was slower |
| --- | --- | --- | --- | --- | --- | --- |
| cpu4 | solar-system | 45.61 (39.74-46.85) | 42.19 (41.12-47.08) | 1.081 | 1.008 | 2 of 5 |
| full | star-cluster | 30.33 (27.66-32.58) | 26.84 (24.67-27.40) | 1.130 | 1.136 | 5 of 5 |
| laptop | solar-system-midnight-1366 | 61.23 (54.63-73.75) | 65.38 (59.79-70.09) | 0.937 | 0.972 | 3 of 5 |
| phone | solar-system | 38.37 (33.95-39.15) | 36.47 (33.12-37.83) | 1.052 | 1.039 | 4 of 5 |
| phone | solar-system-midnight-1366 | 40.20 (37.53-43.35) | 37.33 (36.14-40.81) | 1.077 | 1.067 | 5 of 5 |

On the full-tier star-cluster the rich style costs 13 percent more than the schematic one at the same tier (rich above schematic in 5 of 5 rounds, and the ranges separate: rich lowest 27.66 ms against schematic highest 27.40 ms). On the CPU x4 solar-system, whose tier is automatic, the styles do not differ (paired 1.008). So **the rich style is part of the star cluster's full-tier cost and not the explanation of the solar-system cost.**

### Bisect over the merged feature commits

Where does the cost first appear? Each pass timed the affected cell on successive v4 merges and on the baseline, interleaved, eight rounds, and reports the paired ratio to the baseline in the same round.

**Pass A** (`bisect-a/`, build order fixed in each round: baseline first, tip last):

| Cell | Build | Rounds | Median ms (lowest-highest) | Paired ratio to the baseline | Rounds slower than the baseline |
| --- | --- | --- | --- | --- | --- |
| fullsc | base | 8 | 26.09 (21.16-31.93) | 1.000 | - |
| fullsc | m848 | 8 | 27.41 (21.71-29.61) | 1.018 | 4 of 8 |
| fullsc | m850 | 8 | 27.27 (22.16-30.44) | 1.019 | 6 of 8 |
| fullsc | m853 | 8 | 26.21 (22.98-32.22) | 1.031 | 6 of 8 |
| fullsc | m856 | 8 | 25.60 (22.56-31.50) | 1.015 | 4 of 8 |
| fullsc | m859 | 8 | 26.16 (22.11-35.25) | 1.023 | 4 of 8 |
| fullsc | m860 | 8 | 26.09 (21.37-30.76) | 0.998 | 3 of 8 |
| fullsc | tip | 8 | 25.66 (21.88-32.93) | 1.005 | 4 of 8 |
| laptopsm | base | 8 | 47.15 (36.90-52.82) | 1.000 | - |
| laptopsm | m848 | 8 | 45.70 (33.01-50.72) | 0.947 | 2 of 8 |
| laptopsm | m850 | 8 | 44.87 (36.52-55.89) | 1.015 | 4 of 8 |
| laptopsm | m853 | 8 | 50.85 (35.53-56.06) | 1.037 | 5 of 8 |
| laptopsm | m856 | 8 | 60.65 (36.05-69.63) | 1.204 | 7 of 8 |
| laptopsm | m859 | 8 | 59.17 (41.72-72.48) | 1.253 | 8 of 8 |
| laptopsm | m860 | 8 | 59.74 (45.23-67.62) | 1.271 | 8 of 8 |
| laptopsm | tip | 8 | 48.07 (38.16-61.33) | 1.064 | 6 of 8 |
| phoness | base | 8 | 25.44 (19.07-32.72) | 1.000 | - |
| phoness | m848 | 8 | 25.36 (18.71-30.60) | 0.982 | 2 of 8 |
| phoness | m850 | 8 | 25.79 (19.29-32.38) | 1.004 | 4 of 8 |
| phoness | m853 | 8 | 28.36 (19.12-33.15) | 1.046 | 6 of 8 |
| phoness | m856 | 8 | 31.76 (22.49-34.42) | 1.152 | 7 of 8 |
| phoness | m859 | 8 | 32.41 (23.04-36.80) | 1.170 | 8 of 8 |
| phoness | m860 | 8 | 29.85 (23.74-38.24) | 1.159 | 7 of 8 |
| phoness | tip | 8 | 31.62 (24.38-39.48) | 1.231 | 7 of 8 |

Pass A puts the step between `ebbb53f88` (#853) and `d5eadda23` (#856) for the laptop and phone cells (laptop 1.037 then 1.204; phone 1.046 then 1.152) and shows no tip cost at all for the full-tier star-cluster (tip 1.005, slower in 4 of 8). The `d9aa2519a` (#860) and tip builds hold the same drawing code (the only `js/` differences between them are investigation text data), yet read 1.271 and 1.064 on the laptop cell: the build's place in a fixed round order is a source of variance, which is why pass B rotates it.

**Pass B** (`bisect-b/`, order rotated each round, the three merges #854, #855 and #856 separated):

| Cell | Build | Rounds | Median ms (lowest-highest) | Paired ratio to the baseline | Rounds slower than the baseline |
| --- | --- | --- | --- | --- | --- |
| laptopsm | base | 8 | 50.73 (47.03-64.85) | 1.000 | - |
| laptopsm | m853 | 8 | 49.91 (40.91-53.28) | 0.929 | 2 of 8 |
| laptopsm | m854 | 8 | 51.04 (44.09-57.99) | 0.976 | 3 of 8 |
| laptopsm | m855 | 8 | 50.05 (46.67-53.76) | 0.954 | 3 of 8 |
| laptopsm | m856 | 8 | 61.45 (60.27-67.22) | 1.195 | 7 of 8 |
| laptopsm | tip | 8 | 64.07 (55.16-71.48) | 1.220 | 8 of 8 |
| phoness | base | 8 | 27.98 (24.23-30.94) | 1.000 | - |
| phoness | m853 | 8 | 28.73 (25.78-32.78) | 1.048 | 4 of 8 |
| phoness | m854 | 8 | 30.68 (21.78-32.90) | 1.057 | 6 of 8 |
| phoness | m855 | 8 | 28.70 (24.05-33.07) | 1.046 | 5 of 8 |
| phoness | m856 | 8 | 32.98 (29.11-36.80) | 1.191 | 8 of 8 |
| phoness | tip | 8 | 34.76 (28.52-38.22) | 1.244 | 7 of 8 |

**Pass C** (`bisect-c/`, order rotated, two more cells, baseline against #855 and #856):

| Cell | Build | Rounds | Median ms (lowest-highest) | Paired ratio to the baseline | Rounds slower than the baseline |
| --- | --- | --- | --- | --- | --- |
| cpu4ss | base | 8 | 34.78 (30.95-37.45) | 1.000 | - |
| cpu4ss | m855 | 8 | 38.06 (28.78-40.70) | 1.054 | 6 of 8 |
| cpu4ss | m856 | 8 | 38.50 (32.90-42.46) | 1.124 | 8 of 8 |
| phonesm | base | 8 | 32.37 (23.89-35.42) | 1.000 | - |
| phonesm | m855 | 8 | 30.12 (29.37-36.58) | 1.020 | 5 of 8 |
| phonesm | m856 | 8 | 35.86 (34.04-37.88) | 1.149 | 7 of 8 |

**The first merge that crosses the budget is `d5eadda23`, #856 "Draw comets, asteroids and debris so they differ at system scale".** On the laptop cell the build before it (`b59120027`, #855) reads 50.05 ms (46.67 to 53.76) and #856 reads 61.45 ms (60.27 to 67.22): separated, with the paired ratio to the baseline moving from 0.954 to 1.195. The phone scenario (1.046 to 1.191), the phone record (1.020 to 1.149) and the CPU x4 solar-system (1.054 to 1.124, already 1.054 at #855 within the spread) step at the same merge. Nothing before it (the rocky-world drawing #848, the gas giants #850, the stars #853, the shared-world rebuild #854, the sandbox readings #855) shows a step on these cells.

## Causes

- **Solar-system family (O-1): the comet, asteroid and debris drawing added by #856.** That merge adds a per-comet activity computation and tail drawing, reworks the asteroid and debris marks, and adds a `Debris` family to the per-frame family list in `js/bodyDrawSky.js`. The solar-system record holds 16 asteroids and 10 comets. The merge level is as far as the cause was taken: it was not profiled below it, and no line is claimed as the cost.
- **It is not the rich style, and the budget's fallback does not reach it as the code stands.** The low tier cells (laptop, phone) show the cost, and at the low tier the drawing is schematic by `resolveDrawing`. The capture below shows the schematic style at the tip drawing the same comet comas and shard-shaped asteroids as the rich style. The marks #856 added are not conditioned on the style or the tier, so "draw that family only at the full tier and only in the rich style" would be a code change to #856's drawing and not the use of a switch that exists.
- **Star cluster at the full tier (O-2): not isolated.** The rich style costs 13 percent over the schematic style there, so the rich drawing is part of it; but the bisect pass A did not reproduce a tip cost against the baseline for this cell, so how much of the five-run 1.120 and the fifteen-round 1.064 is real is open.
- **Not the cause:** the rocky-world drawing #848, the gas giants #850, the stars and compact objects #853, the shared-link rebuild #854, the sandbox readings #855, the drawing-style resolver and tier table (#860 and later) did not move these cells in the passes above. Labels, conventions and overlays were not separated one by one; the bisect is by merge, and the cells show no step at the merges that carry them.

## Captures

The solar-system record `solar-system-midnight-1366` (full tier, midnight theme, 1366x800, simulated time 10 s, paused; the view the earlier pages used), captured by the repository's `scene-capture` flow at the baseline and at the tip. The schematic capture sets `drawing_style` to `schematic` in the page after the world is built, so the population and tier are the same as in the rich capture. The crop is 300x160 pixels around the inner system, enlarged three times. Full 1366x800 frames sit beside the crops in the same folder.

| Baseline `a32511b52` | Tip, rich | Tip, schematic |
| --- | --- | --- |
| ![The inner solar system at the baseline: asteroids are round brown discs, comets are plain white discs in blue haloes](https://raw.githubusercontent.com/gravitas-sim/gravitas-sim.github.io/4668c7d6bdee3c747b99ec74fd0f4195aa52e181/pr-assets/rich-scene-cost/crop-baseline.png) | ![The same view at the tip in the rich style: asteroids are angular shards, comets carry comas and tail glow](https://raw.githubusercontent.com/gravitas-sim/gravitas-sim.github.io/4668c7d6bdee3c747b99ec74fd0f4195aa52e181/pr-assets/rich-scene-cost/crop-tip-rich.png) | ![The same view at the tip in the schematic style: the same shards and comas as the rich style](https://raw.githubusercontent.com/gravitas-sim/gravitas-sim.github.io/4668c7d6bdee3c747b99ec74fd0f4195aa52e181/pr-assets/rich-scene-cost/crop-tip-schematic.png) |

What changed between the first and the other two is exactly what #856 set out to do: asteroids read as shards and comets show their comas. The second and third are not distinguishable at this size, which is the finding: the schematic style does not remove the new marks. The images are published on the `pr-assets/rich-scene-cost` branch (a parentless commit, `4668c7d6`) and are not in the main tree. No capture was made for the star cluster: the rich-against-schematic split there is a timing result and its cause is not settled.

## Overrun items for the maintainer

Neither option below is implemented. The maintainer chooses.

### O-1: the comet, asteroid and debris drawing on the solar-system scenes

- **Scene and setting:** the solar system (scenario `solar-system`, record `solar-system-midnight-1366`), measured on the low-end laptop profile (record), the mid-range phone profile (scenario and record) and the CPU x4 setting (scenario). Other scenes that hold comets or asteroids were not followed further.
- **Numbers** (fifteen paired rounds, median with lowest to highest; baseline `a32511b52` against the tip; the budget is the committed one):

| Cell | Baseline | Tip | Ratio | Budget | Cost per frame, under the throttle | Rounds slower |
| --- | --- | --- | --- | --- | --- | --- |
| Laptop, record | 51.67 ms (44.12-65.04) | 65.41 ms (61.45-79.71) | 1.266 | low tier, tip median not above the baseline highest (65.04): over | +13.7 ms | 15 of 15 |
| Phone, scenario | 32.87 ms (29.94-38.34) | 38.08 ms (33.74-41.00) | 1.158 | same rule (38.34): inside by 0.26 ms | +5.2 ms | 14 of 15 |
| Phone, record | 35.12 ms (29.09-39.48) | 39.26 ms (35.73-43.62) | 1.118 | same rule (39.48): inside by 0.22 ms | +4.1 ms | 14 of 15 |
| CPU x4, scenario | 37.64 ms (32.18-43.50) | 41.69 ms (36.89-51.12) | 1.108 | 1.00 of baseline (baseline above 16.7 ms): over | +4.1 ms | 15 of 15 |

The cost is in milliseconds under a CPU x4 to x6 throttle on one virtual machine. Unthrottled it would be smaller; that was not measured, and it is not a device figure. Heap is unaffected (+0.2 MB at most).
- **Cause:** merge `d5eadda23` (#856), as above; not the rich style.
- **Captures:** the table above.
- **Option A.** Make #856's small-body marks follow the tier: at the low tier draw the asteroids, comets and debris exactly as they were drawn before the phase (the baseline's marks in the first capture), at the full tier keep them. This is the budget's own fallback applied to the family, with one difference to decide: the fallback is described as "full tier, rich style only", but these marks are not behind the style today, so it is a code change to #856's drawers, and low-tier readers lose the comas and shards. Expected effect: the low-tier cells return to the baseline within the spread; the CPU x4 cell, whose tier is automatic, follows the tier the sampler picks.
- **Option B.** Accept the cost on the solar-system scenes, because #856's purpose (small bodies that differ at system scale) is a teaching gain on every device, with a new budget row for these scenes stating the accepted ratio (1.10 to 1.27 under the throttle, 4 to 14 ms a frame) and its reason. The row would be a maintainer decision and edits the budget, which this page does not.
- **Recommendation: A.** The low tier exists to hold the pre-phase cost (budget: 1.00 within the spread), the shift is consistent and its cause is one merge, and the full tier keeps the new drawing. The cost of A is the visible loss of the new marks at the low tier; if the maintainer values them there, B is the honest choice and A's visible change is the thing to look at in the captures first.

### O-2: the star cluster at the full tier (candidate, cause not isolated)

- **Scene and setting:** scenario `star-cluster`, `--tier full`, 1440x900, no throttle.
- **Numbers:** five runs: baseline 25.20 ms (23.10-28.40), tip 28.23 ms (23.44-29.48), ratio 1.120 against 1.00 (the baseline is above 16.7 ms), ranges overlapping. Fifteen paired rounds: baseline 27.71 ms (23.10-32.63), tip 29.48 ms (23.44-41.69), ratio 1.064, tip slower in 14 of 15 rounds. Bisect pass A, eight rounds in a fixed order: tip against baseline 1.005 (slower in 4 of 8), with every merge between 0.998 and 1.031. The tip's rich style against its schematic style: 30.33 ms against 26.84 ms (1.130, rich slower in 5 of 5, ranges separated).
- **Cost:** about +1.8 ms a frame (fifteen rounds) at a baseline of 27.7 ms on software raster; the rich style over the schematic style at the tip is about +3.5 ms a frame.
- **Cause:** the rich style is part of it. Which body family or merge is not found: no merge in pass A stands out, and the two passes disagree. NOT ESTABLISHED.
- **Option A.** Hold the full-tier crowded scene to 1.00 by limiting the rich detail a crowded scene gets (the crowd's grant of detail already exists in `js/bodyDrawSky.js`) so that the star cluster's rich frame costs what the baseline's did.
- **Option B.** Accept up to about 1.06 to 1.12 on this scene at the full tier, because the full tier is the style's home and the added cost is a few milliseconds on a frame that is already 25 ms on software raster, with a budget row for the star cluster that says so.
- **Recommendation: B, with one confirming run first.** The evidence for a tip cost is inconsistent between passes, a repeat on a quieter machine (nine or more paired rounds with the build order rotated) settles whether there is a cost to budget for, and the cost, if real, falls on the tier meant to carry it. If the repeat reproduces the 1.12, A becomes the better choice.

## Device profiles

`e2e/deviceProfiles.spec.js`, unchanged, on this tree: `GRAVITAS_E2E_PORT=4391 npx playwright test deviceProfiles --project=chromium --trace off`. First run, two workers, judged against the committed budgets in `tools/perf-thresholds.json`: **24 passed** (3.3 minutes). A second run with `GRAVITAS_PROFILE_RECORD` set and one worker recorded the times below (`profiles/device-profiles-measured.json`; 24 passed, 6.0 minutes). The five workflows named for this check are boot, lesson, image, fit and run3d; the author lesson is the sixth workflow in the file.

| Profile | Workflow | Time to usable ms (budget) | Interaction ms (budget) | Verdict |
| --- | --- | --- | --- | --- |
| Throttled desktop | boot | 4858 (13800) | 1403 (11100) | inside |
| Throttled desktop | lesson | 1974 (10300) | 3222 (5000) | inside |
| Throttled desktop | image | 1634 (5300) | 575 (4000) | inside |
| Throttled desktop | fit | 1590 (6800) | 16505 (35800) | inside |
| Throttled desktop | run3d | 245 (4000) | 230 (4000) | inside |
| Throttled desktop | author lesson | 17057 (69400) | 439 (5200) | inside |
| Low-end laptop | boot | 6552 (18500) | 2330 (13500) | inside |
| Low-end laptop | lesson | 3856 (19300) | 2689 (5200) | inside |
| Low-end laptop | image | 3057 (9200) | 858 (4000) | inside |
| Low-end laptop | fit | 3310 (11700) | 13640 (27500) | inside |
| Low-end laptop | run3d | 793 (4000) | 933 (4000) | inside |
| Low-end laptop | author lesson | 33312 (111000) | 789 (4100) | inside |
| Mid-range phone | boot | 23474 (65900) | 1857 (9900) | inside |
| Mid-range phone | lesson | 10111 (45800) | 295 (4000) | inside |
| Mid-range phone | image | 6282 (18900) | 2061 (6800) | inside |
| Mid-range phone | fit | 9453 (28600) | 23422 (57500) | inside |
| Mid-range phone | run3d | 3271 (10300) | 2069 (6300) | inside |
| Mid-range phone | author lesson | 83066 (245400) | 601 (4000) | inside |

The classifier reached a verdict on the heaviest scene in all three profiles (tier low, 20, 6.7 and 6.0 frames a second) and the Observatory with its largest pack open held the memory budget (heap 2.9 to 3.0 MB). The throttle here is Chromium's CPU throttle only, with a heap ceiling and a network shape; no row is a device.

## Starfield probe (report only)

`node tools/starfield-probe.mjs` (1440x900, six seconds a case, nothing changed; `profiles/starfield-probe.json`):

| Scene | Tier | Stars | Repaints a second | Median ms | p95 ms | Max ms | Mean a frame ms |
| --- | --- | --- | --- | --- | --- | --- | --- |
| empty | full | 3370 | 18.5 | 0.20 | 0.50 | 2.40 | 0.03 |
| empty | low | 635 | 19.3 | 0.20 | 0.30 | 2.10 | 0.02 |
| binary-bh | full | 3370 | 26.6 | 0.40 | 0.70 | 2.50 | 0.16 |
| binary-bh | low | 635 | 18.7 | 0.10 | 0.20 | 3.90 | 0.02 |
| gw-merger | full | 3370 | 27.1 | 3.00 | 7.20 | 11.80 | 0.75 |
| gw-merger | low | 635 | 19.0 | 0.20 | 0.40 | 0.80 | 0.02 |
| crowded | full | 3370 | 26.0 | 4.10 | 8.80 | 15.60 | 1.85 |
| crowded | low | 635 | 18.8 | 0.10 | 0.20 | 1.00 | 0.02 |

## Route bytes (indicative only)

Local, Node 22, not CI's figure; no ceiling was set or raised from it. `npm run build` stops at the instructor materials step without the passphrase, which this work does not use, so the last build step (`node build.js`) was run alone; `npm run budget:check`, on the tree of `ada32beda` (before #874 raised the deferred ceiling by 0.1 KB, which this page does not touch), read **initial download 800.5 KB of a 800.6 KB ceiling** (819,740 bytes) and **deferred JavaScript 3444.0 KB of 3444.0 KB** (3,526,656 bytes gzipped); `npm run budget:routes` reported **every route within its ceiling**. The initial download has 0.1 KB of headroom on this build. The merge queue relays CI's exact figures; this page changes no byte.

## Limits

- CPU throttle only, one machine, headless software raster, no GPU, radio or real device. No energy was measured; script, raster and GPU busy time are a proxy and are not reported as energy.
- This machine is not the one the earlier pages used; its frame times are about 1.3 to 1.8 times theirs. Only ratios carry across.
- Run-to-run spread on this machine is up to about 40 percent of the median in a cell, and the same drawing code built at two places in a fixed round order differed by up to 20 percent (`d9aa2519a` against the tip in pass A). The five-run rule cannot see a shift under about that size in one cell; the paired and pooled figures can, and say so, which is why they are shown beside it and not in its place.
- The follow-up on five cells was chosen after the five-run result. Its p-values are for those cells and are not corrected for that choice; the finding that stands on more than the p-value is the bisect, whose step at #856 repeats across four cells and two passes.
- The bisect is by merge. It names the merge that first moves the cell, not the line.
- The 3-D lab is not evidence for the sandbox and was not used.
- Local gzip figures are not CI's; no size ceiling was set from them.

## What was not run

- Route bytes against CI's exact figures: NOT RUN here (the merge queue relays them).
- Cells that earlier pages marked PASS were not re-measured; they keep the earlier pages' verdict.
- A bisect of the CPU x4 star-cluster record, the other CPU x4 cells and the full-tier star-cluster beyond pass A: NOT RUN (no cell other than the solar-system family showed a consistent paired shift).
- Captures for the star cluster: NOT RUN (cause not isolated).
- Real devices, GPU, radio, energy: NOT RUN.
- A repeat of the star cluster with a rotated build order: run on 2026-12-09 (see [O-2 settled](#o-2-settled-the-confirming-run-2026-12-09)); not on a quieter machine than the one above, because none was available.

## Acceptance statement

Every scene and profile is inside the committed budget or carries an overrun item. In terms of this page: the 30 cells the earlier pages marked OVER are 0 REAL and 30 NOISE under the five-run rule, so none is shown to be over its budget by that rule; the five cells that the paired evidence leans on carry overrun items (O-1 for the four solar-system cells, O-2 for the star cluster); the cells the earlier pages marked PASS keep their verdict; the 18 device-profile workflow times are inside their committed budgets; and heap after collection is inside its 1 MB budget on every cell. What "inside" means for a NOISE cell is that the two builds are not separable at five runs on this machine; it does not mean the builds cost the same, and the pooled paired ratio of 1.031 says they probably do not. No source, threshold or ceiling file was changed. **Update, 2026-12-09:** O-1 was settled as option A (maintainer decision) and implemented in the section "After option A" above, which also changes the source and the tier table; no threshold or ceiling was changed. The three families at the low tier are back at the baseline's calls and cost within the spread, and the solar-system low tier and the phone cells are inside their budget; the laptop record is inside in one of two sets and over in the other (pooled 1.059, not claimed inside), the CPU x4 scenario is not separable from the baseline, and the kuiper-belt at the low tier reads about 1.08 for a cause that is not these families and was not isolated. O-2 is unchanged and still open.

## After option A: the low tier draws the small bodies as before (2026-12-09)

The maintainer settled O-1 as its option A (maintainer decision, 2026-12-09; register rows D-R4-PERF-R-06 to D-R4-PERF-R-08). At the low tier asteroids, comets and debris are drawn as they were before #856; at the full tier they are drawn exactly as they are. One override decides: `small_body_marks` in `renderOverrides()` (`js/quality.js`), read through `smallBodyMarks()` by the three drawers in `js/bodyDraw.js` and by the sentences in `js/smallLook.js`. The device's tier decides and the drawing style does not, so the schematic style at the full tier keeps the marks. The tier table in [OFFLINE_AND_LOW_END.md](../../OFFLINE_AND_LOW_END.md) says what the low tier draws for these families and `tests/tierTable.test.js` draws a probe of each at both tiers against it.

### What is the same, and what is not

Checked with the canvas calls every body makes (`tools/draw-trace.mjs` on the scenarios, and a per-family trace of the scene records built the same way, both recording every call, argument and gradient and hashing them by family), on the build before this change (`25f35998`, v4), the build before #856 (`b59120027`) and this change:

- **Full tier: identical call for call.** 624 family rows (33 scenarios, six zooms, both passes) at the automatic style and 624 at the schematic style, and 56 family rows of the solar-system and kuiper-belt records at the record's camera and six zooms: 0 differ from v4. The whole-row hashes of the 211 non-low scenario rows are also equal.
- **Low tier: the three families draw what `b59120027` drew.** On the two records, 42 family rows (Asteroid, Comet, Debris) are identical to `b59120027`. On the scenarios, 78 of 108 rows are identical and 30 differ, all of them Debris in five scenarios (`compact-object-zoo`, `tidal-disruption-event`, `supermassive-bh`, `galactic-collision`, `stellar-graveyard`); in those the debris are not in the same places in the two builds after the trace's 150 physics steps (a debris piece of `stellar-graveyard` is at (-13.40, 177.02) at `b59120027` and (-11.80, 175.46) here, with this change not touching physics), so the drawn numbers differ for that reason. `event-impacts`, whose 11 debris are placed by hand, is identical. v4's own low-tier rows differ from `b59120027` in 21 of 42 record rows, so the comparison can tell the two drawings apart.
- **At the record camera, the low tier makes the baseline's calls.** Solar-system record, canvas calls for one pass over every body: baseline `a32511b52` 316, v4 984, this change 328 (the 12 extra are the planets drawn by the rocky-world change, outside this item). Kuiper-belt record: 2468, 5468 and 2468, with every family identical to the baseline's. The comets' log goes from 27,983 characters in v4 to 2,655 (baseline 2,655).
- **Nothing but the drawing changes.** Bodies, places, velocities, the integrator, the seeded build and every number printed are the same at every tier. Covered by `tests/tierInvariance.test.js` (it builds each scenario and lesson setup at both tiers and compares the bodies, their places and the readout numbers; it covers asteroids and comets among the lists and does not draw, so it holds the build and not the drawing) and by `e2e/crowdedScene.spec.js` (one world drawn for 60 frames at the low, full and ultra tiers on star-cluster, kuiper-belt and solar-system: the same bodies in the same places; the lists now include debris). The numbers printed in the comet rows (distance, flux, activity, length on screen) are the same at both tiers (`tests/smallBodyMarks.test.js`); the one difference in words is the named drawing threshold, 3 px against 6 px.
- **What a student reads.** At the low tier the inspector rows and the canvas description say what is drawn: an asteroid as a plain round dot; debris as one plain dot the size of one fragment (the drawing does not show its mass); a comet with a tail whenever it is warm and its nucleus is at least 3 px in radius on screen, and otherwise a plain dot with no coma or tail. They name no five-edged mark, speck cluster, cube-root radius, short stroke or 6 px rule. English and Spanish are in parity (`tests/smallBodyMarks.test.js`, `e2e/smallLookWords.spec.js`).

### What the change does to the cost of the three families

Drawn in a tight loop on the solar-system record at the low tier and 1366x800 (26 bodies: 16 asteroids, 10 comets), unthrottled, one build per process, three repetitions each, median of seven blocks per repetition then median of the three; `analysis/family-bench.mjs` (calls only) and `analysis/family-bench-raster.mjs` (with a one-pixel read-back after each frame, which makes the software raster of what was drawn count). Raw lines: `follow-tier-v4/family-bench.jsonl`.

| Build | Draw calls, ms a frame (repetitions) | With the raster, ms a frame (repetitions) |
| --- | --- | --- |
| Baseline `a32511b52` | 0.034 (0.024, 0.034, 0.034) | 0.317 (0.317, 0.316, 0.390) |
| v4 `25f35998`, marks at every tier | 0.086 (0.083, 0.086, 0.116) | 0.789 (0.592, 0.799, 0.789) |
| This change | 0.029 (0.022, 0.029, 0.030) | 0.389 (0.316, 0.389, 0.406) |

So the three families cost 2.5 times the baseline's at the low tier in v4 and this change takes them back to the baseline's within the spread of the repetitions (1.23 times on the median of the repetitions with the raster, 0.86 times on the calls; the raster figure is noisy, a repetition at 0.316 equals the baseline's). The per-frame saving is about 0.4 ms unthrottled; the frame-time rows below are noisy on this machine.

### The five-round and three-way measurement

Same method as the five-run step above: baseline `a32511b52` against the tip `8d527f9e` (`js/` identical at every later commit of this branch), the tip's `tools/perf-probe.mjs` and `tools/perf-trace.mjs` copied uncommitted into the baseline worktree with the static-server port changed, `--seconds 5 --trace --json`, one probe at a time and nothing else heavy running, Node 22.23.5, Chrome for Testing headless shell (build 1243) with Playwright 1.64.0, software raster, the same 4-vCPU cloud machine class as above. Builds interleaved within each round and the order alternated by round (the baseline first in odd rounds). Settings: laptop `--cpu 6 --tier low --viewport 1366x768`; phone `--cpu 6 --tier low --viewport 412x915 --dpr 2.625`; CPU x4 `--cpu 4` (tier automatic); low and full `--tier low` and `--tier full` at 1440x900. The rule is the budget's, as in Step 1: at the low tier the tip's median not above the baseline's highest of five; at the full tier and under the automatic tier the tip's median at most 1.10 times the baseline median, or 1.00 where the baseline is at or above 16.7 ms. Raw files: `follow-tier/` for the first set and `follow-tier-v4/` for the second (`<cell>.<scen|rec>.<base|v4|tip>.r<N>.json`, with each probe's text output beside it), tables by `analysis/follow-tier.mjs`.

First set, five rounds, baseline against tip:

| Cell | Runs | Baseline median ms (lowest-highest) | Tip median ms (lowest-highest) | Ratio of medians | Paired per-round ratio | Scene drawing ms, median | Budget | Ranges separated | Verdict | Heap change MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| laptop record (CPU x6, low, 1366x768) | 5 | 32.67 (29.22-38.46) | 41.25 (32.01-44.58) | 1.263 | 1.191, 5 of 5 slower | 6.33 → 7.59 | tip median not above the baseline highest (38.46) | no | OVER | +0.12 |
| phone scenario (CPU x6, low, 412x915, dpr 2.625) | 5 | 22.53 (17.38-22.75) | 20.26 (17.45-22.42) | 0.899 | 0.936, 2 of 5 slower | 5.98 → 5.29 | tip median not above the baseline highest (22.75) | no | inside | +0.16 |
| phone record (CPU x6, low, 412x915, dpr 2.625) | 5 | 23.61 (20.10-31.83) | 23.99 (22.41-25.60) | 1.016 | 1.002, 2 of 5 slower | 5.70 → 6.09 | tip median not above the baseline highest (31.83) | no | inside | +0.11 |
| CPU x4 scenario (tier automatic) | 5 | 29.43 (23.10-30.06) | 30.25 (22.13-31.79) | 1.028 | 0.987, 3 of 5 slower | 4.80 → 4.94 | 1.00 of the baseline median | no | OVER | +0.15 |
| solar-system, low tier, 1440x900 | 5 | 6.17 (5.23-6.34) | 5.40 (5.26-5.85) | 0.875 | 0.932, 1 of 5 slower | 1.11 → 0.98 | tip median not above the baseline highest (6.34) | no | inside | +0.16 |
| kuiper-belt, low tier, 1440x900 | 5 | 7.27 (7.17-7.82) | 7.86 (7.15-8.37) | 1.081 | 1.066, 4 of 5 slower | 0.78 → 0.91 | tip median not above the baseline highest (7.82) | no | OVER | -0.43 |
| solar-system, full tier, 1440x900 | 5 | 8.02 (7.50-10.69) | 9.09 (8.57-11.48) | 1.134 | 1.117, 4 of 5 slower | 1.14 → 1.37 | 1.10 of the baseline median | no | OVER | +0.13 |

Second set, taken after the first, because the machine's own speed moved by 20 to 30 percent inside a set (the baseline alone ran 28.9 to 42.2 ms on the laptop record) and the first set left the laptop record over its budget: the baseline, v4 (`25f35998`, the build before this change, with the marks at every tier) and the tip, five rounds, the order rotating by round, on the cells that were over or unclear and the full tier (v4 against the tip; the baseline's full-tier rows are in the first set).

| Cell | Build | Frame median ms (lowest-highest) | Scene drawing median ms | Ratio of medians to baseline | Paired ratio to baseline | Paired ratio to v4 |
| --- | --- | --- | --- | --- | --- | --- |
| laptop record (CPU x6, low, 1366x768) | baseline a32511b52 | 37.71 (28.90-42.21) | 7.32 | - | - | - |
| laptop record (CPU x6, low, 1366x768) | v4 25f35998 (marks at every tier) | 47.45 (30.15-60.69) | 8.58 | 1.258 | 1.218, 4 of 5 slower | - |
| laptop record (CPU x6, low, 1366x768) | tip | 33.56 (26.89-40.72) | 6.64 | 0.890 | 0.941, 1 of 5 slower | 0.773, 0 of 5 slower |
| kuiper-belt, low tier, 1440x900 | baseline a32511b52 | 7.50 (6.88-8.12) | 0.83 | - | - | - |
| kuiper-belt, low tier, 1440x900 | v4 25f35998 (marks at every tier) | 8.20 (7.38-9.21) | 1.04 | 1.095 | 1.099, 4 of 5 slower | - |
| kuiper-belt, low tier, 1440x900 | tip | 8.06 (6.99-9.89) | 0.90 | 1.075 | 1.096, 4 of 5 slower | 0.997, 2 of 5 slower |
| solar-system, full tier, 1440x900 | v4 25f35998 (marks at every tier) | 9.89 (8.46-11.64) | 1.46 | - | - | - |
| solar-system, full tier, 1440x900 | tip | 10.68 (8.57-10.81) | 1.55 | - | - | 1.000, 3 of 5 slower |

Pooled over both sets (tip against baseline, paired by round):

- laptop record (CPU x6, low, 1366x768): 1.059 over 10 rounds, tip slower in 6 of 10
- kuiper-belt, low tier, 1440x900: 1.081 over 10 rounds, tip slower in 8 of 10

### Reading it

- **Where the low tier is held to the baseline, within the spread:** solar-system at the low tier (0.875, inside), the phone scenario (0.899, inside), the phone record (1.016, inside, and the paired ratio 1.002) and, in the second set, the laptop record (0.890, inside; against v4, 0.773 with the tip faster in 5 of 5 rounds). In v4 the laptop record read 1.258 against the baseline in the same set, 4 of 5 rounds slower.
- **Not shown inside, and said so:** in the first set the laptop record reads 1.263 (the tip's median 41.25 ms against a baseline highest of 38.46; the tip slower in 5 of 5 rounds), which the second set does not reproduce. Pooled over the ten rounds of both sets the paired ratio is 1.059 with the tip slower in 6 of 10. Because the two sets disagree and the machine's speed moved between and within them, this page does not claim the laptop record inside its budget; what it does show is that the three families' own cost is back at the baseline's (the table above), that the low tier's canvas calls at the record camera are the baseline's apart from 12 calls for the planets of other changes, and that against v4 the tip is faster in the second set. The CPU x4 scenario reads 1.028 against the limit 1.00 (3 of 5 rounds slower, paired 0.987, ranges overlapping): not separable from the baseline at five rounds, and its tier is the sampler's, not pinned.
- **Kuiper belt at the low tier reads over, and the cause is not the marks.** 1.081 against the baseline in the first set (the tip's median 7.86 ms against a baseline highest of 7.82, over by 0.04 ms) and 1.075 in the second (8.06 against 8.12, inside); pooled 1.081, the tip slower in 8 of 10 rounds. But the tip against v4 is 0.997 (2 of 5 slower), the families' calls at the record camera are identical to the baseline's (2,468 calls each), and the per-second main-thread buckets (script about 413 to 421 ms, commit about 401 to 415 ms, composite about 1,093 ms a second) are the same for the baseline, v4 and the tip. So whatever separates the kuiper-belt frame by about 0.5 ms is not what the bodies draw and not a family this change touches; it was not isolated and it is not in this item's scope. NOT ESTABLISHED.
- **The full tier did not move:** the tip against v4 on the solar-system scenario at the full tier is a paired ratio of 1.000 (3 of 5 rounds slower; medians 10.68 against 9.89 ms with overlapping ranges, scene drawing 1.55 against 1.46 ms), and the canvas calls are identical call for call. The first set's 1.134 against the baseline at the full tier is the cost of the marks that the full tier keeps by decision.
- **Heap** is unaffected (at most +0.16 MB, and -0.43 MB on the kuiper-belt).

## Files

- `docs/performance/rich-scene-cost/five-run/`, `paired-extension/`, `style/`, `bisect-a/`, `bisect-b/`, `bisect-c/`: the probe's `--json` output unchanged, one file per probe call (a scenario call holds every scenario of that call).
- `docs/performance/rich-scene-cost/profiles/`: the recorded device-profile times and the starfield probe's output.
- `docs/performance/rich-scene-cost/analysis/summarise.mjs` and `original-over.json`: the script that prints every table above, and the 30 earlier OVER cells with the earlier pages' wording.
- `docs/performance/rich-scene-cost/follow-tier/`, `follow-tier-v4/`: the probe output of the "After option A" section; `analysis/follow-tier.mjs` prints its tables and `analysis/family-bench.mjs` and `family-bench-raster.mjs` time the three families in a tight loop (`follow-tier-v4/family-bench.jsonl`).
- In the bisect folders the build names are `base` (`a32511b52`), `m848` (`614298d03`), `m850` (`7c07696fb`), `m853` (`ebbb53f88`), `m854` (`e62683649`), `m855` (`b59120027`), `m856` (`d5eadda23`), `m859` (`876ceefbb`), `m860` (`d9aa2519a`) and `tip` (`fa3771763`). The cell names are `fullsc` (star-cluster, full), `laptopsm` (solar-system record, laptop), `phoness` (solar-system scenario, phone), `cpu4ss` (solar-system scenario, CPU x4) and `phonesm` (solar-system record, phone).

## O-2 settled: the confirming run (2026-12-09)

The star cluster at the full tier was measured again, fifteen paired rounds with the build order rotated round by round, to decide O-2 by the maintainer's rule: the cost **reproduces** if the paired ratio of the tip over the baseline is at or above 1.12 and the tip's lower quartile is above the baseline's upper quartile; otherwise it does not, and option B is taken. **It does not reproduce.** The paired ratio is 1.056 and the tip's lower quartile (19.97 ms) is below the baseline's upper quartile (26.87 ms). Option B is taken, and no drawing code is changed.

### What was run

- Scenario `star-cluster`, `--tier full`, 1440x900, no throttle, five seconds a probe: `node tools/perf-probe.mjs star-cluster --seconds 5 --trace --tier full --json <file>`. The tip is v4 at `25f359989`; the baseline is `a32511b52`. Both ran the tip's `tools/perf-probe.mjs` and `tools/perf-trace.mjs`, copied into the baseline worktree and never committed, with the static-server port changed to 8127 in the copies.
- Fifteen rounds. In each round the baseline, the tip, the tip held to the rich style (`--drawing-style rich`) and the tip held to the schematic style (`--drawing-style schematic`) ran once, one probe at a time. The order rotated: odd rounds ran baseline, tip, rich, schematic; even rounds ran tip, baseline, schematic, rich. The round-by-round table is in `confirm/summary.txt`.
- Machine: a cloud virtual machine, Intel Xeon 2.30 GHz, 4 vCPUs, 15 GB, Linux 6.18, freshly started (13 minutes up at the end), Node 22.23.5, Chrome for Testing 158.0.8127.88 headless shell, Playwright 1.63.0, software raster, no GPU. It is the same class of machine as the one above, not a quieter one: no quieter machine was available. Nothing else ran. The load average read 0.46 before the first probe and 3.4 to 4.4 during the rounds, which is the probe's own browser (main thread, compositor and the software raster each want a core), not another job.
- The same instrument measured both builds. Numbers are the probe's mean frame time over the whole five seconds, in milliseconds, median with the lowest and highest of fifteen. The ratio is the geometric mean of the fifteen per-round ratios; its interval is a 95 percent Student t interval on the log ratios (a bootstrap interval is in `confirm/summary.txt` and agrees).

### What it read

| Comparison | Baseline or other | Tip | Paired ratio (95 percent interval) | Tip slower in |
| --- | --- | --- | --- | --- |
| Tip over baseline | 21.99 (17.67-37.41), quartiles 19.26 and 26.87 | 22.46 (17.68-37.38), quartiles 19.97 and 28.94 | **1.056** (0.910 to 1.224) | 9 of 15 (sign test p 0.61) |
| Tip, rich style, over baseline | 21.99 | 21.32 (18.03-37.97) | 0.987 (0.851 to 1.144) | 7 of 15 |
| Tip, rich style, over tip, schematic style | 17.88 (16.51-23.22) | 21.32 | **1.244** (1.129 to 1.371) | 14 of 15 (p 0.001) |

- **The rule fails on both parts.** 1.056 is under 1.12, and the tip's lower quartile is under the baseline's upper quartile. The interval is wide (0.91 to 1.22): it holds both no cost and the 1.12 of the five-run pass, and this run cannot separate them. It does not show a cost, and it does not show there is none. The rule asks for a reproduction, and there is none.
- **Build order mattered, which is the reason it was rotated.** In the eight rounds that ran the baseline first the tip read 1.007 of the baseline (slower in 3 of 8); in the seven that ran the tip first it read 1.114 (slower in 6 of 7). The earlier fixed-order passes could not tell an order effect from a cost.
- **The same machine and build swing from 17.7 to 37.4 ms between rounds** (the baseline's own range), in steps and not gradually. A single cell on this machine cannot show a shift of under about 20 percent; the paired figures are what can.
- **The rich style costs more than the schematic style there, and that reproduces:** 21.32 against 17.88 ms in the medians (1.19), 1.244 paired, in 14 of 15 rounds. That is about +3.4 ms a frame at the style's home tier. The schematic style also draws no bloom there (0.00 ms a frame against 0.32 to 0.34).
- **Work the trace attributes to the main thread did not move between the baseline and the tip:** script 336 (326 to 358) ms a second at the baseline and 343 (325 to 357) at the tip; commit 562 and 555; compositor and viz busy 1001 and 999. The scene drawing reads 3.48 ms a frame (2.97 to 5.62) at the baseline and 3.80 (2.91 to 5.59) at the tip, ranges overlapping. Heap after collection: 6.60 MB against 6.77 MB (+0.17 MB, inside the budget's 1 MB).

### Decision: option B

**Option B of O-2** (maintainer decision, 2026-12-09, the option that applies when the confirming run does not reproduce 1.12): the star cluster at the full tier is accepted at a ratio of up to 1.12 over the baseline, the highest ratio any pass measured (the five-run pass, ranges overlapping; the fifteen-round pass 1.064; the fixed-order bisect 1.005; this run 1.056, interval 0.91 to 1.22). Reason: the full tier is the rich style's home, and the cost it may carry is a few milliseconds on a frame that is already about 22 to 28 ms on software raster. A scene measured above 1.12 under the same rule would not be covered by this exception and would need its own item. The row is D-R4-PERF-R-05 in `DECISION_REGISTER.md`. The budget rule in `OFFLINE_AND_LOW_END.md` is not weakened: the row records one accepted exception for one cell, and every other scene, tier and profile keeps the rule as written. No drawing, body, position, reading or integrator code was changed, so the schematic style and the low tier are as they were.

### What was not run

- A quieter machine: NOT AVAILABLE; this is the same class of virtual machine as the passes above.
- The star cluster under a CPU throttle, at the low tier, or as a scene record, and any other scene: NOT RUN; O-2 names the full tier at 1440x900 with no throttle.
- A profile or a family-by-family switch-off of the crowd's rich detail: NOT RUN, because option A was not taken.
- Heap, route bytes and the device profiles were not re-measured beyond the heap figure above. No energy was measured; script, raster and GPU busy time are a proxy and nothing more.

### Acceptance statement, updated

Every scene and profile is inside the committed budget or carries an overrun item or an accepted exception. O-1 (the four solar-system cells) was settled as option A and implemented (the section "After option A" above, register row D-R4-PERF-R-06); its measured result is there. O-2 (the star cluster at the full tier) is settled: the confirming run did not reproduce a cost under the maintainer's rule (paired ratio 1.056, interval 0.91 to 1.22; the rule needed 1.12 with separated quartiles), and the cell is an accepted exception up to 1.12 under D-R4-PERF-R-05. The statements above about the 30 re-measured cells are unchanged. No source, threshold or ceiling file was changed.

### Files

`docs/performance/rich-scene-cost/confirm/`: the probe's `--json` output unchanged, one file per probe (`r01-base.json` is round 1, the baseline; the names are `base`, `tip`, `rich` and `schem`), `conditions.log` (the time and load average at the start of each round) and `summary.txt` (the tables above and the round-by-round figures). `analysis/summarise-confirm.mjs` prints `summary.txt` from the JSON.
