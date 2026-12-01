#!/usr/bin/env node
// =============================================================================
// The moon, ring and resonance scenarios, measured
// -----------------------------------------------------------------------------
// Builds earth-moon-system, galilean-resonance, broken-laplace-resonance,
// pluto-and-neptune and jupiter-trojans through the page's world builder under
// a seed and steps the unmodified engine the way the page steps it (js/timestep.js
// frameAdvance, then substepPlan, one updatePhysics per piece) at 30, 60 and 120
// frames a second, reading each claim of
// tests/fixtures/scenario-review/moons-claims.json. That file is the spec; its
// numbers are read from it here and never written by this file. ring-gap and
// roche-pass keep the procedure and bounds of tools/tides-scenarios.mjs: their
// legs are read from tests/fixtures/tides/display-record.json (which that tool
// writes), and the claims about what the build declares are read from the built
// world.
//
//   node tools/scenario-review-moons.mjs               print every member's table
//   node tools/scenario-review-moons.mjs --only a,b    only those members
//   node tools/scenario-review-moons.mjs --rates 60    only those rates
//   node tools/scenario-review-moons.mjs --write       rewrite moons-record.json
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const noop = () => {};
const emptyEl = () => ({
  style: {},
  dataset: {},
  classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  setAttribute: noop,
  append: noop,
  appendChild: noop,
  addEventListener: noop,
  querySelector: () => null,
});
globalThis.document ??= {
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => [],
  createElement: emptyEl,
  addEventListener: noop,
  documentElement: emptyEl(),
  body: emptyEl(),
};
globalThis.window ??= globalThis;

const physics = await import('../js/physics.js');
const { setTier } = await import('../js/quality.js');
const { AU_METERS, SIM_UNITS_PER_AU, SOLAR_MASS_UNIT } =
  await import('../js/constants.js');
const { resonanceRadius } = await import('../js/kernels/tides/index.js');
const R = await import('./scenario-review.mjs');
const { RATES, boundFor: sharedBound, buildAt, dist, run, sig, steps200 } = R;
// The shared bound lists the committed fields of a claim; three of this file's claims add keys of their own.
const EXTRA = ['absolute', 'inside', 'centerTolDeg'];
const boundFor = claim => {
  const out = sharedBound(claim);
  for (const k of EXTRA) if (claim[k] !== undefined) out[k] = claim[k];
  return out;
};
const row = (claim, value, pass, note = '', status) => {
  const r = R.row(claim, value, pass, note, status);
  r.bound = boundFor(claim);
  return r;
};
const notRun = (claim, reason) => row(claim, null, null, reason, 'NOT RUN');
const { verdictFrom } = R;

const ROOT = new URL('../', import.meta.url);
export const CLAIMS_FILE = 'tests/fixtures/scenario-review/moons-claims.json';
export const RECORD_FILE = 'tests/fixtures/scenario-review/moons-record.json';
export const CLAIMS = JSON.parse(readFileSync(new URL(CLAIMS_FILE, ROOT)));
const AU = SIM_UNITS_PER_AU;
const KM_PER_UNIT = AU_METERS / 1000 / AU;
const claimsOf = id =>
  Object.fromEntries(CLAIMS.members[id].claims.map(c => [c.id, c]));
const TAU = 2 * Math.PI;
const deg = x => (x * 180) / Math.PI;
const wrap = a => ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
const within = (m, v, tol) => Math.abs(m - v) <= tol * Math.abs(v);
const named = (list, n) => list.find(b => b.name === n);
const live = b => b.alive !== false;
const all = () => [
  ...physics.stars,
  ...physics.planets,
  ...physics.gas_giants,
  ...physics.asteroids,
  ...physics.comets,
];

/** Osculating elements of b about point c, with the longitude of periapsis and the mean longitude. */
function elements(b, c, G) {
  const rx = b.pos.x - c.pos.x;
  const ry = b.pos.y - c.pos.y;
  const vx = b.vel.x - c.vel.x;
  const vy = b.vel.y - c.vel.y;
  const r = Math.hypot(rx, ry);
  const mu = G * (c.mass + b.mass);
  const v2 = vx * vx + vy * vy;
  const energy = v2 / 2 - mu / r;
  const ex = ((v2 - mu / r) * rx - (rx * vx + ry * vy) * vx) / mu;
  const ey = ((v2 - mu / r) * ry - (rx * vx + ry * vy) * vy) / mu;
  const e = Math.hypot(ex, ey);
  const a = energy < 0 ? -mu / (2 * energy) : Infinity;
  const varpi = Math.atan2(ey, ex);
  const nu = Math.atan2(ry, rx) - varpi;
  const E =
    2 *
    Math.atan2(
      Math.sqrt(1 - e) * Math.sin(nu / 2),
      Math.sqrt(1 + e) * Math.cos(nu / 2)
    );
  const M = E - e * Math.sin(E);
  return {
    r,
    a,
    e,
    varpi,
    lambda: varpi + M,
    energy,
    longitude: Math.atan2(ry, rx),
    mu,
  };
}

/** Unwraps a stream of angles. */
function unwrapper() {
  let last = null;
  let total = 0;
  return a => {
    if (last === null) total = a;
    else total += wrap(a - last);
    last = a;
    return total;
  };
}

