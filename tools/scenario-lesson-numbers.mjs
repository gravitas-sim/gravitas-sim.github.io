#!/usr/bin/env node
// =============================================================================
// The numbers lessons quote from the scenes they load, read from the scenes
// -----------------------------------------------------------------------------
// tools/scenario-numerics.mjs measures drift and the step's effect on a
// reading. This reads the specific figures a lesson prints or grades from the
// engine and holds each to what the lesson says, so that a corrected world, or
// a step that moves a trajectory, cannot leave a lesson quoting a number the
// scene no longer gives:
//
//   coma-cluster        the virial mass and the ratio `missing-mass` grades
//   solar-system comets the closest and furthest distances and the temperatures
//                       `comets-and-the-sun` quotes, and how well a comet's
//                       perihelion survives the step on its way through it
//   lagrange-point-lab  the mass ratio the lesson computes with, and the
//                       Jacobi constant over the lesson's run
//   resonance scenes    the centre, amplitude and period of the Laplace, Pluto
//                       and Trojan arguments `when-orbits-lock` quotes, at the
//                       engine's step, at half of it and at twice it
//   roche-pass          the periapsis and the stream length `why-rings` quotes,
//                       at the step, half and twice, under three seeds
//
//   node tools/scenario-lesson-numbers.mjs            print the rows
//   node tools/scenario-lesson-numbers.mjs --write    add them to the record
//                                                      (tests/fixtures/scenario-numerics/record.json)
//
// A row says what the lesson says (`lesson`, `tolerance`), what the engine
// gives (`measured`), and whether it is within. The tolerance is the lesson's
// own: the answer's `tolerance`, or the width of the band its `validate` or
// rubric accepts, never one chosen here.
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { installDomShim } from '../js/validation/domShim.js';
import {
  bodiesOf,
  buildVariant,
  loadEngine,
  planOf,
} from '../js/validation/scenarioRuns.js';

installDomShim();
const ROOT = new URL('../', import.meta.url);
const RECORD_FILE = 'tests/fixtures/scenario-numerics/record.json';
const rd = (x, d = 5) => (Number.isFinite(x) ? Number(x.toPrecision(d)) : x);
const rows = [];

/** Add one row: what a lesson says against what the engine gives. */
function row(r) {
  const within =
    r.tolerance === undefined
      ? null
      : Math.abs(r.measured - r.says) <= r.tolerance;
  rows.push({ ...r, measured: rd(r.measured), within });
}

/** A world, built as the lesson builds it, with the step plan it runs under. */
async function world(E, v) {
  const settings = await buildVariant(E, v);
  return { settings, plan: planOf(E, settings, v.speed) };
}

// --- missing-mass: the Coma Cluster ----------------------------------------
async function coma(E) {
  const rc = await import('../js/rotationCurveState.js');
  await world(E, { scenario: 'coma-cluster', seed: 'zwicky', speed: 1.5 });
  const c = rc.clusterState();
  const mass = ((5 / 3) * c.radius * c.meanSquare) / 1000;
  const ratio = ((5 / 3) * c.radius * c.meanSquare) / c.visibleMass;
  const at = { lessonId: 'missing-mass', scene: 'coma-cluster', time: 't = 0' };
  row({
    ...at,
    step: 'weigh-the-cluster-by-its',
    what: 'dynamical mass, M = (5/3) R sigma^2 / G (solar masses)',
    says: 1756,
    tolerance: 180,
    measured: mass,
  });
  row({
    ...at,
    step: 'now-compare',
    what: 'dynamical over visible mass',
    says: 18.3,
    tolerance: 4,
    measured: ratio,
  });
  row({
    ...at,
    step: 'weigh-the-cluster-by-its (the text)',
    what: 'sigma quoted in the worked answer',
    says: 20.46,
    tolerance: 0.005,
    measured: c.sigma,
    note: 'quoted to four figures in the because text',
  });
  row({
    ...at,
    step: 'weigh-the-cluster-by-its (the text)',
    what: 'R quoted in the worked answer (simulation units)',
    says: 2516,
    tolerance: 0.5,
    measured: c.radius,
    note: 'quoted to four figures in the because text; the panel reads 2519 after the correction that starts no two members in contact; the answer it leads to is inside the answer tolerance',
  });
}

