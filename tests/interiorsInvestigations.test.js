// =============================================================================
// The three stellar-interior investigations, in two languages (Roadmap II,
// Prompt 95)
// -----------------------------------------------------------------------------
// Every number a lesson writes is recomputed from the model the instrument
// draws, in the unit the step asks for, and fed to the step's own validator;
// the two languages carry the same instrument words and the same step
// structure.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import {
  polytropeView,
  dwarfView,
  scalingView,
  INTERIORS_WIDGETS,
} from '../js/interiorsWidgets.js';
import { SOLAR_MASS_KG, SOLAR_RADIUS_M } from '../js/kernels/stellar/index.js';
import STAR_DEEP from '../js/data/investigations/depth/inside-a-star.js';
import SCALING_DEEP from '../js/data/investigations/depth/scaling-the-main-sequence.js';
import LIMIT_DEEP from '../js/data/investigations/depth/the-limit.js';
import ES_STAR from '../js/data/investigations/es/inside-a-star.js';
import ES_SCALING from '../js/data/investigations/es/scaling-the-main-sequence.js';
import ES_LIMIT from '../js/data/investigations/es/the-limit.js';
import ES_STAR_DEEP from '../js/data/investigations/depth/es/inside-a-star.js';
import ES_SCALING_DEEP from '../js/data/investigations/depth/es/scaling-the-main-sequence.js';
import ES_LIMIT_DEEP from '../js/data/investigations/depth/es/the-limit.js';

const near = (got, want, tol) =>
  expect(Math.abs(got - want)).toBeLessThanOrEqual(tol);
const IDS = ['inside-a-star', 'scaling-the-main-sequence', 'the-limit'];
const lesson = id => INVESTIGATIONS.find(l => l.id === id);
const step = (id, sid) => lesson(id).steps.find(s => s.sid === sid);
/** The step's own validator, fed values, and the level it answers. */
const grade = (id, sid, v) => step(id, sid).validate(v)?.level;

const sun = { n: 3, logM: 0, logR: 0 };

describe('the lessons exist and are wired', () => {
  test.each(IDS)(
    '%s is registered with unique step ids and a tool on every step',
    id => {
      const l = lesson(id);
      expect(l).toBeTruthy();
      const sids = l.steps.map(s => s.sid);
      expect(new Set(sids).size).toBe(sids.length);
      for (const s of l.steps) expect(s.tool?.id).toBeTruthy();
    }
  );
  test('every tool value names a control of its instrument', () => {
    const controls = Object.fromEntries(
      INTERIORS_WIDGETS.map(w => [w.id, w.controls.map(c => c.id)])
    );
    for (const id of IDS)
      for (const s of lesson(id).steps)
        for (const k of Object.keys(s.tool.values))
          expect(controls[s.tool.id]).toContain(k);
  });
});

