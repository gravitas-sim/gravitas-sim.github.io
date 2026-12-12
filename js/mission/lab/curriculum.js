// =============================================================================
// The mission lab's curriculum: one mission to Mars, in three guided parts
// -----------------------------------------------------------------------------
// Data, in the shape js/guideDocs.js lays out for instructors (GUIDES, each
// with its steps), and the functions that check a step against the reader's
// own lab: the plan they have made and what the Worker computed from it
// (js/mission/solar.js). Nothing is checked against prose or against the key;
// a reader whose plan differs is checked against their own numbers.
//
//   ml-orbit    in Earth orbit: meeting the depot (the rendezvous case)
//   ml-window   leaving for Mars: the launch window and its trade-offs
//   ml-cruise   on the way: the patched conic against the direct flight,
//               and the correction a real mission would need
//
// Step kinds:
//
//   read      words only
//   choose    a choice: a prediction (`correct: null`, recorded, never
//             marked), or a question whose right option is computed
//   answer    a number read from the lab, within `tolerance`
//   do        something to do in the lab, checked by `check(state)`; `go`
//             is what doing it means, for "Show me" and the reference run
//   explain   a written explanation of at least `minWords` words, recorded
//             for the instructor and never marked
//
// A step may also carry:
//
//   needs     (state, runs) => a key for what the reader must do first, or
//             null; the runs are the reader's own (noteRun)
//   resolves  {step, settle}: the step names the prediction it settles, and
//             `settle` says which of that prediction's options the evidence
//             supports, so the panel and the report show them side by side
//   go        on an `answer`, what "Show me" does before it reads the answer
//   try       state => plan patches the reference run tries first and then
//             undoes (tools/mission-lab-key.mjs)
//
// A guide's `retired` map (the task-change contract) names a step id that
// was revised under a new one: the old id keeps its saved answer.
//
// A state is {plan, mission, window}: the plan, the Worker's answer for it
// (computeMission), and the last transfer window.
// =============================================================================

import { BODIES } from '../bodies.js';
import { hohmann, planeChange } from '../transfers.js';
import { dateOfJd, jdOfDate, JD_J2000 } from '../ephemeris.js';
import { DEFAULT_PLAN } from './defaults.js';

const DEG = Math.PI / 180;

/** The window the lab opens on: the 2026 Earth-Mars opportunity, a day a column. */
export const DEFAULT_WINDOW = Object.freeze({
  from: 'earth',
  to: 'mars',
  departStart: jdOfDate('2026-09-01') - JD_J2000,
  departSpan: 150,
  departSteps: 151,
  tofMin: 150,
  tofMax: 400,
  tofSteps: 126,
});

const ALL = ['venus', 'earth', 'mars', 'jupiter'];
const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
const flownAsDesigned = s =>
  s.mission?.ok &&
  sameSet(s.mission.direct.bodies, ALL) &&
  s.mission.direct.start === 'periapsis';

/** The window's cheapest cell, as a date and a whole time of flight. */
export function bestOf(w) {
  if (!w?.best) return null;
  return {
    date: dateOfJd(JD_J2000 + w.best.depart),
    tofDays: Math.round(w.best.tof),
    total: w.best.total,
    c3: w.best.c3,
  };
}

/** The cheapest total among the window's cells of about 200 days. */
export function fastestNear(w, days = 200, halfWidth = 10) {
  const o = w.options;
  let best = Infinity;
  for (let i = 0; i < w.rows; i++)
    for (let j = 0; j < o.tofSteps; j++) {
      const tof =
        o.tofSteps === 1
          ? o.tofMin
          : o.tofMin + ((o.tofMax - o.tofMin) * j) / (o.tofSteps - 1);
      const k = i * o.tofSteps + j;
      if (
        Math.abs(tof - days) <= halfWidth &&
        w.cellStatus[k] === 0 &&
        w.total[k] < best
      )
        best = w.total[k];
    }
  return best;
}

/** The cheapest cell's departure and flight time, as the plan names them. */
const cheapestCell = w => {
  const b = bestOf(w);
  return { depart: { date: b.date, tofDays: b.tofDays } };
};

/**
 * What the reader's chosen cell costs over the window's cheapest, m/s: the
 * plan's own burns (departure and capture) against the window's minimum.
 */
export const extraCost = s =>
  Math.round(
    (s.mission.patched.departDv +
      s.mission.patched.captureDv -
      s.window.best.total) *
      1e9
  ) / 1e6;