const sampleEvery = (dt, fn) => {
  let next = 0;
  return t => {
    if (t >= next) {
      fn(t);
      next = t + dt;
    }
  };
};

function result(id, rate, rows, plan, steps, spp, watched) {
  return { rows, plan, steps, spp, watched };
}

// -----------------------------------------------------------------------------
// The members
// -----------------------------------------------------------------------------

function earthMoon({ rate, seed }) {
  const c = claimsOf('earth-moon-system');
  const s = buildAt('earth-moon-system', seed);
  const G = s.gravitational_constant;
  const earth = named(physics.planets, 'Earth');
  const moon = named(physics.planets, 'Luna');
  const rows = [];
  const bodies = all().length;
  rows.push(row(c.bodies, bodies, bodies === c.bodies.value));
  const ratio = moon.mass / earth.mass;
  rows.push(
    row(
      c['mass-ratio'],
      ratio,
      within(ratio, c['mass-ratio'].value, c['mass-ratio'].tolerance),
      'Moon mass over Earth mass'
    )
  );
  const sizeRatio = moon.radius / earth.radius;
  rows.push(
    row(
      c['size-ratio'],
      sizeRatio,
      within(sizeRatio, c['size-ratio'].value, c['size-ratio'].tolerance),
      `drawn radii ${sig(moon.radius, 4)} and ${sig(earth.radius, 4)} u`
    )
  );
  const sep0 = dist(earth, moon);
  const sepRadii = sep0 / earth.radius;
  rows.push(
    row(
      c['separation-radii'],
      sepRadii,
      within(
        sepRadii,
        c['separation-radii'].value,
        c['separation-radii'].tolerance
      ),
      `${sig(sep0, 4)} u over a drawn Earth radius of ${sig(earth.radius, 4)} u`
    )
  );
  const mu = G * (earth.mass + moon.mass);
  const T = TAU * Math.sqrt(sep0 ** 3 / mu);
  const year = TAU * Math.sqrt(AU ** 3 / (G * SOLAR_MASS_UNIT));
  const pr = T / year;
  rows.push(
    row(
      c['period-ratio'],
      pr,
      within(pr, c['period-ratio'].value, c['period-ratio'].tolerance),
      `Moon period ${sig(T, 5)} t over a Kepler year at G = ${G} of ${sig(year, 5)} t (about ${sig((T / year) * 365.25, 4)} days in that year)`
    )
  );
  const until = 3 * T;
  let minSep = sep0;
  let maxSep = sep0;
  const out = run(
    s,
    rate,
    seed,
    until,
    sampleEvery(T / 400, () => {
      const d = dist(earth, moon);
      minSep = Math.min(minSep, d);
      maxSep = Math.max(maxSep, d);
    })
  );
  const ok =
    live(earth) && live(moon) && minSep >= 0.98 * sep0 && maxSep <= 1.02 * sep0;
  rows.push(
    row(
      c.stable,
      [sig(minSep / sep0, 5), sig(maxSep / sep0, 5)],
      ok,
      `separation over three Moon periods (${sig(3 * T, 5)} t) as a share of the start`
    )
  );
  rows.push(
    row(
      c['inspector-radius'],
      sig((earth.diameter ?? NaN) / 2, 6),
      null,
      `the Earth body's diameter field is ${earth.diameter} km and its drawn radius ${earth.radius} u`
    )
  );
  return result(
    'earth-moon-system',
    rate,
    rows,
    out.plan,
    out.steps,
    steps200(T, out.plan.step),
    "the Moon's orbit"
  );
}

