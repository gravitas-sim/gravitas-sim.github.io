#!/usr/bin/env node
// =============================================================================
// The galaxy, cluster and swarm scenarios, measured
// -----------------------------------------------------------------------------
// Builds eleven sandbox scenarios (spiral-galaxy, milky-way-rotation,
// coma-cluster, galactic-collision, the-pinwheel-galaxy-core, tidal-arm-tango,
// star-cluster, stellar-nursery, alien-dyson-swarm-collapse, kessler-cascade,
// star-frisbee) through the page's world builder under a seed, steps the
// unmodified engine the way the page steps it (js/timestep.js frameAdvance,
// then substepPlan, one updatePhysics per piece) at 30, 60 and 120 frames a
// second, and reads each claim of
// tests/fixtures/scenario-review/galaxies-claims.json. That file is the spec:
// its numbers, tolerances and measures are read from it here and are never
// written by this file. The stepping and the row helpers are those of
// tools/scenario-review.mjs. A measure that cannot be computed as written is
// recorded NOT RUN with the reason; nothing is reinterpreted to make it pass.
//
//   node tools/scenario-review-galaxies.mjs                print every member's table
//   node tools/scenario-review-galaxies.mjs --only a,b     only those members
//   node tools/scenario-review-galaxies.mjs --rates 60     only those frame rates
//   node tools/scenario-review-galaxies.mjs --member id    one member, JSON (used by --jobs)
//   node tools/scenario-review-galaxies.mjs --jobs 4 --write   rewrite galaxies-record.json
//
// State sampled during a run: every 30 page frames (half a second of play at
// 60 frames a second), so a 'first time' is read to that granularity.
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as physics from '../js/physics.js';
import { physicsSettings, updatePhysicsSettings } from '../js/engine/state.js';
import { setTier } from '../js/quality.js';
import {
  AU_METERS,
  SIM_UNITS_PER_AU,
  SOLAR_MASS_UNIT,
} from '../js/constants.js';
import {
  fitPowerLaw,
  keplerianSpeed,
  massCenter,
  massDiscrepancy,
  rotationCurvePoints,
  velocityDispersion,
  virialMass,
} from '../js/darkMatter.js';
import { EN } from '../js/i18n/en.js';
import { ES } from '../js/i18n/es.js';
import {
  AUDIT_SEEDS,
  FORMAT,
  RATES,
  boundFor,
  buildAt,
  cardRow,
  countRow,
  dist,
  drawsRandomly,
  elementsAbout,
  notRun,
  planFor,
  row,
  run,
  sig,
  speedOf,
  steps200,
  verdictFrom,
  yearAt,
} from './scenario-review.mjs';

const ROOT = new URL('../', import.meta.url);
export const CLAIMS_FILE =
  'tests/fixtures/scenario-review/galaxies-claims.json';
export const RECORD_FILE =
  'tests/fixtures/scenario-review/galaxies-record.json';
export const CLAIMS = JSON.parse(readFileSync(new URL(CLAIMS_FILE, ROOT)));
const KM_PER_UNIT = AU_METERS / SIM_UNITS_PER_AU / 1000;
const SAMPLE_FRAMES = 30;

const claimsOf = id =>
  Object.fromEntries(CLAIMS.members[id].claims.map(c => [c.id, c]));
const pass = (c, v, ok, note = '') => row(c, v, ok, note);
const suns = b => b.mass / SOLAR_MASS_UNIT;
const LISTS = [
  'bh_list',
  'stars',
  'planets',
  'gas_giants',
  'asteroids',
  'comets',
  'neutron_stars',
  'white_dwarfs',
  'debris',
  'galaxies',
];
const every = () => LISTS.flatMap(l => [...physics[l]]);
const nonHoles = () => every().filter(b => !physics.bh_list.includes(b));
const asPoint = b => ({
  M: b.mass,
  x: b.pos.x,
  y: b.pos.y,
  vx: b.vel.x,
  vy: b.vel.y,
});
const presentSet = () => new Set(every().filter(b => b.alive !== false));
const frac = (n, d) => (d ? n / d : 0);

/** Overlapping pairs by collision radii (rules.overlap). */
function overlaps(bodies = every()) {
  let count = 0;
  for (let i = 0; i < bodies.length; i++)
    for (let j = i + 1; j < bodies.length; j++)
      if (dist(bodies[i], bodies[j]) < bodies[i].radius + bodies[j].radius)
        count++;
  return count;
}

/** Percentile of an ascending-sorted list. */
const pct = (sorted, p) =>
  sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))];

/** The mass centre of a list (position only). */
const centreOfList = list => {
  const c = massCenter(list);
  return { x: c.x, y: c.y, mass: c.mass };
};

/**
 * A body is lost when it is gone from the lists, or ejected: farther than 10
 * times its starting distance (floor 1 u) from the system's mass centre, or, if
 * it was bound to the heaviest body at t = 0, with positive energy about the
 * heaviest body present now. A body unbound at t = 0 is not counted by the
 * energy test (it would be 'ejected' by the first sample).
 */
function lossTracker(bodies) {
  const c0 = centreOfList(bodies);
  const heavy0 = [...every()].sort((a, b) => b.mass - a.mass)[0];
  const G = physicsSettings.gravitational_constant;
  const start = new Map();
  for (const b of bodies) {
    const d0 = Math.max(1, Math.hypot(b.pos.x - c0.x, b.pos.y - c0.y));
    const el =
      heavy0 && heavy0 !== b ? elementsAbout(b, asPoint(heavy0), G) : null;
    start.set(b, { d0, boundAtStart: Boolean(el && el.bound) });
  }
  const gone = new Set();
  const ejected = new Set();
  return {
    gone,
    ejected,
    sample() {
      const here = presentSet();
      const live = [...here].filter(b => start.has(b));
      const c = live.length ? centreOfList(live) : c0;
      const heavy = [...here].sort((a, b) => b.mass - a.mass)[0];
      for (const b of bodies) {
        if (!here.has(b)) {
          gone.add(b);
          continue;
        }
        const s = start.get(b);
        if (Math.hypot(b.pos.x - c.x, b.pos.y - c.y) > 10 * s.d0)
          ejected.add(b);
        else if (s.boundAtStart && heavy && heavy !== b) {
          const el = elementsAbout(b, asPoint(heavy), G);
          if (!el.bound) ejected.add(b);
        }
      }
    },
    lost: () => new Set([...gone, ...ejected]),
  };
}