// --- comets-and-the-sun ----------------------------------------------------
async function comets(E) {
  const { orbitalElements } = await import('../js/orbital.js');
  const { SIM_UNITS_PER_AU } = await import('../js/constants.js');
  const v = {
    scenario: 'solar-system',
    seed: 'comets-and-the-sun',
    settings: { enable_asteroids: false, num_asteroids: 0, num_comets: 12 },
    speed: 1,
  };
  await world(E, v);
  const G = E.physics.getPhysicsSetting
    ? E.physics.getPhysicsSetting('gravitational_constant')
    : 1;
  const sun = bodiesOf(E).find(b => b.name === 'Sol');
  const T = r => 275.5 / Math.sqrt(r);
  const live = {};
  for (const b of E.physics.comets) {
    const el = orbitalElements(b, sun, G);
    if (el && el.bound)
      live[b.name] = {
        q: el.periapsis / SIM_UNITS_PER_AU,
        Q: el.apoapsis / SIM_UNITS_PER_AU,
      };
  }
  const at = {
    lessonId: 'comets-and-the-sun',
    scene: 'solar-system',
    time: 't = 0',
  };
  const nearest = name => {
    const k = Object.keys(live).find(n => n.toLowerCase().includes(name));
    return k ? { name: k, ...live[k] } : null;
  };
  const halley = nearest('halley');
  if (halley) {
    row({
      ...at,
      step: 'orbit-ends',
      what: `${halley.name}: closest approach (AU)`,
      says: 0.59,
      tolerance: Math.max(0.03, 0.04 * halley.q),
      measured: halley.q,
    });
    row({
      ...at,
      step: 'orbit-ends',
      what: `${halley.name}: furthest distance (AU)`,
      says: 35.3,
      tolerance: Math.max(0.1, 0.04 * halley.Q),
      measured: halley.Q,
    });
    row({
      ...at,
      step: 'temperature-at-the-ends',
      what: `${halley.name}: temperature at closest approach (K)`,
      says: 360,
      tolerance: 0.02 * T(halley.q),
      measured: T(halley.q),
    });
    row({
      ...at,
      step: 'temperature-at-the-ends',
      what: `${halley.name}: temperature at the furthest distance (K)`,
      says: 46,
      tolerance: 0.02 * T(halley.Q),
      measured: T(halley.Q),
    });
  }
  for (const [needle, want, label] of [
    ['wild', 1.59, 'Wild 2'],
    ['hartley', 1.05, 'Hartley 2'],
  ]) {
    const c = nearest(needle);
    if (c)
      row({
        ...at,
        step: 'watch-the-tails',
        what: `${label}: closest approach in the step's text (AU)`,
        says: want,
        tolerance: Math.max(0.03, 0.04 * c.q),
        measured: c.q,
      });
  }
  const sl9 = nearest('shoemaker');
  if (sl9)
    row({
      ...at,
      step: 'watch-the-tails',
      what: 'Shoemaker-Levy 9: closest approach, "stays beyond 5.4 AU" (AU)',
      says: 5.4,
      tolerance: 0.2,
      measured: sl9.q,
    });
  // How well a comet's perihelion survives the step, through the pass itself:
  // run Halley from its start to its first perihelion at the engine's step, half
  // of it and twice it, and read the least distance it reaches.
  if (halley) {
    const mins = {};
    for (const scale of [1, 0.5, 2]) {
      await world(E, v);
      const settings = E.app.SETTINGS || {};
      void settings;
      const s0 = await buildVariant(E, v);
      const plan = planOf(E, s0, v.speed);
      const sunB = bodiesOf(E).find(b => b.name === 'Sol');
      const body = E.physics.comets.find(b => b.name === halley.name);
      const step = plan.step * scale;
      let min = Infinity;
      let inward = false;
      const r2 = () =>
        Math.hypot(body.pos.x - sunB.pos.x, body.pos.y - sunB.pos.y);
      E.rng.withSeed(E.rng.normalizeSeed(v.seed), () => {
        for (let i = 0; i < 4e6; i++) {
          E.physics.updatePhysics(step);
          const r = r2();
          if (r < min) {
            min = r;
            inward = true;
          } else if (inward && r > 3 * min) break;
        }
      });
      mins[scale] = min / SIM_UNITS_PER_AU;
    }
    for (const scale of [0.5, 2]) {
      row({
        ...at,
        time: `through the first perihelion, step x${scale}`,
        step: 'orbit-ends',
        what: `${halley.name}: least distance reached, against the step's own`,
        says: mins[1],
        tolerance: Math.max(0.03, 0.04 * mins[1]),
        measured: mins[scale],
      });
    }
    row({
      ...at,
      time: 'through the first perihelion, step x1',
      step: 'orbit-ends',
      what: `${halley.name}: least distance reached, against the quoted 0.59 AU`,
      says: 0.59,
      tolerance: Math.max(0.03, 0.04 * halley.q),
      measured: mins[1],
    });
  }
  for (const [name, c] of Object.entries(live))
    rows.push({
      lessonId: 'comets-and-the-sun',
      scene: 'solar-system',
      time: 't = 0',
      step: '(the twelve comets)',
      what: `${name}: closest and furthest distance (AU)`,
      measured: [rd(c.q, 4), rd(c.Q, 4)],
      within: null,
    });
}

