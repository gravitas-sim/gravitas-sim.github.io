# Renderer gate

Should any scene be drawn some other way than on the 2-D canvas? This gate
decides that on measurements whose thresholds are fixed before any candidate
exists. It runs only if an earlier record names a scene that cannot be made
adequate on the canvas.

**Status: NOT RUN.** No record on `v4` names such a need, so there is nothing
to compare, no candidate was built, and no renderer changed. This page records
what was read and why that is enough, so a later need can reopen the gate by
adding a register row without editing this page.

## The trigger

A need is a handoff or register row that names all four of:

1. an existing experience (a scenario and its scene record);
2. the measured frame time at a named profile;
3. the budget that frame time exceeds (the allocation of the richer-drawing
   phase, or the one the tier table committed);
4. what recovery was tried on the canvas.

A row missing any of the four is not a need. A measured overrun that was
recovered, accepted by a maintainer decision, or never shipped is not one
either.

## What was read, at `v4` 9f6278bf8

| Work | Where it is read from | What it says | A need? |
|---|---|---|---|
| Light and phase (448) | D-R4-448-01 to -06 | One light per body, a night side, phases. Frame time: no difference beyond noise on `galilean-resonance`, `earth-moon-system` and `solar-system` at either tier. The only overrun is bytes (ceilings raised to the measured figure, D-R4-448-06). | No |
| Crowd rules (450) | D-R4-450-01 to -07 | Label cap and crowd drawing. Frame times are before-figures taken as pairs to cancel load; no budget is named as exceeded. Overrun is bytes only (D-R4-450-07). | No |
| Rocky worlds (469) | D-R4-469-01 to -07, -CI-01 to -04 | Drawing rows and size rows. No frame-time overrun is recorded. | No |
| 470 | D-R4-470-CI-01 to -04 | Size rows only; there is no row under 470's own number. | No |
| Gas giants and stars (471) | D-R4-471-01 to -08, -CI-01 to -06 | Drawing rows and size rows. No frame-time overrun is recorded. | No |
| Small bodies (472) | D-R4-472-01 to -08, -CI-01 to -04 | Frame time for `kuiper-belt` was measured and reported (D-R4-472-07); no budget exceeded is named. The later solar-system overrun is item O-1 below. | No |
| Black holes (473) | D-R4-473-01 | The to-scale disk is offered as captures and **not switched on**. It takes a frame two to three and a half times as long on a software-rendered cloud container (`black-hole-lab` 34.5 ms against 13 to 17; `binary-bh` 57.1 against 14 to 17), "an overrun to put to the maintainer". The same row says no frame-time allocation for the drawing work is recorded in the repository. | No: it names no profile, no budget, and no recovery; the drawing is not shipped, and the shipped compressed disk is within noise of `v4`. |
| Tier table and cost (485) | D-R4-485-01; D-R4-PERF-R-01 to -08; `docs/performance/rich-scene-cost.md` | See below. | No |

### The overrun table of 485, after recovery

- **O-1** (comet, asteroid and debris drawing on the solar-system scenes, 10.8
  to 26.6 percent slower): recovered by drawing the marks as before at the low
  tier (D-R4-PERF-R-06 to -08, merged #877). After recovery solar-system low
  reads 0.875, the phone scenario 0.899 and the phone record 1.016 against
  the baseline. The laptop record reads 1.263 in the first set (not
  reproduced) and 0.890 in the second, 1.059 pooled over ten rounds, and is
  not claimed inside the rule. `kuiper-belt` at the low tier reads 1.075 to
  1.081 with a cause that is not the marks. These are small, unresolved
  residuals on the canvas path; none is recorded as impossible to recover.
- **O-2** (star cluster at the full tier): not reproduced by a fifteen-round
  confirming run (paired ratio 1.056 where the rule needs 1.12) and accepted
  as an exception up to 1.12 (maintainer decision, 2026-12-09, option B;
  D-R4-PERF-R-05). Accepted is not a need.
- The 30 cells marked OVER by the frame-cost pages re-measured as 0 REAL and
  30 NOISE (D-R4-PERF-R-01), and the device profiles pass 24 of 24
  (D-R4-PERF-R-04).

### Prerequisites

- The continuation checkpoint that authorizes this work (D-R4-374-01) names
  the range 483 to 488 and holds only 483 and 487 onward, so it does not
  forbid this gate; it was met, and 439-E landed as #826.
- Every prompt read has rows on `v4`. No handoff file of the overnight kind is
  in the repository; the register rows and the performance pages above are the
  handoffs.

## Verdict

The trigger is not met: no experience is recorded as unable to be made
adequate on the canvas. The gate is **NOT RUN**. Nothing is built, no
threshold T1 to T7 was set (they are written only when a need exists, before
any candidate), and no renderer, ceiling or workflow changed. Nothing here
cites the 3-D lab, which is a separate page with its own bytes and is not
evidence about the sandbox's frame time, memory or feasibility.

## What would reopen it

A new register row that records, for a scene named in the scene records, the
frame time at a named profile, the budget it exceeds, and the recovery that
was tried on the canvas without success. The canvas stays the renderer until
then. A CPU throttle slows the main thread only, so a comparison with a GPU
path would also need the host's GPU, compositor and memory bandwidth, which
the throttled profiles cannot show (see `OFFLINE_AND_LOW_END.md`).
