#!/usr/bin/env node
// =============================================================================
// The planetary-system and exoplanet-detection scenarios, measured
// -----------------------------------------------------------------------------
// Builds eleven sandbox scenarios (solar-system, retrograde-mars,
// keplers-2nd-law, habitable-zone-lab, interstellar-visitor, trappist-1-system,
// kuiper-belt, orbital-transfer-lab, transit-lab,
// exoplanet-characterization-lab, blended-binary) through the page's world
// builder under a seed, steps the unmodified engine the way the page steps it
// (js/timestep.js frameAdvance, then substepPlan, one updatePhysics per piece)
// at 30, 60 and 120 frames a second, and reads each claim of
// tests/fixtures/scenario-review/planetary-claims.json. That file is the spec:
// its numbers, tolerances and measures are read from it here and never written
// by this file. The stepping and the row helpers are those of
// tools/scenario-review.mjs. A measure that cannot be computed as written is
// recorded NOT RUN with the reason; nothing is reinterpreted to make it pass.
//
//   node tools/scenario-review-planetary.mjs                print every member's table
//   node tools/scenario-review-planetary.mjs --only a,b     only those members
//   node tools/scenario-review-planetary.mjs --rates 60      only those rates
//   node tools/scenario-review-planetary.mjs --write         rewrite planetary-record.json
//
// Units. A "year" is the Kepler year at the row's G (yearAt); a day is a
// 365.25th of it; a metre a second is read at the page's time unit, which is a
// Kepler year over the year in simulation units. The light curve is the page's
// own model (js/lightCurve.js currentBrightness), loaded with a document that
// has nothing in it, since only its arithmetic is read.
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
const { AU_METERS, EARTH_MASS_UNIT, SIM_UNITS_PER_AU, SOLAR_MASS_UNIT } =
  await import('../js/constants.js');
const { habitableZoneBounds } = await import('../js/habitability.js');
const lightCurve = await import('../js/lightCurve.js');
const { TRAPPIST1_PLANETS, TRAPPIST1_STAR } =
  await import('../js/data/trappist1.js');
const R = await import('./scenario-review.mjs');
const {
  AUDIT_SEEDS,
  FORMAT,
  RATES,
  boundFor,
  buildAt,
  centreOf,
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
  yearAt,
} = R;

const ROOT = new URL('../', import.meta.url);
export const CLAIMS_FILE =
  'tests/fixtures/scenario-review/planetary-claims.json';
export const RECORD_FILE =
  'tests/fixtures/scenario-review/planetary-record.json';
export const CLAIMS = JSON.parse(readFileSync(new URL(CLAIMS_FILE, ROOT)));
const AU = SIM_UNITS_PER_AU;
const UNIT_M = AU_METERS / AU;
// A run that reaches this many steps stops and says so: its long claims are NOT RUN.
const STEP_LIMIT = Number(process.env.PLANETARY_STEP_LIMIT) || 6e6;

const claimsOf = id =>
  Object.fromEntries(CLAIMS.members[id].claims.map(c => [c.id, c]));
const pass = (c, v, ok, note = '') => row(c, v, ok, note);
const recorded = (c, v, note = '') => row(c, v, null, note);
const suns = b => b.mass / SOLAR_MASS_UNIT;
const earths = b => b.mass / EARTH_MASS_UNIT;
const playSeconds = (steps, plan, rate) => steps / plan.substeps / Number(rate);
const asPoint = b => ({
  M: b.mass,
  x: b.pos.x,
  y: b.pos.y,
  vx: b.vel.x,
  vy: b.vel.y,
});
const named = (list, n) => list.find(b => b.name === n);
const all = () => [
  ...physics.stars,
  ...physics.planets,
  ...physics.gas_giants,
  ...physics.asteroids,
  ...physics.comets,
];
const inWorld = b =>
  b.alive !== false &&
  [
    physics.stars,
    physics.planets,
    physics.gas_giants,
    physics.asteroids,
    physics.comets,
  ].some(l => l.includes(b));
const years = (t, G) => t / yearAt(G);
const days = (t, G) => (t / yearAt(G)) * 365.25;
/** Metres a second per simulation velocity unit, at the page's time unit for G. */
const msPerUnit = G => UNIT_M / (3.15576e7 / yearAt(G));

/** One card number per body held to the claim's tolerance (the claim's own bound is recorded). */
function numbers(c, got, want, note = '') {
  // A value the claim lists under `exceptions` (a scope reduction with its
  // reason and register row) is recorded and not judged.
  const skip = new Set((c.exceptions || []).map(x => x.index));
  const judged = got.map((m, i) => i).filter(i => !skip.has(i));
  const ok = judged.every(i => within(got[i], want[i], c.tolerance));
  const worst = Math.max(
    ...judged.map(i => Math.abs(got[i] - want[i]) / Math.abs(want[i]))
  );
  const except = (c.exceptions || [])
    .map(x => `${x.comet} ${sig(got[x.index], 4)} excepted (${x.register})`)
    .join('; ');
  return pass(
    c,
    got,
    ok,
    `${note}${note ? '; ' : ''}worst relative departure ${sig(worst, 3)}${except ? `; ${except}` : ''}`
  );
}

/**
 * Step one world and watch a list of bodies about a centre body.
 * Each watched body gets: unwrapped angle swept, smallest and largest distance
 * (and the time of the smallest), the speed at the smallest distance, the
 * smallest specific energy, and whether it is still in the world at the end.
 */
function simulate({
  id,
  rate,
  seed,
  until,
  watch,
  about,
  vary = null,
  after,
  hook,
}) {
  const settings = buildAt(id, seed, vary);
  if (after) after(settings);
  const G = settings.gravitational_constant;
  const centre = about();
  const ws = watch().map(b => ({
    b,
    prev: null,
    swept: 0,
    rMin: Infinity,
    tMin: 0,
    vAtMin: 0,
    rMax: 0,
    vMin: Infinity,
    vMax: 0,
    eMin: Infinity,
    firstMin: null,
    lastR: null,
    falling: false,
  }));
  const start = ws.map(w => ({
    r: dist(w.b, centre),
    el: elAbout0(w.b, centre, G),
  }));
  let steps = 0;
  const out = run(settings, rate, seed, until, (t, dt) => {
    steps++;
    for (const w of ws) {
      const b = w.b;
      const rx = b.pos.x - centre.pos.x;
      const ry = b.pos.y - centre.pos.y;
      const r = Math.hypot(rx, ry);
      const ang = Math.atan2(ry, rx);
      if (w.prev !== null) {
        let d = ang - w.prev;
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        w.swept += d;
      }
      w.prev = ang;
      const v = Math.hypot(b.vel.x - centre.vel.x, b.vel.y - centre.vel.y);
      if (r < w.rMin) {
        w.rMin = r;
        w.tMin = t;
        w.vAtMin = v;
      }
      if (r > w.rMax) w.rMax = r;
      if (v < w.vMin) w.vMin = v;
      if (v > w.vMax) w.vMax = v;
      // The first turn from falling inward to climbing out: perihelion.
      if (w.lastR !== null && w.firstMin === null) {
        if (r < w.lastR) w.falling = true;
        else if (w.falling && r > w.lastR) w.firstMin = { t, steps };
      }
      w.lastR = r;
      const mu = G * (centre.mass + b.mass);
      const e = (v * v) / 2 - mu / r;
      if (e < w.eMin) w.eMin = e;
      if (w.sweepDone === undefined && Math.abs(w.swept) >= 2 * Math.PI)
        w.sweepDone = { t, steps };
    }
    if (hook) hook(t, dt, steps);
    if (steps > STEP_LIMIT) return 'stop';
    return undefined;
  });
  const reached = physics.getSimulationTime();
  return { settings, G, ws, start, out, centre, steps, reached };
}
const elAbout0 = (b, centre, G) => elementsAbout(b, asPoint(centre), G);

/** Turns of the angle swept over the run, as a period in the run's time. */
const periodOf = (w, reached) => reached / (Math.abs(w.swept) / (2 * Math.PI));

/** Bodies (still in the world, bound at the start and not unbound at the end) of a list. */
function stability(sim, bodies) {
  const lost = [];
  const ejected = [];
  for (const b of bodies) {
    if (!inWorld(b)) {
      lost.push(b.name);
      continue;
    }
    const w = sim.ws.find(x => x.b === b);
    const i = sim.ws.indexOf(w);
    if (w && i >= 0 && sim.start[i].el.bound) {
      const now = elementsAbout(b, asPoint(sim.centre), sim.G);
      if (!now.bound) ejected.push(b.name);
    }
  }
  return { lost, ejected };
}

const stableRow = (c, sim, bodies, extra = '') => {
  const s = stability(sim, bodies);
  const ok = s.lost.length === 0 && s.ejected.length === 0;
  return pass(
    c,
    { lost: s.lost, ejected: s.ejected },
    ok,
    `${bodies.length} bodies watched over ${sig(sim.reached, 5)} t${s.lost.length ? `; lost ${s.lost.join(', ')}` : ''}${s.ejected.length ? `; ejected ${s.ejected.join(', ')}` : ''}${extra}`
  );
};

