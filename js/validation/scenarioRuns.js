// =============================================================================
// Running a lesson's scene the way a lesson runs it, and measuring the run
// -----------------------------------------------------------------------------
// One module for the two callers that need the same arithmetic: the
// measurement tool (tools/scenario-numerics.mjs, which writes the record and
// the budgets) and the validation group that holds the budgets
// (js/validation/groups/lesson-scenarios.js). Nothing here is shipped to a
// student: js/validation is loaded on demand by the validation page only.
//
// A lesson scene is built from a scenario's row, the lesson's own settings and
// its seed, run at the speed the step declares, with every frame standing for
// the bench's 1/60 s (the lesson pins it; js/timestep.js, D-R4-342-01). Each
// frame is cut into substeps by substepPlan(), exactly as js/render.js
// integrateFrame() does, and every substep is one updatePhysics() call. The
// step the engine really takes is therefore `plan.step`, and it is the step
// that is halved and doubled here, not the frame advance (see the long note in
// js/timestep.js and js/experiments/reliability.js stepPlan for why).
//
// Three things are kept apart in every row, because the write-up must say which
// is which: numerical accuracy (what the scheme does to a system the model says
// is closed), the model's physical approximation (a fixed source, a static
// hole, a halo, orbital decay: energy that is not conserved by design) and the
// drawing (nothing here reads a pixel).
// =============================================================================

/** Frames in a lesson-length run: 120 s of wall clock at 60 frames a second. */
export const RUN_FRAMES = 7200;
/** The longer run the record also reads, to show how the drift grows. */
export const LONG_FRAMES = 36000;
/** Wall-clock seconds of a run, for the checkpoints. */
export const CHECKPOINT_SECONDS = [20, 60, 120, 300, 600];

/** The kinds the central reading is taken over: bodies, not particles. */
const ORBITERS = new Set(['Planet', 'GasGiant']);

/**
 * Load the engine modules a run needs. Dynamic, so a caller that never runs a
 * scene (the validation page's table, a test of the budgets) loads nothing.
 * @returns {Promise<object>} The module namespaces
 */
export async function loadEngine() {
  const [
    physics,
    scenarios,
    build,
    app,
    rng,
    state,
    timestep,
    stage,
    conservation,
  ] = await Promise.all([
    import('../physics.js'),
    import('../scenarios.js'),
    import('../world/build.js'),
    import('../appState.js'),
    import('../rng.js'),
    import('../engine/state.js'),
    import('../timestep.js'),
    import('../lessonStage.js'),
    import('../engine/conservation.js'),
    // The scenario kits the world build reads (world/kits.js): every one, for a headless build.
    import('../world/kits.js').then(k => k.loadAllKits()),
  ]);
  return {
    physics,
    scenarios,
    build,
    app,
    rng,
    state,
    timestep,
    stage,
    conservation,
  };
}

const clone = o => JSON.parse(JSON.stringify(o));
const noop = () => {};

/** Every body the conserved quantities and the readings are taken over. */
export const LISTS = [
  'bh_list',
  'stars',
  'neutron_stars',
  'white_dwarfs',
  'planets',
  'gas_giants',
  'asteroids',
  'comets',
  'galaxies',
];

/** The live bodies of the built world. */
export const bodiesOf = E =>
  LISTS.flatMap(l => E.physics[l] || []).filter(b => b && b.alive !== false);

/**
 * Build one variant's world.
 *
 * A scenario variant goes through the page's own builder under the lesson's
 * seed with the lesson's settings applied after the preset, as
 * applyShareState does (js/world.js pendingSettingsOverride). A stage variant
 * starts from the defaults (the share state 'None') and stands the stage.
 *
 * @param {object} E - From loadEngine()
 * @param {object} v - A variant: {scenario|stage, seed, settings, speed}
 * @returns {Promise<object>} The settings the world was built under
 */
export async function buildVariant(E, v) {
  const { physics, scenarios, build, app, rng, state } = E;
  const settings = clone(app.DEFAULT_SETTINGS);
  const key = v.stage ? 'None' : v.scenario;
  settings.preset_scenario = key;
  scenarios.resetPresetMemory(null);
  const st = { zoom: 1, pan: { x: 0, y: 0 }, paused: true, frame_count: 0 };
  physics.setStateReference(st);
  const seed = rng.normalizeSeed(v.seed ?? key);
  rng.withSeed(seed, () =>
    build.buildWorld({
      settings,
      state: st,
      applyPreset: () =>
        scenarios.applyPreset(settings, app.DEFAULT_SETTINGS, st),
      takePendingSettings: () => (v.settings ? clone(v.settings) : null),
      setScenarioName: app.setScenarioName,
      hideObjectInspector: noop,
      showScenarioInfo: noop,
      updateObjectTypeButton: noop,
      computeAreaSweep: noop,
      isAreaSweepSuppressed: () => true,
      regenerateStarfield: noop,
    })
  );
  state.bumpWorldGeneration();
  physics.resetSimulationTime();
  if (v.stage) {
    await E.stage.loadStageKinds(v.stage);
    rng.withSeed(seed, () => E.stage.applyStage(v.stage, { force: true }));
    physics.updatePhysicsSettings(settings);
  }
  settings.sim_speed = v.speed;
  physics.updatePhysicsSettings({ sim_speed: v.speed });
  physics.resetSimulationTime();
  return settings;
}