function galileanLike(id) {
  return ({ rate, seed }) => {
    const c = claimsOf(id);
    const s = buildAt(id, seed);
    const G = s.gravitational_constant;
    const jup =
      physics.stars.find(b => b.name === 'Jupiter') ??
      all().find(b => b.name === 'Jupiter');
    const names = ['Io', 'Europa', 'Ganymede', 'Callisto'];
    const moons = names.map(n => all().find(b => b.name === n));
    const el0 = moons.map(m => elements(m, jup, G));
    const rows = [];
    rows.push(
      row(
        c.bodies,
        moons.filter(Boolean).length,
        moons.every(Boolean) && moons.length === c.bodies.value
      )
    );
    const kind =
      jup.type ?? jup.kind ?? (physics.stars.includes(jup) ? 'Star' : 'other');
    const ioT = el0[0].a;
    const nIo = Math.sqrt(el0[0].mu / ioT ** 3);
    const PIo = TAU / nIo;
    const until = 46 * PIo;
    const lon = moons.map(() => unwrapper());
    const stable = {
      a: el0.map(e => e.a),
      min: el0.map(e => e.a),
      max: el0.map(e => e.a),
    };
    const phi = [];
    const phiU = unwrapper();
    const phis = [];
    const first = [];
    const out = run(
      s,
      rate,
      seed,
      until,
      sampleEvery(PIo / 40, t => {
        const es = moons.map(m => elements(m, jup, G));
        moons.forEach((m, i) => {
          const v = lon[i](es[i].longitude);
          if (first[i] === undefined) first[i] = v;
          stable.min[i] = Math.min(stable.min[i], es[i].a);
          stable.max[i] = Math.max(stable.max[i], es[i].a);
        });
        const p = es[0].lambda - 3 * es[1].lambda + 2 * es[2].lambda;
        phis.push(wrap(p - Math.PI));
        phi.push(phiU(p));
        phi[phi.length - 1] = [t, phi[phi.length - 1]];
      })
    );
    const tEnd = physics.getSimulationTime();
    // periods from the turns of each longitude over the run
    const turns = moons.map(
      (m, i) => (lon[i](elements(m, jup, G).longitude) - first[i]) / TAU
    );
    const P = turns.map(tn => tEnd / tn);
    const pr = P.map(p => p / P[0]);
    const ax = el0.map(e => e.a / el0[0].a);
    if (id === 'galilean-resonance') {
      const pc = c.periods;
      rows.push(
        row(
          pc,
          pr.map(x => sig(x, 6)),
          pr.every((x, i) => within(x, pc.values[i], pc.tolerance)),
          `periods ${P.map(p => sig(p, 6)).join(', ')} t from the turns of each longitude over ${sig(tEnd, 6)} t`
        )
      );
      rows.push(
        row(
          c.axes,
          ax.map(x => sig(x, 6)),
          ax.every((x, i) => within(x, c.axes.values[i], c.axes.tolerance))
        )
      );
      const built = el0.map(e => TAU * Math.sqrt(e.a ** 3 / e.mu));
      const exc = (built[1] / built[0] / 2 - 1) * 100;
      rows.push(
        row(
          c['europa-excess'],
          exc,
          within(exc, c['europa-excess'].value, c['europa-excess'].tolerance),
          'percent, from the built periods (the osculating axes at t = 0)'
        )
      );
      const cal = Math.abs(built[3] / built[2] / (7 / 3) - 1) * 100;
      rows.push(
        row(
          c['callisto-near-7-3'],
          cal,
          Math.abs(cal - 0.03) <= c['callisto-near-7-3'].absolute,
          'percent'
        )
      );
      const scale = (el0[0].a * KM_PER_UNIT) / 421800;
      rows.push(
        row(
          c.scale,
          scale,
          within(scale, c.scale.value, c.scale.tolerance),
          `Io's axis ${sig(el0[0].a, 6)} u = ${sig(el0[0].a * KM_PER_UNIT, 6)} km`
        )
      );
      const mean = phis.reduce((x, y) => x + y, 0) / phis.length;
      const maxDev = Math.max(...phis.map(Math.abs));
      const ok =
        Math.abs(deg(mean)) <= c['laplace-librates'].centerTolDeg &&
        deg(maxDev) < c['laplace-librates'].bound;
      rows.push(
        row(
          c['laplace-librates'],
          [sig(180 + deg(mean), 5), sig(deg(maxDev), 5)],
          ok,
          'mean of the argument and its largest departure from 180, degrees'
        )
      );
      rows.push(
        row(
          c['primary-kind'],
          kind,
          null,
          `Jupiter is built in the ${physics.stars.includes(jup) ? 'stars' : 'gas_giants'} list; ${physics.stars.length} star(s), ${physics.gas_giants.length} gas giant(s)`
        )
      );
    } else {
      const g = buildGalileanA();
      const ratio = el0[1].a / g;
      rows.push(
        row(
          c['europa-out'],
          ratio,
          within(ratio, c['europa-out'].value, c['europa-out'].tolerance),
          "Europa's axis over the lock's"
        )
      );
      const net = phi[phi.length - 1][1] - phi[0][1];
      const ok =
        Math.abs(deg(net)) >= c['laplace-circulates-once'].range[0] &&
        Math.abs(deg(net)) <= c['laplace-circulates-once'].range[1];
      rows.push(
        row(
          c['laplace-circulates-once'],
          sig(deg(net), 5),
          ok,
          `unwrapped change of the argument over ${sig(until / PIo, 4)} Io orbits, degrees`
        )
      );
      // straight-line fit over the whole window
      const n = phi.length;
      const mt = phi.reduce((x, p) => x + p[0], 0) / n;
      const mp = phi.reduce((x, p) => x + p[1], 0) / n;
      const slope =
        phi.reduce((x, p) => x + (p[0] - mt) * (p[1] - mp), 0) /
        phi.reduce((x, p) => x + (p[0] - mt) ** 2, 0);
      const perIo = Math.abs(deg(slope * PIo));
      rows.push(
        row(
          c['rate-estimate'],
          perIo,
          within(perIo, c['rate-estimate'].value, c['rate-estimate'].tolerance),
          'degrees per Io orbit, fit over 46 orbits'
        )
      );
    }
    const ok = moons.every(
      (m, i) =>
        live(m) &&
        stable.min[i] >= 0.95 * stable.a[i] &&
        stable.max[i] <= 1.05 * stable.a[i]
    );
    rows.push(
      row(
        c.stable,
        stable.max.map((x, i) => sig(x / stable.a[i], 5)),
        ok
      )
    );
    return result(
      id,
      rate,
      rows,
      out.plan,
      out.steps,
      steps200(PIo, out.plan.step),
      "Io's orbit"
    );
  };
}
function buildGalileanA() {
  // Europa's axis in the lock, read from a fresh build of the lock
  const s = buildAt('galilean-resonance', 1);
  const jup = all().find(b => b.name === 'Jupiter');
  return elements(
    all().find(b => b.name === 'Europa'),
    jup,
    s.gravitational_constant
  ).a;
}