/** Seconds of play at a frame rate until time t (frames = t / frame advance). */
const secondsAt = (t, plan, rate) =>
  t / (plan.step * plan.substeps) / Number(rate);

/** Drive a member: build, set the sampler step, run, return the plan. */
function drive(settings, rate, seed, until, sample) {
  const plan = run(settings, rate, seed, 0, () => 'stop').plan;
  const sampleStep = plan.step * plan.substeps * SAMPLE_FRAMES;
  let nextT = 0;
  const out = run(settings, rate, seed, until, t => {
    if (t + 1e-12 >= nextT) {
      nextT = t + sampleStep;
      return sample(t, secondsAt(t, plan, rate));
    }
  });
  return out;
}

const withinRow = (c, secs, what) =>
  secs === null
    ? pass(c, 'no event in the run', false, `${what} did not happen`)
    : pass(c, secs, secs <= c.bound, `${what} after ${sig(secs, 4)} s of play`);

/** The text claim: each language's summary holds every needed phrase for it. */
function textRow(c, id) {
  const en = EN[`scenario.${id}.summary`] ?? '';
  const es = ES[`scenario.${id}.summary`] ?? EN[`scenario.${id}.summary`] ?? '';
  const missing = [];
  for (const need of c.needs) {
    const spanish = /^(modelo|24 miembros)/.test(need);
    const text = spanish ? es : en;
    // 'scale model' and 'modelo a escala' are one claim each language; the
    // numbers ('87 kpc', '1/30 kpc') are held in both.
    const both = /kpc/.test(need);
    if (both ? !(en.includes(need) && es.includes(need)) : !text.includes(need))
      missing.push(need);
  }
  return pass(
    c,
    missing.length ? `missing: ${missing.join(', ')}` : 'present',
    missing.length === 0,
    'read from js/i18n/en.js and es.js'
  );
}

const finish = (id, rows, out, spp, watched, extra = {}) => ({
  rows,
  steps: out,
  spp,
  watched,
  ...extra,
});

// -----------------------------------------------------------------------------
// The tracer discs
// -----------------------------------------------------------------------------

function curveState() {
  const bodies = every();
  const center = massCenter(bodies);
  const all = rotationCurvePoints(bodies, center);
  const outermost = all.length ? all[all.length - 1].r : 0;
  let heaviest = null;
  for (const p of all) if (!heaviest || p.mass > heaviest.mass) heaviest = p;
  const central =
    heaviest && heaviest.r < outermost * 0.05 ? heaviest.body : null;
  const points = central ? all.filter(p => p.body !== central) : all;
  const rMax = points.length ? points[points.length - 1].r : 0;
  return {
    bodies,
    center,
    points,
    central,
    fit: fitPowerLaw(points, rMax * 0.25),
  };
}

function disc(id, { rate, seed }) {
  const c = claimsOf(id);
  const rows = [];
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const s0 = curveState();
  const tr0 = s0.points.map(p => p.body);
  rows.push(
    id === 'spiral-galaxy'
      ? countRow(
          c.tracers,
          tr0.length,
          'tracers at t = 0 (every body but the bulge)'
        )
      : null
  );
  // Median radius: the tracer nearest the geometric mean of inner and outer.
  const rs = s0.points.map(p => p.r);
  const rMed = Math.sqrt(Math.min(...rs) * Math.max(...rs));
  const medTracer = s0.points.reduce((a, b) =>
    Math.abs(b.r - rMed) < Math.abs(a.r - rMed) ? b : a
  );
  const orbitT = (2 * Math.PI * medTracer.r) / medTracer.speed;
  const until = 10 * orbitT;
  const inner = s0.points[0];
  const periodInner = (2 * Math.PI * inner.r) / inner.speed;
  if (id === 'spiral-galaxy') {
    const ratios = s0.points.map(
      p => p.speed / keplerianSpeed(s0.bodies, s0.center, p.r, G)
    );
    rows.push(
      cardRow(
        c['visible-speeds'],
        ratios.map(r => sig(r, 5)),
        `worst ratio ${sig(
          ratios.reduce(
            (a, r) => (Math.abs(r - 1) > Math.abs(a - 1) ? r : a),
            1
          ),
          5
        )}`
      )
    );
  } else {
    const mean = s0.points.reduce((a, p) => a + p.speed, 0) / s0.points.length;
    rows.push(
      cardRow(
        c['same-speed'],
        s0.points.map(p => sig(p.speed / mean, 5)),
        `speeds ${sig(Math.min(...s0.points.map(p => p.speed)), 5)} to ${sig(Math.max(...s0.points.map(p => p.speed)), 5)} u/t about mean ${sig(mean, 5)}`
      )
    );
  }
  const slopeC = c.slope ?? c.flat;
  const lossT = lossTracker([...tr0, ...(s0.central ? [s0.central] : [])]);
  const out = drive(settings, rate, seed, until, () => {
    lossT.sample();
  });
  lossT.sample();
  const s1 = curveState();
  const slopes = [s0.fit?.exponent, s1.fit?.exponent];
  rows.push(
    pass(
      slopeC,
      slopes.map(v => sig(v, 4)),
      slopes.every(
        v => v !== undefined && Math.abs(v - slopeC.value) <= slopeC.bound
      ),
      `fit exponent at t = 0 and after 10 orbits at the median radius (${sig(rMed, 4)} u, orbit ${sig(orbitT, 4)} t, run ${sig(until, 5)} t)`
    )
  );
  const stableC = c.stable ?? c['holds-with-halo'];
  rows.push(
    pass(
      stableC,
      { lost: lossT.lost().size },
      lossT.lost().size === 0,
      `${lossT.gone.size} gone, ${lossT.ejected.size} ejected of ${tr0.length + 1} bodies`
    )
  );
  rows.push(textRow(c['scale-model'], id));
  if (id === 'milky-way-rotation') {
    // The halo off.
    const off = buildAt(id, seed);
    updatePhysicsSettings({ galaxy_gravity: 'newtonian' });
    off.galaxy_gravity = 'newtonian';
    const t0 = curveState();
    const bodies = t0.points.map(p => p.body);
    const start = new Map(t0.points.map(p => [p.body, p.r]));
    const lossOff = lossTracker(bodies);
    let firstT = null;
    let firstSecs = null;
    let fracEnd = 0;
    const o2 = drive(off, rate, seed, until, (t, secs) => {
      lossOff.sample();
      const here = presentSet();
      const far = bodies.filter(
        b =>
          !here.has(b) ||
          lossOff.ejected.has(b) ||
          Math.hypot(b.pos.x - t0.center.x, b.pos.y - t0.center.y) >=
            2 * start.get(b)
      );
      fracEnd = frac(far.length, bodies.length);
      if (firstT === null && fracEnd >= c['comes-apart'].threshold) {
        firstT = t;
        firstSecs = secs;
      }
    });
    rows.push(
      pass(
        c['comes-apart'],
        { fractionBeyondTwiceStart: sig(fracEnd, 4), firstT },
        fracEnd >= c['comes-apart'].threshold,
        `halo off (galaxy_gravity newtonian) for ${sig(until, 5)} t; first true at t = ${sig(firstT, 5)}`
      )
    );
    rows.push(withinRow(c['within-60s'], firstSecs, 'the disc coming apart'));
    void o2;
    updatePhysicsSettings({ galaxy_gravity: 'halo' });
  }
  return finish(
    id,
    rows.filter(Boolean),
    out,
    steps200(periodInner, out.plan.step),
    "the innermost tracer's orbit"
  );
}

