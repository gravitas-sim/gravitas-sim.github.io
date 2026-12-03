#!/usr/bin/env node
// =============================================================================
// Numerical behaviour of the lesson scenes, measured
// -----------------------------------------------------------------------------
// For every scene a lesson loads (the 28 scenarios its `setup` steps name and
// the stages of the engine-stage lessons) this runs the unmodified engine the
// way a lesson runs it: the page's own builder under the lesson's seed and
// settings, at the speed the step declares, every frame standing for 1/60 s
// (the lesson's pin, js/timestep.js), each frame cut by substepPlan(). It
// reads, over a lesson-length run of 7200 frames (120 s of wall clock):
//
//   - the relative drift of the energy the model conserves and of the angular
//     momentum, at 20, 60, 120, 300 and 600 s (the last two from a longer run)
//   - the central reading (the mean angular rate of the lesson's body, whose
//     period is 2 pi over it) at the engine's step, at half of it and at twice
//     it, and the relative change each time
//   - for the three-body, resonance, Lagrange and binary-planet scenes, the
//     time at which a run at half the step is further from the run at the step
//     than 0.1%, 1% and 10% of the system's size
//   - three seeds where the seed changes the world (a seeded world is
//     deterministic: two builds under one seed are compared bit for bit)
//
//   node tools/scenario-numerics.mjs                 print the tables
//   node tools/scenario-numerics.mjs --write         write the record and the budgets
//   node tools/scenario-numerics.mjs --only a,b      only those variants
//
// What each reading is, and which scene it is read from, is
// js/validation/scenarioSpecs.js (hand-written, committed before any run). The
// method and the margin rule are in docs/scenario-numerics.md. Nothing here
// changes the engine: a budget is set from the measurement and is never moved
// afterwards.
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { installDomShim } from '../js/validation/domShim.js';
import {
  LONG_FRAMES,
  RUN_FRAMES,
  CHECKPOINT_SECONDS,
  bodiesOf,
  buildVariant,
  divergence,
  loadEngine,
  planOf,
  relDiff,
  runVariant,
} from '../js/validation/scenarioRuns.js';
import { SPECS, STAGE_VARIANTS } from '../js/validation/scenarioSpecs.js';

installDomShim();

export const RECORD_FILE = 'tests/fixtures/scenario-numerics/record.json';
export const BUDGET_FILE = 'js/validation/scenarioBudgets.js';
const ROOT = new URL('../', import.meta.url);

/** The seconds each event a step waits for takes, from tests/lessonStepPins.test.js (WAITS). */
export const WAITS = {
  'keplers-laws:fast-and-slow-in-numbers': 13.6,
  'transit-photometry:your-first-transit': 12.8,
  'transit-photometry:the-shape-of-the-dip': 12.8,
  'orbital-energy:around-a-real-orbit': 13.6,
  'radial-velocity:measure-the-period': 12.8,
  'goldilocks-question:crossing-the-edges': 6.1,
  'hohmann-transfer:watch-the-coast': 0.5,
};

/** The thresholds of the divergence, as fractions of the system's size. */
export const DIVERGENCE_EPS = [1e-3, 1e-2, 1e-1];

/**
 * Every distinct scene the lessons build, from the lesson data.
 * @returns {Promise<Array<object>>} Variants, scenario variants then stages
 */