function pluto({ rate, seed }) {
  const c = claimsOf('pluto-and-neptune');
  const s = buildAt('pluto-and-neptune', seed);
  const G = s.gravitational_constant;
  const sun = physics.stars[0];
  const nep = named(physics.planets, 'Neptune');
  const plu = named(physics.planets, 'Pluto');
  const wan = named(physics.planets, 'Unbound Wanderer');
  const rows = [];
  rows.push(
    row(
      c.bodies,
      physics.planets.length,
      physics.planets.length === c.bodies.value && physics.stars.length === 1
    )
  );
  const eN = elements(nep, sun, G);
  const eP = elements(plu, sun, G);
  const eW = elements(wan, sun, G);
  rows.push(
    row(
      c['neptune-axis'],
      eN.a / AU,
      within(eN.a / AU, c['neptune-axis'].value, c['neptune-axis'].tolerance),
      'AU'
    )
  );
  rows.push(
    row(
      c['pluto-axis'],
      eP.a / AU,
      within(eP.a / AU, c['pluto-axis'].value, c['pluto-axis'].tolerance),
      'AU'
    )
  );
  const until = 37500;
  const lN = unwrapper();
  const lP = unwrapper();
  const f = {};
  const phis = [];
  let minSep = Infinity;
  const PN = TAU / Math.sqrt(eN.mu / eN.a ** 3);
  const out = run(
    s,
    rate,
    seed,
    until,
    sampleEvery(PN / 200, () => {
      const a = elements(nep, sun, G);
      const b = elements(plu, sun, G);
      f.n ??= lN(a.longitude);
      f.p ??= lP(b.longitude);
      lN(a.longitude);
      lP(b.longitude);
      phis.push(wrap(3 * b.lambda - 2 * a.lambda - b.varpi - Math.PI));
      minSep = Math.min(minSep, dist(nep, plu));
    })
  );
  const tEnd = physics.getSimulationTime();
  const tn = (lN(elements(nep, sun, G).longitude) - f.n) / TAU;
  const tp = (lP(elements(plu, sun, G).longitude) - f.p) / TAU;
  const ratio = tn / tp;
  rows.push(
    row(
      c['period-ratio'],
      ratio,
      within(ratio, c['period-ratio'].value, c['period-ratio'].tolerance),
      `Neptune ${sig(tn, 5)} turns, Pluto ${sig(tp, 5)} turns in ${sig(tEnd, 6)} t`
    )
  );
  const planUnit = out.plan;
  const dtFrame = planUnit.substeps * planUnit.step;
  const yearT = tEnd / tn / 164.79; // t per model year, from Neptune
  const perSecond = (dtFrame * Number(rate)) / yearT;
  rows.push(
    row(
      c['years-per-second'],
      perSecond,
      within(
        perSecond,
        c['years-per-second'].value,
        c['years-per-second'].tolerance
      ),
      `${sig(dtFrame * Number(rate), 5)} t per second at ${rate} frames a second, ${sig(yearT, 5)} t per model year`
    )
  );
  const mean = phis.reduce((x, y) => x + y, 0) / phis.length;
  const maxDev = Math.max(...phis.map(Math.abs));
  rows.push(
    row(
      c['argument-librates'],
      [sig(180 + deg(mean), 5), sig(deg(maxDev), 5)],
      Math.abs(deg(mean)) <= 10 && deg(maxDev) < c['argument-librates'].bound,
      'mean of the argument and its largest departure from 180, degrees'
    )
  );
  longPluto(rows, c, s, rate, seed, G, eN);
  rows.push(
    row(
      c.stable,
      sig(minSep / AU, 5),
      [nep, plu, wan].every(live) && minSep / AU > 10,
      'minimum Pluto-Neptune separation, AU'
    )
  );
  rows.push(
    row(
      c['wanderer-bound'],
      { energy: sig(eW.energy, 5), aOverNeptune: sig(eW.a / eN.a, 5) },
      null,
      eW.energy < 0
        ? 'bound (negative specific energy): the name misleads'
        : 'unbound'
    )
  );
  return result(
    'pluto-and-neptune',
    rate,
    rows,
    out.plan,
    out.steps,
    steps200(PN, out.plan.step),
    "Neptune's orbit"
  );
}