describe('Inside a Star: the numbers the steps write', () => {
  test('the Sun as n = 3, twice the mass, a red dwarf and a uniform ball', () => {
    const f = polytropeView(sun);
    expect(
      grade('inside-a-star', 'the-suns-center', {
        rho: f.rhoCentralGcc,
        tc: f.tCentral / 1e6,
      })
    ).toBe('ok');
    expect(
      grade('inside-a-star', 'half-the-mass', {
        half: f.halfMass,
        ratio: f.ratio,
      })
    ).toBe('ok');
    const red = polytropeView({
      n: 1.5,
      logM: -0.7,
      logR: -0.66,
    });
    expect(
      grade('inside-a-star', 'a-red-dwarf', {
        tc: red.tCentral / 1e6,
        ratio: red.ratio,
      })
    ).toBe('ok');
    const flat = polytropeView({ n: 0, logM: 0, logR: 0 });
    expect(
      grade('inside-a-star', 'no-concentration', {
        ratio: flat.ratio,
        half: flat.halfMass,
      })
    ).toBe('ok');
  });
  test('the validators refuse wrong readings', () => {
    expect(
      grade('inside-a-star', 'the-suns-center', { rho: 150, tc: 15.7 })
    ).toBe('error');
    expect(
      grade('inside-a-star', 'half-the-mass', { half: 0.5, ratio: 54 })
    ).toBe('error');
    expect(grade('inside-a-star', 'the-suns-center', { rho: NaN, tc: 1 })).toBe(
      undefined
    );
  });
  test('depth: 13.8 million kelvin by hand and 11.05 in units of GM²/R⁴', () => {
    const G = 6.6743e-11;
    const M = SOLAR_MASS_KG;
    const R = SOLAR_RADIUS_M;
    const T = (G * M * 0.6 * 1.66053907e-27) / (1.380649e-23 * R);
    near(T / 1e6, 13.77, 0.02);
    const hand = STAR_DEEP.steps.find(s => s.sid === 'the-estimate-by-hand');
    near(hand.answer, T / 1e6, hand.tolerance);
    const f = polytropeView(sun);
    near(f.pCentral / ((G * M * M) / R ** 4), 11.05, 0.02);
    const adv = STAR_DEEP.steps.find(s => s.sid === 'the-central-pressure');
    near(adv.answer, f.pCentral / ((G * M * M) / R ** 4), adv.tolerance);
    expect(STAR_DEEP.steps.map(s => s.depth)).toEqual([
      'quantitative',
      'advanced',
    ]);
  });
});