/** The Spanish and English text of a card summary and the numbers in each. */
const cardTexts = async () => ({
  en: (await import('../js/i18n/en.js')).EN,
  es: (await import('../js/i18n/es.js')).ES,
});
const numbersIn = text =>
  (text.match(/\d+(?:[.,]\d+)*/g) || []).map(s => {
    // "113,783"-style thousands are not in these cards; a comma between digits is a decimal comma.
    const t = s.replace(',', '.');
    return String(Number(t));
  });

const parityRow = async (c, id) => {
  const { en, es } = await cardTexts(id);
  const key = `scenario.${id}.summary`;
  if (!en?.[key] || !es?.[key]) return notRun(c, `no ${key} in a catalogue`);
  const a = numbersIn(en[key]);
  const b = numbersIn(es[key]);
  const missing = a.filter(x => !b.includes(x));
  return pass(
    c,
    { en: a, es: b },
    missing.length === 0,
    missing.length
      ? `English figures absent from the Spanish card: ${missing.join(', ')}`
      : 'every English figure is in the Spanish card'
  );
};

const disc = (id, control, holds, result, existsToday = true) => ({
  sentence: CLAIMS.members[id].discovery,
  control,
  existsToday,
  holds,
  result,
});

const playRow = (c, steps, plan, rate, what) =>
  steps === null || steps === undefined
    ? pass(c, 'no event in the run', false, `${what} did not happen`)
    : (() => {
        const secs = playSeconds(steps, plan, rate);
        return pass(
          c,
          secs,
          secs <= c.bound,
          `${what} after ${sig(secs, 4)} s of play (${steps} steps, ${plan.substeps} to a frame)`
        );
      })();

// -----------------------------------------------------------------------------
// Real values the claims name
// -----------------------------------------------------------------------------
const REAL_E = [0.206, 0.007, 0.017, 0.093, 0.049, 0.057, 0.046, 0.009];
const PLANET_NAMES = [
  'Mercury',
  'Venus',
  'Earth',
  'Mars',
  'Jupiter',
  'Saturn',
  'Uranus',
  'Neptune',
];
const COMET_ORDER = [
  'Halley',
  'Hale-Bopp',
  'Hyakutake',
  'Shoemaker-Levy 9',
  'Comet ISON',
  'Lovejoy',
  'McNaught',
  'Pan-STARRS',
  'Swift-Tuttle',
  'Tempel-Tuttle',
];
const COMET_PERI_IDX = [0, 1, 2, 3, 6, 7, 8, 9];

// -----------------------------------------------------------------------------
// solar-system
// -----------------------------------------------------------------------------
async function solarSystem({ rate, seed }) {
  const c = claimsOf('solar-system');
  const rows = [];
  const sim = simulate({
    id: 'solar-system',
    rate,
    seed,
    until: CLAIMS.members['solar-system'].duration.t,
    about: () => physics.stars[0],
    watch: () => [
      ...PLANET_NAMES.map(n =>
        named([...physics.planets, ...physics.gas_giants], n)
      ),
      ...COMET_ORDER.map(n => named(physics.comets, n)).filter(Boolean),
    ],
  });
  const { G, ws, start, steps, out } = sim;
  const planets = ws.slice(0, 8);
  const comets = ws.slice(8);
  const mass = planets.map(w => earths(w.b));
  rows.push(
    pass(
      c['planet-count'],
      planets.filter(w => w.b).length,
      planets.length === 8
    )
  );
  rows.push(numbers(c['planet-masses'], mass, c['planet-masses'].values));
  rows.push(
    numbers(
      c['planet-distances'],
      start.slice(0, 8).map(s => s.el.a / AU),
      c['planet-distances'].values
    )
  );
  rows.push(
    numbers(
      c['planet-years'],
      planets.map(w => years(periodOf(w, sim.reached), G)),
      c['planet-years'].values,
      `over ${sig(sim.reached, 5)} t`
    )
  );
  const e0 = start.slice(0, 8).map(s => s.el.e);
  const e1 = planets.map(w => elAbout0(w.b, sim.centre, G).e);
  const eMax = Math.max(...e0, ...e1);
  rows.push(
    pass(
      c['planets-circular'],
      eMax,
      eMax <= c['planets-circular'].bound,
      `largest of the eight at t = 0 and at the end: ${sig(eMax, 3)}`
    )
  );
  rows.push(recorded(c['real-eccentricity'], e0, `real: ${REAL_E.join(', ')}`));
  rows.push(
    pass(
      c['asteroids-named'],
      ['Ceres', 'Vesta', 'Pallas'].filter(n => named(physics.asteroids, n))
        .length,
      ['Ceres', 'Vesta', 'Pallas'].every(n => named(physics.asteroids, n))
    )
  );
  const cometNames = ['Halley', 'Hale-Bopp', 'Hyakutake'];
  rows.push(
    pass(
      c['comets-named'],
      cometNames.filter(
        n => named(physics.comets, n) || comets.some(w => w.b.name === n)
      ).length,
      cometNames.every(n => comets.some(w => w.b.name === n))
    )
  );
  const cs = comets.map((w, i) => start[8 + i]);
  const periods = cs.map(s => years(s.el.period, G));
  rows.push(
    numbers(
      c['comet-periods'],
      periods,
      c['comet-periods'].values,
      'period from the start state'
    )
  );
  const peri = COMET_PERI_IDX.map(i => (cs[i].el.a * (1 - cs[i].el.e)) / AU);
  rows.push(
    numbers(
      c['comet-perihelion'],
      peri,
      c['comet-perihelion'].values,
      'perihelion from the start state'
    )
  );
  const sunR = physics.stars[0].radius;
  const q = cs.map(s => (s.el.a * (1 - s.el.e)) / sunR);
  const qMin = Math.min(...q);
  const inside = comets
    .map((w, i) => [w.b.name, q[i]])
    .filter(([, v]) => v < 1)
    .map(([n, v]) => `${n} ${sig(v, 3)}`);
  rows.push(
    pass(
      c['comets-clear-sun'],
      qMin,
      qMin >= c['comets-clear-sun'].bound,
      `smallest perihelion is ${sig(qMin, 3)} of the Sun's radius (${sunR / AU} AU)${inside.length ? `; inside it: ${inside.join(', ')}` : ''}`
    )
  );
  const halley = comets[0];
  const ret = halley.sweepDone ? years(halley.sweepDone.t, G) : null;
  rows.push(
    ret === null
      ? pass(
          c['halley-return'],
          'no full turn in the run',
          false,
          `swept ${sig(halley.swept / (2 * Math.PI), 4)} turns in ${sig(years(sim.reached, G), 4)} yr`
        )
      : pass(
          c['halley-return'],
          ret,
          within(ret, c['halley-return'].value, c['halley-return'].tolerance),
          `one full turn at ${sig(ret, 5)} yr`
        )
  );
  const alive = cometNames.filter(n =>
    comets.find(w => w.b.name === n && inWorld(w.b))
  ).length;
  rows.push(
    pass(
      c['comets-kept'],
      alive,
      alive === 3,
      `${comets.filter(w => inWorld(w.b)).length} of ${comets.length} comets alive at the end`
    )
  );
  const named3 = ['Ceres', 'Vesta', 'Pallas']
    .map(n => named(physics.asteroids, n))
    .filter(Boolean);
  const sAst = stability({ ...sim, ws: ws, start }, [
    ...planets.map(w => w.b),
    ...named3,
  ]);
  rows.push(
    pass(
      c.stable,
      sAst,
      sAst.lost.length === 0 && sAst.ejected.length === 0,
      `eight planets and three named asteroids over ${sig(years(sim.reached, G), 4)} yr${sAst.lost.length ? `; lost ${sAst.lost.join(', ')}` : ''}`
    )
  );
  // Halley perihelion event (first turn from falling to climbing), in play seconds.
  rows.push(
    playRow(
      c.event,
      halley.firstMin?.steps ?? null,
      out.plan,
      rate,
      "Halley's first perihelion"
    )
  );
  rows.push(await parityRow(c['card-parity'], 'solar-system'));
  const mercury = planets[0];
  const P =
    (2 * Math.PI) /
    Math.sqrt((G * (sim.centre.mass + mercury.b.mass)) / start[0].el.a ** 3);
  return {
    rows,
    steps: { steps, plan: out.plan },
    spp: { ...steps200(P, out.plan.step), period: P },
    watched: 'Mercury (the fastest planet)',
    discovery: disc(
      'solar-system',
      "select Halley and read its speed near the Sun and far from it (the inspector's speed readout)",
      comets[0].vMax / comets[0].vMin > 1,
      `Halley's speed ranged from ${sig(comets[0].vMin, 4)} to ${sig(comets[0].vMax, 4)} u/t over the run, a ratio of ${sig(comets[0].vMax / comets[0].vMin, 4)} (as the world is built; its orbit is not the real one)`
    ),
  };
}