/** Two libration periods of the 3:2 argument and the mean-longitude periods over them. */
function longPluto(rows, c, s0, rate, seed, G, eN0) {
  buildAt('pluto-and-neptune', seed);
  const sun = physics.stars[0];
  const nep = named(physics.planets, 'Neptune');
  const plu = named(physics.planets, 'Pluto');
  const yearT = TAU / Math.sqrt(eN0.mu / eN0.a ** 3) / 164.79;
  const until = 2 * 19670 * yearT;
  const lN = unwrapper();
  const lP = unwrapper();
  const f = {};
  const devs = [];
  const out = run(
    s0,
    rate,
    seed,
    until,
    sampleEvery(10 * yearT, () => {
      const a = elements(nep, sun, G);
      const b = elements(plu, sun, G);
      f.n ??= lN(a.lambda);
      f.p ??= lP(b.lambda);
      lN(a.lambda);
      lP(b.lambda);
      devs.push(wrap(3 * b.lambda - 2 * a.lambda - b.varpi - Math.PI));
    })
  );
  const tEnd = physics.getSimulationTime();
  const tn = (lN(elements(nep, sun, G).lambda) - f.n) / TAU;
  const tp = (lP(elements(plu, sun, G).lambda) - f.p) / TAU;
  const ratio = tn / tp;
  rows.push(
    row(
      c['period-ratio-long'],
      ratio,
      within(ratio, 1.5, c['period-ratio-long'].tolerance),
      `Neptune ${sig(tn, 6)} turns, Pluto ${sig(tp, 6)} turns of mean longitude in ${sig(tEnd / yearT, 6)} model years`
    )
  );
  const mean = devs.reduce((x, y) => x + y, 0) / devs.length;
  const maxDev = Math.max(...devs.map(Math.abs));
  rows.push(
    row(
      c['argument-librates-long'],
      [sig(180 + deg(mean), 5), sig(deg(maxDev), 5)],
      Math.abs(deg(mean)) <= 10 &&
        deg(maxDev) < c['argument-librates-long'].bound,
      `mean of the argument and its largest departure from 180, degrees, over ${sig(tEnd / yearT, 6)} model years (${out.steps} steps)`
    )
  );
  const lo = Math.min(...devs.map(x => 180 + deg(x)));
  const hi = Math.max(...devs.map(x => 180 + deg(x)));
  const secs =
    (19670 * yearT) / (out.plan.substeps * out.plan.step * Number(rate));
  rows.push(
    row(
      c['libration-in-play'],
      { rangeDeg: [sig(lo, 4), sig(hi, 4)], libSeconds: sig(secs, 4) },
      null,
      `argument ranged ${sig(lo, 4)} to ${sig(hi, 4)} degrees (published amplitude 82); one published libration period is ${sig(secs, 4)} s of play at ${rate} frames a second`
    )
  );
}

function trojans({ rate, seed }) {
  const c = claimsOf('jupiter-trojans');
  const s = buildAt('jupiter-trojans', seed);
  const G = s.gravitational_constant;
  const sun = physics.stars[0];
  const jup = physics.gas_giants[0];
  const by = n => all().find(b => b.name === n);
  const probes = ['L4 probe', 'Patroclus', 'L3 probe', 'Wide orbit probe'].map(
    by
  );
  const eJ = elements(jup, sun, G);
  const PJ = TAU / Math.sqrt(eJ.mu / eJ.a ** 3);
  const rows = [];
  rows.push(
    row(
      c.bodies,
      probes.filter(Boolean).length,
      probes.every(Boolean) && probes.length === c.bodies.value
    )
  );
  const rel = b =>
    wrap(
      Math.atan2(b.pos.y - sun.pos.y, b.pos.x - sun.pos.x) -
        Math.atan2(jup.pos.y - sun.pos.y, jup.pos.x - sun.pos.x)
    );
  const a0 = probes.map(rel);
  const l3 = Math.abs(deg(Math.abs(a0[2]) - Math.PI));
  rows.push(
    row(
      c['l3-start'],
      l3,
      within(l3, 1, c['l3-start'].tolerance),
      'degrees from L3 at t = 0'
    )
  );
  const until = 25 * PJ;
  let l4max = 0;
  let l3max = 0;
  const pat = [];
  const wideU = unwrapper();
  let wideLo = Infinity;
  let wideHi = -Infinity;
  const out = run(
    s,
    rate,
    seed,
    until,
    sampleEvery(PJ / 200, t => {
      const r = probes.map(rel);
      l4max = Math.max(l4max, Math.abs(deg(r[0]) - 60));
      l3max = Math.max(l3max, deg(Math.PI - Math.abs(r[2])));
      pat.push([t, deg(r[1])]);
      const w = wideU(r[3]);
      wideLo = Math.min(wideLo, w);
      wideHi = Math.max(wideHi, w);
    })
  );
  rows.push(
    row(
      c['l4-holds'],
      l4max,
      l4max <= c['l4-holds'].bound,
      'largest departure from 60 degrees in the rotating frame'
    )
  );
  rows.push(
    row(
      c['l3-leaves'],
      l3max,
      l3max > c['l3-leaves'].threshold,
      'largest departure from 180 degrees'
    )
  );
  // Patroclus: the time between successive minima of its angle from Jupiter (it starts at one),
  // each refined by a parabola through three samples.
  const mins = pat[1] && pat[1][1] > pat[0][1] ? [pat[0][0]] : [];
  for (let i = 1; i < pat.length - 1; i++) {
    if (pat[i][1] < pat[i - 1][1] && pat[i][1] <= pat[i + 1][1]) {
      const [y0, y1, y2] = [pat[i - 1][1], pat[i][1], pat[i + 1][1]];
      const h = pat[i][0] - pat[i - 1][0];
      const d = y0 - 2 * y1 + y2;
      mins.push(pat[i][0] + (d ? (h * (y0 - y2)) / (2 * d) : 0));
    }
  }
  const per =
    mins.length > 1
      ? (mins[mins.length - 1] - mins[0]) / (mins.length - 1) / PJ
      : null;
  rows.push(
    per === null
      ? notRun(c['patroclus-period'], 'fewer than two minima in the run')
      : row(
          c['patroclus-period'],
          per,
          within(
            per,
            c['patroclus-period'].value,
            c['patroclus-period'].tolerance
          ),
          `${mins.length} minima of the angle (extremum), the first at t = 0; Jupiter year ${sig(PJ, 6)} t`
        )
  );
  const spans = deg(wideHi - wideLo);
  rows.push(
    row(c['wide-circulates'], spans, spans >= 360, 'degrees of unwrapped angle')
  );
  rows.push(
    row(
      c.stable,
      probes.every(live),
      probes.every(live) && live(jup) && live(sun)
    )
  );
  return result(
    'jupiter-trojans',
    rate,
    rows,
    out.plan,
    out.steps,
    steps200(PJ, out.plan.step),
    "Jupiter's orbit"
  );
}

