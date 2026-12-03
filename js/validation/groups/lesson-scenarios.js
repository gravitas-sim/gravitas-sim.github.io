// ===========================================================================
// Lesson scenarios: the numerical budget of each scene a lesson loads
// ---------------------------------------------------------------------------
// Every scene a lesson builds (the 28 scenarios its `setup` steps name, and the
// stages of the two engine-stage lessons and the Kepler lesson's one) is run
// the way the lesson runs it: the page's own builder, the lesson's seed and
// settings, the declared speed, each frame standing for the bench's 1/60 s
// (the lesson pins it), each frame cut into substeps by the scenario's own
// cap. The relative drift of the energy the model conserves and of the angular
// momentum is held to a budget, and for the three-body, resonance, Lagrange and
// binary-planet scenes the central reading's change when the step is halved and
// the time the halved run first parts from the unhalved one are held too.
//
// The budgets are js/validation/scenarioBudgets.js, written by
// tools/scenario-numerics.mjs from the record it measures
// (tests/fixtures/scenario-numerics/record.json): three times the measured
// value rounded up to 1, 2 or 5 times a power of ten, with a floor at round-off.
// Nothing here changes an engine setting; a budget is never moved after a
// failure, and a failure is a result.
//
// Three things are kept apart (docs/scenario-numerics.md). A scene whose model
// does not conserve energy by design (a halo, a hole that is a fixed potential,
// a source that moves without being pulled) is not given an energy budget: it
// is given its reason, held exactly, because there the drift is the model's
// approximation and not the scheme's. Nothing here reads a pixel.
// ===========================================================================

import { BUDGETS } from '../scenarioBudgets.js';
import { loadEngine, runVariant, relDiff } from '../scenarioRuns.js';
import { SPECS } from '../scenarioSpecs.js';

const GROUP = 'Lesson scenario numerics';

/** An engine event before this many frames makes a scene event-dominated (the tool's rule). */
const EARLY_EVENT_FRAMES = 600;

/** The tracked set a spec names, as runVariant reads it. */
const trackOf = id => {
  const spec = SPECS[id] || {};
  return {
    about: spec.about ?? null,
    bodies: spec.bodies ?? null,
    kinds: spec.kinds ?? null,
  };
};

/** First time a sampled run is further from its twin than `eps` of `size`. */
function partingTime(a, b, size, eps) {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    let worst = 0;
    const A = a[i].xy;
    const B = b[i].xy;
    for (let k = 0; k < Math.min(A.length, B.length); k++)
      worst = Math.max(worst, Math.hypot(A[k][1] - B[k][1], A[k][2] - B[k][2]));
    if (worst > eps * size) return a[i].t - a[0].t;
  }
  return Infinity;
}

/**
 * Run this group's checks.
 *
 * @param {object} ctx - The loaded modules and `add` (physicsChecks.js)
 */