// -----------------------------------------------------------------------------
// retrograde-mars
// -----------------------------------------------------------------------------
async function retrogradeMars({ rate, seed }) {
  const c = claimsOf('retrograde-mars');
  const rows = [];
  let prevLam = null;
  let prevSign = 0;
  let signChanges = 0;
  let firstStation = null;
  const episodes = [];
  let epStart = null;
  const earth = () => named(physics.planets, 'Earth');
  const mars = () => named(physics.planets, 'Mars');
  let G0 = 1;
  const sim = simulate({
    id: 'retrograde-mars',
    rate,
    seed,
    until: CLAIMS.members['retrograde-mars'].duration.t,
    about: () => physics.stars[0],
    watch: () => [earth(), mars()],
    hook: (t, dt, steps) => {
      const lam = Math.atan2(
        mars().pos.y - earth().pos.y,
        mars().pos.x - earth().pos.x
      );
      if (prevLam !== null) {
        let d = lam - prevLam;
        if (d > Math.PI) d -= 2 * Math.PI;
        if (d < -Math.PI) d += 2 * Math.PI;
        const s = d >= 0 ? 1 : -1;
        if (prevSign !== 0 && s !== prevSign) {
          signChanges++;
          if (firstStation === null) firstStation = steps;
          if (s < 0) epStart = t;
          else if (epStart !== null) {
            episodes.push({ start: epStart, end: t });
            epStart = null;
          }
        }
        prevSign = s;
      }
      prevLam = lam;
    },
  });
  G0 = sim.G;
  const [e, m] = sim.ws;
  rows.push(
    numbers(
      c.distances,
      sim.start.map(s => s.el.a / AU),
      c.distances.values
    )
  );
  rows.push(
    numbers(
      c.periods,
      [e, m].map(w => years(periodOf(w, sim.reached), G0)),
      c.periods.values
    )
  );
  rows.push(
    pass(
      c['nothing-else'],
      all().length,
      all().length === c['nothing-else'].value,
      'bodies in the world'
    )
  );
  const lows = sim.ws.map(w => w.swept);
  rows.push(
    pass(
      c['never-turns-back'],
      lows.map(x => sig(x / (2 * Math.PI), 4)),
      lows.every(x => x > 0),
      'turns swept by Earth and Mars about the Sun, both positive: no step went backwards is read from the total only'
    )
  );
  rows.push(
    pass(
      c.reversals,
      { signChanges, completeEpisodes: episodes.length },
      episodes.length >= 1 && signChanges >= 2 * episodes.length,
      `${signChanges} sign changes in ${sig(years(sim.reached, G0), 4)} yr, ${episodes.length} complete retrograde episode(s)`
    )
  );
  rows.push(
    recorded(
      c.episodes,
      episodes.map(x => sig(days(x.end - x.start, G0), 4)),
      `episode lengths in days: ${episodes.map(x => sig(days(x.end - x.start, G0), 4)).join(', ') || 'none'}`
    )
  );
  const { en, es } = await cardTexts('retrograde-mars');
  const bad = [];
  for (const [lang, cat] of [
    ['en', en],
    ['es', es],
  ]) {
    const card = (cat['scenario.retrograde-mars.summary'] || '').toLowerCase();
    for (const k of ['rail.railTools', 'overlay.referenceFrame']) {
      const label = (cat[k] || '').toLowerCase();
      if (!label || !card.includes(label))
        bad.push(`${lang}: "${cat[k]}" (${k})`);
    }
  }
  rows.push(
    pass(
      c['control-words'],
      4 - bad.length,
      bad.length === 0,
      bad.length
        ? `not in the card: ${bad.join('; ')}`
        : 'both labels are in both cards'
    )
  );
  rows.push(
    playRow(c.event, firstStation, sim.out.plan, rate, "Mars's first station")
  );
  rows.push(await parityRow(c['card-parity'], 'retrograde-mars'));
  const P =
    (2 * Math.PI) /
    Math.sqrt((G0 * (sim.centre.mass + e.b.mass)) / sim.start[0].el.a ** 3);
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched: 'Earth (the fastest planet)',
    discovery: disc(
      'retrograde-mars',
      'switch the reference frame to Earth in Tools, and back to the Sun',
      signChanges >= 2 && sim.ws.every(w => w.swept > 0),
      `in the Earth frame Mars's apparent longitude changed direction ${signChanges} times in ${sig(years(sim.reached, G0), 4)} yr; in the Sun's frame both angles only grew`
    ),
  };
}

// -----------------------------------------------------------------------------
// keplers-2nd-law
// -----------------------------------------------------------------------------
async function keplers({ rate, seed }) {
  const c = claimsOf('keplers-2nd-law');
  const rows = [];
  const dur = CLAIMS.members['keplers-2nd-law'].duration.t;
  const W = 40;
  const areas = new Array(W).fill(0);
  let prev = null;
  const sim = simulate({
    id: 'keplers-2nd-law',
    rate,
    seed,
    until: dur,
    about: () => physics.stars[0],
    watch: () => [
      named(physics.planets, 'Circular Orbiter'),
      named(physics.planets, 'Eccentric Orbiter'),
    ],
    hook: t => {
      const star = physics.stars[0];
      const b = named(physics.planets, 'Eccentric Orbiter');
      const cur = { x: b.pos.x - star.pos.x, y: b.pos.y - star.pos.y };
      if (prev) {
        const k = Math.min(W - 1, Math.floor((t / dur) * W));
        areas[k] += 0.5 * Math.abs(prev.x * cur.y - prev.y * cur.x);
      }
      prev = cur;
    },
  });
  const [circ, ecc] = sim.ws;
  const cE0 = sim.start[0].el.e;
  const cE1 = elAbout0(circ.b, sim.centre, sim.G).e;
  rows.push(
    pass(
      c['circular-orbiter'],
      [cE0, cE1],
      Math.max(cE0, cE1) <= c['circular-orbiter'].bound,
      `e ${sig(cE0, 3)} at t = 0, ${sig(cE1, 3)} at the end`
    )
  );
  const e0 = sim.start[1].el.e;
  rows.push(
    pass(
      c['eccentric-orbiter'],
      e0,
      e0 >= c['eccentric-orbiter'].range[0] &&
        e0 <= c['eccentric-orbiter'].range[1],
      `e = ${sig(e0, 4)}`
    )
  );
  const mean = areas.reduce((s, x) => s + x, 0) / W;
  const dev = Math.max(
    ...areas.slice(1, W - 1).map(x => Math.abs(x / mean - 1))
  );
  rows.push(
    pass(
      c['equal-areas'],
      dev,
      dev <= c['equal-areas'].bound,
      `largest departure from the mean of ${W} windows: ${sig(dev, 3)}`
    )
  );
  const ratio = ecc.vMax / ecc.vMin / ((1 + e0) / (1 - e0));
  rows.push(
    pass(
      c['faster-at-periapsis'],
      ratio,
      within(ratio, 1, c['faster-at-periapsis'].tolerance),
      `v max/min ${sig(ecc.vMax / ecc.vMin, 5)} against (1+e)/(1-e) = ${sig((1 + e0) / (1 - e0), 5)}`
    )
  );
  const star = physics.stars[0];
  const peri = (sim.start[1].el.a * (1 - e0)) / star.radius;
  rows.push(
    pass(
      c['clears-star'],
      peri,
      peri > c['clears-star'].bound,
      `periapsis ${sig(peri, 4)} star radii`
    )
  );
  const eEnd = elAbout0(ecc.b, sim.centre, sim.G).e;
  const st = stability(sim, [circ.b, ecc.b]);
  rows.push(
    pass(
      c.stable,
      { st, eStart: e0, eEnd },
      st.lost.length === 0 &&
        st.ejected.length === 0 &&
        Math.abs(eEnd - e0) <= 0.01,
      `eccentric e ${sig(e0, 5)} to ${sig(eEnd, 5)}`
    )
  );
  rows.push(
    notRun(
      c['sweep-starts'],
      'a browser check at open; the overlay starts in a timer in the page, not in the world build'
    )
  );
  rows.push(
    playRow(
      c.event,
      ecc.sweepDone?.steps ?? null,
      sim.out.plan,
      rate,
      'one full orbit of the eccentric body'
    )
  );
  rows.push(await parityRow(c['card-parity'], 'keplers-2nd-law'));
  const P = sim.start[1].el.period;
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched: 'the eccentric orbiter (its period)',
    discovery: disc(
      'keplers-2nd-law',
      'the area sweep overlay and the speed readout of the eccentric orbiter',
      dev <= 0.01 && ecc.vMax > ecc.vMin,
      `equal areas in equal times to ${sig(dev, 3)}; the speed ranged ${sig(ecc.vMin, 4)} to ${sig(ecc.vMax, 4)} u/t`
    ),
  };
}