// ring-gap and roche-pass: built state, plus the legs of the tides record.
function legs() {
  return JSON.parse(
    readFileSync(new URL('tests/fixtures/tides/display-record.json', ROOT))
  );
}
function ringGap() {
  const c = claimsOf('ring-gap');
  buildAt('ring-gap', 1);
  const planet = named(physics.gas_giants, 'Ringed planet');
  const rm = named(physics.planets, 'Resonant moon');
  const sh = named(physics.planets, 'Shepherd moon');
  const parts = physics.asteroids.filter(b => /Ring particle/.test(b.name));
  const rows = [];
  const pm = planet.mass / physics.EARTH_MASS_UNIT;
  rows.push(
    row(c['planet-mass'], pm, within(pm, 95.16, c['planet-mass'].tolerance))
  );
  rows.push(row(c['ring-count'], parts.length, parts.length === 200));
  const rs = parts.map(p => dist(p, planet));
  const lo = Math.min(...rs);
  const hi = Math.max(...rs);
  const aR = dist(rm, planet);
  const res = resonanceRadius({ semiMajorAxis: aR, p: 2, q: 1 }).radius;
  rows.push(
    row(
      c['resonance-inside-ring'],
      sig(res, 6),
      res > lo && res < hi,
      `ring ${sig(lo, 5)} to ${sig(hi, 5)} u`
    )
  );
  const aS = dist(sh, planet);
  rows.push(row(c['shepherd-inside-ring'], sig(aS, 6), aS > lo && aS < hi));
  const real = { mimas: 6.6e-8, pan: 8.7e-12 };
  const f = Math.min(
    rm.mass / planet.mass / real.mimas,
    sh.mass / planet.mass / real.pan
  );
  rows.push(
    row(
      c['moons-heavier'],
      sig(f, 4),
      f >= 100,
      `resonant moon ${sig(rm.mass / planet.mass, 4)} of the planet (${sig(rm.mass / planet.mass / real.mimas, 4)} Mimas), shepherd ${sig(sh.mass / planet.mass, 4)} (${sig(sh.mass / planet.mass / real.pan, 4)} Pan)`
    )
  );
  const L = legs().legs ?? [];
  const leg = id => L.find(l => l.id === id);
  const take = (claim, id) => {
    const l = leg(id);
    rows.push(
      l
        ? row(
            claim,
            sig(l.value, 5),
            l.pass,
            `leg ${id} of display-record.json, procedure of tools/tides-scenarios.mjs (seed ${l.seed ?? 1})`
          )
        : notRun(claim, `no leg ${id}`)
    );
  };
  take(c['ring-thins'], 's3.thinning');
  take(c.lane, 's4b.lane');
  take(c['resonance-excites'], 's2.eccentricity');
  take(c['not-empty'], 's6.bodies');
  take(c.control, 's5.control.thinning');
  return {
    rows,
    plan: null,
    steps: 0,
    spp: null,
    watched: 'the resonant moon (the tides tool steps at 0.1)',
  };
}
function rochePass() {
  const c = claimsOf('roche-pass');
  buildAt('roche-pass', 1);
  const planet = named(physics.gas_giants, 'Planet');
  const parts = physics.asteroids.filter(b => /Rubble/.test(b.name));
  const rows = [];
  rows.push(row(c.particles, parts.length, parts.length === 60));
  const mu = physics.physicsSettings?.gravitational_constant;
  const L = legs().legs ?? [];
  const leg = id => L.find(l => l.id === id);
  const clump = {
    x: parts.reduce((t, p) => t + p.pos.x, 0) / parts.length,
    y: parts.reduce((t, p) => t + p.pos.y, 0) / parts.length,
    vx: parts.reduce((t, p) => t + p.vel.x, 0) / parts.length,
    vy: parts.reduce((t, p) => t + p.vel.y, 0) / parts.length,
  };
  const G = mu ?? 3000;
  const r = Math.hypot(clump.x, clump.y);
  const v2 = clump.vx ** 2 + clump.vy ** 2;
  const h = clump.x * clump.vy - clump.y * clump.vx;
  const a = 1 / (2 / r - v2 / (G * planet.mass));
  const e = Math.sqrt(1 - h ** 2 / (G * planet.mass * a));
  const peri = (a * (1 - e)) / planet.radius;
  rows.push(
    row(
      c.periapsis,
      peri,
      within(peri, 1.3, c.periapsis.tolerance),
      `a ${sig(a, 5)} u, e ${sig(e, 5)}`
    )
  );
  for (const [claim, id] of [
    [c['inside-limits'], 'r1.limits'],
    [c.stretch, 'r2.stretch'],
    [c.control, 'r3.control'],
  ]) {
    const l = leg(id);
    rows.push(
      l
        ? row(
            claim,
            sig(l.value, 5),
            l.pass,
            `leg ${id} of display-record.json (seed ${l.seed ?? 1})`
          )
        : notRun(claim, `no leg ${id}`)
    );
  }
  rows.push(
    row(
      c['unbound-start'],
      'see the unbound count in the record',
      null,
      'recorded by the tides tool'
    )
  );
  return {
    rows,
    plan: null,
    steps: 0,
    spp: null,
    watched: 'the clump at periapsis (the tides tool steps at 0.02)',
  };
}