export async function lessonVariants() {
  const { INVESTIGATIONS } = await import('../js/data/investigations.js');
  const { scenarioId, SCENARIO_PRESETS } = await import('../js/scenarios.js');
  const { DEFAULT_SETTINGS } = await import('../js/appState.js');
  const by = new Map();
  for (const inv of INVESTIGATIONS) {
    inv.steps.forEach((s, i) => {
      if (!s.setup) return;
      let j = i + 1;
      while (j < inv.steps.length && !inv.steps[j].setup && !inv.steps[j].stage)
        j++;
      const id = scenarioId(s.setup.scenario);
      const preset = SCENARIO_PRESETS[id] || {};
      const speed =
        s.time?.speed ??
        s.setup.settings?.sim_speed ??
        preset.sim_speed ??
        DEFAULT_SETTINGS.sim_speed;
      const seed = s.setup.seed ?? s.setup.scenario;
      const settings = s.setup.settings
        ? JSON.parse(JSON.stringify(s.setup.settings))
        : undefined;
      if (settings) delete settings.sim_speed;
      const key = JSON.stringify([id, seed, settings ?? null, speed]);
      const v = by.get(key) ?? {
        scenario: id,
        seed,
        settings:
          settings && Object.keys(settings).length ? settings : undefined,
        speed,
        steps: [],
        stretch: 0,
        waits: [],
      };
      const inForce = inv.steps.slice(i, j);
      v.steps.push(`${inv.id}:${s.sid}`);
      v.stretch = Math.max(v.stretch, j - i);
      for (const x of inForce)
        if (WAITS[`${inv.id}:${x.sid}`])
          v.waits.push([`${inv.id}:${x.sid}`, WAITS[`${inv.id}:${x.sid}`]]);
      by.set(key, v);
    });
  }
  const out = [...by.values()];
  // The variant's id is the scenario id, with the speed and seed where a
  // scenario is built more than once.
  const count = new Map();
  for (const v of out) count.set(v.scenario, (count.get(v.scenario) || 0) + 1);
  for (const v of out)
    v.id =
      count.get(v.scenario) > 1
        ? `${v.scenario}@${v.speed}:${v.seed}${v.settings ? ':' + Object.keys(v.settings).join('+') : ''}`
        : v.scenario;
  // The variant a scenario is budgeted by: the longest stretch of steps, then
  // the highest speed, then the first.
  const best = new Map();
  for (const v of out) {
    const b = best.get(v.scenario);
    if (
      !b ||
      v.stretch > b.stretch ||
      (v.stretch === b.stretch && v.speed > b.speed)
    )
      best.set(v.scenario, v);
  }
  for (const v of out) v.primary = best.get(v.scenario) === v;
  for (const st of STAGE_VARIANTS)
    out.push({
      id: st.id,
      scenario: null,
      stage: st.stage,
      seed: 'stage',
      speed: DEFAULT_SETTINGS.sim_speed,
      steps: [st.lesson],
      stretch: 0,
      waits: [],
      primary: true,
    });
  return out;
}

/**
 * Merge the variants that build the same world: a seed that does not change
 * the world is not a different scene, and two lessons that build one scenario
 * under one row, one speed and one set of settings are one measurement.
 * @param {object} E - From loadEngine()
 * @param {Array<object>} list - From lessonVariants()
 * @returns {Promise<Array<object>>} The measurements to make
 */
export async function mergeVariants(E, list) {
  const out = [];
  const seen = new Map();
  const seedKeyed = new Set();
  for (const v of list) {
    if (v.stage) {
      out.push(v);
      continue;
    }
    const { matters } = await seedMatters(E, v);
    const key = JSON.stringify([
      v.scenario,
      v.settings ?? null,
      v.speed,
      matters ? v.seed : null,
    ]);
    const have = seen.get(key);
    if (have) {
      have.steps.push(...v.steps);
      have.stretch = Math.max(have.stretch, v.stretch);
      have.waits.push(...v.waits);
      have.primary = have.primary || v.primary;
      continue;
    }
    seen.set(key, v);
    if (matters) seedKeyed.add(v);
    out.push(v);
  }
  // Ids again, over the merged set: the scenario, and what tells its variants
  // apart (speed, the lesson's settings with their values, the seed where it
  // changes the world).
  const count = new Map();
  for (const v of out)
    if (v.scenario) count.set(v.scenario, (count.get(v.scenario) || 0) + 1);
  for (const v of out) {
    if (!v.scenario) continue;
    if (count.get(v.scenario) < 2) {
      v.id = v.scenario;
      continue;
    }
    const parts = [`@${v.speed}`];
    if (v.settings)
      parts.push(
        ':' +
          Object.entries(v.settings)
            .map(([k, x]) => `${k}=${x}`)
            .join(',')
      );
    if (seedKeyed.has(v)) parts.push(`:seed=${v.seed}`);
    v.id = v.scenario + parts.join('');
  }
  // One primary per scenario: the longest stretch of steps, then the highest speed.
  const best = new Map();
  for (const v of out) {
    if (!v.scenario) continue;
    const b = best.get(v.scenario);
    if (
      !b ||
      v.stretch > b.stretch ||
      (v.stretch === b.stretch && v.speed > b.speed)
    )
      best.set(v.scenario, v);
  }
  for (const v of out) if (v.scenario) v.primary = best.get(v.scenario) === v;
  return out;
}