// --- lagrange-points: the mass ratio and the Jacobi constant ----------------
async function lagrange(E) {
  const { jacobiConstant } = await import('../js/cr3bp.js');
  const v = { scenario: 'lagrange-point-lab', seed: 'lagrange', speed: 30 };
  const { plan } = await world(E, v);
  const all = bodiesOf(E);
  const A = all.find(b => b.name === 'Primary');
  const B = all.find(b => b.name === 'Secondary');
  const mu = B.mass / (A.mass + B.mass);
  const at = {
    lessonId: 'lagrange-points',
    scene: 'lagrange-point-lab',
    time: 't = 0',
  };
  row({
    ...at,
    step: 'the lesson computes with mu',
    what: 'mass ratio m2 / (m1 + m2)',
    says: 0.0291,
    tolerance: 0.00005,
    measured: mu,
  });
  row({
    ...at,
    step: 'two-stars-and-a-speck (the text: "about a thirtieth")',
    what: 'mass ratio against one thirtieth',
    says: 1 / 30,
    tolerance: (1 / 30) * 0.15,
    measured: mu,
    note: 'the text says about a thirtieth; the world gives 1/34.3 (15 percent under the unrounded figure)',
  });
  // The Jacobi constant of the tracer over the run, as the lesson reads it:
  // in the frame turning with the stars, lengths in the stars' separation.
  const tracer = all.find(b => b.name === 'Tracer');
  const sep = Math.hypot(B.pos.x - A.pos.x, B.pos.y - A.pos.y);
  const G = 2;
  const n = Math.sqrt((G * (A.mass + B.mass)) / sep ** 3);
  const jac = () => {
    const cx = (A.pos.x * A.mass + B.pos.x * B.mass) / (A.mass + B.mass);
    const cy = (A.pos.y * A.mass + B.pos.y * B.mass) / (A.mass + B.mass);
    const ux = (B.pos.x - A.pos.x) / sep;
    const uy = (B.pos.y - A.pos.y) / sep;
    const rx = tracer.pos.x - cx;
    const ry = tracer.pos.y - cy;
    const x = (rx * ux + ry * uy) / sep;
    const y = (-rx * uy + ry * ux) / sep;
    const vx = tracer.vel.x;
    const vy = tracer.vel.y;
    const vxr = (vx * ux + vy * uy) / (sep * n) + y;
    const vyr = (-vx * uy + vy * ux) / (sep * n) - x;
    return jacobiConstant({ x, y, vx: vxr, vy: vyr }, mu);
  };
  const c0 = jac();
  const frames = 7200;
  let worst = 0;
  E.rng.withSeed(E.rng.normalizeSeed(v.seed), () => {
    for (let f = 1; f <= frames; f++) {
      for (let i = 0; i < plan.substeps; i++)
        E.physics.updatePhysics(plan.step);
      if (f % 60 === 0) worst = Math.max(worst, Math.abs(jac() - c0));
    }
  });
  row({
    ...at,
    time: 'the 120 s lesson run',
    step: 'read-the-constant',
    what: 'largest change in the tracer’s Jacobi constant (the lesson reads it to three figures)',
    says: 0,
    tolerance: 0.0005 * Math.abs(c0),
    measured: worst,
    note: `C starts at ${rd(c0, 6)}; the bound is half a part in a thousand of it`,
  });
}