// -----------------------------------------------------------------------------
// habitable-zone-lab
// -----------------------------------------------------------------------------
async function habitableZone({ rate, seed }) {
  const c = claimsOf('habitable-zone-lab');
  const rows = [];
  const names = ['Venus', 'Earth', 'Mars', 'Ceres'];
  const sim = simulate({
    id: 'habitable-zone-lab',
    rate,
    seed,
    until: CLAIMS.members['habitable-zone-lab'].duration.t,
    about: () => physics.stars[0],
    watch: () => names.map(n => named(physics.planets, n)),
  });
  const { G, ws, start } = sim;
  const a0 = start.map(s => s.el.a);
  rows.push(
    numbers(
      c.distances,
      a0.map(a => a / AU),
      c.distances.values
    )
  );
  rows.push(
    numbers(
      c.periods,
      ws.map(w => years(periodOf(w, sim.reached), G)),
      c.periods.values
    )
  );
  rows.push(
    numbers(
      c.masses,
      ws.map(w => earths(w.b)),
      c.masses.values
    )
  );
  rows.push(
    pass(
      c.count,
      physics.planets.length,
      physics.planets.length === c.count.value
    )
  );
  const star = physics.stars[0];
  const cons = habitableZoneBounds(
    { luminositySolar: star.luminosityInSuns, teffK: star.temperature },
    'conservative'
  );
  const opt = habitableZoneBounds(
    { luminositySolar: star.luminosityInSuns, teffK: star.temperature },
    'optimistic'
  );
  const v = a0[0] / AU / cons.innerAU;
  const m = a0[2] / AU / cons.outerAU;
  const o = opt.outerAU / (a0[2] / AU);
  rows.push(
    pass(
      c['venus-inside'],
      v,
      v < 1,
      `Venus ${sig(a0[0] / AU, 4)} AU; inner edge ${sig(cons.innerAU, 4)} AU`
    )
  );
  rows.push(
    pass(
      c['mars-outside'],
      m,
      m > 1,
      `Mars ${sig(a0[2] / AU, 4)} AU; outer edge ${sig(cons.outerAU, 4)} AU`
    )
  );
  rows.push(
    pass(
      c['optimistic-past-mars'],
      o,
      o > 1,
      `optimistic outer edge ${sig(opt.outerAU, 4)} AU (optimistic inner ${sig(opt.innerAU, 4)})`
    )
  );
  const { en, es } = await cardTexts('habitable-zone-lab');
  const key = 'settings.label.habitableZoneOptimism';
  const okText = [en, es].filter(cat =>
    (cat['scenario.habitable-zone-lab.summary'] || '')
      .toLowerCase()
      .includes((cat[key] || '\u0000').toLowerCase())
  ).length;
  rows.push(
    pass(
      c['setting-name'],
      okText,
      okText === 2,
      `the card has the setting's label in ${okText} of 2 languages`
    )
  );
  const drift = Math.max(
    ...ws.map(
      (w, i) => Math.abs(elAbout0(w.b, sim.centre, G).a - a0[i]) / a0[i]
    )
  );
  rows.push(
    pass(
      c.inert,
      drift,
      drift <= c.inert.bound,
      `largest relative change of a: ${sig(drift, 3)}`
    )
  );
  rows.push(
    stableRow(
      c.stable,
      sim,
      ws.map(w => w.b)
    )
  );
  rows.push(
    playRow(
      c.event,
      ws[2].sweepDone?.steps ?? null,
      sim.out.plan,
      rate,
      'Mars completing one orbit'
    )
  );
  rows.push(await parityRow(c['card-parity'], 'habitable-zone-lab'));
  const P = start[0].el.period;
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched: 'Venus (the fastest planet)',
    discovery: disc(
      'habitable-zone-lab',
      'the Habitable Zone Model setting, conservative then optimistic',
      o > 1,
      `the outer edge moves from ${sig(cons.outerAU, 4)} to ${sig(opt.outerAU, 4)} AU; Mars is at ${sig(a0[2] / AU, 4)} AU`
    ),
  };
}

// -----------------------------------------------------------------------------
// interstellar-visitor
// -----------------------------------------------------------------------------
async function interstellar({ rate, seed }) {
  const c = claimsOf('interstellar-visitor');
  const rows = [];
  const sim = simulate({
    id: 'interstellar-visitor',
    rate,
    seed,
    until: CLAIMS.members['interstellar-visitor'].duration.t,
    about: () => physics.stars[0],
    watch: () => [
      physics.planets.find(p => p.name.includes('Oumuamua')),
      named(physics.planets, 'Earth'),
    ],
  });
  const [v, earth] = sim.ws;
  const { G } = sim;
  rows.push(
    pass(
      c.perihelion,
      v.rMin / AU,
      within(v.rMin / AU, c.perihelion.value, c.perihelion.tolerance),
      `smallest distance ${sig(v.rMin / AU, 5)} AU`
    )
  );
  const kms = (v.vAtMin * msPerUnit(G)) / 1000;
  rows.push(
    pass(
      c['speed-at-perihelion'],
      kms,
      within(
        kms,
        c['speed-at-perihelion'].value,
        c['speed-at-perihelion'].tolerance
      ),
      `${sig(v.vAtMin, 5)} u/t at the closest step`
    )
  );
  const e0 = sim.start[0].el.e;
  rows.push(
    pass(
      c.eccentricity,
      e0,
      within(e0, c.eccentricity.value, c.eccentricity.tolerance),
      `e = ${sig(e0, 5)}`
    )
  );
  rows.push(
    pass(
      c['energy-positive'],
      v.eMin,
      v.eMin > 0,
      `smallest specific energy over the run ${sig(v.eMin, 4)}`
    )
  );
  rows.push(
    pass(
      c['earth-for-scale'],
      physics.planets.filter(p => p.name === 'Earth').length,
      physics.planets.filter(p => p.name === 'Earth').length === 1
    )
  );
  const ratio = dist(v.b, sim.centre) / sim.start[0].r;
  rows.push(
    pass(
      c['not-back'],
      ratio,
      ratio > 1,
      `end distance ${sig(dist(v.b, sim.centre) / AU, 4)} AU against ${sig(sim.start[0].r / AU, 4)} AU at the start`
    )
  );
  const stE = stability(sim, [earth.b]);
  rows.push(
    pass(
      c.stable,
      stE,
      stE.lost.length === 0 && stE.ejected.length === 0,
      'Earth over the run'
    )
  );
  rows.push(
    playRow(
      c.event,
      v.firstMin?.steps ?? null,
      sim.out.plan,
      rate,
      'perihelion'
    )
  );
  rows.push(await parityRow(c['card-parity'], 'interstellar-visitor'));
  const mu = G * (sim.centre.mass + v.b.mass);
  const P = 2 * Math.PI * Math.sqrt(v.rMin ** 3 / mu);
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched:
      'the visitor at perihelion (the circular period at its closest distance)',
    discovery: disc(
      'interstellar-visitor',
      "select the visitor and Earth and read the sign of each one's total energy",
      v.eMin > 0 && earth.eMin < 0,
      `the visitor's specific energy never fell below ${sig(v.eMin, 4)}; Earth's was ${sig(earth.eMin, 4)}`
    ),
  };
}

// -----------------------------------------------------------------------------
// trappist-1-system
// -----------------------------------------------------------------------------
async function trappist({ rate, seed }) {
  const c = claimsOf('trappist-1-system');
  const rows = [];
  const names = TRAPPIST1_PLANETS.map(p => `TRAPPIST-1${p.name}`);
  const watch = () => names.map(n => named(physics.planets, n));
  const sim = simulate({
    id: 'trappist-1-system',
    rate,
    seed,
    until: CLAIMS.members['trappist-1-system'].duration.t,
    about: () => physics.stars[0],
    watch,
  });
  const { G, ws, start } = sim;
  rows.push(
    pass(
      c['planet-count'],
      physics.planets.length,
      physics.planets.length === c['planet-count'].value
    )
  );
  const dB = days(periodOf(ws[0], sim.reached), G);
  rows.push(
    pass(
      c['b-period'],
      dB,
      within(dB, c['b-period'].value, c['b-period'].tolerance),
      `${sig(dB, 5)} d; b's period is ${sig(periodOf(ws[0], sim.reached), 5)} t`
    )
  );
  rows.push(
    numbers(
      c.axes,
      start.map(s => s.el.a / AU),
      TRAPPIST1_PLANETS.map(p => p.a)
    )
  );
  rows.push(
    numbers(
      c.masses,
      ws.map(w => earths(w.b)),
      TRAPPIST1_PLANETS.map(p => p.mass)
    )
  );
  const zone = habitableZoneBounds(
    {
      luminositySolar: TRAPPIST1_STAR.luminosityInSuns,
      teffK: TRAPPIST1_STAR.temperatureK,
    },
    'conservative'
  );
  const inside = TRAPPIST1_PLANETS.filter(
    p => p.a >= zone.innerAU && p.a <= zone.outerAU
  );
  rows.push(
    pass(
      c['in-zone'],
      inside.map(p => p.name),
      inside.length >= c['in-zone'].bound,
      `zone ${sig(zone.innerAU, 3)} to ${sig(zone.outerAU, 3)} AU${zone.extrapolated ? ' (Teff below the fit)' : ''}; inside: ${inside.map(p => p.name).join(', ') || 'none'}`
    )
  );
  rows.push(
    stableRow(
      c.stable,
      sim,
      ws.map(w => w.b),
      '; as shipped (star-only gravity)'
    )
  );
  const drift = Math.max(
    ...ws.map(
      (w, i) =>
        Math.abs(elAbout0(w.b, sim.centre, G).a - start[i].el.a) / start[i].el.a
    )
  );
  rows.push(
    pass(
      c['planets-pull'],
      drift,
      drift > c['planets-pull'].bound,
      `largest relative change of a over 100 t as shipped: ${sig(drift, 3)}`
    )
  );
  // 1,000 orbits of b with mutual gravity.
  const bP = periodOf(ws[0], sim.reached);
  const longT = c['planet-count'] ? 1000 * bP : 0;
  const mut = simulate({
    id: 'trappist-1-system',
    rate,
    seed,
    until: longT,
    about: () => physics.stars[0],
    watch,
    after: () =>
      physics.updatePhysicsSettings({
        mutual_gravity: true,
        star_only_gravity: false,
      }),
  });
  const s2 = stability(
    mut,
    mut.ws.map(w => w.b)
  );
  const done = mut.reached >= longT * 0.999;
  const worst = Math.max(
    ...mut.ws.map(
      (w, i) =>
        Math.abs(elAbout0(w.b, mut.centre, mut.G).a - mut.start[i].el.a) /
        mut.start[i].el.a
    )
  );
  rows.push(
    done
      ? pass(
          c['stable-with-mutual-gravity'],
          { lost: s2.lost, ejected: s2.ejected, worstRelativeChangeOfA: worst },
          s2.lost.length === 0 && s2.ejected.length === 0,
          `1,000 orbits of b (${sig(longT, 5)} t, ${mut.steps} steps); largest relative change of a ${sig(worst, 3)}${s2.lost.length ? `; lost ${s2.lost.join(', ')}` : ''}`
        )
      : notRun(
          c['stable-with-mutual-gravity'],
          `stopped at ${sig(mut.reached, 5)} of ${sig(longT, 5)} t (${mut.steps} steps)`
        )
  );
  rows.push(
    playRow(
      c.event,
      ws[0].sweepDone?.steps ?? null,
      sim.out.plan,
      rate,
      'planet b completing one orbit'
    )
  );
  rows.push(await parityRow(c['card-parity'], 'trappist-1-system'));
  const P = start[0].el.period;
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched: 'planet b (the fastest planet)',
    discovery: disc(
      'trappist-1-system',
      'select b and h and read their periods in the inspector',
      dB > 0,
      `b goes round in ${sig(dB, 4)} d and h in ${sig(days(periodOf(ws[6], sim.reached), G), 4)} d`
    ),
  };
}