/** Why the window cannot be read against the plan, or null. */
function windowBlock(s) {
  const w = s.window;
  if (!w?.best) return 'drawWindow';
  const o = w.options;
  if (
    o.fromAltitude !== s.plan.depot.altitude ||
    o.toAltitude !== s.plan.arrive.periapsisAltitude
  )
    return 'windowStale';
  const day = jdOfDate(s.plan.depart.date) - JD_J2000 - o.departStart;
  const tof = s.plan.depart.tofDays;
  if (
    !(day >= -0.5 && day <= o.departSpan + 0.5) ||
    !(tof >= o.tofMin && tof <= o.tofMax)
  )
    return 'insideWindow';
  const d = DEFAULT_PLAN.depart;
  if (s.plan.depart.date === d.date && tof === d.tofDays) return 'pickOther';
  return null;
}

/**
 * The runs the reader has made, one entry for each plan and direct-flight
 * setting that was computed (newest last): what the steps that compare the
 * reader's own runs read. `miss` is the direct flight's miss, in km.
 */
export function noteRun(runs, s) {
  const m = s.mission;
  if (!m?.ok) return runs;
  const run = {
    alt: s.plan.depot.altitude,
    at: `${s.plan.depart.date}/${s.plan.depart.tofDays}`,
    bodies: [...m.direct.bodies].sort().join(' '),
    start: m.direct.start,
    fixed: !!s.plan.correct,
    miss: Math.round(m.direct.missKm),
  };
  const same = r =>
    r.alt === run.alt &&
    r.at === run.at &&
    r.bodies === run.bodies &&
    r.start === run.start &&
    r.fixed === run.fixed;
  const last = runs[runs.length - 1];
  if (last && same(last) && last.miss === run.miss) return runs;
  return [...runs.filter(r => !same(r)), run].slice(-24);
}

/**
 * The reader's own tick and untick runs, read for the miss: the Sun alone
 * from the Earth's center is the base; planets ticked from the center, and
 * the depot orbit with no planets, each move the arrival by some distance.
 * The larger of the two is what makes most of the miss. (Reference case D1
 * measures the same thing: the planets move it by under 2e5 km from the
 * center, the Earth's pull on a real departure by over 1e6 km.)
 */
export function diagnosis(runs) {
  const base = [...runs]
    .reverse()
    .find(r => r.bodies === '' && r.start === 'center' && !r.fixed);
  if (!base) return { block: 'runTest' };
  const same = runs.filter(
    r => r.alt === base.alt && r.at === base.at && !r.fixed
  );
  const planets = same.filter(r => r.start === 'center' && r.bodies !== '');
  const start = same.filter(r => r.start === 'periapsis' && r.bodies === '');
  if (!planets.length || !start.length) return { block: 'tryBoth' };
  const far = list => Math.max(...list.map(r => Math.abs(r.miss - base.miss)));
  const [byPlanets, byStart] = [far(planets), far(start)];
  return {
    option: byStart >= byPlanets ? 'earth' : 'planets',
    byPlanets,
    byStart,
  };
}

