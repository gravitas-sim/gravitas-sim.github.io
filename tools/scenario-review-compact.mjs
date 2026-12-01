#!/usr/bin/env node
// =============================================================================
// The compact-object and black-hole scenarios, measured
// -----------------------------------------------------------------------------
// Builds nine sandbox scenarios (gw150914, binary-bh, triple-bh-system,
// neutron-star-collision, white-dwarf-binary, pulsar-system,
// millisecond-pulsar, black-hole-lab, tidal-disruption-event) through the
// page's world builder under a seed, steps the unmodified engine the way the
// page steps it (js/timestep.js frameAdvance, then substepPlan, one
// updatePhysics per piece) at 30, 60 and 120 frames a second, and reads each
// claim of tests/fixtures/scenario-review/compact-claims.json. That file is the
// spec: its numbers, tolerances and measures are read from it here and are
// never written by this file. The stepping and the row helpers are those of
// tools/scenario-review.mjs. A measure that cannot be computed as written is
// recorded NOT RUN with the reason; nothing is reinterpreted to make it pass.
//
//   node tools/scenario-review-compact.mjs                print every member's table
//   node tools/scenario-review-compact.mjs --only a,b     only those members
//   node tools/scenario-review-compact.mjs --write        rewrite compact-record.json
//
// Play seconds are the page frames a run takes divided by the frame rate; a
// frame is one substep plan (planFor), so the count does not depend on the
// machine.
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as physics from '../js/physics.js';
import { setTier } from '../js/quality.js';
import {
  AU_METERS,
  EARTH_MASS_UNIT,
  SIM_UNITS_PER_AU,
  SOLAR_MASS_UNIT,
} from '../js/constants.js';
import { blackHoleFacts } from '../js/blackHolePhysics.js';
import {
  AUDIT_SEEDS,
  FORMAT,
  RATES,
  boundFor,
  buildAt,
  cardRow,
  centreOf,
  countRow,
  dist,
  drawsRandomly,
  elementsAbout,
  notRun,
  row,
  run,
  sig,
  speedOf,
  steps200,
  verdictFrom,
  within,
} from './scenario-review.mjs';

const ROOT = new URL('../', import.meta.url);
export const CLAIMS_FILE = 'tests/fixtures/scenario-review/compact-claims.json';
export const RECORD_FILE = 'tests/fixtures/scenario-review/compact-record.json';
export const CLAIMS = JSON.parse(readFileSync(new URL(CLAIMS_FILE, ROOT)));
const AU = SIM_UNITS_PER_AU;
const M_PER_UNIT = AU_METERS / AU;

const claimsOf = id =>
  Object.fromEntries(CLAIMS.members[id].claims.map(c => [c.id, c]));
const pass = (c, v, ok, note = '') => row(c, v, ok, note);
const suns = b => b.mass / SOLAR_MASS_UNIT;
/** The period of an orbit, or, for a start that is not bound, a circular one at the start separation (a reporting figure, not a claim). */
const withPeriod = el =>
  Number.isFinite(el.period)
    ? el
    : { ...el, period: 2 * Math.PI * Math.sqrt(el.r ** 3 / el.mu) };
const alive = (b, list) => b.alive !== false && physics[list].includes(b);
const asPoint = b => ({
  M: b.mass,
  x: b.pos.x,
  y: b.pos.y,
  vx: b.vel.x,
  vy: b.vel.y,
});

/** Seconds of play a number of steps takes at a frame rate. */
const playSeconds = (steps, plan, rate) => steps / plan.substeps / Number(rate);

/** Separation of a pair at the end of each full turn of its separation vector. */
function turnTracker(a, b) {
  let prev = null;
  let turned = 0;
  let next = 2 * Math.PI;
  const seps = [];
  const times = [];
  return {
    seps,
    times,
    step(t) {
      const ang = Math.atan2(b.pos.y - a.pos.y, b.pos.x - a.pos.x);
      if (prev !== null) {
        let d = ang - prev;
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        turned += d;
      }
      prev = ang;
      while (Math.abs(turned) >= next) {
        seps.push(dist(a, b));
        times.push(t);
        next += 2 * Math.PI;
      }
    },
  };
}

/** The first row of a within-60s claim. */
function withinRow(c, secs, what) {
  return secs === null
    ? pass(c, 'no event in the run', false, `${what} did not happen`)
    : pass(c, secs, secs <= c.bound, `${what} after ${sig(secs, 4)} s of play`);
}