export default async function run({ add }) {
  const E = await loadEngine();
  for (const row of BUDGETS.rows) {
    const v = {
      id: row.id,
      scenario: row.scenario,
      stage: row.stage,
      seed: row.seed,
      settings: row.settings ?? undefined,
      speed: row.speed,
    };
    const track = trackOf(row.id);
    const sampleFrames = row.chaotic ? 10 : 0;
    // A scene given no budget is read for its reason alone, which is known at
    // the start: a minute of play is enough to build it and take one step.
    const frames = row.chaotic
      ? row.frames
      : row.failure === null
        ? row.frames
        : row.failure.startsWith('event:')
          ? EARLY_EVENT_FRAMES
          : 60;
    const base = await runVariant(E, v, {
      scale: 1,
      frames,
      track,
      sampleFrames,
    });
    const run = `${frames} frames at ${row.speed}x, 1/60 s a frame (${base.plan.substeps} steps of ${Number(base.plan.step.toPrecision(4))} each)`;

    if (row.failure === null) {
      add({
        group: GROUP,
        kind: 'integration',
        name: `${row.id}: energy drift over the lesson run`,
        measured: base.peakBefore.energy,
        expected: 0,
        unit: `relative; ${run}`,
        tolerance: row.energy,
        toleranceKind: 'absolute',
        why: `The energy the model conserves, relative to its start (to the sum of its terms where the start is nearly zero), at its largest over ${run}${base.firstEvent ? ', up to the first engine event' : ''}. Measured ${row.measured.energy} when the budget was set; the budget is three times that, rounded up. The schemes in use (symplectic Euler, Velocity Verlet, RK4) have an error that shrinks with the step; a budget that fails means the engine, the scenario or the step changed.`,
      });
      add({
        group: GROUP,
        kind: 'integration',
        name: `${row.id}: angular momentum drift over the lesson run`,
        measured: base.peakBefore.angular,
        expected: 0,
        unit: `relative; ${run}`,
        tolerance: row.angular,
        toleranceKind: 'absolute',
        why: `About the centre of mass, or about the source where the scene is a fixed field. Pair forces that are equal and opposite conserve it to round-off at any step, so the budget sits at the round-off floor (1e-12) unless the measurement was above it. Measured ${row.measured.angular} when the budget was set.`,
      });
    } else {
      add({
        group: GROUP,
        kind: 'approximation',
        name: `${row.id}: ${row.failure.startsWith('event:') ? 'an engine event dominates the run' : 'energy is not conserved by design'}`,
        measured:
          base.failure ??
          (base.firstEvent && base.firstEvent.frame < EARLY_EVENT_FRAMES
            ? `event:${base.firstEvent.kind}`
            : 'none'),
        expected: row.failure,
        unit: 'the model’s stated reason',
        why: `${row.failure.startsWith('event:') ? `The engine's first event in this scene (a ${row.failure.slice(6)}) comes within ${EARLY_EVENT_FRAMES} frames, ten seconds of play, so no stretch of the run is the scheme alone.` : `This scene's model does not conserve the energy its sum counts (${row.failure}: see js/engine/conservation.js modelEnergyFailure), so a drift here is the model's approximation and says nothing about the step.`} It is given no drift budget; the reason is held exactly so that a scene that starts conserving, or stops, is noticed. The drift measured when the record was made is ${row.measured.energy} before the first engine event and ${row.measured.energyWhole} over the whole run.`,
      });
    }

    if (row.chaotic) {
      const half = await runVariant(E, v, {
        scale: 0.5,
        frames,
        track,
        sampleFrames,
      });
      const body = row.central;
      const change = relDiff(base.omega[body], half.omega[body]);
      add({
        group: GROUP,
        kind: 'integration',
        name: `${row.id}: central reading when the step is halved`,
        measured: change,
        expected: 0,
        unit: `relative change in ${body}’s mean angular rate`,
        tolerance: row.half,
        toleranceKind: 'absolute',
        why: `The period a lesson reads off ${body} is 2 pi over its mean angular rate over the run. The run is repeated at half the engine's step (the bench's finer-step control) and the rates compared. Measured ${row.measured.half} when the budget was set; the budget is three times that, rounded up.`,
      });
      const first = base.samples[0].xy;
      const cx = first.reduce((m, p) => m + p[1], 0) / first.length;
      const cy = first.reduce((m, p) => m + p[2], 0) / first.length;
      const size = Math.max(
        ...first.map(p => Math.hypot(p[1] - cx, p[2] - cy))
      );
      const parted = partingTime(base.samples, half.samples, size, 0.01);
      const credited = Number.isFinite(parted) ? parted : base.simTime;
      add({
        group: GROUP,
        kind: 'integration',
        name: `${row.id}: the halved step parts from the step by 1% of the system`,
        measured: Math.max(0, row.diverge.floor - credited),
        expected: 0,
        unit: `simulated seconds short of ${row.diverge.floor}`,
        tolerance: 0,
        toleranceKind: 'absolute',
        why: `A run at half the step is compared with the run at the step, body by body, on the same instants; the time it first parts from it by 1% of the system's size is held to at least ${row.diverge.floor} simulated seconds (a third of the measured ${row.measured.parts === null ? 'run length' : row.measured.parts}; a run that never parts is credited the whole run). The bound is one-sided: parting later is better, so the row reports the shortfall, which is zero when the bound is met.`,
      });
    }
  }
}