const rd = (x, d = 4) => (Number.isFinite(x) ? Number(x.toPrecision(d)) : x);

/** Does the lesson's seed change the world this variant builds? */
async function seedMatters(E, v) {
  const sig = async seed => {
    await buildVariant(E, { ...v, seed });
    return bodiesOf(E)
      .map(b => `${b.name}:${b.pos.x}:${b.pos.y}:${b.vel.x}:${b.vel.y}`)
      .join('|');
  };
  const a = await sig(v.seed);
  const again = await sig(v.seed);
  const other = await sig('alt-seed-1');
  return { deterministic: a === again, matters: a !== other };
}

/** Measure one variant: the runs, the sensitivity, the divergence, the seeds. */
export async function measure(E, v, log = () => {}) {
  const spec = SPECS[v.scenario ?? v.id] || {};
  const track = {
    about: spec.about ?? null,
    bodies: spec.bodies ?? null,
    kinds: spec.kinds ?? null,
  };
  const chaotic = Boolean(spec.chaotic);
  const sampleFrames = chaotic ? 10 : 0;
  const seed = await seedMatters(E, v);
  // The run the lesson declares, where it declares one, else two minutes.
  let frames = RUN_FRAMES;
  if (spec.run?.seconds) frames = spec.run.seconds * 60;
  else if (spec.run) {
    const s0 = await buildVariant(E, v);
    frames = Math.ceil(spec.run.simSeconds / planOf(E, s0, v.speed).dtSim);
    frames += frames % 2;
  }
  const run = (scale, extra = {}) =>
    runVariant(E, v, {
      scale,
      frames,
      track,
      sampleFrames,
      checkpoints: CHECKPOINT_SECONDS.filter(s => s <= 120),
      ...extra,
    });
  const t0 = Date.now();
  const base = await run(1);
  const half = await run(0.5);
  const double = await run(2);
  log(`${v.id}: 3 runs ${Date.now() - t0} ms`);
  // The longer run, for how the drift grows. A swarm of more than twenty
  // bodies costs a quadratic sum a step, so its record stops at two minutes.
  const initial = base.bodies + base.bodiesLost;
  const long = await runVariant(E, v, {
    scale: 1,
    frames: initial > 20 ? RUN_FRAMES : LONG_FRAMES,
    track,
    checkpoints: CHECKPOINT_SECONDS,
  });
  const central =
    spec.central && spec.central in base.omega
      ? spec.central
      : Object.keys(base.omega)[0];
  const sens = {};
  for (const name of Object.keys(base.omega)) {
    sens[name] = {
      omega: base.omega[name],
      halfChange: relDiff(base.omega[name], half.omega[name]),
      doubleChange: relDiff(base.omega[name], double.omega[name]),
    };
  }
  const worstName = Object.keys(sens).reduce(
    (m, k) =>
      !m ||
      Math.max(sens[k].halfChange, sens[k].doubleChange) >
        Math.max(sens[m].halfChange, sens[m].doubleChange)
        ? k
        : m,
    null
  );
  const rec = {
    id: v.id,
    scenario: v.scenario,
    stage: v.stage ?? undefined,
    primary: v.primary,
    lessonSteps: v.steps,
    stretchSteps: v.stretch,
    waits: v.waits,
    seed: v.seed,
    settings: v.settings ?? null,
    speed: v.speed,
    plan: base.plan,
    frames,
    simSeconds: rd(base.simTime, 6),
    declaredRun: spec.run ?? null,
    central,
    chaotic,
    model: {
      failure: base.failure,
      fixedField: base.fixed,
      energyConditioned: base.energyConditioned,
      angularConditioned: base.angularConditioned,
    },
    drift: {
      energy: rd(base.peak.energy),
      angular: rd(base.peak.angular),
      beforeEvent: {
        energy: rd(base.peakBefore.energy),
        angular: rd(base.peakBefore.angular),
      },
      readoutEnergy: rd(base.peak.readoutEnergy),
      readoutAngular: rd(base.peak.readoutAngular),
      atSeconds: Object.fromEntries(
        Object.entries(long.checkpoints).map(([s, c]) => [
          s,
          { energy: rd(c.energy), angular: rd(c.angular) },
        ])
      ),
      half: { energy: rd(half.peak.energy), angular: rd(half.peak.angular) },
      double: {
        energy: rd(double.peak.energy),
        angular: rd(double.peak.angular),
      },
    },
    bodiesLost: base.bodiesLost,
    firstLoss: base.lostAt,
    firstEvent: base.firstEvent,
    events: base.events,
    reading: {
      body: central,
      omega: sens[central] ? rd(sens[central].omega, 8) : null,
      halfChange: sens[central] ? rd(sens[central].halfChange) : null,
      doubleChange: sens[central] ? rd(sens[central].doubleChange) : null,
      worstBody: worstName,
      worstHalfChange: worstName ? rd(sens[worstName].halfChange) : null,
      worstDoubleChange: worstName ? rd(sens[worstName].doubleChange) : null,
      population: base.population,
      populationHalf: half.population,
      populationDouble: double.population,
    },
    deterministic: seed.deterministic,
    seedChangesWorld: seed.matters,
  };
  if (spec.swarm) {
    const k = spec.swarm;
    rec.reading.swarm = {
      measure: k,
      value: rd(base.population[k]),
      halfChange: rd(relDiff(base.population[k], half.population[k])),
      doubleChange: rd(relDiff(base.population[k], double.population[k])),
    };
  }
  if (chaotic) {
    const all = bodiesOf(E);
    void all;
    // System size: the largest distance of a tracked body from the centre at
    // the start, as the base run's first sample saw it.
    const first = base.samples[0].xy;
    const cx = first.reduce((m, p) => m + p[1], 0) / first.length;
    const cy = first.reduce((m, p) => m + p[2], 0) / first.length;
    const size = Math.max(...first.map(p => Math.hypot(p[1] - cx, p[2] - cy)));
    const dh = divergence(base.samples, half.samples, size, DIVERGENCE_EPS);
    const dd = divergence(base.samples, double.samples, size, DIVERGENCE_EPS);
    const period = (2 * Math.PI) / Math.abs(base.omega[central] || 1);
    const per = t => (t === null ? null : rd(t / period));
    rec.divergence = {
      size: rd(size),
      period: rd(period),
      eps: DIVERGENCE_EPS,
      half: {
        times: DIVERGENCE_EPS.map(e => dh.times[e] && rd(dh.times[e])),
        periods: DIVERGENCE_EPS.map(e => per(dh.times[e])),
        finalFraction: rd(dh.final / size),
      },
      double: {
        times: DIVERGENCE_EPS.map(e => dd.times[e] && rd(dd.times[e])),
        periods: DIVERGENCE_EPS.map(e => per(dd.times[e])),
        finalFraction: rd(dd.final / size),
      },
      spread: rd(
        (Math.max(
          base.omega[central],
          half.omega[central],
          double.omega[central]
        ) -
          Math.min(
            base.omega[central],
            half.omega[central],
            double.omega[central]
          )) /
          Math.abs(base.omega[central])
      ),
    };
  }
  if (seed.matters) {
    const seeds = [v.seed, 'alt-seed-1', 'alt-seed-2'];
    rec.seeds = [];
    for (const s of seeds) {
      const r = await runVariant(
        E,
        { ...v, seed: s },
        { scale: 1, frames, track }
      );
      rec.seeds.push({
        seed: s,
        energy: rd(r.peak.energy),
        angular: rd(r.peak.angular),
        omega: r.omega[central] === undefined ? null : rd(r.omega[central], 8),
        bodiesLost: r.bodiesLost,
      });
    }
  }
  return rec;
}