// -----------------------------------------------------------------------------
// kuiper-belt
// -----------------------------------------------------------------------------
const KB_ORDER = [
  'Orcus',
  'Pluto',
  'Varuna',
  'Haumea',
  'Quaoar',
  'Makemake',
  'Eris',
  'Sedna',
];
/** What the card says about the spacing, in both languages (a text check, no run). */
async function schematicRow(c) {
  const { en, es } = await cardTexts('kuiper-belt');
  const words = ['schematic', 'not to scale', 'esquem', 'no a escala'];
  const text = cat => (cat['scenario.kuiper-belt.summary'] || '').toLowerCase();
  const hit = [en, es].map(cat => words.some(w => text(cat).includes(w)));
  const accurate = [en, es].map(cat =>
    /accurate|precis|exact|fiel/.test(text(cat))
  );
  return pass(
    c,
    hit.filter(Boolean).length,
    accurate.some(Boolean) ? hit.every(Boolean) : true,
    `card says accurate in ${accurate.filter(Boolean).length} language(s) and says schematic in ${hit.filter(Boolean).length}`
  );
}

/** The small bodies' places at t = 0, read from a fresh build (the claim says t = 0). */
function smallBodiesRow(c, seed) {
  buildAt('kuiper-belt', seed);
  const sc = physics.stars[0];
  const rs = physics.asteroids.map(b => dist(b, sc) / AU);
  const inBelt = rs.filter(r => r >= 30 && r <= 55).length;
  const frac = inBelt / Math.max(1, rs.length);
  return pass(
    c,
    frac,
    frac >= c.threshold,
    `${inBelt} of ${rs.length} small bodies at 30 to 55 AU at t = 0; they lie at ${sig(Math.min(...rs), 3)} to ${sig(Math.max(...rs), 3)} AU`
  );
}

/** The sentence's control read from the start state (it needs no run). */
function kuiperDiscovery() {
  buildAt('kuiper-belt', 1);
  const g = physics.stars[0];
  const G = physics.physicsSettings?.gravitational_constant ?? 1.1;
  const el = n => {
    const b = named(physics.planets, n);
    return elAbout0(b, g, G);
  };
  const sedna = el('Sedna');
  const eris = el('Eris');
  return disc(
    'kuiper-belt',
    'select Sedna and Pluto and read their distances and eccentricities',
    false,
    `as built every one of the eight is circular (Sedna e ${sig(sedna.e, 3)}, Eris ${sig(eris.e, 3)}) at ${sig(sedna.a / AU, 3)} and ${sig(eris.a / AU, 3)} AU: the sentence cannot be shown by this world and needs the correction`,
    false
  );
}

async function kuiper({ rate, seed }) {
  const c = claimsOf('kuiper-belt');
  const rows = [];
  const dur = CLAIMS.members['kuiper-belt'].duration.t;
  const sim = simulate({
    id: 'kuiper-belt',
    rate,
    seed,
    until: dur,
    about: () => physics.stars[0],
    watch: () => KB_ORDER.map(n => named(physics.planets, n)),
  });
  const { G, ws, start } = sim;
  rows.push(
    pass(
      c['named-eight'],
      KB_ORDER.filter(n => named(physics.planets, n)).length,
      KB_ORDER.every(n => named(physics.planets, n))
    )
  );
  const small = ['Ixion', 'Huya', '2002 AW197'];
  rows.push(
    pass(
      c['named-small'],
      small.filter(n => named(physics.asteroids, n)).length,
      small.every(n => named(physics.asteroids, n))
    )
  );
  rows.push(
    numbers(
      c.distances,
      start.map(s => s.el.a / AU),
      c.distances.values
    )
  );
  rows.push(
    numbers(
      c.eccentricities,
      start.map(s => s.el.e),
      c.eccentricities.values
    )
  );
  const plutoIdx = KB_ORDER.indexOf('Pluto');
  // The page's time unit follows G (js/units.js timeUnitSeconds), so a period
  // in Kepler years at the row's G is the period the page shows and depends
  // on the orbit alone: no rescaling by G.
  const yr = years(periodOf(ws[plutoIdx], sim.reached), G);
  rows.push(
    pass(
      c['pluto-period'],
      yr,
      within(yr, c['pluto-period'].value, c['pluto-period'].tolerance),
      `${sig(yr, 5)} Kepler years at G = ${G}, the period the page shows (its time unit follows G)`
    )
  );
  rows.push(
    numbers(
      c.masses,
      ws.map(w => earths(w.b)),
      c.masses.values
    )
  );
  rows.push(await schematicRow(c['schematic-stated']));
  const done = sim.reached >= dur * 0.999;
  const st = stability(sim, [...ws.map(w => w.b)]);
  rows.push(
    done
      ? pass(
          c.stable,
          st,
          st.lost.length === 0 && st.ejected.length === 0,
          `eight named bodies over ${sig(sim.reached, 5)} t${st.lost.length ? `; lost ${st.lost.join(', ')}` : ''}`
        )
      : notRun(
          c.stable,
          `stopped at ${sig(sim.reached, 5)} of ${dur} t (${sim.steps} steps, the step limit)`
        )
  );
  rows.push(notRun(c['eight-apart'], 'a browser check; none recorded here'));
  rows.push(await parityRow(c['card-parity'], 'kuiper-belt'));
  const P = Math.min(...start.map(s => s.el.period));
  rows.push(smallBodiesRow(c['small-bodies-in-belt'], seed));
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched: 'Orcus (the shortest period of the eight)',
    discovery: kuiperDiscovery(),
  };
}