const fractionBound = (bodies, centre, G) =>
  bodies.length === 0
    ? 0
    : bodies.filter(b => b.alive !== false && elementsAbout(b, centre, G).bound)
        .length / bodies.length;

const allMassive = () =>
  [
    'stars',
    'planets',
    'gas_giants',
    'asteroids',
    'neutron_stars',
    'white_dwarfs',
    'bh_list',
  ].flatMap(l => physics[l]);

// -----------------------------------------------------------------------------
// gw150914 and binary-bh
// -----------------------------------------------------------------------------

function holePair(id, { rate, seed }) {
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const holes = [...physics.bh_list];
  const [h0, h1] = holes;
  const rows = [];
  const rowsMass = holes.map(suns);
  rows.push(cardRow(c.masses, rowsMass, 'each hole at t = 0'));
  rows.push(countRow(c.holes, holes.length));
  if (c.jets)
    rows.push(
      pass(
        c.jets,
        `${settings.bh_environment}, show_bh_jets ${settings.show_bh_jets}`,
        settings.bh_environment === 'jet' && settings.show_bh_jets === true
      )
    );
  if (c['jet-directions'])
    rows.push(
      holes.some(h => h.jet_orientation === null)
        ? notRun(
            c['jet-directions'],
            `jet_orientation is null on both holes at t = 0 by design (js/engine/blackHole.js: the look is derived from the body id, not drawn); the drawn position angles are ${holes.map(h => sig(h.appearance?.positionAngleDeg, 4)).join(' and ')} degrees, a fixed function of the id and the same under every seed`
          )
        : pass(
            c['jet-directions'],
            holes.map(h => h.jet_orientation),
            holes.length === 2 &&
              Math.abs(h0.jet_orientation - h1.jet_orientation) > 1e-9,
            'jet_orientation of each hole at t = 0'
          )
    );
  const small = ['planets', 'gas_giants', 'asteroids'].flatMap(l => [
    ...physics[l],
  ]);
  const watched = id === 'binary-bh';
  const until = CLAIMS.members[id].duration.t;
  const tr = turnTracker(h0, h1);
  const seen = new WeakSet();
  let ripples = 0;
  let mergeT = null;
  let mergeSteps = null;
  let remnant = null;
  let boundAt500 = null;
  let steps = 0;
  const sep0 = dist(h0, h1);
  const el0 = withPeriod(elementsAbout(h1, asPoint(h0), G));
  const out = run(settings, rate, seed, until, t => {
    steps++;
    if (mergeT === null) {
      if (
        physics.bh_list.length < 2 ||
        !alive(h0, 'bh_list') ||
        !alive(h1, 'bh_list')
      ) {
        mergeT = t;
        mergeSteps = steps;
        remnant = physics.bh_list[0] ? suns(physics.bh_list[0]) : null;
      } else {
        tr.step(t);
        for (const r of physics.gravity_ripples)
          if (!seen.has(r)) {
            seen.add(r);
            ripples++;
          }
      }
    }
    if (watched && boundAt500 === null && t >= 500) {
      const ctr = centreOf(physics.bh_list);
      boundAt500 = fractionBound(small, ctr, G);
    }
    return !watched && mergeT !== null ? 'stop' : undefined;
  });
  const secs =
    mergeSteps === null ? null : playSeconds(mergeSteps, out.plan, rate);
  const seps = tr.seps;
  let grows = 0;
  for (let k = 1; k < seps.length; k++)
    grows = Math.max(grows, seps[k] / seps[k - 1] - 1);
  const last = seps.length ? seps[seps.length - 1] : null;
  rows.push(
    seps.length === 0
      ? pass(
          c.spiral,
          'no full turn before the merger',
          false,
          `separation at t = 0 was ${sig(sep0, 5)} u`
        )
      : pass(
          c.spiral,
          {
            turns: seps.length,
            worstGrowth: grows,
            lastOverStart: last / sep0,
          },
          grows <= c.spiral.bound && last < 0.5 * sep0,
          `turn-end separations ${seps
            .slice(0, 3)
            .map(s => sig(s, 4))
            .join(', ')} ... ${sig(last, 4)} u; start ${sig(sep0, 5)} u`
        )
  );
  if (c.waves)
    rows.push(
      pass(
        c.waves,
        ripples,
        ripples >= c.waves.threshold,
        `ripples drawn before the merger, ${ripples}`
      )
    );
  const final = physics.bh_list;
  const massOk = final.length === 1 && suns(final[0]) > Math.max(...rowsMass);
  rows.push(
    pass(
      c.merge,
      mergeT === null
        ? 'no merge'
        : { t: mergeT, remnant: suns(final[0] ?? { mass: 0 }) || remnant },
      id === 'gw150914'
        ? mergeT !== null && massOk
        : holes.length === 2 && final.length === 1 && massOk,
      mergeT === null
        ? `${final.length} holes at the end of ${until} t`
        : `merged at t = ${sig(mergeT, 5)}, remnant ${sig(remnant, 5)} Msun, ${final.length} hole(s) at the end`
    )
  );
  if (c['bound-bodies'])
    rows.push(
      pass(
        c['bound-bodies'],
        boundAt500,
        boundAt500 !== null && boundAt500 >= c['bound-bodies'].threshold,
        `${small.length} small bodies built; fraction bound to the pair's centre of mass at 500 t`
      )
    );
  rows.push(withinRow(c['within-60s'], secs, 'the merger'));
  return {
    rows,
    steps: out,
    watched: 'the pair about its centre of mass',
    spp: steps200(el0.period, out.plan.step),
  };
}