// -----------------------------------------------------------------------------
// coma-cluster
// -----------------------------------------------------------------------------

function comaState() {
  const members = [...physics.galaxies].filter(b => b.alive !== false);
  const G = physicsSettings.gravitational_constant;
  const c = massCenter(members);
  const R = Math.max(
    ...members.map(b => Math.hypot(b.pos.x - c.x, b.pos.y - c.y))
  );
  const disp = velocityDispersion(members);
  const mDyn = virialMass(disp.meanSquare, R, G);
  const visible = members.reduce((a, b) => a + b.mass, 0);
  return {
    members,
    R,
    disp,
    mDyn,
    visible,
    ratio: massDiscrepancy(mDyn, visible),
  };
}

function coma({ rate, seed }) {
  const c = claimsOf('coma-cluster');
  const settings = buildAt('coma-cluster', seed);
  const s0 = comaState();
  const rows = [];
  rows.push(countRow(c.members, s0.members.length, 'galaxies at t = 0'));
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const tCross = s0.R / Math.sqrt(s0.disp.meanSquare);
  const until = 10 * tCross;
  const loss = lossTracker(s0.members);
  const out = drive(settings, rate, seed, until, () => loss.sample());
  loss.sample();
  const s1 = comaState();
  rows.push(
    pass(
      c.stable,
      { lost: loss.lost().size },
      loss.lost().size === 0,
      `${loss.gone.size} gone, ${loss.ejected.size} ejected; run ${sig(until, 5)} t`
    )
  );
  const [lo, hi] = c['mass-ratio'].range;
  rows.push(
    pass(
      c['mass-ratio'],
      [sig(s0.ratio, 5), sig(s1.ratio, 5)],
      [s0.ratio, s1.ratio].every(r => r >= lo && r <= hi),
      `ratio at t = 0 and at the end; R ${sig(s0.R, 5)} u, <v^2> ${sig(s0.disp.meanSquare, 5)}, dynamical mass ${sig(s0.mDyn / SOLAR_MASS_UNIT, 5)} Msun, visible ${sig(s0.visible / SOLAR_MASS_UNIT, 5)} Msun`
    )
  );
  rows.push(textRow(c['scale-model'], 'coma-cluster'));
  const fastest = Math.max(...s0.members.map(speedOf));
  // The fastest member crosses its own radius in R / v; one crossing is the
  // period the steps are counted against (a cluster has no orbit).
  return finish(
    'coma-cluster',
    rows,
    out,
    steps200(s0.R / fastest, out.plan.step),
    'the fastest member crossing the cluster radius'
  );
}

// -----------------------------------------------------------------------------
// The hole scenes: galactic-collision, the-pinwheel-galaxy-core, tidal-arm-tango
// -----------------------------------------------------------------------------

function nearestHole(b, holes) {
  let best = null;
  for (const h of holes) {
    const d = dist(b, h);
    if (!best || d < best.d) best = { h, d };
  }
  return best;
}

const unit = v => {
  const m = Math.hypot(v.x, v.y);
  return m > 0 ? { x: v.x / m, y: v.y / m } : { x: 0, y: 0 };
};
const turnDeg = (v0, v1) => {
  const a = unit(v0);
  const b = unit(v1);
  return (
    (Math.acos(Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y))) * 180) /
    Math.PI
  );
};