export const MEMBERS = {
  'earth-moon-system': earthMoon,
  'galilean-resonance': galileanLike('galilean-resonance'),
  'broken-laplace-resonance': galileanLike('broken-laplace-resonance'),
  'pluto-and-neptune': pluto,
  'jupiter-trojans': trojans,
  'ring-gap': ringGap,
  'roche-pass': rochePass,
};
export const MEMBER_IDS = Object.keys(MEMBERS);

const staticMember = id => id === 'ring-gap' || id === 'roche-pass';

export function measureMember(
  id,
  { rates = Object.keys(RATES), log = false } = {}
) {
  setTier('full');
  const rows = [];
  let spp = null;
  const t0 = Date.now();
  const runRates = staticMember(id) ? ['60'] : rates;
  const seeds = staticMember(id)
    ? [1]
    : R.drawsRandomly(id)
      ? R.AUDIT_SEEDS
      : [1];
  for (const seed of seeds)
    for (const rate of runRates) {
      const res = MEMBERS[id]({ rate, seed });
      for (const r of res.rows) rows.push({ rate: Number(rate), seed, ...r });
      if (rate === '60' && res.spp)
        spp = { ...res.spp, watched: res.watched, steps: res.steps };
      if (log)
        process.stderr.write(
          `[${id}] ${rate} fps done (${res.steps} steps) ${((Date.now() - t0) / 1000).toFixed(0)} s\n`
        );
    }
  return { id, seeds, rows, stepsPerPeriod: spp };
}

function table(result) {
  const claims = CLAIMS.members[result.id].claims;
  const lines = [`\n== ${result.id} ==`];
  for (const claim of claims) {
    lines.push(
      `${claim.id}  [${JSON.stringify(boundFor(claim)).slice(0, 110)}]`
    );
    for (const r of result.rows.filter(x => x.claim === claim.id)) {
      const v = typeof r.value === 'object' ? JSON.stringify(r.value) : r.value;
      lines.push(
        `    ${String(r.rate).padStart(3)} fps  ${String(v).padEnd(36)} ${r.status}${r.note ? `   ${r.note}` : ''}`
      );
    }
  }
  const v = verdictFrom(
    result.rows,
    claims.filter(x => x.kind !== 'recorded')
  );
  lines.push(
    `verdict: ${v.verdict}${v.failing.length ? `; failing ${v.failing.join(', ')}` : ''}${v.notRun.length ? `; not run ${v.notRun.join(', ')}` : ''}`
  );
  const s = result.stepsPerPeriod;
  if (s)
    lines.push(
      `steps per period at 60 fps (${s.watched}): ${sig(s.stepsPerPeriod, 5)} (period ${sig(s.period, 5)} t, step ${sig(s.step, 5)})${s.finding ? '  FINDING: fewer than 200' : ''}`
    );
  return lines.join('\n');
}

const NO_BROWSER =
  'NOT RUN: no browser run is recorded for this member; the scene record of tools/scene-record.mjs at 1366x800 and 375x812 is left to the browser checks';