// -----------------------------------------------------------------------------
// triple-bh-system
// -----------------------------------------------------------------------------

function tripleBh({ rate, seed }) {
  const id = 'triple-bh-system';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const holes = [...physics.bh_list];
  const rows = [];
  rows.push(cardRow(c.masses, holes.map(suns), 'each hole at t = 0'));
  rows.push(countRow(c.holes, holes.length));
  const R = 150;
  const mMean = holes.reduce((s, h) => s + h.mass, 0) / holes.length;
  const vRef = Math.sqrt((G * mMean) / (Math.sqrt(3) * R));
  rows.push(
    cardRow(
      c.speed,
      holes.map(h => speedOf(h) / vRef),
      `speeds ${holes.map(h => sig(speedOf(h), 4)).join(', ')} u/t against v_ref ${sig(vRef, 4)} u/t`
    )
  );
  // The watched motion is the triangle's turn: one rotation at the mean start speed.
  const meanSpeed = holes.reduce((s, h) => s + speedOf(h), 0) / holes.length;
  const el0 = { period: (2 * Math.PI * R) / meanSpeed };
  let steps = 0;
  let eventAt = null;
  let eventSteps = null;
  let minCount = holes.length;
  const test = () => {
    const live = physics.bh_list;
    minCount = Math.min(minCount, live.length);
    if (live.length !== 2 || minCount >= 3) return false;
    const ctr = centreOf(allMassive());
    const [a, b] = live;
    const far = [a, b].some(
      h => Math.hypot(h.pos.x - ctr.x, h.pos.y - ctr.y) > 1000
    );
    const unbound = !elementsAbout(a, asPoint(b), G).bound;
    return far && unbound;
  };
  const out = run(settings, rate, seed, CLAIMS.members[id].duration.t, t => {
    steps++;
    if (eventAt === null && test()) {
      eventAt = t;
      eventSteps = steps;
    }
  });
  const finalOk = test();
  const secs =
    eventSteps === null ? null : playSeconds(eventSteps, out.plan, rate);
  rows.push(
    pass(
      c['eject-and-merge'],
      { holesAtEnd: physics.bh_list.length, lowestCount: minCount, eventAt },
      finalOk,
      eventAt === null
        ? `never exactly two holes with one beyond 1,000 u and unbound; ${physics.bh_list.length} at the end, fewest ${minCount}`
        : `first true at t = ${sig(eventAt, 5)}`
    )
  );
  rows.push(withinRow(c['within-60s'], secs, 'the ejection with one merger'));
  return {
    rows,
    steps: out,
    watched: 'the triangle: the innermost pair',
    spp: steps200(el0.period, out.plan.step),
  };
}

// -----------------------------------------------------------------------------
// neutron-star-collision and white-dwarf-binary
// -----------------------------------------------------------------------------