// -----------------------------------------------------------------------------
// orbital-transfer-lab
// -----------------------------------------------------------------------------
async function transfer({ rate, seed }) {
  const c = claimsOf('orbital-transfer-lab');
  const rows = [];
  // The plan first: a Hohmann burn from the row's own numbers.
  const base = buildAt('orbital-transfer-lab', seed);
  const G = base.gravitational_constant;
  const star = physics.stars[0];
  const probe0 = named(physics.planets, 'Spacecraft');
  const target0 = named(physics.planets, 'Target Station');
  const r1 = dist(probe0, star);
  const r2 = dist(target0, star);
  rows.push(numbers(c.radii, [r1 / AU, r2 / AU], c.radii.values));
  const eMax = Math.max(
    elAbout0(probe0, star, G).e,
    elAbout0(target0, star, G).e
  );
  rows.push(
    pass(
      c.circular,
      eMax,
      eMax <= c.circular.bound,
      `larger eccentricity ${sig(eMax, 3)}`
    )
  );
  rows.push(
    pass(
      c['single-star'],
      all().length,
      all().length === c['single-star'].value
    )
  );
  const mu = G * (star.mass + probe0.mass);
  const aT = (r1 + r2) / 2;
  const tT = Math.PI * Math.sqrt(aT ** 3 / mu);
  const omega2 = Math.sqrt((G * (star.mass + target0.mass)) / r2 ** 3);
  let lead = Math.PI - omega2 * tT;
  while (lead < 0) lead += 2 * Math.PI;
  const phaseDeg = (lead * 180) / Math.PI;
  const vT = Math.sqrt(mu * (2 / r1 - 1 / aT));
  // One planned transfer. With the station in the world (as a student plays
  // it) or with it moved far out of the way (to read the probe's own ellipse).
  const attempt = withStation => {
    const s = buildAt('orbital-transfer-lab', seed);
    // The phase is not a carried lab variable: turn the station about the
    // star to the planned lead angle, as the settings row would have put it.
    const stn = named(physics.planets, 'Target Station');
    const cs = Math.cos(lead);
    const sn = Math.sin(lead);
    const rot = (x, y) => ({ x: x * cs - y * sn, y: x * sn + y * cs });
    Object.assign(stn.pos, rot(stn.pos.x, stn.pos.y));
    Object.assign(stn.vel, rot(stn.vel.x, stn.vel.y));
    if (!withStation) stn.pos.x = 1e9;
    const p = named(physics.planets, 'Spacecraft');
    const f = vT / Math.hypot(p.vel.x, p.vel.y);
    p.vel.x *= f;
    p.vel.y *= f;
    const r = { apoT: null, atT: null, atTSteps: null, minMiss: Infinity, p };
    let steps = 0;
    let lastMiss = null;
    const out = run(s, rate, seed, tT * 1.05, t => {
      steps++;
      if (!inWorld(p) || !named(physics.planets, 'Target Station')) {
        r.left = { t, steps };
        return 'stop';
      }
      lastMiss = dist(p, named(physics.planets, 'Target Station')) / r2;
      r.minMiss = Math.min(r.minMiss, lastMiss);
      const st = physics.stars[0];
      const rad =
        (p.pos.x - st.pos.x) * (p.vel.x - st.vel.x) +
        (p.pos.y - st.pos.y) * (p.vel.y - st.vel.y);
      if (r.apoT === null && t > tT * 0.5 && rad <= 0) r.apoT = t;
      if (r.atT === null && t >= tT) {
        r.atT = lastMiss;
        r.atTSteps = steps;
      }
      return undefined;
    });
    r.alive = inWorld(p) && !!named(physics.planets, 'Target Station');
    return { ...r, steps, out };
  };
  const withS = attempt(true);
  const alone = attempt(false);
  rows.push(
    alone.apoT === null
      ? pass(
          c['transfer-time'],
          'no apoapsis reached',
          false,
          `planned time ${sig(tT, 5)} t`
        )
      : pass(
          c['transfer-time'],
          alone.apoT / tT,
          within(alone.apoT / tT, 1, c['transfer-time'].tolerance),
          `apoapsis of the probe's own ellipse (the station moved out of the way) at ${sig(alone.apoT, 5)} t against ${sig(tT, 5)} t`
        )
  );
  rows.push(
    withS.atT === null
      ? pass(
          c['arrives-at-station'],
          withS.left ? 'the probe met the station' : 'no reading',
          false,
          withS.left
            ? `probe left the world at t = ${sig(withS.left.t, 5)} (contact with the station); closest approach ${sig((withS.minMiss * r2) / AU, 4)} AU`
            : 'the run ended before the transfer time'
        )
      : pass(
          c['arrives-at-station'],
          withS.atT,
          withS.atT <= c['arrives-at-station'].bound,
          `${sig((withS.atT * r2) / AU, 4)} AU from the station at t = ${sig(tT, 5)} (closest approach ${sig((withS.minMiss * r2) / AU, 4)} AU; lead ${sig(phaseDeg, 5)} deg; burn ${sig(vT / Math.sqrt(mu / r1), 5)} of circular speed)`
        )
  );
  const stepsToT = withS.atTSteps ?? withS.steps;
  const secs = playSeconds(stepsToT, withS.out.plan, rate);
  rows.push(
    pass(
      c.watchable,
      secs,
      secs >= c.watchable.threshold,
      `one transfer (${sig(tT, 5)} t) takes ${sig(secs, 4)} s of play at ${rate} fps`
    )
  );
  const alive = withS.alive;
  rows.push(
    pass(
      c.stable,
      alive,
      alive,
      'probe and station in the world after the transfer, station in play'
    )
  );
  rows.push(await parityRow(c['card-parity'], 'orbital-transfer-lab'));
  const P = 2 * Math.PI * Math.sqrt(r1 ** 3 / mu);
  return {
    rows,
    steps: { steps: withS.steps, plan: withS.out.plan },
    spp: { ...steps200(P, withS.out.plan.step), period: P },
    watched: 'the spacecraft on its 1 AU orbit',
    discovery: disc(
      'orbital-transfer-lab',
      'plan the burn by hand and watch the probe arrive',
      alone.apoT !== null && Math.abs(alone.apoT / (2 * tT) - 0.5) < 0.01,
      `the probe reached apoapsis at ${alone.apoT === null ? 'no time' : sig(alone.apoT / (2 * tT), 4)} of the transfer ellipse's period`
    ),
  };
}

// -----------------------------------------------------------------------------
// transit-lab, exoplanet-characterization-lab, blended-binary
// -----------------------------------------------------------------------------
/** Run a transit scenario with the page's light curve model read at every step. */
function lightRun({ id, rate, seed, until, watch, about }) {
  let minFlux = 2;
  let firstDip = null;
  let dips = 0;
  let inDip = false;
  const sim = simulate({
    id,
    rate,
    seed,
    until,
    watch,
    about,
    hook: (t, dt, steps) => {
      const f = lightCurve.currentBrightness();
      if (f < minFlux) minFlux = f;
      if (f < 0.995) {
        if (!inDip) {
          dips++;
          if (firstDip === null) firstDip = steps;
        }
        inDip = true;
      } else inDip = false;
    },
  });
  return { sim, minFlux, firstDip, dips };
}
let lightOn = false;
const enableLight = () => {
  if (lightOn) return;
  try {
    lightCurve.setLightCurveEnabled(true);
  } catch {
    // the panel's DOM work fails after the flag is set; only the arithmetic is read
  }
  lightOn = true;
};

const transitCache = new Map();
function transitReference(rate, seed) {
  const k = `${rate}|${seed}`;
  if (!transitCache.has(k)) {
    enableLight();
    buildAt('transit-lab', seed);
    const a0 = dist(named(physics.planets, 'HD 209458 b'), physics.stars[0]);
    const r = lightRun({
      id: 'transit-lab',
      rate,
      seed,
      until: 20,
      about: () => physics.stars[0],
      watch: () => [named(physics.planets, 'HD 209458 b')],
    });
    const star = physics.stars[0];
    const pl = named(physics.planets, 'HD 209458 b');
    transitCache.set(k, {
      depth: 1 - r.minFlux,
      period: periodOf(r.sim.ws[0], r.sim.reached),
      star: { m: star.mass, r: star.radiusInSuns },
      planet: { m: pl.mass, r: pl.radiusInJupiters, a: a0 },
    });
  }
  return transitCache.get(k);
}

async function transitLab({ rate, seed }) {
  const c = claimsOf('transit-lab');
  const rows = [];
  enableLight();
  const r = lightRun({
    id: 'transit-lab',
    rate,
    seed,
    until: 20,
    about: () => physics.stars[0],
    watch: () => [named(physics.planets, 'HD 209458 b')],
  });
  const { sim } = r;
  const star = physics.stars[0];
  const pl = named(physics.planets, 'HD 209458 b');
  rows.push(
    pass(
      c['star-radius'],
      star.radiusInSuns,
      within(
        star.radiusInSuns,
        c['star-radius'].value,
        c['star-radius'].tolerance
      )
    )
  );
  rows.push(
    pass(
      c['planet-radius'],
      pl.radiusInJupiters,
      within(
        pl.radiusInJupiters,
        c['planet-radius'].value,
        c['planet-radius'].tolerance
      )
    )
  );
  const ratio = ((pl.radiusInJupiters * 0.102763) / star.radiusInSuns) * 100;
  rows.push(
    pass(
      c['radius-ratio'],
      ratio,
      within(ratio, c['radius-ratio'].value, c['radius-ratio'].tolerance),
      `${sig(ratio, 5)} percent; its square is ${sig((ratio / 100) ** 2 * 100, 4)} percent`
    )
  );
  const P = periodOf(sim.ws[0], sim.reached);
  const d = days(P, sim.G);
  rows.push(
    pass(
      c.period,
      d,
      within(d, c.period.value, c.period.tolerance),
      `${sig(P, 5)} t = ${sig(d, 5)} d`
    )
  );
  const depth = (1 - r.minFlux) * 100;
  rows.push(
    pass(
      c.depth,
      depth,
      within(depth, c.depth.value, c.depth.tolerance),
      `the Light Curve model's smallest flux ${sig(r.minFlux, 6)}; the radius ratio squared is ${sig((ratio / 100) ** 2 * 100, 4)} percent, so the panel's dip is deeper by the limb darkening`
    )
  );
  rows.push(
    pass(
      c['dip-repeats'],
      r.dips,
      r.dips === c['dip-repeats'].value,
      `${r.dips} dips in 20 t (period ${sig(P, 5)} t)`
    )
  );
  rows.push(playRow(c.event, r.firstDip, sim.out.plan, rate, 'the first dip'));
  rows.push(await parityRow(c['card-parity'], 'transit-lab'));
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched: 'the planet (its orbit)',
    discovery: disc(
      'transit-lab',
      'the Light Curve panel against the radius ratio squared',
      depth > (ratio / 100) ** 2 * 100,
      `the panel's dip is ${sig(depth, 4)} percent against ${sig((ratio / 100) ** 2 * 100, 4)} percent for a uniform disc`
    ),
  };
}