/** The depot altitude at which the climb costs what the 5-degree turn does, km; null if none in range. */
export function crossAltitude(parkingKm = 300) {
  const { GM, radius } = BODIES.earth;
  const gap = a => {
    const r = radius + a;
    return (
      hohmann(GM, radius + parkingKm, r).total * 1000 -
      planeChange(Math.sqrt(GM / r), 5 * DEG) * 1000
    );
  };
  let [lo, hi] = [parkingKm + 1, 2000];
  if (!(gap(lo) < 0 && gap(hi) > 0)) return null;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (gap(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export const GUIDES = [
  {
    id: 'ml-orbit',
    target: 'earth-orbit',
    minutes: { intro: 15, advanced: 25 },
    depths: ['core', 'advanced'],
    level: 'intro',
    tags: ['orbits', 'spaceflight'],
    // Revised under the task-change contract: the old id keeps its saved answer.
    retired: {
      compare: {
        to: 'compareAt',
        release: '3.4',
        was: {
          en: 'Which costs more: the climb to the depot, or turning the plane by 5 degrees? (the default plan, one run)',
          es: '¿Qué cuesta más: la subida al depósito o girar el plano 5 grados? (el plan por defecto, una sola ejecución)',
        },
      },
    },
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'predict',
        kind: 'choose',
        path: 'both',
        options: ['climb', 'turn', 'same'],
        correct: null,
      },
      {
        id: 'dv',
        kind: 'answer',
        path: 'both',
        unit: 'm/s',
        tolerance: 1,
        answer: s => s.mission.rendezvous.total * 1000,
      },
      {
        id: 'wait',
        kind: 'answer',
        path: 'both',
        unit: 'min',
        tolerance: 1,
        answer: s => s.mission.rendezvous.wait / 60,
      },
      {
        id: 'compareAt',
        kind: 'choose',
        path: 'both',
        options: ['climb', 'turn', 'same'],
        correct: 'computed',
        // The reader's own plan, as it was last computed.
        correctOf: s =>
          turnCost(s) > s.mission.rendezvous.total * 1000 * 1.1
            ? 'turn'
            : turnCost(s) * 1.1 < s.mission.rendezvous.total * 1000
              ? 'climb'
              : 'same',
        needs: (_s, runs) =>
          new Set(runs.map(r => r.alt)).size >= 2 ? null : 'twoAltitudes',
        resolves: {
          step: 'predict',
          settle: s =>
            turnCost(s) > s.mission.rendezvous.total * 1000 ? 'turn' : 'climb',
        },
        extra: s => ({
          alt: s.plan.depot.altitude,
          climb: Math.round(s.mission.rendezvous.total * 1000),
          turn: Math.round(turnCost(s)),
          cross: Math.round(crossAltitude(s.plan.parking.altitude) ?? NaN),
        }),
        // The reference run tries a high depot first, then returns.
        try: s => [{ depot: { ...s.plan.depot, altitude: 1800 } }],
      },
      {
        id: 'phase',
        kind: 'do',
        path: 'advanced',
        check: s =>
          s.mission?.ok &&
          s.mission.rendezvous.wait < 600 &&
          s.plan.depot.phaseDeg !== DEFAULT_PLAN.depot.phaseDeg,
        go: s => ({
          depot: {
            ...s.plan.depot,
            phaseDeg: Number(
              (s.mission.rendezvous.lead / DEG + 0.3).toFixed(2)
            ),
          },
        }),
      },
      {
        id: 'waitAgain',
        kind: 'answer',
        path: 'advanced',
        unit: 'min',
        tolerance: 1,
        answer: s => s.mission.rendezvous.wait / 60,
      },
      { id: 'limits', kind: 'read', path: 'both' },
      { id: 'explain', kind: 'explain', path: 'both', minWords: 25 },
    ],
  },
  {
    id: 'ml-window',
    target: 'window-2026',
    minutes: { intro: 20, advanced: 30 },
    depths: ['core', 'advanced'],
    level: 'intro',
    tags: ['orbits', 'spaceflight'],
    retired: {
      best: {
        to: 'pick',
        release: '3.4',
        was: {
          en: 'Make the cheapest cell the plan with “Use this” beside “Cheapest in delta-v”.',
          es: 'Hacer del dato más barato el plan con «Usar este» junto a «El más barato en delta-v».',
        },
      },
    },
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'predict',
        kind: 'choose',
        path: 'both',
        options: ['yes', 'no'],
        correct: null,
      },
      {
        id: 'open',
        kind: 'do',
        path: 'both',
        check: s =>
          s.window?.options?.from === 'earth' &&
          s.window.options.to === 'mars' &&
          s.window.status === 'ok',
        go: () => ({ window: { ...DEFAULT_WINDOW } }),
      },
      {
        id: 'pick',
        kind: 'answer',
        path: 'both',
        unit: 'm/s',
        tolerance: 1,
        needs: windowBlock,
        answer: extraCost,
        // "Show me": the plan takes the window's cheapest cell, as "Use this" does.
        go: s => cheapestCell(s.window),
      },
      {
        id: 'c3',
        kind: 'answer',
        path: 'both',
        unit: 'km²/s²',
        tolerance: 0.05,
        answer: s => s.mission.patched.c3,
      },
      {
        id: 'fast',
        kind: 'choose',
        path: 'both',
        options: ['more', 'about', 'less'],
        correct: 'computed',
        correctOf: s => {
          const f = fastestNear(s.window);
          const b = s.window.best.total;
          return f > b * 1.02 ? 'more' : f < b * 0.98 ? 'less' : 'about';
        },
        // "Cheap and fast?" is yes only where the faster trip costs no more.
        resolves: {
          step: 'predict',
          settle: s =>
            fastestNear(s.window) > s.window.best.total * 1.02 ? 'no' : 'yes',
        },
      },
      {
        id: 'vinf',
        kind: 'answer',
        path: 'advanced',
        unit: 'km/s',
        tolerance: 0.01,
        answer: s => s.mission.patched.vinfArr,
      },
      {
        id: 'declination',
        kind: 'answer',
        path: 'advanced',
        unit: '°',
        tolerance: 0.1,
        answer: s => s.mission.patched.declination / DEG,
      },
      { id: 'limits', kind: 'read', path: 'both' },
      { id: 'explain', kind: 'explain', path: 'both', minWords: 25 },
    ],
  },
  {
    id: 'ml-cruise',
    target: 'direct-flight',
    minutes: { intro: 25, advanced: 40 },
    depths: ['core', 'advanced'],
    level: 'intro',
    tags: ['gravity', 'spaceflight'],
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'predict',
        kind: 'choose',
        path: 'both',
        options: ['km1e3', 'km1e4', 'km1e5', 'km1e6'],
        correct: null,
      },
      {
        id: 'fly',
        kind: 'do',
        path: 'both',
        check: s => flownAsDesigned(s) && !s.plan.correct,
        go: () => ({
          direct: { bodies: [...ALL], start: 'periapsis' },
          correct: null,
        }),
      },
      {
        id: 'miss',
        kind: 'answer',
        path: 'both',
        unit: 'million km',
        tolerance: 0.05,
        answer: s => s.mission.direct.missKm / 1e6,
        resolves: {
          step: 'predict',
          settle: s => {
            const km = s.mission.direct.missKm;
            return km < 3000
              ? 'km1e3'
              : km < 30000
                ? 'km1e4'
                : km < 300000
                  ? 'km1e5'
                  : 'km1e6';
          },
        },
      },
      {
        id: 'test',
        kind: 'do',
        path: 'both',
        check: s =>
          s.mission?.ok &&
          s.mission.direct.bodies.length === 0 &&
          s.mission.direct.start === 'center' &&
          !s.plan.correct,
        go: () => ({ direct: { bodies: [], start: 'center' }, correct: null }),
      },
      {
        id: 'diagnose',
        kind: 'choose',
        path: 'both',
        options: ['integration', 'planets', 'earth', 'mars'],
        // Graded from the reader's own tick and untick runs (diagnosis);
        // reference case D1 (planets under 2e5 km, the Earth's pull over
        // 1e6 km) is the cross-check in tests/missionLab.test.js.
        correct: 'computed',
        correctOf: (_s, runs) => diagnosis(runs).option,
        extra: (_s, runs) => {
          const d = diagnosis(runs);
          return { planets: d.byPlanets, start: d.byStart };
        },
        needs: (_s, runs) => diagnosis(runs).block ?? null,
        // The reference run makes the two runs a reader would.
        try: () => [
          { direct: { bodies: ['venus', 'mars', 'jupiter'], start: 'center' } },
          { direct: { bodies: [], start: 'periapsis' } },
        ],
      },
      { id: 'explain', kind: 'explain', path: 'both', minWords: 25 },
      {
        id: 'correct',
        kind: 'do',
        path: 'both',
        check: s => flownAsDesigned(s) && s.plan.correct?.day === 30,
        go: () => ({
          direct: { bodies: [...ALL], start: 'periapsis' },
          correct: { day: 30 },
        }),
      },
      {
        id: 'cost',
        kind: 'answer',
        path: 'both',
        unit: 'm/s',
        tolerance: 1,
        answer: s => s.mission.correction.dv * 1000,
      },
      {
        id: 'late',
        kind: 'do',
        path: 'advanced',
        check: s => flownAsDesigned(s) && s.plan.correct?.day === 200,
        go: () => ({
          direct: { bodies: [...ALL], start: 'periapsis' },
          correct: { day: 200 },
        }),
      },
      {
        id: 'lateCost',
        kind: 'answer',
        path: 'advanced',
        unit: 'm/s',
        tolerance: 1,
        answer: s => s.mission.correction.dv * 1000,
      },
      {
        id: 'early',
        kind: 'choose',
        path: 'advanced',
        options: ['early', 'late', 'same'],
        // Reference case D2: day 10 < 30 < 100 < 200.
        correct: 'early',
      },
      {
        id: 'propellant',
        kind: 'answer',
        path: 'both',
        unit: 'kg',
        tolerance: 5,
        answer: s => s.mission.budget.interplanetary.propellantKg,
      },
      { id: 'limits', kind: 'read', path: 'both' },
    ],
  },
];