/** Each member's disposition after its run, with the one line that says which. */
export const DISPOSITIONS = {
  'earth-moon-system': {
    disposition: 'REFRAME',
    status: 'REVISED',
    reason:
      "The card's claim, not the world, was wrong: 'accurate ... orbital mechanics' sits over a Moon drawn 2.9 Earth radii out (60.3 real) with G = 9000. The card now says which quantities are true (masses, diameters) and which are not (the distance, and G that carries it). A CORRECT world (about 725 u, G re-derived for a stated period) was not built: the tides lessons read this world's numbers, and no capture of both was taken (NOT RUN); the maintainer's choice.",
  },
  'galilean-resonance': {
    disposition: 'REFRAME',
    status: 'REVISED',
    reason:
      "One card number: Europa takes 0.3647% longer than two Io years from the built periods, and the card said 0.37%, outside half a unit of its last digit. The card says 0.36%. The world is untouched. Jupiter stays a star in the model: a run with Jupiter built as a gas giant of the same mass gave the same periods, axes and argument to every printed digit, so a CORRECT row was possible, but it moves broken-laplace-resonance's row, which makes no change here; 470 draws the star as a giant and 461 words the count.",
  },
  'broken-laplace-resonance': {
    disposition: 'KEEP',
    status: 'REVIEWED CLEAR',
    reason:
      'The argument turns by 367 to 368 degrees in 46 Io orbits (committed 288 to 432), a fit of 8.0 degrees an Io orbit against 7.83. No row change.',
  },
  'pluto-and-neptune': {
    disposition: 'REFRAME',
    status: 'REVISED',
    reason:
      "The world passes every committed claim once the run is long enough to hold a libration (two published libration periods, 39,340 model years; the first-run readings failed for the reason in the addendum of moons-claims.json). The third body is bound (specific energy -0.244, axis 1.36 Neptune's); its name misleads, and the when-orbits-lock lesson names it, so the geometry name stays and the card says so, in both languages. A published libration period is 73.7 s of play at the card's pace: the swing is seen over minutes, not within 60 s.",
  },
  'jupiter-trojans': {
    disposition: 'KEEP',
    status: 'REVIEWED CLEAR',
    reason:
      'L4 holds to 1e-6 degrees, the L3 probe leaves (to 157 degrees from L3), Patroclus loops in 12.44 Jupiter years against 12.5, the wide probe circulates. No change.',
  },
  'ring-gap': {
    disposition: 'REFRAME',
    status: 'REVISED',
    reason:
      "The card said the shepherd clears a lane and the ring thins at the resonance; the held legs show neither (lane 0.94 against 0.6, thinning 0.776 against 0.75, excitation 1.12 against 3), and the investigation already says so. A scan of the shepherd's mass ratio at the committed run (3e-5 now: lane 0.94; 1e-4: 0.82; 1.5e-4: 0.43; 2e-4: 0.61; 2.5e-4: 0.69; 3e-4: 0.54; 1e-3: 0.67; 3e-3: 0.68; the control s5 passes at every value) gives no monotone value, so a passing mass would be a lucky draw of one seed and would move the lesson's quoted counts. The card now says what the legs show; the failed list is unchanged.",
  },
  'roche-pass': {
    disposition: 'KEEP',
    status: 'REVIEWED CLEAR',
    reason:
      "Every committed leg passes (stretch 16.2 against 4, control 1.24 against 2). The decision on this scenario's control is not recorded on v4, so it stays REVIEWED and unchanged.",
  },
};

const DISCOVERY = {
  'earth-moon-system':
    "The Moon's pull raises the tide on the near side of the Earth, and in this diagram the cramped orbit makes that pull far stronger than the real one.",
  'galilean-resonance':
    'The Laplace argument stays near 180 degrees while the periods are only near 4:2:1.',
  'broken-laplace-resonance':
    'Move Europa one percent out and the Laplace argument runs through every value once in 46 Io orbits.',
  'pluto-and-neptune':
    "Pluto's resonant argument swings about 180 degrees and never circulates, so conjunctions stay near its aphelion.",
  'jupiter-trojans':
    'A probe at L4 stays in place in the rotating frame while a probe near L3 leaves.',
  'ring-gap':
    'A resonant moon thins a ring at its 2:1 radius a little, and a heavier shepherd does not reliably clear a lane.',
  'roche-pass':
    'A loose clump inside the Roche limit is drawn into a stream at periapsis; the same clump farther out is not.',
};

export function recordFrom(results) {
  const members = {};
  for (const r of results) {
    const claims = CLAIMS.members[r.id].claims;
    members[r.id] = {
      seeds: r.seeds,
      rates: Object.keys(RATES).map(Number),
      stepsPerPeriod: r.stepsPerPeriod
        ? {
            watched: r.stepsPerPeriod.watched,
            period: sig(r.stepsPerPeriod.period, 6),
            step: sig(r.stepsPerPeriod.step, 6),
            stepsPerPeriod: sig(r.stepsPerPeriod.stepsPerPeriod, 6),
            minimum: 200,
            finding: r.stepsPerPeriod.finding,
          }
        : null,
      rows: r.rows,
      discovery: {
        sentence: DISCOVERY[r.id],
        control:
          'NOT RUN: a control run by a student in the browser is left to 476 or 477',
      },
      scene: { status: NO_BROWSER },
      disposition: DISPOSITIONS[r.id],
      verdictSuggested: verdictFrom(
        r.rows,
        claims.filter(x => x.kind !== 'recorded')
      ),
    };
  }
  return {
    format: R.FORMAT,
    claims: CLAIMS_FILE,
    note: 'Measured by tools/scenario-review-moons.mjs against the claims and tolerances committed in moons-claims.json; no bound here was chosen after a run. ring-gap and roche-pass legs are those of tools/tides-scenarios.mjs (display-record.json).',
    members,
  };
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = n => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : undefined);
  const only = arg('--only')?.split(',');
  const rates = arg('--rates')?.split(',');
  const ids = only ?? MEMBER_IDS;
  const results = ids.map(id => measureMember(id, { rates, log: true }));
  for (const r of results) console.log(table(r));
  if (argv.includes('--write')) {
    if (only || rates) throw new Error('--write needs every member and rate');
    writeFileSync(
      new URL(RECORD_FILE, ROOT),
      JSON.stringify(recordFrom(results), null, 2) + '\n'
    );
    console.log(`wrote ${RECORD_FILE}`);
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