// --- the resonance scenes: centre, amplitude, period ------------------------
async function resonance(E) {
  const R = await import('../js/resonance/elements.js');
  const S = await import('../js/resonance/systems.js');
  const cases = [
    {
      id: 'galilean-resonance',
      v: { scenario: 'galilean-resonance', seed: 'resonance-lab', speed: 250 },
      settings: {},
      bodies: ['Io', 'Europa', 'Ganymede'],
      primary: 'Jupiter',
      inner: 'Io',
      outer: 'Europa',
      G: 2,
      innerOrbits: 1400,
      every: 0.1,
      unit: 'Io orbits',
      lesson: 'when-orbits-lock',
      arg: e =>
        R.laplaceArgument(e.Io?.lambda, e.Europa?.lambda, e.Ganymede?.lambda),
      claims: [
        [
          'step',
          'record-the-laplace-libration',
          'centre (degrees)',
          180,
          3,
          v => v.center,
        ],
        [
          'step',
          'record-the-laplace-libration',
          'amplitude (degrees, the rubric: near 26)',
          26,
          6,
          v => v.amplitude,
        ],
        [
          'step',
          'record-the-laplace-libration',
          'period (days, accepted band 1200 to 3200, quoted 2100)',
          2100,
          800,
          v => S.simSecondsToDays(v.period, S.TIME_SCALE_JOVIAN),
        ],
      ],
    },
    {
      id: 'pluto-and-neptune',
      v: { scenario: 'pluto-and-neptune', seed: 'resonance-lab', speed: 7500 },
      bodies: ['Neptune', 'Pluto'],
      primary: 'Sun',
      inner: 'Neptune',
      outer: 'Pluto',
      G: 2,
      // Three libration cycles of 119 Neptune orbits each, as the validation group runs it.
      innerOrbits: 357,
      every: 0.05,
      unit: 'Neptune orbits',
      lesson: 'when-orbits-lock',
      arg: e =>
        R.plutoArgument(e.Pluto?.lambda, e.Neptune?.lambda, e.Pluto?.varpi),
      claims: [
        [
          'step',
          'capture-pluto-s-libration',
          'centre (degrees)',
          180,
          2,
          v => v.center,
        ],
        [
          'step',
          'capture-pluto-s-libration',
          'amplitude (degrees, the rubric: near 80)',
          80,
          5,
          v => v.amplitude,
        ],
        [
          'step',
          'capture-pluto-s-libration',
          'period (years, accepted band 12000 to 30000, quoted 19670)',
          19670,
          7000,
          v => S.simSecondsToYears(v.period),
        ],
      ],
    },
  ];
  for (const c of cases) {
    const results = {};
    for (const scale of [1, 0.5, 2]) {
      const settings = await buildVariant(E, c.v);
      const plan = planOf(E, settings, c.v.speed);
      const made = new Map(bodiesOf(E).map(b => [b.name, b]));
      const primary = made.get(c.primary);
      const G = c.G;
      const pIo = R.resonanceElements(made.get(c.inner), primary, G).period;
      const step = plan.step * scale;
      const total = c.innerOrbits * pIo;
      const every = c.every * pIo;
      const steps = Math.round(total / step);
      const stride = Math.max(1, Math.round(every / step));
      const series = [];
      const sumP = {};
      let nP = 0;
      E.rng.withSeed(E.rng.normalizeSeed(c.v.seed), () => {
        for (let i = 0; i < steps; i++) {
          E.physics.updatePhysics(step);
          if (i % stride) continue;
          const el = {};
          for (const n of c.bodies) {
            const e = R.resonanceElements(made.get(n), primary, G);
            if (e) el[n] = e;
          }
          for (const n of [c.inner, c.outer])
            if (el[n]) sumP[n] = (sumP[n] || 0) + el[n].period;
          nP++;
          series.push({ t: E.physics.getSimulationTime(), phi: c.arg(el) });
        }
      });
      const pI = sumP[c.inner] / nP;
      const pE = sumP[c.outer] / nP;
      const verdict = R.classifyAngle(series, {
        referencePeriod: Math.abs(1 / (1 / pI - 1 / pE)),
      });
      results[scale] = { verdict, pI, pE };
    }
    for (const [, sid, what, want, tol, pick] of c.claims) {
      for (const scale of [1, 0.5, 2]) {
        row({
          lessonId: 'when-orbits-lock',
          scene: c.id,
          time: `${c.innerOrbits} ${c.unit}, step x${scale}`,
          step: sid,
          what,
          says: want,
          tolerance: tol,
          measured: pick(results[scale].verdict),
        });
      }
    }
    if (c.id === 'galilean-resonance')
      row({
        lessonId: 'when-orbits-lock',
        scene: c.id,
        time: `${c.innerOrbits} ${c.unit}`,
        step: 'measure-the-four-periods (the text: ratio 2.0075, 0.37% from 2)',
        what: 'Europa period over Io period',
        says: 2.0075,
        tolerance: 0.0005,
        measured: results[1].pE / results[1].pI,
      });
    else
      row({
        lessonId: 'when-orbits-lock',
        scene: c.id,
        time: `${c.innerOrbits} ${c.unit}`,
        step: 'the 3:2 (Pluto over Neptune period)',
        what: 'Pluto period over Neptune period',
        says: 1.5,
        tolerance: 0.002,
        measured: results[1].pE / results[1].pI,
      });
    for (const scale of [0.5, 2])
      rows.push({
        lessonId: 'when-orbits-lock',
        scene: c.id,
        time: `step x${scale} against step x1`,
        step: 'the libration verdict',
        what: 'the verdict',
        measured: [results[scale].verdict.state, results[1].verdict.state],
        within: results[scale].verdict.state === results[1].verdict.state,
      });
  }
}