/** What turning the depot orbit's plane by 5 degrees would cost, m/s. */
export function turnCost(s) {
  const r = BODIES.earth.radius + s.plan.depot.altitude;
  return planeChange(Math.sqrt(BODIES.earth.GM / r), 5 * DEG) * 1000;
}

/** The steps of a guide on a path. */
export const stepsOn = (guide, path) =>
  guide.steps.filter(s => s.path === 'both' || s.path === path);

/**
 * The readings of a typed number: a decimal comma or point, and thousands
 * grouping in either style ("10,340", "10.340", "1.234,5", "1 234,5").
 * A lone separator followed by exactly three digits could be either, so both
 * readings are returned, the one a decimal reading of a point (or grouping of
 * a comma) first. Empty when the text is not a number.
 */
export function answerReadings(text) {
  const raw = String(text ?? '')
    .trim()
    .replace(/\u2212/g, '-')
    .replace(/[\s\u00a0\u202f]+/g, '');
  const m = raw.match(/^([-+]?)([\d.,]+?)(e[-+]?\d+)?$/i);
  if (!m || !/\d/.test(m[2])) return [];
  const [, sign, body, exp = ''] = m;
  const done = n => (/^(\d+\.?\d*|\.\d+)$/.test(n) ? [n] : []);
  const dots = body.split('.').length - 1;
  const commas = body.split(',').length - 1;
  let readings;
  if (dots && commas) {
    const point = body.lastIndexOf('.') > body.lastIndexOf(',') ? '.' : ',';
    const group = point === '.' ? ',' : '.';
    const [whole, frac, ...more] = body.split(point);
    const grouped = new RegExp(`^\\d{1,3}(\\${group}\\d{3})+$`);
    readings =
      more.length || !grouped.test(whole)
        ? []
        : done(`${whole.split(group).join('')}.${frac}`);
  } else if (dots + commas === 0) {
    readings = done(body);
  } else {
    const sep = dots ? '.' : ',';
    const grouped = new RegExp(`^\\d{1,3}(\\${sep}\\d{3})+$`);
    const asGroups = grouped.test(body) ? body.split(sep).join('') : null;
    const asDecimal = dots + commas === 1 ? body.replace(sep, '.') : null;
    const parts = [];
    if (sep === ',') parts.push(asGroups, asDecimal);
    else parts.push(asDecimal, asGroups);
    readings = parts.filter(p => p !== null).flatMap(done);
  }
  return readings
    .map(r => Number(`${sign === '-' ? '-' : ''}${r}${exp}`))
    .filter(Number.isFinite);
}