/**
 * The lesson's two guided pairs (js/experiments/chaosPair.js CONFIGURATIONS) at
 * the step, at half of it, at twice it and under Velocity Verlet: the e-folding
 * time and growth of the three-body pair, and the separation of the two-body
 * control after four orbits. The quoted figures are the lesson's
 * (js/data/investigations/butterfly-effect.js): tau 8.3 s, a window of 7 to 9 s
 * for full credit, the answer 95 s within 12 s, the validate warning outside 3
 * to 14 s, and the control's example separation.
 * @param {object} E - From loadEngine()
 * @returns {Promise<object>} The runs and what they gave
 */
export async function guidedPairs(E) {
  const chaos = await import('../js/chaos/divergence.js');
  // Kilometres per length unit, as the bench converts a nudge (applyPerturbation).
  const KM = 1.495978707e6;
  const nudge = (body, km) => ({ body, dx: km / KM });
  const configs = {
    triple: {
      v: {
        scenario: 'three-body-sensitivity-lab',
        seed: 'chaos-lab',
        speed: 1,
      },
      body: 'Alpha',
      seconds: 40,
      every: 6,
    },
    binary: {
      v: { scenario: 'binary-pair', seed: 'chaos-binary', speed: 20 },
      body: 'Star A',
      // Four orbits of the pair: period 2 pi sqrt(a^3 / G(M1 + M2)).
      seconds: 4 * 2 * Math.PI * Math.sqrt(400 ** 3 / (1 * 4000)),
      every: 30,
    },
  };
  const out = {};
  for (const [name, c] of Object.entries(configs)) {
    out[name] = {};
    const runs = [
      ['step', 1, undefined],
      ['half', 0.5, undefined],
      ['double', 2, undefined],
      ['verlet', 1, { integrator: 'Velocity Verlet' }],
    ];
    for (const [label, scale, settings] of runs) {
      const v = { ...c.v, id: name, settings };
      const s0 = await buildVariant(E, v);
      const plan = planOf(E, s0, v.speed);
      let frames = Math.ceil(c.seconds / plan.dtSim);
      frames += frames % 2;
      const pair = async dx => {
        const r = await runVariant(E, v, {
          scale,
          frames,
          sampleFrames: c.every,
          nudge: dx ? nudge(c.body, 1500) : undefined,
          track: { about: null },
        });
        return r;
      };
      const a = await pair(false);
      const b = await pair(true);
      const { series } = chaos.separationSeries(a.samples, b.samples);
      const verdict = chaos.analyzeDivergence(series);
      out[name][label] = {
        step: rd(a.step, 5),
        simSeconds: rd(a.simTime, 5),
        behavior: verdict.behavior,
        tau:
          verdict.tau === null || verdict.tau === undefined
            ? null
            : rd(verdict.tau),
        r2: rd(verdict.r2 ?? verdict.linearR2),
        growth: rd(verdict.growth ?? null),
        window: verdict.window?.points?.length
          ? {
              from: rd(verdict.window.points[0].t, 4),
              to: rd(
                verdict.window.points[verdict.window.points.length - 1].t,
                4
              ),
              points: verdict.window.points.length,
            }
          : null,
        reason: verdict.reason || null,
        finalSeparationUnits: rd(series[series.length - 1].d),
        finalSeparationKm: rd(series[series.length - 1].d * KM),
      };
    }
  }
  return out;
}