async function characterization({ rate, seed }) {
  const c = claimsOf('exoplanet-characterization-lab');
  const rows = [];
  const ref = transitReference(rate, seed);
  const hd = () => physics.stars[0];
  const pl = () => physics.gas_giants[0];
  let com0 = null;
  let comMax = 0;
  let vStarMax = 0;
  let t0 = null;
  const sim = simulate({
    id: 'exoplanet-characterization-lab',
    rate,
    seed,
    until: 20,
    about: () => physics.stars[0],
    watch: () => [physics.gas_giants[0], physics.stars[0]],
    after: () => {
      const c0 = centreOf([hd(), pl()]);
      t0 = {
        starSpeed: speedOf(hd()),
        orbitR: Math.hypot(hd().pos.x - c0.x, hd().pos.y - c0.y),
        planetDist: dist(pl(), hd()),
      };
    },
    hook: () => {
      const cc = centreOf([hd(), pl()]);
      if (!com0) com0 = cc;
      comMax = Math.max(comMax, Math.hypot(cc.x - com0.x, cc.y - com0.y));
      vStarMax = Math.max(
        vStarMax,
        Math.hypot(hd().vel.x - cc.vx, hd().vel.y - cc.vy)
      );
    },
  });
  const star = hd();
  const planet = pl();
  const ok = [
    within(suns(star), ref.star.m / SOLAR_MASS_UNIT, 0.001),
    within(star.radiusInSuns, ref.star.r, 0.001),
    within(planet.mass, ref.planet.m, 0.001),
    within(t0.planetDist, ref.planet.a, 0.001),
  ];
  rows.push(
    pass(
      c['same-system'],
      ok,
      ok.every(Boolean),
      'star mass, star radius, planet mass, planet distance from the star, against transit-lab at t = 0'
    )
  );
  const sp0 = t0.starSpeed;
  rows.push(
    pass(
      c['star-free'],
      sp0,
      sp0 > c['star-free'].bound,
      `star speed at t = 0: ${sig(sp0, 5)} u/t`
    )
  );
  const orbitR = t0.orbitR;
  rows.push(
    pass(
      c['common-centre'],
      comMax / orbitR,
      comMax / orbitR <= c['common-centre'].bound,
      `centre drifted ${sig(comMax, 3)} u over the run; the star's orbit radius is ${sig(orbitR, 4)} u`
    )
  );
  const au = orbitR / AU;
  rows.push(
    pass(
      c['star-orbit-radius'],
      au,
      within(
        au,
        c['star-orbit-radius'].value,
        c['star-orbit-radius'].tolerance
      ),
      `${sig(au, 4)} AU = ${sig(au / 2.7e-6, 4)} times the card's figure`
    )
  );
  const vStar = vStarMax * msPerUnit(sim.G);
  const rvMax = vStar;
  rows.push(
    pass(
      c['star-speed'],
      rvMax,
      within(rvMax, c['star-speed'].value, c['star-speed'].tolerance),
      `greatest speed of the star over the run, against the pair's centre`
    )
  );
  const P = periodOf(sim.ws[0], sim.reached);
  const rel = Math.abs(P - ref.period) / ref.period;
  rows.push(
    pass(
      c['period-matches-transit-lab'],
      rel,
      rel <= c['period-matches-transit-lab'].bound,
      `period ${sig(P, 6)} t against transit-lab's ${sig(ref.period, 6)} t`
    )
  );
  rows.push(
    playRow(
      c.event,
      sim.ws[0].sweepDone?.steps ?? null,
      sim.out.plan,
      rate,
      'one full orbit'
    )
  );
  rows.push(
    await parityRow(c['card-parity'], 'exoplanet-characterization-lab')
  );
  return {
    rows,
    steps: { steps: sim.steps, plan: sim.out.plan },
    spp: { ...steps200(P, sim.out.plan.step), period: P },
    watched: 'the planet (its orbit)',
    discovery: disc(
      'exoplanet-characterization-lab',
      'Radial Velocity panel: the star against the planet',
      vStarMax > 0,
      `the star's greatest speed is ${sig(vStarMax * msPerUnit(sim.G), 4)} m/s, ${sig(vStarMax / sim.ws[0].vMax, 3)} of the planet's`
    ),
  };
}

async function blended({ rate, seed }) {
  const c = claimsOf('blended-binary');
  const rows = [];
  enableLight();
  const ref = transitReference(rate, seed);
  buildAt('blended-binary', seed);
  const dist0 = dist(named(physics.planets, 'HD 209458 b'), physics.stars[0]);
  const r = lightRun({
    id: 'blended-binary',
    rate,
    seed,
    until: 20,
    about: () => physics.stars[0],
    watch: () => [named(physics.planets, 'HD 209458 b')],
  });
  const star = physics.stars[0];
  const comp = physics.stars[1];
  const pl = named(physics.planets, 'HD 209458 b');
  const same = [
    within(star.mass, ref.star.m, 0.001),
    within(star.radiusInSuns, ref.star.r, 0.001),
    within(pl.mass, ref.planet.m, 0.001),
    within(pl.radiusInJupiters, ref.planet.r, 0.001),
    within(dist0, ref.planet.a, 0.001),
  ];
  rows.push(
    pass(
      c['same-host'],
      same,
      same.every(Boolean),
      'star mass, star radius, planet mass, planet radius against transit-lab'
    )
  );
  const sepAU = dist(star, comp) / AU;
  rows.push(
    pass(
      c['companion-separation'],
      sepAU,
      within(
        sepAU,
        c['companion-separation'].value,
        c['companion-separation'].tolerance
      )
    )
  );
  const dm = 2.5 * Math.log10(star.luminosityInSuns / comp.luminosityInSuns);
  rows.push(
    pass(
      c['companion-faintness'],
      dm,
      within(
        dm,
        c['companion-faintness'].value,
        c['companion-faintness'].tolerance
      ),
      `luminosities ${sig(star.luminosityInSuns, 5)} and ${sig(comp.luminosityInSuns, 5)} solar`
    )
  );
  const depth = 1 - r.minFlux;
  const q = depth / ref.depth;
  rows.push(
    pass(
      c['diluted-depth'],
      q,
      within(q, c['diluted-depth'].value, c['diluted-depth'].tolerance),
      `depth ${sig(depth * 100, 4)} percent against transit-lab's ${sig(ref.depth * 100, 4)} percent`
    )
  );
  rows.push(
    recorded(
      c['planet-looks-smaller'],
      Math.sqrt(q),
      `a reader inferring the radius from the blended depth gets ${sig(Math.sqrt(q), 4)} of the true ratio`
    )
  );
  const st = stability(r.sim, [pl]);
  const sc = elementsAbout(comp, asPoint(star), r.sim.G);
  rows.push(
    pass(
      c.stable,
      { st, companionBound: sc.bound },
      st.lost.length === 0 && st.ejected.length === 0 && sc.bound,
      `planet in the world; the companion's e ${sig(sc.e, 3)}`
    )
  );
  // The control: the same world with the companion taken out of the light (it stays in the world).
  const ctl = buildAt('blended-binary', seed);
  physics.stars[1].alive = false;
  let minNo = 2;
  run(ctl, rate, seed, 20, () => {
    const f = lightCurve.currentBrightness();
    if (f < minNo) minNo = f;
  });
  const diff = Math.abs(1 - minNo - ref.depth) / ref.depth;
  rows.push(
    pass(
      c['dilution-control'],
      diff,
      diff <= c['dilution-control'].bound,
      `without the companion the depth is ${sig((1 - minNo) * 100, 5)} percent against transit-lab's ${sig(ref.depth * 100, 5)} percent`
    )
  );
  rows.push(
    playRow(c.event, r.firstDip, r.sim.out.plan, rate, 'the first dip')
  );
  rows.push(await parityRow(c['card-parity'], 'blended-binary'));
  const P = periodOf(r.sim.ws[0], r.sim.reached);
  return {
    rows,
    steps: { steps: r.sim.steps, plan: r.sim.out.plan },
    spp: { ...steps200(P, r.sim.out.plan.step), period: P },
    watched: 'the planet (its orbit)',
    discovery: disc(
      'blended-binary',
      'the Light Curve beside the Transit Lab, and the companion taken out of the light',
      q < 1 && diff <= 0.001,
      `the blended depth is ${sig(q, 4)} of the Transit Lab's; without the companion it is the same as the Transit Lab's`
    ),
  };
}
// -----------------------------------------------------------------------------
// The scene at open, from geometry (a browser run is recorded apart)
// -----------------------------------------------------------------------------
// Where each body the card names lies on the canvas when the scenario opens,
// at the row's own zoom with the camera centred on the origin, for the two
// viewports of the review. A body is findable by this rule when it is on the
// canvas (its distance from the centre at t = 0 no more than half the shorter
// side, so a circular orbit stays inside whichever way the body has gone) and
// no other named body is within 4 px of it. The canvas is taken as
// the whole viewport, which is the most generous reading; labels, the drawn
// size and the UI over the canvas are NOT RUN here.
export const VIEWPORTS = { '1366x800': [1366, 800], '375x812': [375, 812] };
export const RESOLVE_PX = 4;
const NAMED = {
  'solar-system': [
    ...PLANET_NAMES,
    'Ceres',
    'Vesta',
    'Pallas',
    'Halley',
    'Hale-Bopp',
    'Hyakutake',
  ],
  'retrograde-mars': ['Sun', 'Earth', 'Mars'],
  'keplers-2nd-law': ['Kepler Star', 'Circular Orbiter', 'Eccentric Orbiter'],
  'habitable-zone-lab': ['Sun', 'Venus', 'Earth', 'Mars', 'Ceres'],
  'interstellar-visitor': ['Sun', 'Earth', "1I/'Oumuamua"],
  'trappist-1-system': [
    'TRAPPIST-1',
    ...TRAPPIST1_PLANETS.map(p => `TRAPPIST-1${p.name}`),
  ],
  'kuiper-belt': [...KB_ORDER, 'Ixion', 'Huya', '2002 AW197'],
  'orbital-transfer-lab': ['Sol', 'Spacecraft', 'Target Station'],
  'transit-lab': ['HD 209458', 'HD 209458 b'],
  'exoplanet-characterization-lab': ['HD 209458', 'HD 209458 b'],
  'blended-binary': ['HD 209458', 'HD 209458 B (companion)', 'HD 209458 b'],
};
export function sceneAtOpen(id) {
  const settings = buildAt(id, 1);
  const zoom = settings.preset_zoom ?? 1;
  const bodies = all();
  const pts = NAMED[id].map(n => {
    const b = bodies.find(x => x.name === n);
    return b ? { name: n, x: b.pos.x * zoom, y: b.pos.y * zoom } : { name: n };
  });
  const out = {
    zoom,
    rule: `its distance from the canvas centre at t = 0 is at most half the shorter side, and no other named body is within ${RESOLVE_PX} px`,
    viewports: {},
  };
  for (const [vp, [w, h]] of Object.entries(VIEWPORTS)) {
    const rows = pts.map(p => {
      if (p.x === undefined) return { name: p.name, built: false };
      const onCanvas = Math.hypot(p.x, p.y) <= Math.min(w, h) / 2;
      let nearest = Infinity;
      for (const q of pts)
        if (q !== p && q.x !== undefined)
          nearest = Math.min(nearest, Math.hypot(p.x - q.x, p.y - q.y));
      return {
        name: p.name,
        built: true,
        fromCentrePx: sig(Math.hypot(p.x, p.y), 4),
        onCanvas,
        nearestNamedPx: Number.isFinite(nearest) ? sig(nearest, 4) : null,
        findable: onCanvas && nearest >= RESOLVE_PX,
      };
    });
    out.viewports[vp] = {
      findable: rows.filter(r => r.findable).length,
      named: rows.length,
      offCanvas: rows.filter(r => r.built && !r.onCanvas).map(r => r.name),
      unresolved: rows
        .filter(r => r.built && r.onCanvas && !r.findable)
        .map(r => r.name),
      rows,
    };
  }
  return out;
}

