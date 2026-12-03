#!/usr/bin/env node
// =============================================================================
// The generated-population scenarios around one dominant mass, measured
// -----------------------------------------------------------------------------
// Builds twelve sandbox scenarios (supermassive-bh, intermediate-mass-bh,
// sagittarius-a, galactic-center, quasar-cannon, stellar-graveyard,
// compact-object-zoo, supernova-remnant, micro-bh-swarm, hungry-hungry-holes,
// black-hole-billiards, exoplanet-lab) through the page's world builder under a
// seed, steps the unmodified engine the way the page steps it
// (js/timestep.js frameAdvance, then substepPlan, one updatePhysics per piece)
// at 30, 60 and 120 frames a second, and reads each claim of
// tests/fixtures/scenario-review/populations-claims.json. That file is the
// spec: its numbers, tolerances and measures are read from it here and are
// never written by this file. The stepping and the row helpers are those of
// tools/scenario-review.mjs. A measure that cannot be computed as written is
// recorded NOT RUN with the reason; nothing is reinterpreted to make it pass.
//
//   node tools/scenario-review-populations.mjs                print every member's table
//   node tools/scenario-review-populations.mjs --only a,b     only those members
//   node tools/scenario-review-populations.mjs --rates 60     only those frame rates
//   node tools/scenario-review-populations.mjs --member id    one member, JSON (used by --jobs)
//   node tools/scenario-review-populations.mjs --jobs 4 --write   rewrite populations-record.json
//   node tools/scenario-review-populations.mjs --text-only    re-read the card-text claims into the record
//
// The run is read every 10 page frames (a sixth of a second of play at 60
// frames a second), so a 'first time' is read to that granularity; angles and
// distances that a claim needs at every step are read at every step.
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as physics from '../js/physics.js';
import { setTier } from '../js/quality.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { EN } from '../js/i18n/en.js';
import { ES } from '../js/i18n/es.js';
import {
  AUDIT_SEEDS,
  FORMAT,
  RATES,
  allBodies,
  boundFor,
  buildAt,
  cardRow,
  centreOf,
  countRow,
  dist,
  drawsRandomly,
  elementsAbout,
  notRun,
  planFor,
  row,
  run,
  sig,
  steps200,
  verdictFrom,
} from './scenario-review.mjs';

const ROOT = new URL('../', import.meta.url);
export const CLAIMS_FILE =
  'tests/fixtures/scenario-review/populations-claims.json';
export const RECORD_FILE =
  'tests/fixtures/scenario-review/populations-record.json';
export const CLAIMS = JSON.parse(readFileSync(new URL(CLAIMS_FILE, ROOT)));

const claimsOf = id =>
  Object.fromEntries(CLAIMS.members[id].claims.map(c => [c.id, c]));
const pass = (c, v, ok, note = '') => row(c, v, ok, note);
const suns = b => b.mass / SOLAR_MASS_UNIT;
const SAMPLE_FRAMES = 10;
const NON_HOLE = [
  'stars',
  'planets',
  'gas_giants',
  'asteroids',
  'neutron_stars',
  'white_dwarfs',
  'comets',
];
const nonHoleCount = () => NON_HOLE.reduce((n, l) => n + physics[l].length, 0);
const nonHoleBodies = () => NON_HOLE.flatMap(l => physics[l]);
const median = list => {
  const s = [...list].sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : NaN;
};
const asPoint = b => ({
  M: b.mass,
  x: b.pos.x,
  y: b.pos.y,
  vx: b.vel.x,
  vy: b.vel.y,
});
/** Seconds of play a number of steps takes at a frame rate. */
const playSeconds = (steps, plan, rate) => steps / plan.substeps / Number(rate);

/** Overlapping pairs by collision radii (rules.overlap). */
function overlaps(bodies = allBodies()) {
  let count = 0;
  for (let i = 0; i < bodies.length; i++)
    for (let j = i + 1; j < bodies.length; j++)
      if (dist(bodies[i], bodies[j]) < bodies[i].radius + bodies[j].radius)
        count++;
  return count;
}

/** The hole to swarm mass ratio (rules.massRatio). */
function massRatio() {
  const hole = physics.bh_list.reduce((s, h) => s + h.mass, 0);
  const rest = nonHoleBodies().reduce((s, b) => s + b.mass, 0);
  return { hole, rest, ratio: rest ? hole / rest : Infinity };
}

/** The card's own words, read from the catalogs (rules.scale). */
export const cardText = (id, lang) =>
  (lang === 'es' ? ES : EN)[`scenario.${id}.summary`] ??
  EN[`scenario.${id}.summary`];

/** The text claim: the card states its mass scale in both languages. */
export function scaleRow(c, id) {
  const en = cardText(id, 'en');
  const es = cardText(id, 'es');
  const okEn = /scale|stand-in/i.test(en);
  const okEs = /escal|sustituto/i.test(es);
  return pass(
    c,
    { en: okEn, es: okEs },
    okEn && okEs,
    `English ${okEn ? 'states' : 'does not state'} a scale; Spanish ${okEs ? 'states' : 'does not state'} one`
  );
}