function starPair(id, list, { rate, seed }) {
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const pair = [...physics[list]];
  const [a, b] = pair;
  const rows = [];
  if (c.masses)
    rows.push(cardRow(c.masses, pair.map(suns), 'each star at t = 0'));
  rows.push(countRow(c.stars, pair.length));
  const el0 = elementsAbout(b, asPoint(a), G);
  const spp0 = withPeriod(el0);
  const m0 = pair.map(p => p.mass);
  const debris = [...physics.asteroids];
  const names = pair.map(p => p.name);
  const scratch = physics.particlePool.getParticle();
  if (scratch) delete scratch.kilonova_glow;
  const tr = turnTracker(a, b);
  let steps = 0;
  let mergeT = null;
  let mergeSteps = null;
  let unboundAt = null;
  let mAtMerge = null;
  const out = run(settings, rate, seed, CLAIMS.members[id].duration.t, t => {
    steps++;
    if (mergeT === null) {
      if (!alive(a, list) || !alive(b, list)) {
        mergeT = t;
        mergeSteps = steps;
      } else {
        mAtMerge = [a.mass, b.mass];
        tr.step(t);
        if (unboundAt === null && !elementsAbout(b, asPoint(a), G).bound)
          unboundAt = t;
      }
    }
  });
  const secs =
    mergeSteps === null ? null : playSeconds(mergeSteps, out.plan, rate);
  if (id === 'neutron-star-collision') {
    rows.push(
      pass(
        c.bound,
        { energy: el0.energy, e: el0.e, speed: el0.v },
        el0.bound,
        `relative energy at t = 0; the pair is ${el0.bound ? 'bound' : 'unbound'} (a = ${sig(el0.a, 4)} u, e = ${sig(el0.e, 4)})`
      )
    );
    const seps = tr.seps;
    const shrinks = seps.every((s, k) => k === 0 || s < seps[k - 1]);
    rows.push(
      pass(
        c.spiral,
        { turns: seps.length, merged: mergeT !== null },
        seps.length >= 2 && shrinks && mergeT !== null,
        `${seps.length} full turn(s) before contact or the end; turn-end separations ${seps.map(s => sig(s, 4)).join(', ') || 'none'}`
      )
    );
    rows.push(
      pass(
        c.merge,
        mergeT,
        mergeT !== null,
        mergeT === null
          ? 'no merger in 200 t'
          : `merged at t = ${sig(mergeT, 5)}`
      )
    );
    rows.push(
      pass(
        c.kilonova,
        !!scratch?.kilonova_glow,
        mergeT !== null && !!scratch?.kilonova_glow,
        mergeT === null
          ? 'no merger, so no explosion'
          : 'read from the particle the explosion builder takes'
      )
    );
    rows.push(
      pass(
        c.names,
        names,
        names[0] === 'GW170817-A' && names[1] === 'GW170817-B'
      )
    );
  } else {
    rows.push(
      pass(
        c.bound,
        { energy: el0.energy, e: el0.e, firstUnbound: unboundAt },
        el0.bound && unboundAt === null,
        `a = ${sig(el0.a, 4)} u, e = ${sig(el0.e, 4)}, escape speed ${sig(Math.sqrt((2 * G * (a.mass + b.mass)) / el0.r), 4)} u/t against ${sig(el0.v, 4)} u/t at the start; ${unboundAt === null ? 'bound throughout' : `unbound at t = ${sig(unboundAt, 4)}`}`
      )
    );
    const end = mAtMerge ?? [a.mass, b.mass];
    const d = [(end[0] - m0[0]) / m0[0], (end[1] - m0[1]) / m0[1]];
    const gain = Math.max(...d);
    const balanced =
      Math.abs(end[0] - m0[0] + (end[1] - m0[1])) <= 0.01 * m0[0];
    rows.push(
      pass(
        c.accretion,
        d,
        gain >= c.accretion.threshold && Math.min(...d) < 0 && balanced,
        `mass change of each dwarf before any merger (fractions)`
      )
    );
    const ctr = centreOf(
      alive(a, list) && alive(b, list)
        ? pair
        : physics[list].length
          ? physics[list]
          : pair
    );
    const f = fractionBound(debris, ctr, G);
    rows.push(
      pass(
        c.disk,
        f,
        f >= c.disk.threshold,
        `${debris.length} debris bodies built; fraction bound to the pair's centre of mass at the end`
      )
    );
    rows.push(
      mergeT === null
        ? notRun(
            c.supernova,
            'the pair did not merge in the run, so the product cannot be read'
          )
        : pass(
            c.supernova,
            {
              neutronStars: physics.neutron_stars.length,
              whiteDwarfs: physics.white_dwarfs.length,
            },
            supernovaHolds(physics.neutron_stars.length),
            `merged at t = ${sig(mergeT, 5)}; the product is ${physics.neutron_stars.length ? 'a neutron star' : 'not a neutron star'}`
          )
    );
  }
  rows.push(withinRow(c['within-60s'], secs, 'the merger'));
  return {
    rows,
    steps: out,
    watched: 'the pair',
    spp: steps200(spp0.period, out.plan.step),
  };
}