/** The smallest 1, 2 or 5 times a power of ten that is at least x. */
export function ceil125(x) {
  const e = Math.floor(Math.log10(x));
  for (const m of [1, 2, 5, 10]) {
    const v = m * 10 ** e;
    if (v >= x * (1 - 1e-12)) return Number(v.toPrecision(1));
  }
  return 10 ** (e + 1);
}

/** The largest 1, 2 or 5 times a power of ten that is at most x. */
export function floor125(x) {
  const e = Math.floor(Math.log10(x));
  for (const m of [5, 2, 1]) {
    const v = m * 10 ** e;
    if (v <= x * (1 + 1e-12)) return Number(v.toPrecision(1));
  }
  return 10 ** (e - 1);
}

/** An engine event before this many frames makes a scene event-dominated. */
export const EARLY_EVENT_FRAMES = 600;
/** The round-off floor under every drift budget. */
export const ROUNDOFF_FLOOR = 1e-12;
/** The margin: a budget is this many times the measurement, rounded up. */
export const MARGIN = 3;

/**
 * The budgets, from the record. One row per scene a lesson loads (the variant a
 * scenario is budgeted by is its `primary`): the energy and angular momentum
 * drift over the lesson run up to the first body lost, where the model conserves
 * them, and for the chaotic scenes the central reading's change when the step
 * is halved and the time the halved run first parts from the unhalved one by 1%
 * of the system's size.
 * @param {object} record - The parsed record
 * @returns {Array<object>} The rows
 */