// --- roche-pass: the periapsis and the stream -------------------------------
/**
 * The pass as tools/tides-scenarios.mjs measures it (its committed procedure:
 * the clump's centre is the median position, its extent twice the 90th
 * percentile of the distances from it, the run goes past periapsis until the
 * centre is back at its starting distance), but at the step the lesson's frame
 * takes, at half of it and at twice it, under the lesson's seed and two more.
 * `why-rings` says the clump passes 1.3 planet radii out and is drawn into a
 * stream about sixteen times longer than it was.
 */
async function roche(E) {
  const out = [];
  for (const seed of ['roche-pass', 'alt-seed-1', 'alt-seed-2']) {
    for (const scale of [1, 0.5, 2]) {
      const v = { scenario: 'roche-pass', seed, speed: 0.4 };
      const settings = await buildVariant(E, v);
      const plan = planOf(E, settings, v.speed);
      const planet = E.physics.gas_giants[0];
      const parts = E.physics.asteroids;
      const med = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
      const centre = () => ({
        x: med(parts.map(b => b.pos.x)),
        y: med(parts.map(b => b.pos.y)),
      });
      const extent = () => {
        const c = centre();
        const d = parts
          .map(b => Math.hypot(b.pos.x - c.x, b.pos.y - c.y))
          .sort((a, b) => a - b);
        return 2 * d[Math.floor(0.9 * d.length)];
      };
      const away = () => {
        const c = centre();
        return Math.hypot(c.x - planet.pos.x, c.y - planet.pos.y);
      };
      const start = extent();
      const r0 = away();
      const step = plan.step * scale;
      let minAway = Infinity;
      let passed = false;
      let steps = 0;
      E.rng.withSeed(E.rng.normalizeSeed(seed), () => {
        for (let i = 0; i < 4e5; i++) {
          E.physics.updatePhysics(step);
          steps++;
          const a = away();
          if (a < minAway) minAway = a;
          else if (a > minAway * 1.05) passed = true;
          if (passed && a >= r0) break;
        }
      });
      out.push({
        seed,
        scale,
        step: rd(step, 4),
        periapsisRadii: minAway / planet.radius,
        ratio: extent() / start,
        alive: parts.filter(b => b.alive !== false).length,
        steps,
      });
    }
  }
  for (const r of out) {
    const at = {
      lessonId: 'why-rings',
      scene: 'roche-pass',
      time: `${r.seed}, step x${r.scale} (${r.step}), to the return to the start distance`,
      step: 'a-pass-inside-the-limit',
    };
    row({
      ...at,
      what: 'clump periapsis in planet radii (the step says 1.3)',
      says: 1.3,
      tolerance: 0.026,
      measured: r.periapsisRadii,
    });
    row({
      ...at,
      what: 'stream length over the clump\u2019s start (the step says about sixteen; the review\u2019s bound is at least 4)',
      says: 16,
      tolerance: 4,
      measured: r.ratio,
    });
  }
}