// -----------------------------------------------------------------------------
// pulsar-system and millisecond-pulsar
// -----------------------------------------------------------------------------

function pulsarRun(id, { rate, seed }) {
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const [ns] = physics.neutron_stars;
  const rows = [];
  rows.push(
    pass(
      c.spin,
      ns.pulsar_period,
      ns.pulsar_period <= c.spin.bound,
      `pulsar_period, seconds`
    )
  );
  const centre = asPoint(ns);
  let watchBody;
  let tracked;
  const pair = id === 'millisecond-pulsar';
  if (!pair) {
    const planets = [...physics.planets].sort(
      (p, q) => elementsAbout(p, centre, G).a - elementsAbout(q, centre, G).a
    );
    const el = planets.map(p => elementsAbout(p, centre, G));
    rows.push(countRow(c.planets, planets.length));
    rows.push(
      pass(
        c.tight,
        el.map(e => e.a / AU),
        el.length > 0 && el.every(e => e.a / AU <= c.tight.bound),
        `semi-major axes in AU`
      )
    );
    rows.push(
      cardRow(
        c.published,
        el.map(e => e.a / AU),
        'sorted inner to outer'
      )
    );
    rows.push(
      cardRow(
        c['published-masses'],
        planets.map(p => p.mass / EARTH_MASS_UNIT),
        'sorted inner to outer'
      )
    );
    rows.push(pass(c.name, ns.name, ns.name === 'PSR B1257+12'));
    watchBody = planets[planets.length - 1];
    tracked = [...planets, ...physics.asteroids, ns];
  } else {
    const wd = physics.white_dwarfs[0];
    rows.push(
      pass(
        c.companion,
        {
          neutronStars: physics.neutron_stars.length,
          whiteDwarfs: physics.white_dwarfs.length,
        },
        physics.neutron_stars.length === 1 &&
          physics.white_dwarfs.length === 1 &&
          elementsAbout(wd, centre, G).bound,
        `the white dwarf is ${elementsAbout(wd, centre, G).bound ? 'bound' : 'unbound'} at t = 0 (a = ${sig(elementsAbout(wd, centre, G).a, 4)} u)`
      )
    );
    watchBody = wd;
    tracked = [wd, ns];
  }
  const el0 = elementsAbout(watchBody, centre, G);
  const period = Number.isFinite(el0.period)
    ? el0.period
    : 2 * Math.PI * Math.sqrt(el0.r ** 3 / el0.mu);
  const periods = CLAIMS.members[id].duration.periods;
  const until = periods * period;
  const small = pair ? [...physics.planets, ...physics.asteroids] : [];
  let lost = 0;
  let unboundAt = null;
  let steps = 0;
  const lists = ['planets', 'asteroids', 'neutron_stars', 'white_dwarfs'];
  const out = run(settings, rate, seed, until, t => {
    steps++;
    if (unboundAt === null && steps % 4 === 0) {
      const ctr = asPoint(ns);
      for (const b of pair
        ? [watchBody]
        : tracked.filter(x => x !== ns && physics.planets.includes(x)))
        if (b.alive !== false && !elementsAbout(b, ctr, G).bound) unboundAt = t;
    }
  });
  for (const b of tracked)
    if (!lists.some(l => physics[l].includes(b)) || b.alive === false) lost++;
  if (!pair) {
    rows.push(
      pass(
        c.stable,
        { lost, firstPlanetUnbound: unboundAt },
        lost === 0 && unboundAt === null,
        `${tracked.length} bodies watched over ${periods} periods of the outermost planet (${sig(period, 5)} t each, ${el0.bound ? 'its orbit' : 'a circular estimate at its start distance'})`
      ),
      pass(
        c['play-time'],
        playSeconds(steps, out.plan, rate),
        null,
        `${steps} steps`
      )
    );
  } else {
    const ctr = centreOf([ns, watchBody]);
    const f = fractionBound(small, ctr, G);
    const both = alive(ns, 'neutron_stars') && alive(watchBody, 'white_dwarfs');
    rows.push(
      pass(
        c.debris,
        { count: small.length, boundFraction: f },
        small.length >= 1 && f >= c.debris.threshold,
        `${small.length} bodies placed about the pair at t = 0`
      ),
      pass(
        c.stable,
        { pulsarAndDwarfAlive: both },
        both && unboundAt === null,
        `the dwarf ${unboundAt === null ? 'stayed bound' : `was unbound at t = ${sig(unboundAt, 4)}`}`
      ),
      pass(
        c['play-time'],
        playSeconds(steps, out.plan, rate),
        null,
        `${steps} steps for ${periods} binary periods (${sig(period, 5)} t each)`
      )
    );
  }
  return {
    rows,
    steps: out,
    watched: pair ? 'the white dwarf about the pulsar' : 'the outermost planet',
    spp: steps200(period, out.plan.step),
  };
}