export function budgetRows(record) {
  const rows = [];
  for (const r of record.variants.filter(x => x.primary)) {
    // A scene in which the engine's first event comes within ten seconds of play
    // (600 frames) has no stretch of run that is the scheme alone: it is given
    // its first event's kind, held exactly, and no drift budget.
    const early = r.firstEvent && r.firstEvent.frame < EARLY_EVENT_FRAMES;
    const failure =
      r.model.failure ?? (early ? `event:${r.firstEvent.kind}` : null);
    const row = {
      id: r.id,
      scenario: r.scenario,
      stage: r.stage,
      seed: r.seed,
      settings: r.settings,
      speed: r.speed,
      frames: r.frames,
      simSeconds: r.simSeconds,
      central: r.reading.body,
      chaotic: r.chaotic,
      failure,
      energy: null,
      angular: null,
      half: null,
      diverge: null,
      measured: {
        energy: r.drift.beforeEvent.energy,
        energyWhole: r.drift.energy,
        angular: r.drift.beforeEvent.angular,
        firstEventFrame: r.firstEvent ? r.firstEvent.frame : null,
      },
    };
    if (failure === null) {
      row.energy = ceil125(
        Math.max(MARGIN * r.drift.beforeEvent.energy, ROUNDOFF_FLOOR)
      );
      row.angular = ceil125(
        Math.max(MARGIN * r.drift.beforeEvent.angular, ROUNDOFF_FLOOR)
      );
    }
    if (r.chaotic) {
      const half = r.reading.halfChange;
      const parts = r.divergence.half.times[1];
      row.measured.half = half;
      row.measured.parts = parts;
      row.half = ceil125(Math.max(MARGIN * half, 1e-9));
      row.diverge = {
        floor: floor125((parts === null ? r.simSeconds : parts) / MARGIN),
      };
    }
    rows.push(row);
  }
  return rows;
}

/** The module text of js/validation/scenarioBudgets.js. */
export function budgetModule(record) {
  const rows = budgetRows(record);
  return `// =============================================================================
// The numerical budget of each lesson scene
// -----------------------------------------------------------------------------
// GENERATED by \`node tools/scenario-numerics.mjs --budgets\` from
// tests/fixtures/scenario-numerics/record.json. Do not edit: a budget is set
// from a measurement and is never moved after a result. The rule is in
// docs/scenario-numerics.md: ${MARGIN} times the measured value, rounded up to 1, 2 or 5
// times a power of ten, with a floor of ${ROUNDOFF_FLOOR} (round-off) under every drift budget; a lower
// bound on a parting time is a third of the measured time, rounded down.
// Read by js/validation/groups/lesson-scenarios.js.
// =============================================================================

export const BUDGETS = Object.freeze({
  margin: ${MARGIN},
  roundoffFloor: ${ROUNDOFF_FLOOR},
  rows: ${JSON.stringify(rows, null, 2)},
});
`;
}

/** The record as the tables docs/scenario-numerics.md prints. */
export function tables(record) {
  const g = x =>
    x === null || x === undefined
      ? '-'
      : typeof x === 'number'
        ? Number(x.toPrecision(3)).toString()
        : String(x);
  const out = [];
  const prim = record.variants.filter(v => v.primary);
  out.push(
    '| Scene | Lesson steps | Speed | Step the engine takes | Run | Energy drift | Angular momentum drift | Central reading | Halved | Doubled | Model |',
    '|---|---:|---:|---|---|---:|---:|---|---:|---:|---|'
  );
  for (const v of prim) {
    const run = v.declaredRun
      ? v.declaredRun.simSeconds
        ? `${g(v.declaredRun.simSeconds)} s of play`
        : `${v.declaredRun.seconds} s`
      : '120 s';
    const model = v.model.failure
      ? `not conserved: ${v.model.failure}`
      : v.events && v.events.count
        ? `events: ${v.events.count} ${v.events.last}`
        : 'closed';
    out.push(
      `| ${v.id} | ${v.lessonSteps.length} | ${v.speed} | ${v.plan.substeps} x ${g(v.plan.step)} | ${run} | ${g(v.drift.beforeEvent.energy)} | ${g(v.drift.beforeEvent.angular)} | ${v.reading.body} | ${g(v.reading.halfChange)} | ${g(v.reading.doubleChange)} | ${model} |`
    );
  }
  out.push(
    '',
    '| Chaotic scene | Spread over step, half, double | Halved step parts from the step by 0.1%, 1%, 10% of the system (simulated s) | The same in periods of the central body | Final distance between them (share of the system) |',
    '|---|---:|---|---|---:|'
  );
  for (const v of prim.filter(x => x.chaotic))
    out.push(
      `| ${v.id} | ${g(v.divergence.spread)} | ${v.divergence.half.times.map(g).join(', ')} | ${v.divergence.half.periods.map(g).join(', ')} | ${g(v.divergence.half.finalFraction)} |`
    );
  return out.join('\n');
}