describe('Inside a Star: the student chooses the settings', () => {
  const tc = (m, r) =>
    polytropeView({ n: 3, logM: Math.log10(m), logR: Math.log10(r) }).tCentral /
    1e6;
  /** Four settings as the step's fields: [mass, radius] each. */
  const fields = rows =>
    Object.fromEntries(
      rows.flatMap(([m, r], i) => [
        [`m${i + 1}`, m],
        [`r${i + 1}`, r],
        [`t${i + 1}`, tc(m, r)],
      ])
    );
  const check = (rows, got) =>
    step('inside-a-star', 'choose-the-settings').validate(
      fields(rows),
      {},
      got
    );
  test('the temperature is M over R, for every setting, so the law is the one the step asks for', () => {
    for (const [m, r] of [
      [1, 1],
      [2, 1],
      [1, 0.5],
      [0.5, 3],
      [8, 4],
    ])
      near(tc(m, r), (11.764 * m) / r, 0.01);
  });
  test.each([
    [
      'mass, radius, mass',
      [
        [1, 1],
        [2, 1],
        [2, 2],
        [4, 2],
      ],
    ],
    [
      'radius first, narrow steps',
      [
        [1, 1],
        [1, 2],
        [3, 2],
        [3, 0.5],
      ],
    ],
    [
      'a light star',
      [
        [0.2, 0.5],
        [0.2, 2],
        [1.6, 2],
        [1.6, 4],
      ],
    ],
  ])('a wide valid set passes: %s', (_n, rows) => {
    expect(check(rows)?.level).toBe('ok');
  });
  test('a pair that changes both sliders is refused with the authored message', () => {
    const r = check([
      [1, 1],
      [2, 2],
      [4, 2],
      [4, 1],
    ]);
    expect(r.level).toBe('error');
    expect(r.message).toMatch(/Between rows 1 and 2 you changed both/);
    expect(
      check([
        [1, 1],
        [2, 1],
        [2, 2],
        [4, 1],
      ]).level
    ).toBe('error');
  });
  test('other settings are refused in words', () => {
    expect(
      check([
        [1, 1],
        [1, 1],
        [2, 1],
        [2, 2],
      ]).level
    ).toBe('warn');
    // Only the mass moved: nothing says how the radius matters.
    expect(
      check([
        [1, 1],
        [2, 1],
        [4, 1],
        [8, 1],
      ]).message
    ).toMatch(/same slider/);
    // Both moved, but over less than a factor of two.
    expect(
      check([
        [1, 1],
        [1.5, 1],
        [1.5, 1.5],
        [1.9, 1.5],
      ]).message
    ).toMatch(/factor of two/);
    const bad = fields([
      [1, 1],
      [2, 1],
      [2, 2],
      [4, 2],
    ]);
    bad.t3 *= 1.3;
    expect(
      step('inside-a-star', 'choose-the-settings').validate(bad, {}, {}).level
    ).toBe('warn');
    expect(
      step('inside-a-star', 'choose-the-settings').validate(
        { m1: 1, r1: 1 },
        {},
        {}
      )
    ).toBeNull();
  });
  test('a reading taken at other sliders is caught from the capture', () => {
    const rows = [
      [1, 1],
      [2, 1],
      [2, 2],
      [4, 2],
    ];
    const got = { t2: { s: { n: 3, logM: 0, logR: 0 } } };
    expect(check(rows, got).message).toMatch(/Row 2/);
    const wrongN = { t1: { s: { n: 1.5, logM: 0, logR: 0 } } };
    expect(check(rows, wrongN).message).toMatch(/polytropic index at 3/);
    const right = { t2: { s: { n: 3, logM: 0.301, logR: 0 } } };
    expect(check(rows, right).level).toBe('ok');
  });
  test('the law step accepts M to the first and R to the minus first, and names a flipped sign', () => {
    const law = step('inside-a-star', 'state-the-law');
    expect(law.validate({ a: 1, b: -1 }).level).toBe('ok');
    expect(law.validate({ a: 0.95, b: -1.05 }).level).toBe('ok');
    expect(law.validate({ a: 1, b: 1 }).level).toBe('warn');
    expect(law.validate({ a: 2, b: -1 }).level).toBe('error');
  });
  test('every capture reads a row the instrument lists, in the unit the field asks for', () => {
    const polytrope = INTERIORS_WIDGETS.find(w => w.id === 'polytrope');
    const v = { n: 3, logM: 0, logR: 0 };
    const rows = Object.fromEntries(polytrope.readout(v).map(r => [r.id, r]));
    near(Number(rows.tcMK.value.match(/[\d.]+/)[0]), 11.8, 0.05);
    expect(rows.rhoC.text).toBe('76.4');
    for (const sid of [
      'the-suns-center',
      'half-the-mass',
      'choose-the-settings',
      'a-red-dwarf',
    ])
      for (const f of step('inside-a-star', sid).fields)
        if (f.source) expect(rows[f.source.tool]).toBeTruthy();
  });
  test('the by-hand estimate follows the student’s law and the pressure step stays arithmetic', () => {
    const hand = STAR_DEEP.steps.find(s => s.sid === 'the-estimate-by-hand');
    expect(hand.after).toBe('state-the-law');
    expect(lesson('inside-a-star').steps.map(s => s.sid)).toContain(hand.after);
    expect(STAR_DEEP.steps.every(s => s.decides?.length > 0)).toBe(true);
    for (const h of STAR_DEEP.steps.flatMap(s => s.hints))
      expect(h).not.toMatch(/\d+(\.\d+)?\s*×\s*10/);
  });
});