/** The substep plan the page takes for a settings row at 1/60 s a frame. */
export function planOf(E, settings, speed) {
  const dtSim = E.timestep.frameAdvance(
    E.timestep.STEP_SECONDS,
    speed,
    E.physics.DT
  );
  return { dtSim, ...E.timestep.substepPlan(dtSim, settings.max_timestep) };
}

const hyp = Math.hypot;

/** Angular momentum of every body about a point. */
function angularAbout(bodies, c) {
  let L = 0;
  for (const b of bodies)
    L += b.mass * ((b.pos.x - c.x) * b.vel.y - (b.pos.y - c.y) * b.vel.x);
  return L;
}

/** Mass-weighted centre of a list of bodies. */
function comOf(list) {
  let M = 0;
  let x = 0;
  let y = 0;
  for (const b of list) {
    M += b.mass;
    x += b.mass * b.pos.x;
    y += b.mass * b.pos.y;
  }
  return M > 0 ? { x: x / M, y: y / M } : { x: 0, y: 0 };
}

/**
 * The conserved quantities now, with the reference each is measured against.
 *
 * `energy` is the energy the model conserves (js/engine/conservation.js
 * `model.energy`: the softened pair potential of each pair where either pulls
 * the other and the pulled one moves, plus the kinetic energy of what moves).
 * `angular` is taken about the centre of mass, as the readout does, except in a
 * fixed field (a one-way source at rest: a star that planets do not pull),
 * where the angular momentum that is conserved is the one about the source.
 * @param {object} E - From loadEngine()
 * @returns {object} energy, scale, angular, angularScale, readout, fixed, failure
 */
export function conserved(E) {
  const q = E.physics.conservedQuantities();
  const bodies = bodiesOf(E);
  const fixed = q.model.oneWay && !q.model.movingSource;
  let ref = null;
  if (fixed && bodies.length) {
    ref = bodies.reduce((m, b) => (b.mass > m.mass ? b : m), bodies[0]).pos;
  }
  let angular = q.angular;
  let angularScale = q.angularScale;
  if (ref) {
    angular = angularAbout(bodies, ref);
    angularScale = 0;
    for (const b of bodies)
      angularScale += Math.abs(
        b.mass * ((b.pos.x - ref.x) * b.vel.y - (b.pos.y - ref.y) * b.vel.x)
      );
  }
  return {
    energy: q.model.energy,
    scale: q.model.scale,
    angular,
    angularScale,
    readoutEnergy: q.energy,
    readoutEnergyScale: q.energyScale,
    readoutAngular: q.angular,
    readoutAngularScale: q.angularScale,
    fixed,
    failure: E.conservation.modelEnergyFailure(q),
    count: q.count,
  };
}

/** A relative drift, against the baseline when well conditioned, else its scale. */
export function driftOf(now, base, scaleBase) {
  const conditioned =
    Number.isFinite(base) &&
    scaleBase > 0 &&
    Math.abs(base) >= 1e-3 * scaleBase;
  const d = Math.abs(now - base);
  return {
    value: conditioned ? d / Math.abs(base) : scaleBase > 0 ? d / scaleBase : d,
    conditioned,
  };
}

/**
 * Run one variant at one step scale and measure it.
 *
 * @param {object} E - From loadEngine()
 * @param {object} v - The variant
 * @param {object} [o] - Options
 * @param {number} [o.scale] - Multiplier on the engine's step: 1, 0.5, 2
 * @param {number} [o.frames] - Frames to run
 * @param {Array<number>} [o.checkpoints] - Wall-clock seconds to record at
 * @param {number} [o.sampleFrames] - Frames between position samples (0: none)
 * @param {object} [o.track] - {about: [names]|null, bodies: [names]}
 * @returns {Promise<object>} The run's record
 */