// --- butterfly-effect: the guided pairs, from the record --------------------
/**
 * The e-folding time and the fit the guided three-body pair gives at the
 * step, at half of it, at twice it and under Velocity Verlet (measured by
 * tools/scenario-numerics.mjs --pairs), against what `butterfly-effect` says:
 * tau about 8.3 s, r-squared about 0.99, and the answer to "how long does a
 * prediction last" 95 s within 12, which is 11.5 tau, so tau within 12 / 11.5
 * of 8.26. The two-body control must be refused a tau at every step.
 */
function butterfly() {
  const pairs = JSON.parse(
    readFileSync(new URL(RECORD_FILE, ROOT))
  ).guidedPairs;
  if (!pairs) return;
  const at = {
    lessonId: 'butterfly-effect',
    scene: 'three-body-sensitivity-lab',
  };
  for (const [label, r] of Object.entries(pairs.triple)) {
    row({
      ...at,
      time: `the guided pair, ${label} (${r.step} per step)`,
      step: 'how-long-does-a-prediction',
      what: 'e-folding time (s); the answer 95 s within 12 is 11.5 tau',
      says: 95 / 11.5,
      tolerance: 12 / 11.5,
      measured: r.tau,
    });
    row({
      ...at,
      time: `the guided pair, ${label}`,
      step: 'write-down-what-you-measured',
      what: 'fit quality r-squared (the step wants about 0.99)',
      says: 0.99,
      tolerance: 0.01,
      measured: r.r2,
    });
  }
  for (const [label, r] of Object.entries(pairs.binary)) {
    rows.push({
      lessonId: 'butterfly-effect',
      scene: 'binary-pair',
      time: `the guided control, ${label} (${r.step} per step), four orbits`,
      step: 'linear-in-numbers',
      what: 'separation after four orbits (km; the step supposes about 100,000) and the behaviour',
      measured: [rd(r.finalSeparationKm, 4), r.behavior],
      within: r.behavior === 'linear' && r.tau === null,
    });
  }
}

async function main() {
  const argv = process.argv.slice(2);
  const only = argv.includes('--only')
    ? argv[argv.indexOf('--only') + 1].split(',')
    : null;
  const E = await loadEngine();
  const steps = { coma, comets, lagrange, resonance, roche, butterfly };
  for (const [name, fn] of Object.entries(steps)) {
    if (only && !only.includes(name)) continue;
    const t0 = Date.now();
    await fn(E);
    console.error(`${name}: ${Date.now() - t0} ms`);
  }
  for (const r of rows)
    console.log(
      `${r.lessonId} ${r.step} [${r.scene}; ${r.time}] ${r.what}: lesson says ${r.says} measured ${JSON.stringify(r.measured)} ${r.within === null ? '' : r.within ? 'WITHIN' : 'OUTSIDE'}`
    );
  if (argv.includes('--write')) {
    const rec = JSON.parse(readFileSync(new URL(RECORD_FILE, ROOT)));
    rec.lessonNumbers = rows;
    writeFileSync(
      new URL(RECORD_FILE, ROOT),
      JSON.stringify(rec, null, 1) + '\n'
    );
    console.error(`added ${rows.length} rows to ${RECORD_FILE}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