function holeScene(id, { rate, seed, stepless = false }) {
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  const holes0 = [...physics.bh_list];
  const bodies0 = nonHoles();
  const until = CLAIMS.members[id].duration.t;
  rows.push(countRow(c.holes, holes0.length));
  if (c.masses)
    rows.push(cardRow(c.masses, holes0.map(suns), 'each hole at t = 0'));
  if (c.intermediate) {
    const [lo, hi] = c.intermediate.range;
    const m = holes0.map(suns);
    rows.push(
      pass(
        c.intermediate,
        m,
        m.every(x => x >= lo && x <= hi),
        'each hole, solar masses'
      )
    );
  }
  if (c.hundreds) {
    const [lo, hi] = c.hundreds.range;
    rows.push(
      pass(
        c.hundreds,
        bodies0.length,
        bodies0.length >= lo && bodies0.length <= hi,
        'non-hole bodies at t = 0'
      )
    );
  }
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  // Disc radius about the nearest hole, 90% of the non-hole bodies.
  const dn = bodies0.map(b => nearestHole(b, holes0).d).sort((a, b) => a - b);
  const Rd = pct(dn, 0.9);
  const inStream = list => {
    const holes = [...physics.bh_list];
    if (!holes.length) return 0;
    return list.filter(b => holes.every(h => dist(b, h) > 3 * Rd)).length;
  };
  const stream0 = inStream(bodies0);
  const ownGalaxy = h => {
    const mine = bodies0.filter(b => {
      const n = nearestHole(b, holes0);
      if (n.h !== h) return false;
      return elementsAbout(b, asPoint(h), G).bound;
    });
    return frac(mine.length, bodies0.length);
  };
  if (c['two-galaxies']) {
    const f = holes0.map(ownGalaxy);
    rows.push(
      pass(
        c['two-galaxies'],
        f.map(x => sig(x, 4)),
        f.length === 2 && f.every(x => x >= c['two-galaxies'].threshold),
        `share of the non-hole bodies bound to and nearest each hole at t = 0`
      )
    );
  }
  // The fastest bound body about its nearest hole, for the step count.
  let minPeriod = Infinity;
  for (const b of bodies0) {
    const n = nearestHole(b, holes0);
    const el = elementsAbout(b, asPoint(n.h), G);
    if (el.bound && el.period < minPeriod) minPeriod = el.period;
  }
  const sep0 = holes0.length === 2 ? dist(holes0[0], holes0[1]) : 0;
  const v0 = holes0.map(h => ({ ...h.vel }));
  const p0 = holes0.map(h => ({ x: h.pos.x, y: h.pos.y }));
  if (stepless) {
    // The start-of-run readings above need no stepping; the rest are NOT RUN.
    for (const k of ['streams', 'merger', 'within-60s'])
      if (c[k]) rows.push(notRun(c[k], LIMITS[id].reason));
    return finish(
      id,
      rows,
      { steps: 0, plan: planFor(settings, rate) },
      steps200(minPeriod, planFor(settings, rate).step),
      'the shortest-period bound body about its nearest hole at t = 0'
    );
  }
  let maxMove = [0, 0];
  let maxTurn = [0, 0];
  let maxSepChange = 0;
  let streamFirst = null;
  let streamEnd = 0;
  let a2Max = 0;
  let a2First = null;
  const a2 = () => {
    const hs = [...physics.bh_list];
    const bs = nonHoles();
    if (!hs.length || !bs.length) return 0;
    const cm = centreOfList(hs);
    let sx = 0;
    let sy = 0;
    let M = 0;
    for (const b of bs) {
      const phi = Math.atan2(b.pos.y - cm.y, b.pos.x - cm.x);
      sx += b.mass * Math.cos(2 * phi);
      sy += b.mass * Math.sin(2 * phi);
      M += b.mass;
    }
    return Math.hypot(sx, sy) / M;
  };
  const a20 = id === 'the-pinwheel-galaxy-core' ? a2() : 0;
  let mergeT = null;
  const out = drive(settings, rate, seed, until, (t, secs) => {
    for (let i = 0; i < holes0.length; i++) {
      const h = holes0[i];
      if (h.alive === false || !physics.bh_list.includes(h)) continue;
      maxMove[i] = Math.max(
        maxMove[i],
        Math.hypot(h.pos.x - p0[i].x, h.pos.y - p0[i].y)
      );
      maxTurn[i] = Math.max(maxTurn[i], turnDeg(v0[i], h.vel));
    }
    if (physics.bh_list.length < 2 && holes0.length === 2 && mergeT === null)
      mergeT = t;
    if (holes0.length === 2 && physics.bh_list.length === 2)
      maxSepChange = Math.max(
        maxSepChange,
        Math.abs(dist(holes0[0], holes0[1]) - sep0) / sep0
      );
    if (c.streams || c.arms) {
      const here = presentSet();
      const cur = bodies0.filter(b => here.has(b));
      streamEnd = frac(inStream(cur), bodies0.length);
      if (streamFirst === null && streamEnd >= (c.streams ?? c.arms).threshold)
        streamFirst = secs;
    }
    if (c.pinwheel) {
      const a = a2();
      a2Max = Math.max(a2Max, a);
      if (a2First === null && a >= c.pinwheel.threshold) a2First = secs;
    }
  });
  const here = presentSet();
  const cur = bodies0.filter(b => here.has(b));
  streamEnd = frac(inStream(cur), bodies0.length);
  const sc = c.streams ?? c.arms;
  if (sc) {
    rows.push(
      pass(
        sc,
        { atStart: stream0, atEnd: sig(streamEnd, 4) },
        stream0 === 0 && streamEnd >= sc.threshold,
        `bodies beyond 3 disc radii (R_d ${sig(Rd, 5)} u, 90% radius at t = 0) of every hole; ${cur.length} of ${bodies0.length} bodies present at the end`
      )
    );
    rows.push(withinRow(c['within-60s'], streamFirst, 'the stream criterion'));
  }
  if (c.merger) {
    const hs = [...physics.bh_list];
    let note;
    let ok;
    if (hs.length === 2) {
      const el = elementsAbout(hs[1], asPoint(hs[0]), G);
      ok = el.bound;
      note = `holes ${sig(dist(hs[0], hs[1]), 4)} u apart at the end, pair ${el.bound ? 'bound' : 'unbound'}`;
    } else {
      ok = hs.length === 1;
      note = `merged at t = ${sig(mergeT, 5)}`;
    }
    rows.push(
      pass(
        c.merger,
        hs.length === 2 ? 'bound pair or unbound' : 'merged',
        ok,
        note
      )
    );
  }
  if (c.pinwheel) {
    rows.push(
      pass(
        c.pinwheel,
        { start: sig(a20, 4), max: sig(a2Max, 4) },
        a20 < c.pinwheel.bound && a2Max >= c.pinwheel.threshold,
        "second Fourier amplitude of the non-hole bodies about the holes' mass centre"
      )
    );
    rows.push(
      withinRow(c['within-60s'], a2First, 'the amplitude reaching 0.2')
    );
  }
  if (c.slung) {
    const moves = maxMove.map(m => m / sep0);
    rows.push(
      pass(
        c.slung,
        {
          movedOfSeparation: moves.map(x => sig(x, 4)),
          turnDeg: maxTurn.map(x => sig(x, 4)),
        },
        moves.every(m => m >= c.slung.threshold) && maxTurn.every(a => a >= 5),
        'largest position change as a share of the starting separation, and largest velocity-direction change'
      )
    );
  }
  if (c.dance) {
    rows.push(
      pass(
        c.dance,
        {
          turnDeg: maxTurn.map(x => sig(x, 4)),
          separationChange: sig(maxSepChange, 4),
        },
        maxTurn.every(a => a >= 30) && maxSepChange > c.dance.threshold,
        `largest turn of each hole's velocity direction; separation from ${sig(sep0, 5)} u`
      )
    );
  }
  return finish(
    id,
    rows,
    out,
    steps200(minPeriod, out.plan.step),
    'the shortest-period bound body about its nearest hole at t = 0'
  );
}