export async function runVariant(E, v, o = {}) {
  const scale = o.scale ?? 1;
  const frames = o.frames ?? RUN_FRAMES;
  const settings = await buildVariant(E, v);
  const plan = planOf(E, settings, v.speed);
  // Steps per frame at this scale, and their size. A frame count that makes
  // the product whole is required: the caller passes an even number.
  const perFrame = plan.substeps / scale;
  if (!Number.isInteger(perFrame * 2) || frames % 2)
    throw new Error(`${v.id}: step scale ${scale} does not divide the plan`);
  const step = plan.step * scale;
  const all = bodiesOf(E);
  const aboutNames = o.track?.about;
  const aboutBodies = aboutNames
    ? all.filter(b => aboutNames.includes(b.name))
    : null;
  // A single primary is not tracked about itself.
  const only = aboutBodies && aboutBodies.length === 1 ? aboutBodies[0] : null;
  const kinds = o.track?.kinds ? new Set(o.track.kinds) : ORBITERS;
  const names = (
    o.track?.bodies?.length
      ? all.filter(b => o.track.bodies.includes(b.name))
      : all.filter(b => kinds.has(b.kind))
  ).filter(b => b !== only);
  // A displacement applied to one body before the run: the nudge of a pair.
  if (o.nudge) {
    const b = all.find(x => x.name === o.nudge.body) || all[0];
    b.pos.x += o.nudge.dx ?? 0;
    b.pos.y += o.nudge.dy ?? 0;
  }
  const heaviest = all.reduce((m, b) => (b.mass > m.mass ? b : m), all[0]);
  const centreAt = () =>
    aboutBodies && aboutBodies.length
      ? comOf(aboutBodies)
      : heaviest
        ? { x: heaviest.pos.x, y: heaviest.pos.y }
        : { x: 0, y: 0 };
  const phase = names.map(b => {
    const c = centreAt();
    return { body: b, last: Math.atan2(b.pos.y - c.y, b.pos.x - c.x), sum: 0 };
  });
  const base = conserved(E);
  const count0 = bodiesOf(E).length;
  const lists = () =>
    Object.fromEntries(LISTS.map(l => [l, (E.physics[l] || []).length]));
  const listsStart = lists();
  const cps = (o.checkpoints || [])
    .map(s => [s, Math.round(s * 60)])
    .filter(([, f]) => f <= frames);
  const out = {
    plan: { substeps: plan.substeps, step: plan.step, speed: v.speed },
    scale,
    step,
    frames,
    failure: base.failure,
    fixed: base.fixed,
    peak: { energy: 0, angular: 0, readoutEnergy: 0, readoutAngular: 0 },
    // The same peaks over the part of the run before the first engine event (a
    // collision, merger, absorption, collapse or tidal strip): up to an event
    // the drift is the scheme's, after it the books change by design.
    peakBefore: { energy: 0, angular: 0 },
    firstEvent: null,
    lostAt: null,
    checkpoints: {},
    samples: [],
  };
  const sample = () => {
    const q = conserved(E);
    const e = driftOf(q.energy, base.energy, base.scale);
    const l = driftOf(q.angular, base.angular, base.angularScale);
    const re = driftOf(
      q.readoutEnergy,
      base.readoutEnergy,
      base.readoutEnergyScale
    );
    const rl = driftOf(
      q.readoutAngular,
      base.readoutAngular,
      base.readoutAngularScale
    );
    const p = out.peak;
    p.energy = Math.max(p.energy, e.value);
    p.angular = Math.max(p.angular, l.value);
    p.readoutEnergy = Math.max(p.readoutEnergy, re.value);
    p.readoutAngular = Math.max(p.readoutAngular, rl.value);
    out.energyConditioned = e.conditioned;
    out.angularConditioned = l.conditioned;
    if (out.lostAt === null && bodiesOf(E).length < count0) {
      out.lostAt = {
        frame: frameNow,
        simSeconds: E.physics.getSimulationTime() - t0,
      };
    }
    if (out.firstEvent === null && E.state.engineEvents.count > 0) {
      out.firstEvent = {
        frame: frameNow,
        simSeconds: E.physics.getSimulationTime() - t0,
        kind: E.state.engineEvents.last,
      };
    }
    if (out.firstEvent === null) {
      out.peakBefore.energy = Math.max(out.peakBefore.energy, e.value);
      out.peakBefore.angular = Math.max(out.peakBefore.angular, l.value);
    }
    return { e: e.value, l: l.value };
  };
  const every = 10;
  const sampleEvery = o.sampleFrames ?? 0;
  const t0 = E.physics.getSimulationTime();
  let frameNow = 0;
  E.rng.withSeed(E.rng.normalizeSeed(v.seed ?? v.scenario ?? 'stage'), () => {
    for (let f = 1; f <= frames; f++) {
      frameNow = f;
      // A half-integer count per frame (a doubled step on an odd plan) is
      // spread over a pair of frames, so the run still covers the same time.
      const stepsNow = Number.isInteger(perFrame)
        ? perFrame
        : f % 2 === 1
          ? Math.floor(perFrame)
          : Math.ceil(perFrame);
      for (let i = 0; i < stepsNow; i++) {
        E.physics.updatePhysics(step);
        // The swept angle, every step, so a fast orbit cannot alias.
        const c = centreAt();
        for (const ph of phase) {
          const a = Math.atan2(ph.body.pos.y - c.y, ph.body.pos.x - c.x);
          let d = a - ph.last;
          if (d > Math.PI) d -= 2 * Math.PI;
          else if (d < -Math.PI) d += 2 * Math.PI;
          ph.sum += d;
          ph.last = a;
        }
      }
      if (f % every === 0) sample();
      if (sampleEvery && f % sampleEvery === 0) {
        const live = bodiesOf(E);
        out.samples.push({
          t: E.physics.getSimulationTime(),
          xy: live.map(b => [b.id, b.pos.x, b.pos.y]),
          // The shape js/chaos/divergence.js reads.
          bodies: live.map(b => ({
            id: b.id,
            x: b.pos.x,
            y: b.pos.y,
            vx: b.vel.x,
            vy: b.vel.y,
          })),
        });
      }
      for (const [s, cf] of cps) {
        if (cf === f) {
          const q = sample();
          out.checkpoints[s] = {
            energy: out.peak.energy,
            angular: out.peak.angular,
            energyNow: q.e,
            angularNow: q.l,
          };
        }
      }
    }
  });
  const T = E.physics.getSimulationTime() - t0;
  const last = sample();
  out.final = { energy: last.e, angular: last.l };
  out.simTime = T;
  out.bodies = bodiesOf(E).length;
  out.bodiesLost = count0 - out.bodies;
  // What the engine did to the world: its events (collisions, mergers,
  // absorptions, collapses, tidal strips), what each list held before and
  // after, and the fragments left. A run with no event is the scheme alone.
  out.events = {
    count: E.state.engineEvents.count,
    last: E.state.engineEvents.last || null,
    before: listsStart,
    after: lists(),
    debris: (E.physics.debris || []).length,
  };
  out.omega = Object.fromEntries(phase.map(ph => [ph.body.name, ph.sum / T]));
  // The swarm readings the population scenes are read by: the median distance
  // and speed about the centre, and the one-dimensional velocity dispersion.
  const c = centreAt();
  const rest = bodiesOf(E).filter(
    b => b !== heaviest && !(aboutBodies && aboutBodies.includes(b))
  );
  const med = xs => {
    const t = [...xs].sort((p, q) => p - q);
    return t.length ? t[Math.floor(t.length / 2)] : 0;
  };
  const mvx = rest.reduce((m, b) => m + b.vel.x, 0) / (rest.length || 1);
  const mvy = rest.reduce((m, b) => m + b.vel.y, 0) / (rest.length || 1);
  out.population = {
    n: rest.length,
    medianR: med(rest.map(b => hyp(b.pos.x - c.x, b.pos.y - c.y))),
    medianV: med(rest.map(b => hyp(b.vel.x, b.vel.y))),
    sigmaV: Math.sqrt(
      rest.reduce(
        (m, b) => m + (b.vel.x - mvx) ** 2 + (b.vel.y - mvy) ** 2,
        0
      ) /
        (2 * (rest.length || 1))
    ),
  };
  return out;
}

/** Relative difference of two readings. */
export const relDiff = (a, b) =>
  a === b ? 0 : Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300);

/**
 * The divergence of two runs sampled on the same instants: the first sample at
 * which any body is further from its twin than `eps` of the system's size, and
 * the size of the largest separation at the end.
 * @param {Array<object>} a - samples from runVariant (o.sampleFrames)
 * @param {Array<object>} b - the same, from another step
 * @param {number} size - Length the threshold is a fraction of
 * @param {Array<number>} eps - Fractions of `size`
 * @returns {{times: object, final: number}} First time past each, or null
 */
export function divergence(a, b, size, eps) {
  const times = Object.fromEntries(eps.map(e => [e, null]));
  let final = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const A = a[i].xy;
    const B = b[i].xy;
    let worst = 0;
    for (let k = 0; k < Math.min(A.length, B.length); k++)
      worst = Math.max(worst, hyp(A[k][1] - B[k][1], A[k][2] - B[k][2]));
    final = worst;
    for (const e of eps)
      if (times[e] === null && worst > e * size) times[e] = a[i].t;
  }
  return { times, final };
}