/** A tracker of what the run does, read at every step (cheap reads) and every sample. */
function makeTracker(plan, rate) {
  const t = {
    startNonHole: nonHoleCount(),
    startHoles: physics.bh_list.length,
    firstAbsorbSteps: null,
    firstHoleMergeSteps: null,
    firstDebrisSteps: null,
    maxDebris: physics.debris.length,
    maxJet: 0,
    steps: 0,
  };
  t.step = () => {
    t.steps++;
    if (t.firstDebrisSteps === null && physics.debris.length > 0)
      t.firstDebrisSteps = t.steps;
    if (physics.debris.length > t.maxDebris)
      t.maxDebris = physics.debris.length;
    for (const h of physics.bh_list)
      if (h.jet_intensity > t.maxJet) t.maxJet = h.jet_intensity;
  };
  t.sample = () => {
    if (t.firstAbsorbSteps === null && nonHoleCount() < t.startNonHole)
      t.firstAbsorbSteps = t.steps;
    if (t.firstHoleMergeSteps === null && physics.bh_list.length < t.startHoles)
      t.firstHoleMergeSteps = t.steps;
  };
  t.secs = steps => (steps === null ? null : playSeconds(steps, plan, rate));
  t.absorbed = () => t.startNonHole - nonHoleCount();
  return t;
}

/** Step a built world under the page's plan; `onStep` runs every step, `onSample` every 10 frames. */
function watch(settings, rate, seed, until, tr, onStep, onSample) {
  const plan = planFor(settings, rate);
  const every = plan.substeps * SAMPLE_FRAMES;
  const started = Date.now();
  // POPULATIONS_QUICK shortens the run to that fraction, to find a fault in this
  // file; a record is never written from a shortened run.
  const scale = Number(process.env.POPULATIONS_QUICK ?? 1);
  const out = run(settings, rate, seed, until * scale, (time, dt) => {
    tr.step();
    onStep?.(time, dt, tr.steps);
    if (tr.steps % every === 0) {
      tr.sample();
      return onSample?.(time, tr.steps);
    }
  });
  tr.sample();
  return { ...out, ms: Date.now() - started };
}

/** A within-60s row over a first-event step count. */
function withinRow(c, secs, what) {
  return secs === null
    ? pass(c, 'no event in the run', false, `${what} did not happen`)
    : pass(c, secs, secs <= c.bound, `${what} after ${sig(secs, 4)} s of play`);
}

/** The shortest period of a body bound about the dominant mass, outside its radius. */
function fastest(centre, G, bodies, rMin) {
  let best = null;
  for (const b of bodies) {
    const el = elementsAbout(b, centre, G);
    if (!el.bound || el.r * (1 - el.e) <= rMin) continue;
    if (!best || el.period < best.period) best = { ...el, name: b.name };
  }
  return best;
}

/**
 * The periapsis angle a lone bound body turns each orbit (rules.precession).
 * The claim reads the bound body of shortest period with eccentricity above
 * 0.05 and periapsis outside the hole. `probe` is the supplementary reading
 * when there is none: the innermost body with its speed cut to 0.8 of
 * circular, which is a change to the copy and is recorded as a probe, never as
 * the claim's row.
 */
function precessionOf(id, seed, rate, probe = false) {
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const hole = physics.bh_list[0];
  const centre = asPoint(hole);
  let pick = null;
  let largestE = 0;
  let bound = 0;
  for (const l of NON_HOLE)
    for (const b of physics[l]) {
      const el = elementsAbout(b, centre, G);
      if (el.bound) bound++;
      if (el.bound && el.e > largestE) largestE = el.e;
      if (probe) {
        if (el.bound && el.r > 2.2 * hole.radius && (!pick || el.r < pick.el.r))
          pick = { b, l, el };
      } else if (
        el.bound &&
        el.e > 0.05 &&
        el.r * (1 - el.e) > hole.radius &&
        (!pick || el.period < pick.el.period)
      )
        pick = { b, l, el };
    }
  if (!pick) return { none: true, bound, largestE };
  if (probe) {
    pick.b.vel.x = hole.vel.x + 0.8 * (pick.b.vel.x - hole.vel.x);
    pick.b.vel.y = hole.vel.y + 0.8 * (pick.b.vel.y - hole.vel.y);
    pick.el = elementsAbout(pick.b, centre, G);
  }
  // Everything but the hole and this body leaves the copy of the world.
  physics.bh_list.splice(1);
  for (const l of NON_HOLE)
    physics[l].splice(0, physics[l].length, ...(l === pick.l ? [pick.b] : []));
  const angle = () => {
    const rx = pick.b.pos.x - hole.pos.x;
    const ry = pick.b.pos.y - hole.pos.y;
    const vx = pick.b.vel.x - hole.vel.x;
    const vy = pick.b.vel.y - hole.vel.y;
    const mu = G * (hole.mass + pick.b.mass);
    const v2 = vx * vx + vy * vy;
    const r = Math.hypot(rx, ry);
    const ex = ((v2 - mu / r) * rx - (rx * vx + ry * vy) * vx) / mu;
    const ey = ((v2 - mu / r) * ry - (rx * vx + ry * vy) * vy) / mu;
    return Math.atan2(ey, ex);
  };
  const a0 = angle();
  const periods = 3;
  const out = run(settings, rate, seed, periods * pick.el.period, () => {});
  let d = angle() - a0;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return {
    degPerOrbit: Math.abs((d * 180) / Math.PI) / periods,
    period: pick.el.period,
    e: pick.el.e,
    steps: out.steps,
    name: pick.b.name,
  };
}

const precessionRow = (c, p) =>
  p.none
    ? notRun(
        c,
        `no bound body has an eccentricity above 0.05 (the largest of ${p.bound} bound bodies is ${sig(p.largestE, 3)}): every body starts on a circular orbit, so the lone-body measure has no body to read`
      )
    : pass(
        c,
        p.degPerOrbit,
        p.degPerOrbit > c.bound,
        `${p.name} (e ${sig(p.e, 3)}, period ${sig(p.period, 4)} t) turns ${sig(p.degPerOrbit, 3)} degrees an orbit over three orbits`
      );