describe('Scaling the Main Sequence: the numbers the steps write', () => {
  const view = (quantity, opacity, energy, idx = 2) =>
    scalingView({ quantity, opacity, energy, idx });
  test('every measure step accepts the model’s own numbers', () => {
    const a = view(0, 1, 1);
    expect(
      grade('scaling-the-main-sequence', 'the-prediction', {
        pred: a.predicted,
        fit: a.high.fit,
        rms: a.high.rms,
      })
    ).toBe('ok');
    const b = view(0, 0, 0);
    expect(
      grade('scaling-the-main-sequence', 'low-mass-stars', {
        pred: b.predicted,
        fit: b.low.fit,
      })
    ).toBe('ok');
    const c = view(0, 0, 0);
    const c2 = view(0, 1, 1);
    expect(
      grade('scaling-the-main-sequence', 'the-wrong-law-both-ways', {
        rmsHigh: c.high.rms,
        rmsLow: c2.low.rms,
      })
    ).toBe('ok');
    const d = view(1, 1, 1);
    expect(
      grade('scaling-the-main-sequence', 'radius-scaling', {
        pred: d.predicted,
        fit: d.high.fit,
      })
    ).toBe('ok');
    const e = view(2, 1, 1);
    expect(
      grade('scaling-the-main-sequence', 'lifetimes', {
        pred: e.predicted,
        fit: e.high.fit,
      })
    ).toBe('ok');
    const f = view(2, 1, 1, 2);
    expect(
      grade('scaling-the-main-sequence', 'the-suns-clock', {
        mist: f.sel.mainSequenceYr / 1e9,
        nuc: f.selNuclearYr / 1e9,
      })
    ).toBe('ok');
  });
  test('the wrong pairings: the low-mass law on massive stars is off by a factor of ten, the reverse is not', () => {
    const lowLaw = view(0, 0, 0);
    const massiveLaw = view(0, 1, 1);
    expect(10 ** lowLaw.high.rms).toBeGreaterThan(10);
    expect(10 ** massiveLaw.low.rms).toBeLessThan(10);
    near(10 ** lowLaw.high.rms, 11.3, 0.1);
    near(10 ** massiveLaw.low.rms, 2.25, 0.05);
    const both = step('scaling-the-main-sequence', 'the-wrong-law-both-ways');
    // The mixture of Kramers with the CNO cycle is named, not accepted.
    expect(both.validate({ rmsHigh: 0.917, rmsLow: 0.352 }).level).toBe('warn');
    // Readings taken with other settings are named from the capture.
    const wrong = { rmsHigh: { s: { quantity: 0, opacity: 1, energy: 1 } } };
    expect(
      both.validate({ rmsHigh: 1.052, rmsLow: 0.352 }, {}, wrong).level
    ).toBe('warn');
    expect(both.validate({ rmsHigh: 0.143, rmsLow: 0.352 }).level).toBe(
      'error'
    );
    const predicted = step(
      'scaling-the-main-sequence',
      'predict-the-wrong-pairing'
    );
    expect(predicted.options[predicted.answer]).toMatch(
      /more than a factor of ten/
    );
  });
  test('the lightest star: the line carried down is a factor of seven too faint', () => {
    const z = view(0, 0, 0).z;
    expect(z[0].massSun).toBe(0.2);
    expect(z[1].massSun).toBe(0.5);
    const fit = view(0, 0, 0).low.fit;
    const res = Math.log10(
      z[0].luminositySun / (z[1].luminositySun * 0.4 ** fit)
    );
    near(res, 0.84, 0.02);
    const read = step('scaling-the-main-sequence', 'read-the-lightest-star');
    const v = { fit, l05: z[1].luminositySun, l02: z[0].luminositySun, res };
    expect(read.validate(v, {}, {}).level).toBe('ok');
    // A residual that does not follow from the student's own numbers is named.
    expect(read.validate({ ...v, res: 0 }, {}, {}).level).toBe('warn');
    // A luminosity read from another model is named from the capture.
    const other = { l02: { s: { idx: 2 } } };
    expect(read.validate(v, {}, other).level).toBe('warn');
    expect(read.validate({ ...v, l02: 0.05 }, {}, {}).level).toBe('error');
    // The prediction is held until the step that sets it beside the model.
    const ask = step('scaling-the-main-sequence', 'predict-the-lightest-star');
    expect(ask.kind).toBe('estimate');
    expect(ask.reveal).toBe('the-lightest-star-compared');
    // The compute field reads the student's earlier fit.
    const f = read.fields.find(x => x.id === 'fit');
    expect(
      f.compute({}, (sid, id) =>
        sid === 'low-mass-stars' && id === 'fit' ? 4.4 : undefined
      )
    ).toBe(4.4);
  });
  test('the sentences about the numbers are true', () => {
    const a = view(0, 1, 1);
    expect(a.high.rms).toBeLessThan(0.15);
    // 0.5 to 2 solar masses: the prediction is a factor of 4^5.46 and the models 4^4.43.
    near(4 ** 5.4615, 1944, 5);
    near(4 ** a.low.fit, 464, 8);
    // A single line through all eight models leaves 0.36 dex.
    const z = a.z;
    const lx = z.map(m => Math.log10(m.massSun));
    const ly = z.map(m => Math.log10(m.luminositySun));
    const mx = lx.reduce((s, q) => s + q, 0) / 8;
    const my = ly.reduce((s, q) => s + q, 0) / 8;
    const slope =
      lx.reduce((s, q, i) => s + (q - mx) * (ly[i] - my), 0) /
      lx.reduce((s, q) => s + (q - mx) ** 2, 0);
    const worst = Math.max(
      ...ly.map((q, i) => Math.abs(q - (my + slope * (lx[i] - mx))))
    );
    near(worst, 0.36, 0.01);
    near(z[2].luminositySun, 0.746, 0.005);
    near(z[7].mainSequenceYr / 1e6, 4.72, 0.05);
  });
  test('depth: 5.29, and the exponent that bends most is found from three readings', () => {
    const z = view(0, 1, 1).z;
    const r = z[7].luminositySun / z[6].luminositySun;
    const q = SCALING_DEEP.steps.find(s => s.sid === 'the-ratio-by-hand');
    near(q.answer, r, q.tolerance);
    for (const h of q.hints) expect(h).not.toMatch(/\d{2},\d{3}/);
    const bend = SCALING_DEEP.steps.find(
      s => s.sid === 'where-the-exponent-bends'
    );
    expect(bend.fields.slice(0, 3).every(f => f.options.length === 8)).toBe(
      true
    );
    expect(bend.options).toBeUndefined();
    expect(SCALING_DEEP.steps.every(s => s.decides?.length > 0)).toBe(true);
    expect(SCALING_DEEP.steps.map(s => s.depth)).toEqual([
      'quantitative',
      'advanced',
    ]);
    // The luminosities the check holds are the models' own, and the check judges every triple of masses.
    const L = z.map(m => m.luminositySun);
    const reading = (i, j, k) => ({
      m1: z[i].massSun,
      m2: z[j].massSun,
      m3: z[k].massSun,
      l1: L[i],
      l2: L[j],
      l3: L[k],
    });
    const change = (i, j, k) => {
      const e1 =
        Math.log10(L[j] / L[i]) / Math.log10(z[j].massSun / z[i].massSun);
      const e2 =
        Math.log10(L[k] / L[j]) / Math.log10(z[k].massSun / z[j].massSun);
      return e2 - e1;
    };
    let best = -Infinity;
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++)
        for (let k = j + 1; k < 8; k++) {
          const v = reading(i, j, k);
          v.change = change(i, j, k);
          best = Math.max(best, v.change);
          const level = bend.validate(v, {}, {}).level;
          // Any triple whose change is 1.8 or more passes: the sharpest bend is at half a solar mass.
          expect(level).toBe(v.change >= 1.8 ? 'ok' : 'warn');
          if (level === 'ok') expect(j).toBe(1);
        }
    near(best, 2.12, 0.02);
    // A change that does not follow from the readings, and a reading from another model, are named.
    const good = { ...reading(0, 1, 2), change: change(0, 1, 2) };
    expect(bend.validate({ ...good, change: 0.2 }, {}, {}).level).toBe('warn');
    expect(bend.validate({ ...good, l2: good.l2 * 2 }, {}, {}).level).toBe(
      'error'
    );
    const taken = { l1: { s: { idx: 3 } } };
    expect(bend.validate(good, {}, taken).level).toBe('error');
    expect(bend.validate({ ...good, m1: 1, m2: 0.5 }, {}, {}).level).toBe(
      'warn'
    );
  });
  test('the definitions arrive where each first matters', () => {
    const body = sid =>
      lesson('scaling-the-main-sequence').steps.find(s => s.sid === sid).body;
    expect(body('stars-as-scaled-copies')).toMatch(
      /homology<\/strong>: the assumption/
    );
    expect(body('predict-the-slope')).toMatch(/electron scattering/);
    expect(body('predict-the-slope')).not.toMatch(/M³|exponent of 3|grows as/);
    expect(body('low-mass-stars')).toMatch(/Kramers’ opacity/);
    expect(SCALING_DEEP.steps[0].body).toMatch(/Eddington limit/);
  });
});