async function main() {
  const argv = process.argv.slice(2);
  const only = argv.includes('--only')
    ? argv[argv.indexOf('--only') + 1].split(',')
    : null;
  if (argv.includes('--tables')) {
    console.log(tables(JSON.parse(readFileSync(new URL(RECORD_FILE, ROOT)))));
    return;
  }
  if (argv.includes('--budgets')) {
    const record = JSON.parse(readFileSync(new URL(RECORD_FILE, ROOT)));
    writeFileSync(new URL(BUDGET_FILE, ROOT), budgetModule(record));
    console.error(`wrote ${BUDGET_FILE} from ${RECORD_FILE}`);
    return;
  }
  const E = await loadEngine();
  const variants = await mergeVariants(E, await lessonVariants());
  const exact = argv.includes('--id') ? argv[argv.indexOf('--id') + 1] : null;
  const pick = exact
    ? variants.filter(v => v.id === exact)
    : only
      ? variants.filter(v => only.includes(v.id) || only.includes(v.scenario))
      : variants;
  if (!pick.length) throw new Error('no variant matches');
  const records = [];
  const started = Date.now();
  const jobs = Number(
    argv.includes('--jobs') ? argv[argv.indexOf('--jobs') + 1] : 1
  );
  const line = r =>
    `${r.id.padEnd(58)} E ${String(r.drift.energy).padEnd(10)} L ${String(r.drift.angular).padEnd(10)} ` +
    `reading ${r.reading.body} half ${r.reading.halfChange} double ${r.reading.doubleChange} ` +
    `${r.model.failure ? 'model:' + r.model.failure : ''}`;
  if (jobs > 1 && !argv.includes('--child')) {
    // Each variant in a child process of its own, at most `jobs` at a time.
    const queue = pick.map(v => v.id);
    const results = new Map();
    const runOne = id =>
      new Promise((resolve, reject) => {
        const c = spawn(
          process.execPath,
          [fileURLToPath(import.meta.url), '--id', id, '--child'],
          { stdio: ['ignore', 'pipe', 'inherit'] }
        );
        let buf = '';
        c.stdout.on('data', d => (buf += d));
        c.on('close', code => {
          if (code !== 0)
            return reject(new Error(`${id}: child exited ${code}`));
          const m = buf.match(/^RECORD (.*)$/m);
          if (!m) return reject(new Error(`${id}: no record`));
          results.set(id, JSON.parse(m[1]));
          resolve();
        });
      });
    const worker = async () => {
      while (queue.length) {
        const id = queue.shift();
        await runOne(id);
        console.log(line(results.get(id)));
      }
    };
    await Promise.all(Array.from({ length: jobs }, worker));
    for (const v of pick) records.push(results.get(v.id));
  } else {
    for (const v of pick) {
      const r = await measure(E, v, m => console.error(m));
      records.push(r);
      if (argv.includes('--child')) console.log('RECORD ' + JSON.stringify(r));
      else console.log(line(r));
    }
  }
  let pairs;
  if (argv.includes('--pairs')) {
    pairs = await guidedPairs(E);
    console.log(JSON.stringify(pairs, null, 1));
  }
  console.error(`elapsed ${(Date.now() - started) / 1000} s`);
  if (argv.includes('--write')) {
    // A partial run replaces only the variants it measured.
    let have = [];
    let kept = {};
    if (only || exact) {
      try {
        const prior = JSON.parse(readFileSync(new URL(RECORD_FILE, ROOT)));
        have = prior.variants;
        // What other tools wrote beside the variants stays.
        kept = Object.fromEntries(
          Object.entries(prior).filter(([k]) =>
            ['guidedPairs', 'lessonNumbers'].includes(k)
          )
        );
      } catch {
        have = [];
      }
      const ids = new Set(records.map(r => r.id));
      have = have.filter(r => !ids.has(r.id));
    }
    const doc = {
      format: 'gravitas.scenario-numerics/1',
      frames: RUN_FRAMES,
      longFrames: LONG_FRAMES,
      node: process.version,
      ...kept,
      variants: [...have, ...records],
      ...(pairs ? { guidedPairs: pairs } : {}),
    };
    writeFileSync(
      new URL(RECORD_FILE, ROOT),
      JSON.stringify(doc, null, 1) + '\n'
    );
    console.error(`wrote ${RECORD_FILE}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