/** A summary of the whole run, recorded beside the rows. */
function summary(tr, out, settings, extra = {}) {
  return {
    stepsRun: out.steps,
    msPerStep: sig(out.ms / Math.max(1, out.steps), 4),
    absorbed: tr.absorbed(),
    holesStart: tr.startHoles,
    holesEnd: physics.bh_list.length,
    maxDebris: tr.maxDebris,
    maxJetIntensity: sig(tr.maxJet, 4),
    bodiesEnd: nonHoleCount(),
    bodiesStart: tr.startNonHole,
    ...extra,
  };
}

const namesRow = () => {
  const all = allBodies();
  const sNamed = all.filter(b => /^S\d+$/.test(b.name ?? ''));
  const sBad = sNamed.filter(b => !physics.stars.includes(b));
  const kepler = physics.planets.filter(b =>
    /^Kepler-\d+[a-z]$/.test(b.name ?? '')
  );
  const hasA = physics.stars.some(b => / A$/.test(b.name ?? ''));
  const hasB = physics.stars.some(b => / B$/.test(b.name ?? ''));
  return { sNamed, sBad, kepler, pair: hasA && hasB };
};

// -----------------------------------------------------------------------------
// The members
// -----------------------------------------------------------------------------

function supermassive({ rate, seed }) {
  const id = 'supermassive-bh';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  const hole = physics.bh_list[0];
  rows.push(cardRow(c['hole-mass'], suns(hole)));
  rows.push(countRow(c.planets, physics.planets.length));
  rows.push(countRow(c['gas-giants'], physics.gas_giants.length));
  rows.push(countRow(c.asteroids, physics.asteroids.length));
  const mr = massRatio();
  rows.push(
    pass(
      c.dominates,
      mr.ratio,
      mr.ratio >= c.dominates.threshold,
      `hole ${sig(mr.hole / SOLAR_MASS_UNIT, 5)} Msun to swarm ${sig(mr.rest / SOLAR_MASS_UNIT, 5)} Msun`
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  rows.push(
    pass(
      c.disk,
      `${settings.bh_environment}, show_accretion_disk ${settings.show_accretion_disk}`,
      settings.bh_environment === 'accreting' &&
        settings.show_accretion_disk === true
    )
  );
  rows.push(scaleRow(c['mass-scale'], id));
  const spp = fastest(asPoint(hole), G, nonHoleBodies(), hole.radius);
  const plan = planFor(settings, rate);
  const tr = makeTracker(plan, rate);
  const until = CLAIMS.members[id].duration.t;
  const out = watch(settings, rate, seed, until, tr);
  rows.push(
    pass(
      c['tidal-events'],
      tr.maxDebris,
      tr.maxDebris >= c['tidal-events'].threshold,
      `Debris made, at most ${tr.maxDebris} present at once; ${tr.absorbed()} bodies absorbed`
    )
  );
  rows.push(
    withinRow(
      c['within-60s'],
      tr.secs(tr.firstDebrisSteps),
      'the first Debris body'
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the innermost bound body',
    summary(tr, out, settings, { ratio: sig(mr.ratio, 5) })
  );
}

function intermediate({ rate, seed }) {
  const id = 'intermediate-mass-bh';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const hole = physics.bh_list[0];
  const rows = [];
  const m = suns(hole);
  rows.push(cardRow(c['hole-mass'], m));
  rows.push(
    pass(
      c.intermediate,
      m,
      m >= c.intermediate.range[0] && m <= c.intermediate.range[1]
    )
  );
  rows.push(
    pass(
      c.stars,
      physics.stars.length,
      physics.stars.length >= c.stars.threshold,
      `${physics.stars.length} Star bodies; ${physics.planets.length} planets, ${physics.gas_giants.length} gas giants, ${physics.asteroids.length} asteroids`
    )
  );
  const mr = massRatio();
  const share = mr.hole / (mr.hole + mr.rest);
  rows.push(
    pass(
      c.proportions,
      share,
      share <= c.proportions.threshold,
      `the hole holds ${sig(share * 100, 4)}% of the total mass`
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const spp = fastest(asPoint(hole), G, nonHoleBodies(), hole.radius);
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(settings, rate, seed, CLAIMS.members[id].duration.t, tr);
  rows.push(
    withinRow(
      c['within-60s'],
      tr.secs(tr.firstAbsorbSteps),
      'the first absorption'
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the innermost bound body',
    summary(tr, out, settings, { share: sig(share, 5) })
  );
}

function sgrLike(id, { rate, seed }) {
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const hole = physics.bh_list[0];
  const rows = [];
  rows.push(cardRow(c['hole-mass'], suns(hole)));
  const nm = namesRow();
  if (c['s-stars'])
    rows.push(
      pass(
        c['s-stars'],
        nm.sNamed.length,
        nm.sNamed.length >= c['s-stars'].threshold && nm.sBad.length === 0,
        `${nm.sNamed.length} bodies named S-number, ${nm.sBad.length} of them not Star bodies; ${physics.stars.length} Star bodies in all`
      )
    );
  if (c['extreme-orbit']) {
    const es = physics.stars.map(s => elementsAbout(s, asPoint(hole), G).e);
    const best = es.length ? Math.max(...es) : null;
    rows.push(
      best === null
        ? pass(
            c['extreme-orbit'],
            'no Star bodies',
            false,
            'there is no star to have an orbit'
          )
        : pass(
            c['extreme-orbit'],
            best,
            best >= c['extreme-orbit'].threshold,
            `largest Star eccentricity about the hole at t = 0, ${sig(best, 4)}`
          )
    );
  }
  if (c.stars)
    rows.push(
      pass(
        c.stars,
        physics.stars.length,
        physics.stars.length >= c.stars.threshold,
        `${physics.stars.length} Star bodies`
      )
    );
  if (c.compact)
    rows.push(
      pass(
        c.compact,
        `${physics.neutron_stars.length} neutron stars, ${physics.white_dwarfs.length} white dwarfs`,
        physics.neutron_stars.length >= 1 && physics.white_dwarfs.length >= 1
      )
    );
  if (c.debris)
    rows.push(
      pass(
        c.debris,
        physics.asteroids.length,
        physics.asteroids.length >= c.debris.threshold
      )
    );
  if (c.remnants)
    rows.push(
      pass(
        c.remnants,
        `${physics.neutron_stars.length} neutron stars, ${physics.white_dwarfs.length} white dwarfs`,
        physics.neutron_stars.length >= 1 && physics.white_dwarfs.length >= 1
      )
    );
  if (c.names)
    rows.push(
      pass(
        c.names,
        {
          keplerNamed: nm.kepler.length,
          binaryPair: nm.pair,
          sNamedNotStar: nm.sBad.length,
        },
        nm.sBad.length === 0 && (nm.kepler.length === 0 || nm.pair),
        `${nm.kepler.length} planets carry circumbinary names; the world holds ${physics.stars.length} Star bodies${nm.pair ? ', named as a pair' : ', none named as a pair'}`
      )
    );
  if (c.jets)
    rows.push(
      pass(
        c.jets,
        `${settings.bh_environment}, jets ${settings.show_bh_jets}, disk ${settings.show_accretion_disk}`,
        settings.bh_environment === 'jet' &&
          settings.show_bh_jets === true &&
          settings.show_accretion_disk === true
      )
    );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  rows.push(scaleRow(c['mass-scale'], id));
  const spp = fastest(asPoint(hole), G, nonHoleBodies(), hole.radius);
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(settings, rate, seed, CLAIMS.members[id].duration.t, tr);
  const sum = summary(tr, out, settings);
  const claimed = precessionOf(id, seed, rate);
  rows.push(precessionRow(c.relativistic, claimed));
  if (claimed.none) {
    // Supplementary, not a claim: the innermost body with its speed cut to 0.8 of circular.
    const probe = precessionOf(id, seed, rate, true);
    sum.precessionProbe = probe.none
      ? null
      : {
          body: probe.name,
          e: sig(probe.e, 3),
          degPerOrbit: sig(probe.degPerOrbit, 3),
          note: "innermost body at 0.8 of circular speed, alone with the hole, three orbits; a Newtonian orbit gives 0 apart from the integrator's own drift",
        };
  }
  return finish(rows, out, spp, 'the innermost bound body', sum);
}

function quasar({ rate, seed }) {
  const id = 'quasar-cannon';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const hole = physics.bh_list[0];
  const rows = [];
  const m = suns(hole);
  rows.push(
    pass(c.supermassive, m, m >= c.supermassive.threshold, `${sig(m, 4)} Msun`)
  );
  rows.push(
    pass(
      c.cluster,
      physics.stars.length,
      physics.stars.length >= c.cluster.threshold
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  rows.push(scaleRow(c['mass-scale'], id));
  const spp = fastest(asPoint(hole), G, nonHoleBodies(), hole.radius);
  // Each star's distance and the angle it sweeps about the hole.
  const stars0 = [...physics.stars];
  const r0 = stars0.map(s => dist(s, hole));
  const sweep = stars0.map(() => 0);
  const prev = stars0.map(s =>
    Math.atan2(s.pos.y - hole.pos.y, s.pos.x - hole.pos.x)
  );
  const gone = stars0.map(() => null);
  const present = new Set(stars0);
  const plan = planFor(settings, rate);
  const tr = makeTracker(plan, rate);
  const out = watch(
    settings,
    rate,
    seed,
    CLAIMS.members[id].duration.t,
    tr,
    () => {
      for (let i = 0; i < stars0.length; i++) {
        if (gone[i] !== null) continue;
        const s = stars0[i];
        const a = Math.atan2(s.pos.y - hole.pos.y, s.pos.x - hole.pos.x);
        let d = a - prev[i];
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        sweep[i] += Math.abs(d);
        prev[i] = a;
      }
    },
    () => {
      for (let i = 0; i < stars0.length; i++)
        if (gone[i] === null && !physics.stars.includes(stars0[i])) {
          gone[i] = tr.steps;
          present.delete(stars0[i]);
        }
    }
  );
  const survivors = stars0.filter((s, i) => gone[i] === null);
  const ratio = median(survivors.map(s => dist(s, hole))) / median(r0);
  const early = stars0.filter(
    (s, i) => gone[i] !== null && sweep[i] < Math.PI / 2
  );
  rows.push(
    pass(
      c.feeding,
      tr.absorbed(),
      tr.absorbed() >= c.feeding.threshold,
      `${tr.absorbed()} bodies absorbed in the run`
    )
  );
  rows.push(
    pass(
      c['spiral-in'],
      {
        medianRatio: ratio,
        starsAbsorbed: stars0.length - survivors.length,
        absorbedBeforeAQuarterTurn: early.length,
      },
      Number.isFinite(ratio) &&
        ratio < c['spiral-in'].threshold &&
        early.length === 0,
      `median distance of the surviving stars is ${sig(ratio, 4)} of its start; ${early.length} of ${stars0.length - survivors.length} absorbed stars fell in before sweeping a quarter turn`
    )
  );
  rows.push(
    pass(
      c.jet,
      tr.maxJet,
      tr.maxJet > c.jet.threshold && settings.show_bh_jets === true,
      `largest jet_intensity ${sig(tr.maxJet, 4)}; show_bh_jets ${settings.show_bh_jets}`
    )
  );
  rows.push(
    withinRow(
      c['within-60s'],
      tr.secs(tr.firstAbsorbSteps),
      'the first absorption'
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the innermost bound body',
    summary(tr, out, settings)
  );
}

function graveyard({ rate, seed }) {
  const id = 'stellar-graveyard';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  rows.push(countRow(c.holes, physics.bh_list.length));
  rows.push(countRow(c['neutron-stars'], physics.neutron_stars.length));
  rows.push(countRow(c['white-dwarfs'], physics.white_dwarfs.length));
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const holes0 = [...physics.bh_list];
  const start = holes0.map(h => ({ x: h.pos.x, y: h.pos.y }));
  const planets0 = [...physics.planets, ...physics.gas_giants];
  const asteroids0 = physics.asteroids.length;
  const spp = fastest(centreOf(holes0), G, nonHoleBodies(), 20);
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(settings, rate, seed, CLAIMS.members[id].duration.t, tr);
  const alivePlanets = planets0.filter(
    b => physics.planets.includes(b) || physics.gas_giants.includes(b)
  ).length;
  rows.push(
    pass(
      c.survivors,
      alivePlanets,
      alivePlanets >= c.survivors.threshold * planets0.length,
      `${alivePlanets} of ${planets0.length} planets and gas giants present at the end`
    )
  );
  rows.push(
    pass(
      c.debris,
      physics.asteroids.length,
      physics.asteroids.length >= c.debris.threshold,
      `${physics.asteroids.length} of ${asteroids0} asteroids present at the end`
    )
  );
  const moved = holes0.map((h, i) =>
    physics.bh_list.includes(h)
      ? Math.hypot(h.pos.x - start[i].x, h.pos.y - start[i].y) / h.radius
      : null
  );
  const ok = moved.every(m => m !== null && m >= c['holes-move'].threshold);
  rows.push(
    pass(
      c['holes-move'],
      moved,
      ok,
      `displacement over radius for each hole at the end, null where the hole merged`
    )
  );
  const first =
    tr.firstAbsorbSteps === null
      ? tr.firstHoleMergeSteps
      : tr.firstHoleMergeSteps === null
        ? tr.firstAbsorbSteps
        : Math.min(tr.firstAbsorbSteps, tr.firstHoleMergeSteps);
  rows.push(
    withinRow(c['within-60s'], tr.secs(first), 'the first absorption or merger')
  );
  return finish(
    rows,
    out,
    spp,
    'the shortest-period bound body',
    summary(tr, out, settings)
  );
}

function zoo({ rate, seed }) {
  const id = 'compact-object-zoo';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  rows.push(
    pass(
      c.holes,
      physics.bh_list.length,
      physics.bh_list.length >= c.holes.threshold
    )
  );
  rows.push(countRow(c['neutron-stars'], physics.neutron_stars.length));
  rows.push(countRow(c['white-dwarfs'], physics.white_dwarfs.length));
  const distinct = list => new Set(list.map(b => sig(suns(b), 6))).size;
  const dh = distinct(physics.bh_list);
  const dn = distinct(physics.neutron_stars);
  rows.push(
    pass(
      c['various-masses'],
      { holes: dh, neutronStars: dn },
      dh >= c['various-masses'].threshold && dn >= 2,
      `${dh} distinct hole masses of ${physics.bh_list.length}; ${dn} distinct neutron-star masses of ${physics.neutron_stars.length}`
    )
  );
  const holesHere = physics.bh_list.map(suns);
  buildAt(id, AUDIT_SEEDS.find(s => s !== seed) ?? AUDIT_SEEDS[0]);
  const holesThere = physics.bh_list.map(suns);
  rows.push(
    pass(
      c['same-each-load'],
      { here: holesHere, other: holesThere },
      JSON.stringify(holesHere) === JSON.stringify(holesThere),
      `hole masses under seed ${seed} and under ${AUDIT_SEEDS.find(s => s !== seed)}`
    )
  );
  buildAt(id, seed);
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const spp = fastest(centreOf(physics.bh_list), G, nonHoleBodies(), 16);
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(settings, rate, seed, CLAIMS.members[id].duration.t, tr);
  const interacted = tr.absorbed() + (tr.startHoles - physics.bh_list.length);
  rows.push(
    pass(
      c.interact,
      interacted,
      interacted >= c.interact.threshold,
      `${tr.absorbed()} bodies absorbed or merged, ${tr.startHoles - physics.bh_list.length} holes merged`
    )
  );
  const first =
    tr.firstAbsorbSteps === null
      ? tr.firstHoleMergeSteps
      : tr.firstHoleMergeSteps === null
        ? tr.firstAbsorbSteps
        : Math.min(tr.firstAbsorbSteps, tr.firstHoleMergeSteps);
  rows.push(
    withinRow(c['within-60s'], tr.secs(first), 'the first absorption or merger')
  );
  return finish(
    rows,
    out,
    spp,
    'the shortest-period bound body',
    summary(tr, out, settings)
  );
}

function remnant({ rate, seed }) {
  const id = 'supernova-remnant';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const rows = [];
  rows.push(countRow(c['neutron-star'], physics.neutron_stars.length));
  rows.push(countRow(c.planets, physics.planets.length));
  rows.push(countRow(c['gas-giants'], physics.gas_giants.length));
  rows.push(countRow(c['debris-count'], physics.asteroids.length));
  const ns = physics.neutron_stars[0];
  const radial = b => {
    const rx = b.pos.x - ns.pos.x;
    const ry = b.pos.y - ns.pos.y;
    return (
      (rx * (b.vel.x - ns.vel.x) + ry * (b.vel.y - ns.vel.y)) /
      Math.hypot(rx, ry)
    );
  };
  const rocks = [...physics.asteroids];
  const outward = rocks.filter(b => radial(b) > 0).length / rocks.length;
  rows.push(
    pass(
      c.outward,
      outward,
      outward >= c.outward.threshold,
      `${sig(outward * 100, 4)}% of the asteroids move away from the neutron star at t = 0`
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const m0 = median(rocks.map(b => dist(b, ns)));
  const spp = fastest(
    asPoint(ns),
    settings.gravitational_constant,
    nonHoleBodies().filter(b => b !== ns),
    ns.radius
  );
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(settings, rate, seed, CLAIMS.members[id].duration.t, tr);
  const left = rocks.filter(b => physics.asteroids.includes(b));
  const m1 = median(left.map(b => dist(b, ns)));
  rows.push(
    pass(
      c.expands,
      m1 / m0,
      m1 / m0 >= c.expands.threshold,
      `median distance from the neutron star ${sig(m0, 4)} u at t = 0, ${sig(m1, 4)} u at the end (${left.length} of ${rocks.length} asteroids present)`
    )
  );
  rows.push(
    pass(
      c['neutron-star-kept'],
      physics.neutron_stars.includes(ns),
      physics.neutron_stars.includes(ns)
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the innermost bound body',
    summary(tr, out, settings, { medianRatio: sig(m1 / m0, 4) })
  );
}

function microSwarm({ rate, seed }) {
  const id = 'micro-bh-swarm';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  rows.push(countRow(c.holes, physics.bh_list.length));
  rows.push(
    cardRow(c['hole-masses'], physics.bh_list.map(suns), 'each hole at t = 0')
  );
  const least = Math.min(...physics.bh_list.map(suns));
  rows.push(
    pass(
      c['stellar-mass'],
      least,
      least >= c['stellar-mass'].threshold,
      `lightest hole ${sig(least, 3)} Msun, heaviest ${sig(Math.max(...physics.bh_list.map(suns)), 3)} Msun`
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const holes0 = [...physics.bh_list];
  const start = holes0.map(h => ({ x: h.pos.x, y: h.pos.y }));
  const spp = fastest(centreOf(holes0), G, nonHoleBodies(), 10);
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(settings, rate, seed, CLAIMS.members[id].duration.t, tr);
  const mergers = tr.startHoles - physics.bh_list.length;
  rows.push(
    pass(
      c.merge,
      mergers,
      mergers >= c.merge.threshold,
      `${mergers} hole mergers in the run`
    )
  );
  rows.push(
    withinRow(
      c['within-60s'],
      tr.secs(tr.firstHoleMergeSteps),
      'the first hole merger'
    )
  );
  const moved = holes0.map((h, i) =>
    physics.bh_list.includes(h)
      ? Math.hypot(h.pos.x - start[i].x, h.pos.y - start[i].y) / h.radius
      : null
  );
  rows.push(
    pass(
      c['holes-move'],
      moved,
      moved.every(m => m === null || m >= c['holes-move'].threshold),
      `displacement over radius for each hole at the end, null where the hole merged`
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the shortest-period bound body',
    summary(tr, out, settings)
  );
}

function hungry({ rate, seed }) {
  const id = 'hungry-hungry-holes';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  const holes = [...physics.bh_list];
  rows.push(countRow(c.holes, holes.length));
  const d = [];
  for (let i = 0; i < holes.length; i++)
    for (let j = i + 1; j < holes.length; j++) d.push(dist(holes[i], holes[j]));
  d.sort((a, b) => a - b);
  const tol = c.square.tolerance;
  let squareOk = holes.length === 4;
  let note = '';
  if (squareOk) {
    const side = (d[0] + d[1] + d[2] + d[3]) / 4;
    const diag = (d[4] + d[5]) / 2;
    const mx = holes.reduce((s, h) => s + h.pos.x, 0) / 4;
    const my = holes.reduce((s, h) => s + h.pos.y, 0) / 4;
    squareOk =
      d.slice(0, 4).every(x => Math.abs(x - side) <= tol * side) &&
      d.slice(4).every(x => Math.abs(x - diag) <= tol * diag) &&
      Math.abs(diag - side * Math.SQRT2) <= tol * diag &&
      Math.hypot(mx, my) <= tol * side;
    note = `six distances ${d.map(x => sig(x, 4)).join(', ')} u; mean position ${sig(Math.hypot(mx, my), 3)} u from the origin`;
  }
  rows.push(
    pass(
      c.square,
      d.map(x => sig(x, 4)),
      squareOk,
      note
    )
  );
  const meanR =
    holes.reduce((s, h) => s + Math.hypot(h.pos.x, h.pos.y), 0) / holes.length;
  const medR = median(physics.stars.map(s => Math.hypot(s.pos.x, s.pos.y)));
  rows.push(
    pass(
      c.cluster,
      medR / meanR,
      medR < c.cluster.threshold * meanR,
      `stars' median distance from the origin ${sig(medR, 4)} u, holes' mean ${sig(meanR, 4)} u`
    )
  );
  rows.push(countRow(c.stars, physics.stars.length));
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const start = holes.map(h => ({ x: h.pos.x, y: h.pos.y }));
  const stars0 = physics.stars.length;
  const spp = fastest(centreOf(holes), G, nonHoleBodies(), 26);
  const plan = planFor(settings, rate);
  const tr = makeTracker(plan, rate);
  let firstStarGone = null;
  let worst = 0;
  const out = watch(
    settings,
    rate,
    seed,
    CLAIMS.members[id].duration.t,
    tr,
    () => {
      holes.forEach((h, i) => {
        const m =
          Math.hypot(h.pos.x - start[i].x, h.pos.y - start[i].y) / h.radius;
        if (m > worst) worst = m;
      });
    },
    () => {
      if (firstStarGone === null && physics.stars.length < stars0)
        firstStarGone = tr.steps;
    }
  );
  const absorbedStars = stars0 - physics.stars.length;
  rows.push(
    pass(
      c.pulls,
      absorbedStars,
      absorbedStars >= c.pulls.threshold * stars0,
      `${absorbedStars} of ${stars0} stars gone at the end`
    )
  );
  rows.push(
    withinRow(c['within-60s'], tr.secs(firstStarGone), 'the first star')
  );
  rows.push(
    pass(
      c['holes-hold'],
      worst,
      worst <= c['holes-hold'].threshold,
      `largest hole displacement over its radius, ${sig(worst, 4)}`
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the shortest-period bound body',
    summary(tr, out, settings)
  );
}

function billiards({ rate, seed }) {
  const id = 'black-hole-billiards';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  const holes = [...physics.bh_list];
  rows.push(countRow(c.holes, holes.length));
  const masses = holes.map(suns);
  const want = [2000, 25, 25, 25];
  rows.push(
    pass(
      c['small-holes'],
      masses,
      masses.length === 4 &&
        masses.every(
          (m, i) =>
            Math.abs(m - want[i]) <= c['small-holes'].tolerance * want[i]
        ),
      `masses at t = 0`
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const heavy = holes[0];
  const smalls = holes.slice(1);
  const r0 = smalls.map(h => dist(h, heavy));
  const spp = fastest(asPoint(heavy), G, smalls, heavy.radius);
  const sweep = smalls.map(() => 0);
  const prev = smalls.map(h =>
    Math.atan2(h.pos.y - heavy.pos.y, h.pos.x - heavy.pos.x)
  );
  const peak = smalls.map(() => 0);
  const last = smalls.map(() => 0);
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(
    settings,
    rate,
    seed,
    CLAIMS.members[id].duration.t,
    tr,
    () => {
      smalls.forEach((h, i) => {
        if (!physics.bh_list.includes(h)) return;
        const a = Math.atan2(h.pos.y - heavy.pos.y, h.pos.x - heavy.pos.x);
        let d = a - prev[i];
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        sweep[i] += Math.abs(d);
        prev[i] = a;
        const ch = Math.abs(dist(h, heavy) - r0[i]) / r0[i];
        last[i] = ch;
        if (ch > peak[i]) peak[i] = ch;
      });
    }
  );
  rows.push(
    pass(
      c.orbiting,
      sweep,
      sweep.every(s => s >= c.orbiting.threshold),
      `angle swept about the heavy hole by each small hole, radians`
    )
  );
  rows.push(
    pass(
      c.perturb,
      peak,
      peak.every(p => p >= c.perturb.threshold),
      `largest change of each small hole's distance from the heavy one, as a fraction of its start`
    )
  );
  const changed = last.filter(l => l >= c.chaos.threshold).length;
  rows.push(
    pass(
      c.chaos,
      last,
      changed >= 2,
      `${changed} of 3 small holes end with a radius changed by at least 5%`
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the innermost small hole',
    summary(tr, out, settings)
  );
}

function exoplanetLab({ rate, seed }) {
  const id = 'exoplanet-lab';
  const c = claimsOf(id);
  const settings = buildAt(id, seed);
  const G = settings.gravitational_constant;
  const rows = [];
  rows.push(
    pass(
      c.exoplanets,
      physics.planets.length,
      physics.planets.length >= c.exoplanets.threshold
    )
  );
  const hosts = [
    ...physics.stars,
    ...physics.neutron_stars,
    ...physics.white_dwarfs,
  ];
  const isBoundTo = (b, h) => elementsAbout(b, asPoint(h), G).bound;
  const nsPlanets = physics.neutron_stars.length
    ? [...physics.planets, ...physics.gas_giants].filter(b =>
        isBoundTo(b, physics.neutron_stars[0])
      ).length
    : 0;
  rows.push(
    pass(
      c.pulsar,
      { neutronStars: physics.neutron_stars.length, boundPlanets: nsPlanets },
      physics.neutron_stars.length >= 1 && nsPlanets >= 1,
      `${nsPlanets} planets and giants bound to the neutron star`
    )
  );
  rows.push(
    pass(
      c.hosts,
      physics.stars.length,
      physics.stars.length >= c.hosts.threshold
    )
  );
  const small = [...physics.planets, ...physics.gas_giants];
  const boundCount = small.filter(b => {
    let near = null;
    let nd = Infinity;
    for (const h of hosts) {
      const d = dist(b, h);
      if (d < nd) {
        nd = d;
        near = h;
      }
    }
    return near && isBoundTo(b, near);
  }).length;
  const share = small.length ? boundCount / small.length : 0;
  rows.push(
    pass(
      c['bound-to-hosts'],
      share,
      share >= c['bound-to-hosts'].threshold,
      `${boundCount} of ${small.length} planets and giants are bound to the nearest of ${hosts.length} hosts (${physics.stars.length} stars, ${physics.neutron_stars.length} neutron stars, ${physics.white_dwarfs.length} white dwarfs)`
    )
  );
  rows.push(
    pass(
      c.interactions,
      `mutual_gravity ${settings.mutual_gravity}, star_only_gravity ${settings.star_only_gravity}`,
      settings.mutual_gravity === true && settings.star_only_gravity !== true
    )
  );
  rows.push(
    countRow(c['start-overlaps'], overlaps(), 'pairs by collision radius')
  );
  const bodies = allBodies().length;
  const spp = fastest(
    centreOf(physics.neutron_stars.length ? physics.neutron_stars : hosts),
    G,
    small,
    5
  );
  const tr = makeTracker(planFor(settings, rate), rate);
  const out = watch(settings, rate, seed, CLAIMS.members[id].duration.t, tr);
  const ms = out.ms / Math.max(1, out.steps);
  rows.push(
    row(
      c['frame-time'],
      { msPerStep: sig(ms, 4), bodies },
      null,
      `${sig(ms, 4)} ms a step over ${out.steps} steps with ${bodies} bodies at the start on this machine (Node ${process.version}); a figure for the record, not a pass`
    )
  );
  return finish(
    rows,
    out,
    spp,
    'the shortest-period bound body',
    summary(tr, out, settings)
  );
}

/** What every member returns. */
function finish(rows, out, fastestBody, watched, sum) {
  return {
    rows,
    steps: out,
    watched: fastestBody
      ? `${watched} (${fastestBody.name ?? 'unnamed'})`
      : watched,
    spp: fastestBody
      ? steps200(fastestBody.period, out.plan.step)
      : {
          period: null,
          step: out.plan.step,
          stepsPerPeriod: null,
          finding: true,
        },
    run: sum,
  };
}

const MEMBERS = {
  'supermassive-bh': supermassive,
  'intermediate-mass-bh': intermediate,
  'sagittarius-a': a => sgrLike('sagittarius-a', a),
  'galactic-center': a => sgrLike('galactic-center', a),
  'quasar-cannon': quasar,
  'stellar-graveyard': graveyard,
  'compact-object-zoo': zoo,
  'supernova-remnant': remnant,
  'micro-bh-swarm': microSwarm,
  'hungry-hungry-holes': hungry,
  'black-hole-billiards': billiards,
  'exoplanet-lab': exoplanetLab,
};
export const MEMBER_IDS = Object.keys(MEMBERS);
if (
  MEMBER_IDS.length !== Object.keys(CLAIMS.members).length ||
  !MEMBER_IDS.every(id => CLAIMS.members[id])
)
  throw new Error(
    'populations-claims.json and this runner name different members'
  );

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
  let runSummary = null;
  const t0 = Date.now();
  for (const seed of seeds) {
    for (const rate of rates) {
      const res = MEMBERS[id]({ rate, seed });
      for (const r of res.rows) rows.push({ rate: Number(rate), seed, ...r });
      if (rate === '60') {
        spp = { ...res.spp, watched: res.watched, steps: res.steps.steps };
        runSummary ??= { seed, rate: 60, ...res.run };
      }
      if (log)
        process.stderr.write(
          `[${id}] seed ${seed}, ${rate} fps done (${res.steps.steps} steps, step ${sig(res.steps.plan.step, 4)}) (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`
        );
    }
  }
  return { id, seeds, rows, stepsPerPeriod: spp, run: runSummary };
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
  if (result.run) lines.push(`run: ${JSON.stringify(result.run)}`);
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
      run: r.run,
      rows: r.rows,
      verdictSuggested: verdictFrom(r.rows, claims),
    };
  }
  return {
    format: FORMAT,
    claims: CLAIMS_FILE,
    note: 'Measured by tools/scenario-review-populations.mjs against the claims and tolerances committed in populations-claims.json; no bound here was chosen after a run. verdictSuggested is mechanical (KEEP when every row of every claim passes; otherwise the failing and NOT RUN claims are listed and a person decides REFRAME or CORRECT). Scene checks in a browser are recorded separately as NOT RUN.',
    scene: {
      status: 'NOT RUN',
      reason:
        "the scene at open (the bodies the card names findable, at 1366x800 and 375x812) is read from 445's scene record in a browser; no browser run was made for this record, and each correcting change makes its own matched captures",
    },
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
      const texts = spec.claims.filter(c => c.id === 'mass-scale');
      if (!texts.length) continue;
      const m = record.members[id];
      m.rows = m.rows.map(r => {
        const c = texts.find(t => t.id === r.claim);
        return c ? { rate: r.rate, seed: r.seed, ...scaleRow(c, id) } : r;
      });
      m.verdictSuggested = verdictFrom(m.rows, spec.claims);
    }
    writeFileSync(file, JSON.stringify(record, null, 2) + '\n');
    console.log(`refreshed the card-text claims in ${RECORD_FILE}`);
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
  // The slow members first, so the last job to finish is a short one.
  const slow = [
    'exoplanet-lab',
    'sagittarius-a',
    'galactic-center',
    'quasar-cannon',
    'supermassive-bh',
  ];
  const queue = [...ids].sort(
    (a, b) => (slow.indexOf(b) + 1 || 0) - (slow.indexOf(a) + 1 || 0)
  );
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
    if (process.env.POPULATIONS_QUICK)
      throw new Error('--write needs full-length runs');
    if (only && !argv.includes('--update'))
      throw new Error(
        '--write needs every member; use --update to replace some'
      );
    let record = recordFrom(results);
    if (only) {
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