describe('The Limit: the numbers the steps write', () => {
  test('every measure step accepts the model’s own numbers', () => {
    const a = dwarfView({ logRho: 6.5, muE: 2 });
    expect(
      grade('the-limit', 'a-typical-dwarf', { m: a.massSun, r: a.radiusKm })
    ).toBe('ok');
    const b = dwarfView({ logRho: 9, muE: 2 });
    expect(
      grade('the-limit', 'a-dense-dwarf', { m: b.massSun, r: b.radiusKm })
    ).toBe('ok');
    const c = dwarfView({ logRho: 11, muE: 2 });
    expect(
      grade('the-limit', 'the-ceiling', { m: c.massSun, limit: c.limit })
    ).toBe('ok');
    expect(
      grade('the-limit', 'hydrogen-would-be-different', {
        limit: dwarfView({ logRho: 8, muE: 1 }).limit,
      })
    ).toBe('ok');
    expect(
      grade('the-limit', 'an-iron-core', {
        limit: dwarfView({ logRho: 11, muE: 2.15 }).limit,
      })
    ).toBe('ok');
  });
  test('the sentences about the numbers are true', () => {
    const a = dwarfView({ logRho: 6.5, muE: 2 });
    near(a.radiusKm / 6371, 1.39, 0.02);
    expect(a.x).toBeGreaterThan(1);
    const b = dwarfView({ logRho: 9, muE: 2 });
    near(b.massSun / a.massSun, 2.29, 0.02);
    near(b.radiusKm / a.radiusKm, 0.28, 0.01);
    // The next hundredfold adds under one percent.
    const d = dwarfView({ logRho: 11, muE: 2 });
    near(dwarfView({ logRho: 7, muE: 2 }).massSun, 0.81, 0.01);
    expect(d.massSun).toBeLessThan(d.limit);
    expect(b.massSun).toBeLessThan(d.massSun);
  });
  test('Sirius B: the radius is matched at any density inside the tolerance, and the mass there is read against the round figure', () => {
    const hunt = step('the-limit', 'against-a-measured-star');
    const at = logRho => {
      const d = dwarfView({ logRho, muE: 2 });
      return { logrho: logRho, r: d.radiusSun, m: d.massSun };
    };
    for (const logRho of [7.4, 7.5, 7.6])
      expect(hunt.validate(at(logRho), {}, {}).level).toBe('ok');
    // The model's radius at 10^7.5 is the round figure, its mass within three percent of 1.0.
    near(at(7.5).r, 0.008, 0.0001);
    near(at(7.5).m, 1.02, 0.01);
    expect(hunt.validate(at(7.7), {}, {}).level).toBe('warn');
    expect(hunt.validate(at(6.5), {}, {}).level).toBe('warn');
    // A density that does not belong to the radius, and another composition, are named.
    expect(hunt.validate({ ...at(7.5), logrho: 9 }, {}, {}).level).toBe('warn');
    expect(
      hunt.validate(at(7.5), {}, { m: { s: { logRho: 7.5, muE: 1 } } }).level
    ).toBe('warn');
    expect(hunt.validate({ logrho: NaN, r: 1, m: 1 })).toBeNull();
    // It opens away from the answer, and says the figures are approximate.
    expect(hunt.tool.start.logRho).toBe(6);
    expect(hunt.body).toMatch(/round figures, approximate/);
  });
  test('the prediction of the mass gain names the right answer: about twice, in a smaller star', () => {
    const ask = step('the-limit', 'predict-the-mass-gain');
    expect(ask.options[ask.answer]).toMatch(
      /twice the mass, in a smaller star/
    );
    const a = dwarfView({ logRho: 6.5, muE: 2 });
    const b = dwarfView({ logRho: 9, muE: 2 });
    near(b.massSun / a.massSun, 2.29, 0.02);
    expect(b.radiusSun).toBeLessThan(a.radiusSun);
    expect(10 ** (9 - 6.5)).toBeGreaterThan(300);
    expect(step('the-limit', 'why-a-limit').body).not.toMatch(/\b37\b/);
  });
  test('depth: 4.07 × 10⁵ g/cm³ and the smallest density within one percent of the limit', () => {
    const a = dwarfView({ logRho: 6.5, muE: 2 });
    const m = a.massSun * SOLAR_MASS_KG;
    const rho = m / ((4 / 3) * Math.PI * (a.radiusKm * 1000) ** 3);
    const hand = LIMIT_DEEP.steps.find(
      s => s.sid === 'the-mean-density-by-hand'
    );
    near(hand.answer, rho / 1000 / 1e5, hand.tolerance);
    const adv = LIMIT_DEEP.steps.find(
      s => s.sid === 'the-ninety-nine-percent-density'
    );
    const frac = logRho => dwarfView({ logRho, muE: 2 }).fractionOfLimit;
    // 10.4 is the smallest slider step at 99 percent of the limit; 10.3 falls just short.
    expect(frac(10.3)).toBeLessThan(0.99);
    expect(frac(10.4)).toBeGreaterThanOrEqual(0.99);
    expect(adv.validate({ logrho: 10.4, frac: frac(10.4) }).level).toBe('ok');
    expect(adv.validate({ logrho: 10.3, frac: frac(10.3) }).level).toBe('warn');
    expect(adv.validate({ logrho: 10.8, frac: frac(10.8) }).level).toBe('warn');
    expect(adv.validate({ logrho: 10.4, frac: 0.95 }).level).toBe('warn');
    expect(LIMIT_DEEP.steps.every(s => s.decides?.length > 0)).toBe(true);
    expect(LIMIT_DEEP.steps.map(s => s.depth)).toEqual([
      'quantitative',
      'advanced',
    ]);
  });
});