// -----------------------------------------------------------------------------
// black-hole-lab
// -----------------------------------------------------------------------------

const SI = {
  G: 6.6743e-11,
  c: 299792458,
  hbar: 1.054571817e-34,
  kB: 1.380649e-23,
  Msun: 1.98847e30,
  yr: 3.15576e7,
};

function blackHoleLab({ rate, seed }) {
  const id = 'black-hole-lab';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const [hole] = physics.bh_list;
  const orbiters = [...physics.planets];
  const centre = asPoint(hole);
  const rows = [];
  const mSuns = suns(hole);
  rows.push(cardRow(c.mass, mSuns));
  rows.push(countRow(c.orbiters, orbiters.length));
  const el = orbiters.map(o => elementsAbout(o, centre, G));
  rows.push(
    pass(
      c.circular,
      el.map(e => e.e),
      el.every(e => e.e < c.circular.bound),
      'eccentricities at t = 0'
    )
  );
  const rs = blackHoleFacts(mSuns).rsM;
  const dm = orbiters.map(o => (dist(o, hole) * M_PER_UNIT) / rs);
  rows.push(
    pass(
      c.far,
      Math.min(...dm),
      Math.min(...dm) >= c.far.threshold,
      `start distances in Schwarzschild radii: ${dm.map(d => sig(d, 3)).join(', ')}`
    )
  );
  const inner = orbiters.reduce((p, q) =>
    dist(q, hole) < dist(p, hole) ? q : p
  );
  const elIn = elementsAbout(inner, centre, G);
  const tr = turnTracker(hole, inner);
  const until = CLAIMS.members[id].duration.t;
  let steps = 0;
  const out = run(settings, rate, seed, until, t => {
    steps++;
    if (alive(inner, 'planets')) tr.step(t);
  });
  const lost =
    orbiters.filter(o => !alive(o, 'planets')).length +
    (alive(hole, 'bh_list') ? 0 : 1);
  rows.push(pass(c.stable, lost, lost === 0, `bodies lost over ${until} t`));
  const turns = tr.times.length;
  const measured = turns ? tr.times[turns - 1] / turns : null;
  rows.push(
    measured === null
      ? pass(
          c.kepler,
          'no full turn',
          false,
          `Kepler period ${sig(elIn.period, 5)} t`
        )
      : pass(
          c.kepler,
          measured,
          within(measured, elIn.period, c.kepler.tolerance),
          `${turns} turns, mean period against Kepler ${sig(elIn.period, 6)} t`
        )
  );
  const f = blackHoleFacts(mSuns);
  const M = mSuns * SI.Msun;
  const ind = {
    radius: (2 * SI.G * M) / SI.c ** 2 / 1000,
    density: M / ((4 / 3) * Math.PI * ((2 * SI.G * M) / SI.c ** 2) ** 3),
    temperature: (SI.hbar * SI.c ** 3) / (8 * Math.PI * SI.G * M * SI.kB),
    lifetime:
      (5120 * Math.PI * SI.G ** 2 * M ** 3) / (SI.hbar * SI.c ** 4) / SI.yr,
  };
  const got = {
    radius: f.rsKm,
    density: f.density,
    temperature: f.temperature,
    lifetime: f.lifetimeYears,
  };
  for (const k of Object.keys(ind))
    rows.push(
      pass(
        c[k],
        got[k],
        within(got[k], ind[k], c[k].tolerance),
        `independent ${sig(ind[k], 5)}`
      )
    );
  const drawn = (hole.radius * M_PER_UNIT) / rs;
  rows.push(
    pass(
      c['drawn-disc'],
      drawn,
      within(drawn, 1, c['drawn-disc'].tolerance),
      `drawn radius ${sig(hole.radius, 5)} u against horizon ${sig(rs / M_PER_UNIT, 5)} u`
    )
  );
  rows.push(
    pass(
      c['play-time'],
      playSeconds(steps, out.plan, rate),
      null,
      `${steps} steps`
    )
  );
  return {
    rows,
    steps: out,
    watched: 'the innermost orbiter',
    spp: steps200(elIn.period, out.plan.step),
  };
}