// -----------------------------------------------------------------------------
// The clusters and swarms
// -----------------------------------------------------------------------------

function halfMassRadius(bodies) {
  const c = centreOfList(bodies);
  const rs = bodies
    .map(b => ({ r: Math.hypot(b.pos.x - c.x, b.pos.y - c.y), m: b.mass }))
    .sort((a, b) => a.r - b.r);
  const total = rs.reduce((a, x) => a + x.m, 0);
  let acc = 0;
  for (const x of rs) {
    acc += x.m;
    if (acc >= total / 2) return x.r;
  }
  return rs[rs.length - 1].r;
}

function starCluster({ rate, seed }) {
  const id = 'star-cluster';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  const small = ['planets', 'gas_giants', 'asteroids'].reduce(
    (a, l) => a + physics[l].length,
    0
  );
  rows.push(
    pass(
      c.stars,
      { stars: physics.stars.length, planetsGiantsAsteroids: small },
      physics.stars.length >= c.stars.threshold && small === 0,
      'Star bodies and (planets + gas giants + asteroids) at t = 0'
    )
  );
  rows.push(
    pass(
      c.remnants,
      {
        whiteDwarfs: physics.white_dwarfs.length,
        neutronStars: physics.neutron_stars.length,
      },
      physics.white_dwarfs.length >= 1 && physics.neutron_stars.length >= 1
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const bodies0 = every();
  let ke = 0;
  let pe = 0;
  for (const b of bodies0) ke += 0.5 * b.mass * (b.vel.x ** 2 + b.vel.y ** 2);
  for (let i = 0; i < bodies0.length; i++)
    for (let j = i + 1; j < bodies0.length; j++)
      pe -=
        (G * bodies0[i].mass * bodies0[j].mass) /
        Math.max(1e-9, dist(bodies0[i], bodies0[j]));
  rows.push(
    pass(
      c.bound,
      sig(ke + pe, 5),
      ke + pe < 0,
      `kinetic ${sig(ke, 5)}, potential ${sig(pe, 5)} at t = 0`
    )
  );
  const rh = halfMassRadius(bodies0);
  const seen0 = new Set();
  const key = (a, b) => (a.id ?? a.name) + '|' + (b.id ?? b.name);
  const idx = new Map(bodies0.map((b, i) => [b, i]));
  const pairKey = (a, b) =>
    idx.get(a) < idx.get(b)
      ? `${idx.get(a)}-${idx.get(b)}`
      : `${idx.get(b)}-${idx.get(a)}`;
  void key;
  for (let i = 0; i < bodies0.length; i++)
    for (let j = i + 1; j < bodies0.length; j++)
      if (dist(bodies0[i], bodies0[j]) < rh / 20)
        seen0.add(pairKey(bodies0[i], bodies0[j]));
  const encounters = new Set();
  const until = CLAIMS.members[id].duration.t;
  const out = drive(settings, rate, seed, until, () => {
    const here = bodies0.filter(
      b => b.alive !== false && physics[listOf(b)]?.includes(b)
    );
    for (let i = 0; i < here.length; i++)
      for (let j = i + 1; j < here.length; j++) {
        if (dist(here[i], here[j]) < rh / 20) {
          const k = pairKey(here[i], here[j]);
          if (!seen0.has(k)) encounters.add(k);
        }
      }
  });
  const here = bodies0.filter(
    b => b.alive !== false && physics[listOf(b)]?.includes(b)
  );
  let binaries = 0;
  const nn = b => {
    let best = null;
    for (const o of here) {
      if (o === b) continue;
      const d = dist(b, o);
      if (!best || d < best.d) best = { o, d };
    }
    return best;
  };
  for (const b of here) {
    const n = nn(b);
    if (!n || nn(n.o)?.o !== b || idx.get(b) > idx.get(n.o)) continue;
    const el = elementsAbout(b, asPoint(n.o), G);
    if (el.bound && n.d < rh / 10) binaries++;
  }
  rows.push(
    pass(
      c.binaries,
      binaries,
      binaries >= c.binaries.threshold,
      `bound mutual-nearest pairs closer than a tenth of the half-mass radius (${sig(rh, 5)} u) at the end; ${here.length} bodies present`
    )
  );
  rows.push(
    pass(
      c.encounters,
      encounters.size,
      encounters.size >= c.encounters.threshold,
      `new pairs within a twentieth of the half-mass radius, sampled every ${SAMPLE_FRAMES} frames`
    )
  );
  let minP = Infinity;
  const cc = centreOfList(bodies0);
  const Mtot = bodies0.reduce((a, b) => a + b.mass, 0);
  for (const b of bodies0) {
    const el = elementsAbout(
      b,
      { M: Mtot - b.mass, x: cc.x, y: cc.y, vx: 0, vy: 0 },
      G
    );
    if (el.bound && el.period < minP) minP = el.period;
  }
  return finish(
    id,
    rows,
    out,
    steps200(minP, out.plan.step),
    'the shortest orbit about the cluster centre (monopole) at t = 0'
  );
}

const LISTNAMES = [
  'stars',
  'planets',
  'gas_giants',
  'asteroids',
  'comets',
  'neutron_stars',
  'white_dwarfs',
  'debris',
  'galaxies',
  'bh_list',
];
const listOf = b => LISTNAMES.find(l => physics[l].includes(b)) ?? 'stars';

function holeSwarm(id, { rate, seed }) {
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  const hole = physics.bh_list[0];
  const swarm0 = nonHoles();
  const until = CLAIMS.members[id].duration.t;
  if (c.hole) rows.push(countRow(c.hole, physics.bh_list.length));
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  if (c.satellites) {
    const light = swarm0.filter(b => suns(b) <= 0.01);
    rows.push(
      pass(
        c.satellites,
        light.length,
        light.length >= c.satellites.threshold,
        `bodies of at most 0.01 Msun at t = 0 (${swarm0.length} non-hole bodies; heaviest ${sig(Math.max(...swarm0.map(suns)), 4)} Msun)`
      )
    );
  }
  if (c['micro-stars']) {
    const [lo, hi] = c['micro-stars'].range;
    rows.push(
      pass(
        c['micro-stars'],
        swarm0.length,
        swarm0.length >= lo && swarm0.length <= hi,
        'bodies other than the hole at t = 0'
      )
    );
  }
  const boundFrac = frac(
    swarm0.filter(b => elementsAbout(b, asPoint(hole), G).bound).length,
    swarm0.length
  );
  const bc = c['orbiting-start'] ?? c.orbiting;
  rows.push(
    pass(
      bc,
      sig(boundFrac, 4),
      boundFrac >= bc.threshold,
      'share bound to the hole at t = 0'
    )
  );
  let minP = Infinity;
  for (const b of swarm0) {
    const el = elementsAbout(b, asPoint(hole), G);
    if (el.bound && el.period < minP) minP = el.period;
  }
  const loss = lossTracker(swarm0);
  let firstGone = null;
  const out = drive(settings, rate, seed, until, (t, secs) => {
    loss.sample();
    if (firstGone === null && loss.gone.size > 0) firstGone = secs;
  });
  loss.sample();
  const gone = loss.gone.size;
  const ejected = loss.ejected.size;
  const left = swarm0.length - gone;
  if (c['falls-in']) {
    rows.push(
      pass(
        c['falls-in'],
        sig(gone / swarm0.length, 4),
        physics.bh_list.length >= 1 &&
          gone / swarm0.length > c['falls-in'].threshold,
        `${gone} of ${swarm0.length} absorbed by 3,000 t; hole present: ${physics.bh_list.length >= 1}`
      )
    );
    rows.push(withinRow(c['within-60s'], firstGone, 'the first absorption'));
  }
  if (c.collisions) {
    rows.push(
      pass(
        c.collisions,
        gone,
        gone >= c.collisions.threshold && physics.bh_list.length >= 1,
        `bodies gone from the lists in ${until} t (mergers or absorption by the hole)`
      )
    );
    rows.push(
      pass(
        c.ejections,
        ejected,
        ejected >= c.ejections.threshold,
        `ejected by the stable rule's definition; hole mass counted in the energy`
      )
    );
    rows.push(
      pass(
        c['debris-cloud'],
        left,
        left >= c['debris-cloud'].threshold,
        `bodies other than the hole present at the end (${swarm0.length} at the start)`
      )
    );
    rows.push(withinRow(c['within-60s'], firstGone, 'the first merger'));
  }
  return finish(
    id,
    rows,
    out,
    steps200(minP, out.plan.step),
    'the shortest orbit about the hole at t = 0'
  );
}

function nursery({ rate, seed }) {
  const id = 'stellar-nursery';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const rows = [];
  const hole = physics.bh_list[0];
  const bodies0 = every();
  const heaviestStar = Math.max(...physics.stars.map(b => b.mass));
  rows.push(
    pass(
      c['young-stars'],
      physics.stars.length,
      physics.stars.length >= c['young-stars'].threshold,
      'Star bodies at t = 0'
    )
  );
  rows.push(
    pass(
      c.hole,
      {
        holes: physics.bh_list.length,
        holeMsun: sig(suns(hole), 4),
        heaviestStarMsun: sig(heaviestStar / SOLAR_MASS_UNIT, 4),
      },
      physics.bh_list.length === 1 && hole.mass >= heaviestStar
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const loss = lossTracker(bodies0.filter(b => b !== hole));
  let firstEj = null;
  const until = CLAIMS.members[id].duration.t;
  let minP = Infinity;
  const G = settings.gravitational_constant;
  for (const b of bodies0) {
    if (b === hole) continue;
    const el = elementsAbout(b, asPoint(hole), G);
    if (el.bound && el.period < minP) minP = el.period;
  }
  const out = drive(settings, rate, seed, until, (t, secs) => {
    loss.sample();
    if (firstEj === null && loss.ejected.size > 0) firstEj = secs;
  });
  loss.sample();
  const survivors = bodies0.filter(
    b => b.alive !== false && physics[listOf(b)]?.includes(b)
  ).length;
  rows.push(
    pass(
      c.survivors,
      sig(survivors / bodies0.length, 4),
      survivors / bodies0.length >= c.survivors.threshold,
      `${survivors} of ${bodies0.length} bodies present at the end of ${until} t`
    )
  );
  rows.push(
    pass(
      c.ejections,
      loss.ejected.size,
      loss.ejected.size >= c.ejections.threshold,
      `${loss.ejected.size} ejected, ${loss.gone.size} gone`
    )
  );
  rows.push(withinRow(c['within-60s'], firstEj, 'the first ejection'));
  return finish(
    id,
    rows,
    out,
    steps200(minP, out.plan.step),
    'the shortest orbit about the hole at t = 0'
  );
}

function frisbee({ rate, seed }) {
  const id = 'star-frisbee';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  const hole = physics.bh_list[0];
  const disc0 = nonHoles();
  const until = CLAIMS.members[id].duration.t;
  rows.push(countRow(c.hole, physics.bh_list.length));
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const cm = centreOfList(disc0);
  const dr = disc0
    .map(b => Math.hypot(b.pos.x - cm.x, b.pos.y - cm.y))
    .sort((a, b) => a - b);
  const Rd = pct(dr, 0.9);
  const discV = massCenter(
    disc0.map(b => ({ ...b, pos: { x: b.vel.x, y: b.vel.y } }))
  );
  const rel = Math.hypot(hole.vel.x - discV.x, hole.vel.y - discV.y);
  const kms = (rel * KM_PER_UNIT * yearAt(G)) / 31557600;
  rows.push(
    cardRow(c.speed, kms, `hole relative speed ${sig(rel, 5)} u/t at t = 0`)
  );
  const d0 = Math.hypot(hole.pos.x - cm.x, hole.pos.y - cm.y);
  let minD = d0;
  let firstIn = null;
  const loss = lossTracker(disc0);
  let minP = Infinity;
  for (const b of disc0) {
    const el = elementsAbout(b, asPoint(hole), G);
    if (el.bound && el.period < minP) minP = el.period;
  }
  const out = drive(settings, rate, seed, until, (t, secs) => {
    const live = disc0.filter(b => b.alive !== false);
    const c2 = centreOfList(live.length ? live : disc0);
    const d = Math.hypot(hole.pos.x - c2.x, hole.pos.y - c2.y);
    minD = Math.min(minD, d);
    if (firstIn === null && d <= Rd) firstIn = secs;
    loss.sample();
  });
  loss.sample();
  const lost = loss.lost().size;
  // The control: the same world with the hole removed.
  buildAt(id, seed);
  const ctl = nonHoles();
  physics.bh_list.splice(0);
  const lossC = lossTracker(ctl);
  drive(settings, rate, seed, until, () => lossC.sample());
  lossC.sample();
  const lostC = lossC.lost().size;
  rows.push(
    pass(
      c.flyby,
      {
        startDistance: sig(d0, 5),
        closest: sig(minD, 5),
        discRadius: sig(Rd, 5),
      },
      d0 > 3 * Rd && minD <= Rd,
      'hole distance from the disc mass centre, against R_d (90% radius of the disc)'
    )
  );
  rows.push(
    pass(
      c.survival,
      { withHole: lost, control: lostC },
      lost > lostC,
      `disc bodies lost (gone or ejected) of ${disc0.length}`
    )
  );
  rows.push(
    withinRow(
      c['within-60s'],
      firstIn,
      'the hole coming within one disc radius'
    )
  );
  return finish(
    id,
    rows,
    out,
    steps200(minP, out.plan.step),
    'the shortest orbit about the hole at t = 0'
  );
}

// -----------------------------------------------------------------------------
// The members
// -----------------------------------------------------------------------------

const MEMBERS = {
  'spiral-galaxy': a => disc('spiral-galaxy', a),
  'milky-way-rotation': a => disc('milky-way-rotation', a),
  'coma-cluster': coma,
  'galactic-collision': a => holeScene('galactic-collision', a),
  'the-pinwheel-galaxy-core': a => holeScene('the-pinwheel-galaxy-core', a),
  'tidal-arm-tango': a => holeScene('tidal-arm-tango', a),
  'star-cluster': starCluster,
  'stellar-nursery': nursery,
  'alien-dyson-swarm-collapse': a => holeSwarm('alien-dyson-swarm-collapse', a),
  'kessler-cascade': a => holeSwarm('kessler-cascade', a),
  'star-frisbee': frisbee,
};
export const MEMBER_IDS = Object.keys(MEMBERS);
if (
  MEMBER_IDS.length !== Object.keys(CLAIMS.members).length ||
  !MEMBER_IDS.every(id => CLAIMS.members[id])
)
  throw new Error(
    'galaxies-claims.json and this runner name different members'
  );

/**
 * Members too slow to step in full at every rate and seed on the machine that
 * ran this: the 970-body collision costs about an hour per run at 30 frames a
 * second. Only the listed rate and seed are stepped; every other combination
 * reads the start of the run and records the stepped claims NOT RUN.
 */
const LIMITS = {
  'galactic-collision': {
    rates: ['30'],
    seeds: ['audit'],
    reason:
      'not stepped: each 3,000 t run of this 970-body scene costs about an hour at 30 frames a second on the machine that made this record, so only seed audit at 30 frames a second was stepped in full; the start-of-run claims are read for every rate and seed',
  },
};

/** Whether the world differs between the two audit seeds, galaxies included (the shared check does not read that list). */
function drawsHere(id) {
  const snap = seed => {
    buildAt(id, seed);
    return JSON.stringify(
      every().map(b => [b.name, b.mass, b.pos.x, b.pos.y, b.vel.x, b.vel.y])
    );
  };
  return snap(AUDIT_SEEDS[0]) !== snap(AUDIT_SEEDS[1]);
}

export const seedsFor = id =>
  drawsRandomly(id) || drawsHere(id) ? AUDIT_SEEDS : [1];

/**
 * Rows whose pass reads a state the world already holds at t = 0, not an event
 * that follows one: the note says so (the status is unchanged; the register
 * does not cite them as passes).
 */
const ARTIFACTS = {
  'galactic-collision': {
    merger:
      'start-overlap artifact, not cited as a pass: the holes merge within the first steps because 3 pairs overlap at t = 0; an event must follow a state absent at t = 0',
    streams:
      'one stepped run only (seed audit, 30 frames a second); not cited as a pass',
    'within-60s':
      'one stepped run only (seed audit, 30 frames a second), within 4 s of its bound; not cited as a pass',
  },
  'star-frisbee': {
    'within-60s':
      'start-state artifact, not cited as a pass: the hole starts 27 u inside a 302 u disc, so it is already within one disc radius at the first sample',
  },
};

/** Add the artifact notes to a member's rows (status and values untouched). */
export function annotate(id, rows) {
  const notes = ARTIFACTS[id];
  if (!notes) return rows;
  return rows.map(r =>
    notes[r.claim] && r.pass === true
      ? { ...r, note: `${r.note}; ${notes[r.claim]}`.replace(/^; /, '') }
      : r
  );
}

export function measureMember(
  id,
  { rates = Object.keys(RATES), log = false } = {}
) {
  setTier('full');
  const seeds = seedsFor(id);
  const rows = [];
  let spp = null;
  const t0 = Date.now();
  for (const seed of seeds)
    for (const rate of rates) {
      const lim = LIMITS[id];
      const res = MEMBERS[id]({
        rate,
        seed,
        stepless: Boolean(
          lim && !(lim.rates.includes(rate) && lim.seeds.includes(seed))
        ),
      });
      for (const r of res.rows) rows.push({ rate: Number(rate), seed, ...r });
      if (rate === '60' || spp === null)
        spp = { ...res.spp, watched: res.watched, steps: res.steps.steps };
      if (log)
        process.stderr.write(
          `[${id}] seed ${seed}, ${rate} fps done (${res.steps.steps} steps, step ${sig(res.steps.plan.step, 4)}) (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`
        );
    }
  return { id, seeds, rows: annotate(id, rows), stepsPerPeriod: spp };
}

function table(result) {
  const claims = CLAIMS.members[result.id].claims;
  const lines = [`\n== ${result.id} (seeds ${result.seeds.join(', ')}) ==`];
  for (const claim of claims) {
    lines.push(
      `${claim.id}  [${JSON.stringify(boundFor(claim)).slice(0, 110)}]`
    );
    for (const r of result.rows.filter(x => x.claim === claim.id)) {
      const v = typeof r.value === 'object' ? JSON.stringify(r.value) : r.value;
      lines.push(
        `    ${String(r.rate).padStart(3)} fps seed ${String(r.seed).padEnd(8)} ${String(v).slice(0, 70).padEnd(46)} ${r.status}${r.note ? `   ${r.note}` : ''}`
      );
    }
  }
  const v = verdictFrom(result.rows, claims);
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
      verdictSuggested: verdictFrom(r.rows, claims),
    };
  }
  return {
    format: FORMAT,
    claims: CLAIMS_FILE,
    note: 'Measured by tools/scenario-review-galaxies.mjs against the claims and tolerances committed in galaxies-claims.json; no bound here was chosen after a run. verdictSuggested is mechanical (KEEP when every row of every claim passes; otherwise the failing and NOT RUN claims are listed and a person decides REFRAME or CORRECT). Scene checks in a browser are recorded separately as NOT RUN.',
    members,
  };
}

function runChild(id, rates) {
  return new Promise((resolve, reject) => {
    const args = [fileURLToPath(import.meta.url), '--member', id];
    if (rates) args.push('--rates', rates);
    const child = spawn(process.execPath, args, {
      cwd: fileURLToPath(ROOT),
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    let out = '';
    child.stdout.on('data', d => (out += d));
    child.on('close', code => {
      const line = out.split('\n').find(l => l.startsWith('MEMBER-RESULT '));
      if (code !== 0 || !line)
        return reject(new Error(`member ${id} exited ${code}`));
      resolve(JSON.parse(line.slice('MEMBER-RESULT '.length)));
    });
  });
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = n => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : undefined);
  if (argv.includes('--text-only')) {
    // Re-read the card-text claims from the catalogs into the record on disk,
    // without stepping anything: a card change flips its own text rows.
    const file = new URL(RECORD_FILE, ROOT);
    const record = JSON.parse(readFileSync(file, 'utf8'));
    for (const [id, spec] of Object.entries(CLAIMS.members)) {
      const texts = Object.fromEntries(
        spec.claims.filter(c => c.kind === 'text').map(c => [c.id, c])
      );
      if (!Object.keys(texts).length) continue;
      const m = record.members[id];
      m.rows = m.rows.map(r => {
        const c = texts[r.claim];
        return c ? { rate: r.rate, seed: r.seed, ...textRow(c, id) } : r;
      });
      m.verdictSuggested = verdictFrom(m.rows, spec.claims);
    }
    writeFileSync(file, JSON.stringify(record, null, 2) + '\n');
    console.log(`refreshed the text claims in ${RECORD_FILE}`);
    return;
  }
  const rates = arg('--rates')?.split(',');
  if (argv.includes('--member')) {
    const res = measureMember(arg('--member'), {
      log: true,
      ...(rates ? { rates } : {}),
    });
    process.stdout.write(`MEMBER-RESULT ${JSON.stringify(res)}\n`);
    return;
  }
  const only = arg('--only')?.split(',');
  const ids = only ?? MEMBER_IDS;
  for (const id of ids)
    if (!MEMBER_IDS.includes(id)) throw new Error(`unknown member ${id}`);
  const jobs = Math.max(1, Number(arg('--jobs') ?? 1));
  const started = Date.now();
  const results = [];
  const queue = [...ids];
  const worker = async () => {
    while (queue.length)
      results.push(await runChild(queue.shift(), arg('--rates')));
  };
  await Promise.all(Array.from({ length: jobs }, worker));
  results.sort((a, b) => MEMBER_IDS.indexOf(a.id) - MEMBER_IDS.indexOf(b.id));
  for (const r of results) console.log(table(r));
  console.log(
    `\nran ${ids.length} member(s) in ${((Date.now() - started) / 1000).toFixed(0)} s`
  );
  if (argv.includes('--write')) {
    if (rates) throw new Error('--write needs every rate');
    if (only && !argv.includes('--update'))
      throw new Error(
        '--write needs every member; use --update to replace some'
      );
    let record = recordFrom(results);
    if (only) {
      // --update: replace just these members in the record already on disk.
      const old = JSON.parse(readFileSync(new URL(RECORD_FILE, ROOT), 'utf8'));
      record = { ...old, members: { ...old.members, ...record.members } };
      record.members = Object.fromEntries(
        MEMBER_IDS.map(id => [id, record.members[id]])
      );
    }
    writeFileSync(
      new URL(RECORD_FILE, ROOT),
      JSON.stringify(record, null, 2) + '\n'
    );
    console.log(`wrote ${RECORD_FILE}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