/** A typed number, by its first reading; null when it is not a number. */
export function parseAnswer(text) {
  return answerReadings(text)[0] ?? null;
}

/** Words in an explanation, in any script. */
export const wordCount = text =>
  (String(text ?? '').match(/[\p{L}\p{N}]+/gu) || []).length;

/** The right option of a choose step for this state; null for a prediction. */
export function correctOption(step, state, runs = []) {
  if (step.correct === 'computed') return step.correctOf(state, runs);
  return step.correct ?? null;
}

/**
 * Whether a step is passed, for a reader's input, state and own runs.
 * @returns {{passed: boolean, expected?: number|string, blocked?: string}}
 */
export function evaluate(step, state, input, runs = []) {
  if (step.kind === 'read') return { passed: true };
  if (step.kind === 'do') return { passed: !!step.check(state) };
  if (step.kind === 'explain')
    return { passed: wordCount(input) >= step.minWords };
  if (state.mission?.ok && step.needs) {
    const blocked = step.needs(state, runs);
    if (blocked) return { passed: false, blocked };
  }
  if (step.kind === 'choose') {
    const right = correctOption(step, state, runs);
    if (right === null)
      return {
        passed: typeof input === 'string' && step.options.includes(input),
      };
    return { passed: input === right, expected: right };
  }
  if (!state.mission?.ok) return { passed: false };
  const expected = step.answer(state);
  const tol = step.tolerance + 1e-9 * Math.abs(expected);
  return {
    passed: answerReadings(input).some(v => Math.abs(v - expected) <= tol),
    expected,
  };
}

/** What the guides work on, for the answer key's list (gd.target.*). */
export const TARGETS = {
  'earth-orbit': {},
  'window-2026': {},
  'direct-flight': {},
};

/** Everything js/guideDocs.js lays out. */
export const SUITE = { GUIDES, TARGETS };