// -----------------------------------------------------------------------------
// tidal-disruption-event
// -----------------------------------------------------------------------------

function tidalEvent({ rate, seed }) {
  const id = 'tidal-disruption-event';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const [hole] = physics.bh_list;
  const star = physics.stars[0];
  const centre = asPoint(hole);
  const threshold = 5 * hole.radius;
  const rows = [];
  const mHole = suns(hole);
  rows.push(cardRow(c['hole-mass'], mHole));
  rows.push(
    pass(
      c.supermassive,
      mHole,
      mHole >= c.supermassive.threshold,
      `${sig(mHole, 5)} Msun`
    )
  );
  const approaching =
    physics.stars.length + physics.planets.length + physics.gas_giants.length;
  rows.push(
    pass(
      c.objects,
      approaching,
      approaching >= c.objects.value,
      `${physics.stars.length} star(s), ${physics.planets.length} planet(s), ${physics.gas_giants.length} gas giant(s)`
    )
  );
  const pg = physics.planets.length + physics.gas_giants.length;
  rows.push(pass(c.planets, pg, pg >= c.planets.value));
  const m0 = star.mass;
  const el0 = elementsAbout(star, centre, G);
  let steps = 0;
  let entered = false;
  let minR = Infinity;
  let periSteps = null;
  let prevR = dist(star, hole);
  let exitT = null;
  let massAtExit = null;
  let debrisAtExit = null;
  let gone = false;
  const out = run(settings, rate, seed, 20000, t => {
    steps++;
    const present = alive(star, 'stars');
    if (!present) {
      gone = true;
      exitT = t;
      massAtExit = 0;
      debrisAtExit = physics.debris.length;
      return 'stop';
    }
    const r = dist(star, hole);
    if (r < minR) minR = r;
    if (periSteps === null && r > prevR && minR < prevR) periSteps = steps - 1;
    prevR = r;
    if (r < threshold) entered = true;
    if (entered && r > threshold) {
      exitT = t;
      massAtExit = star.mass;
      debrisAtExit = physics.debris.length;
      return 'stop';
    }
  });
  const lostFraction = massAtExit === null ? null : 1 - massAtExit / m0;
  rows.push(
    lostFraction === null
      ? pass(
          c.torn,
          'the star never left the threshold',
          false,
          'no exit within 20,000 t'
        )
      : pass(
          c.torn,
          lostFraction,
          lostFraction > c.torn.threshold,
          `${gone ? 'the star was absorbed' : `the star kept ${sig(massAtExit / m0, 4)} of its mass`} when it ${gone ? 'went' : 'left 5 hole radii'} (t = ${sig(exitT, 5)}); threshold ${sig(threshold, 5)} u`
        )
  );
  rows.push(
    pass(
      c.debris,
      debrisAtExit,
      debrisAtExit !== null && debrisAtExit >= c.debris.threshold,
      `debris bodies at the exit`
    )
  );
  rows.push(
    pass(
      c['tidal-threshold'],
      minR,
      minR < threshold,
      `closest approach ${sig(minR, 5)} u against the threshold ${sig(threshold, 5)} u (${sig(minR / hole.radius, 4)} hole radii)`
    )
  );
  const periSecs =
    periSteps === null ? null : playSeconds(periSteps, out.plan, rate);
  rows.push(withinRow(c['within-60s'], periSecs, 'the first periapsis'));
  rows.push(
    periSecs === null
      ? pass(c.wait, 'no periapsis', false, 'the star did not turn back')
      : pass(
          c.wait,
          periSecs,
          periSecs >= c.wait.bound,
          `play seconds to periapsis at ${rate} frames a second`
        )
  );
  return {
    rows,
    steps: out,
    watched: 'the star on its infall',
    spp: steps200(el0.period, out.plan.step),
    debris: debrisAtExit,
  };
}

// -----------------------------------------------------------------------------
// The members
// -----------------------------------------------------------------------------