describe('the two languages agree', () => {
  test.each([
    ['inside-a-star', ES_STAR],
    ['scaling-the-main-sequence', ES_SCALING],
    ['the-limit', ES_LIMIT],
  ])('%s: the Spanish shadow follows the English step by step', (id, es) => {
    const en = lesson(id);
    expect(es.steps).toHaveLength(en.steps.length);
    expect(es.objectives).toHaveLength(en.objectives.length);
    en.steps.forEach((s, i) => {
      const e = es.steps[i];
      expect(e.title?.length).toBeGreaterThan(0);
      expect(e.body?.length).toBeGreaterThan(0);
      if (s.options) expect(e.options).toHaveLength(s.options.length);
      if (s.fields) expect(e.fields).toHaveLength(s.fields.length);
      if (s.hints) expect(e.hints).toHaveLength(s.hints.length);
      if (s.misconceptions)
        expect(e.misconceptions).toHaveLength(s.misconceptions.length);
    });
  });
  test.each([
    [STAR_DEEP, ES_STAR_DEEP],
    [SCALING_DEEP, ES_SCALING_DEEP],
    [LIMIT_DEEP, ES_LIMIT_DEEP],
  ])('the depth steps of %# follow the English in Spanish', (en, es) => {
    expect(es.steps).toHaveLength(en.steps.length);
    en.steps.forEach((s, i) => {
      expect(es.steps[i].title?.length).toBeGreaterThan(0);
      if (s.worked) expect(es.steps[i].worked?.length).toBeGreaterThan(0);
      if (s.fields) expect(es.steps[i].fields).toHaveLength(s.fields.length);
      if (s.hints) expect(es.steps[i].hints).toHaveLength(s.hints.length);
    });
  });
});