// -----------------------------------------------------------------------------
// The members
// -----------------------------------------------------------------------------
const MEMBERS = {
  'solar-system': solarSystem,
  'retrograde-mars': retrogradeMars,
  'keplers-2nd-law': keplers,
  'habitable-zone-lab': habitableZone,
  'interstellar-visitor': interstellar,
  'trappist-1-system': trappist,
  'kuiper-belt': kuiper,
  'orbital-transfer-lab': transfer,
  'transit-lab': transitLab,
  'exoplanet-characterization-lab': characterization,
  'blended-binary': blended,
};
export const MEMBER_IDS = Object.keys(MEMBERS);
if (
  MEMBER_IDS.length !== Object.keys(CLAIMS.members).length ||
  !MEMBER_IDS.every(id => CLAIMS.members[id])
)
  throw new Error(
    'planetary-claims.json and this runner name different members'
  );

/** The seeds a member runs under: the audit pair if it draws, else 1. */
export const seedsFor = id => (drawsRandomly(id) ? AUDIT_SEEDS : [1]);

export async function measureMember(
  id,
  { rates = Object.keys(RATES), seeds: only, log = false } = {}
) {
  setTier('full');
  const seeds = only ?? seedsFor(id);
  const rows = [];
  let spp = null;
  let discovery = null;
  const t0 = Date.now();
  for (const seed of seeds) {
    for (const rate of rates) {
      const res = await MEMBERS[id]({ rate, seed });
      for (const r of res.rows) rows.push({ rate: Number(rate), seed, ...r });
      if (rate === '60' || spp === null)
        spp = { ...res.spp, watched: res.watched, steps: res.steps.steps };
      if (rate === '60' || discovery === null) discovery = res.discovery;
      if (log)
        process.stderr.write(
          `[${id}] seed ${seed}, ${rate} fps done (${res.steps.steps} steps, step ${sig(res.steps.plan.step, 4)}) (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`
        );
    }
  }
  return { id, seeds, rows, stepsPerPeriod: spp, discovery };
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
        `    ${String(r.rate).padStart(3)} fps seed ${String(r.seed).padEnd(8)} ${String(v).slice(0, 60).padEnd(44)} ${r.status}${r.note ? `   ${r.note}` : ''}`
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
      discovery: r.discovery,
      scene: sceneAtOpen(r.id),
      verdictSuggested: verdictFrom(
        r.rows,
        claims.filter(x => x.kind !== 'recorded')
      ),
    };
  }
  return {
    format: FORMAT,
    claims: CLAIMS_FILE,
    note: 'Measured by tools/scenario-review-planetary.mjs against the claims and tolerances committed in planetary-claims.json; no bound here was chosen after a run. verdictSuggested is mechanical (KEEP when every row of every judged claim passes; otherwise the failing and NOT RUN claims are listed and a person decides REFRAME or CORRECT). Browser scene checks are recorded separately.',
    members,
  };
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = n => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : undefined);
  const only = arg('--only')?.split(',');
  const rates = arg('--rates')?.split(',');
  const seeds = arg('--seeds')?.split(',');
  const merge = arg('--merge')?.split(',');
  const noRunReason = arg('--not-run-reason');
  const ids = only ?? MEMBER_IDS;
  for (const id of ids)
    if (!MEMBER_IDS.includes(id)) throw new Error(`unknown member ${id}`);
  const started = Date.now();
  const results = [];
  if (merge) {
    // Jobs run apart (a long member at one rate and seed each) and joined here.
    const parts = merge.flatMap(f => JSON.parse(readFileSync(f, 'utf8')));
    for (const id of ids) {
      const mine = parts.filter(x => x.id === id);
      const rows = mine.flatMap(x => x.rows);
      const seedList = [...new Set(mine.flatMap(x => x.seeds))].sort();
      // A job that was not finished is recorded NOT RUN, claim by claim, never dropped.
      for (const seed of seedList)
        for (const rate of Object.keys(RATES).map(Number))
          if (!rows.some(r => r.rate === rate && r.seed === seed))
            for (const claim of CLAIMS.members[id].claims)
              rows.push({
                rate,
                seed,
                ...notRun(
                  claim,
                  `no run at ${rate} frames a second under seed ${seed} was finished: ${noRunReason ?? 'the job did not complete'}`
                ),
              });
      if (id === 'kuiper-belt') {
        // Two claims are read without a run: rebuild them here, so every job's rows say the same.
        const sc = CLAIMS.members[id].claims.find(
          x => x.id === 'schematic-stated'
        );
        for (const r of rows)
          if (r.claim === sc.id) Object.assign(r, await schematicRow(sc));
        // The small bodies are read at t = 0, from the build, not from the end of a job's run.
        const c = CLAIMS.members[id].claims.find(
          x => x.id === 'small-bodies-in-belt'
        );
        for (const r of rows)
          if (r.claim === c.id) Object.assign(r, smallBodiesRow(c, r.seed));
      }
      const sixty =
        mine.find(
          x => x.stepsPerPeriod?.watched && x.rows.some(r => r.rate === 60)
        ) ?? mine[0];
      results.push({
        id,
        seeds: seedList,
        rows,
        stepsPerPeriod: sixty.stepsPerPeriod,
        discovery:
          sixty.discovery ?? (id === 'kuiper-belt' ? kuiperDiscovery() : null),
      });
    }
  } else
    for (const id of ids)
      results.push(await measureMember(id, { rates, seeds, log: true }));
  for (const r of results) console.log(table(r));
  console.log(
    `\nran ${ids.length} member(s) in ${((Date.now() - started) / 1000).toFixed(0)} s`
  );
  if (argv.includes('--json')) {
    writeFileSync(
      arg('--json'),
      JSON.stringify(
        results.map(r => ({
          id: r.id,
          seeds: r.seeds,
          rows: r.rows,
          stepsPerPeriod: r.stepsPerPeriod,
          discovery: r.discovery,
        })),
        null,
        1
      )
    );
  }
  if (argv.includes('--write')) {
    if (only) throw new Error('--write needs every member; drop --only');
    writeFileSync(
      new URL(RECORD_FILE, ROOT),
      JSON.stringify(recordFrom(results), null, 2) + '\n'
    );
    console.log(`wrote ${RECORD_FILE}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