const MEMBERS = {
  gw150914: a => holePair('gw150914', a),
  'binary-bh': a => holePair('binary-bh', a),
  'triple-bh-system': tripleBh,
  'neutron-star-collision': a =>
    starPair('neutron-star-collision', 'neutron_stars', a),
  'white-dwarf-binary': a => starPair('white-dwarf-binary', 'white_dwarfs', a),
  'pulsar-system': a => pulsarRun('pulsar-system', a),
  'millisecond-pulsar': a => pulsarRun('millisecond-pulsar', a),
  'black-hole-lab': blackHoleLab,
  'tidal-disruption-event': tidalEvent,
};
/**
 * The card's "potentially leading to a Type Ia supernova" claim fails only when
 * a merger leaves a neutron star; a heavier surviving white dwarf does not.
 * @param {number} neutronStars - Neutron stars alive after the merger
 * @returns {boolean} Whether the claim holds
 */
export const supernovaHolds = neutronStars => neutronStars === 0;

export const MEMBER_IDS = Object.keys(MEMBERS);
if (
  MEMBER_IDS.length !== Object.keys(CLAIMS.members).length ||
  !MEMBER_IDS.every(id => CLAIMS.members[id])
)
  throw new Error('compact-claims.json and this runner name different members');

/** The seeds a member runs under: the audit pair if it draws, else 1. */
export const seedsFor = id => (drawsRandomly(id) ? AUDIT_SEEDS : [1]);

export function measureMember(
  id,
  { rates = Object.keys(RATES), log = false } = {}
) {
  setTier('full');
  const seeds = seedsFor(id);
  const rows = [];
  let spp = null;
  const t0 = Date.now();
  for (const seed of seeds) {
    const debris = {};
    for (const rate of rates) {
      const res = MEMBERS[id]({ rate, seed });
      for (const r of res.rows) rows.push({ rate: Number(rate), seed, ...r });
      debris[rate] = res.debris;
      if (rate === '60')
        spp = { ...res.spp, watched: res.watched, steps: res.steps.steps };
      if (log)
        process.stderr.write(
          `[${id}] seed ${seed}, ${rate} fps done (${res.steps.steps} steps, step ${sig(res.steps.plan.step, 4)}) (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`
        );
    }
    if (id === 'tidal-disruption-event') {
      const vals = Object.values(debris);
      const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
      const spread =
        mean > 0 ? (Math.max(...vals) - Math.min(...vals)) / mean : Infinity;
      const c = claimsOf(id).debris;
      rows.push({
        rate: 0,
        seed,
        ...row(
          c,
          spread,
          spread <= c.bound,
          `spread of the debris count over 30, 60 and 120 frames a second (${vals.join(', ')}), limit ${c.bound}`
        ),
      });
    }
  }
  return { id, seeds, rows, stepsPerPeriod: spp };
}

// -----------------------------------------------------------------------------
// Output
// -----------------------------------------------------------------------------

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
        `    ${String(r.rate).padStart(3)} fps seed ${String(r.seed).padEnd(8)} ${String(v).slice(0, 60).padEnd(44)} ${r.status}${r.note ? `   ${r.note}` : ''}`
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
    note: 'Measured by tools/scenario-review-compact.mjs against the claims and tolerances committed in compact-claims.json; no bound here was chosen after a run. verdictSuggested is mechanical (KEEP when every row of every claim passes; otherwise the failing and NOT RUN claims are listed and a person decides REFRAME or CORRECT). Scene checks in a browser are recorded separately.',
    members,
  };
}

function main() {
  const argv = process.argv.slice(2);
  const arg = n => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : undefined);
  const only = arg('--only')?.split(',');
  const ids = only ?? MEMBER_IDS;
  for (const id of ids)
    if (!MEMBER_IDS.includes(id)) throw new Error(`unknown member ${id}`);
  const started = Date.now();
  const results = ids.map(id => measureMember(id, { log: true }));
  for (const r of results) console.log(table(r));
  console.log(
    `\nran ${ids.length} member(s) in ${((Date.now() - started) / 1000).toFixed(0)} s`
  );
  if (argv.includes('--write')) {
    if (only) throw new Error('--write needs every member; drop --only');
    writeFileSync(
      new URL(RECORD_FILE, ROOT),
      JSON.stringify(recordFrom(results), null, 2) + '\n'
    );
    console.log(`wrote ${RECORD_FILE}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
