// =============================================================================
// The three lensing investigations, in two languages (Roadmap II, Prompt 94)
// -----------------------------------------------------------------------------
// Every number a lesson writes is recomputed from the model the instrument
// draws, in the unit the step asks for; the two languages carry the same
// instrument words and the same step structure; the synthetic event's truth is
// recovered inside its stated error bars.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import {
  bendingView,
  planeView,
  passingView,
  eventData,
  EVENT,
  LENSING_WIDGETS,
} from '../js/lensingWidgets.js';
import { EN_LENSING } from '../js/i18n/en.lensing.js';
import { lessonKey } from '../js/i18n/lesson.js';
import fs from 'node:fs';
import { URL } from 'node:url';
import { ES_LENSING } from '../js/i18n/es.lensing.js';
import BENDING_DEEP from '../js/data/investigations/depth/bending-light.js';
import RINGS_DEEP from '../js/data/investigations/depth/einstein-rings-and-arcs.js';
import PASSING_DEEP from '../js/data/investigations/depth/a-lens-passing-by.js';
import ES_BENDING from '../js/data/investigations/es/bending-light.js';
import ES_RINGS from '../js/data/investigations/es/einstein-rings-and-arcs.js';
import ES_PASSING from '../js/data/investigations/es/a-lens-passing-by.js';
import ES_BENDING_DEEP from '../js/data/investigations/depth/es/bending-light.js';
import ES_RINGS_DEEP from '../js/data/investigations/depth/es/einstein-rings-and-arcs.js';
import ES_PASSING_DEEP from '../js/data/investigations/depth/es/a-lens-passing-by.js';

const must = (ok, msg) => {
  if (!ok) throw new Error(msg);
};
const near = (got, want, tol) =>
  expect(Math.abs(got - want)).toBeLessThanOrEqual(tol);
const IDS = ['bending-light', 'einstein-rings-and-arcs', 'a-lens-passing-by'];
const lesson = id => INVESTIGATIONS.find(l => l.id === id);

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
      LENSING_WIDGETS.map(w => [w.id, w.controls.map(c => c.id)])
    );
    for (const id of IDS)
      for (const s of lesson(id).steps)
        for (const k of Object.keys(s.tool.values))
          expect(controls[s.tool.id]).toContain(k);
  });
});

describe('Bending Light: the numbers the steps write', () => {
  test('the Sun, a ray at 100, ten solar masses, the black hole', () => {
    const sun = bendingView({ logM: 0, logB: 0 });
    near(sun.arcsec, 1.75, 0.02);
    near(sun.newtonArcsec, 0.88, 0.01);
    near(bendingView({ logM: 0, logB: 2 }).arcsec, 0.0175, 0.0008);
    const ten = bendingView({ logM: 1, logB: 0 });
    near(ten.arcsec, 17.52, 0.2);
    near(ten.rsKm, 29.5, 0.5);
    const bh = bendingView({ logM: 8, logB: 3 });
    near(bh.ratio, 2.36, 0.15);
    expect(bh.weak).toBe(false);
    near(bh.arcsec / 3600, 48.7, 0.5);
  });
  test('the 1919 arithmetic in the lesson', () => {
    near((1.98 - 0.88) / 0.12, 9.2, 0.1);
    near((1.61 - 0.88) / 0.3, 2.4, 0.1);
  });
  test('depth: 548 au where the limb rays cross', () => {
    const a = bendingView({ logM: 0, logB: 0 }).arcsec * (Math.PI / 648000);
    near(6.957e8 / a / 1.496e11, 548, 6);
    expect(BENDING_DEEP.steps.map(s => s.depth)).toEqual([
      'quantitative',
      'quantitative',
      'quantitative',
      'advanced',
      'advanced',
    ]);
  });
});

describe('Einstein Rings and Arcs: the numbers the steps write', () => {
  const star = { kind: 0, logM: 0, logD: Math.log10(4), y: 0, size: 0.1 };
  const gal = { kind: 0, logM: 11, logD: 6, y: 0, size: 0.1 };
  test('the star, the galaxy, the weighed ring', () => {
    near(planeView(star).thetaEMas, 1.01, 0.03);
    const g = planeView(gal);
    near(g.thetaEArcsec, 0.638, 0.015);
    near((g.rEau * 1.496e11) / 3.0857e19, 3.09, 0.1);
    near(planeView({ ...gal, logM: 11.4 }).thetaEArcsec, 1.0, 0.02);
    near(2.46, (1e11 * (1 / g.thetaEArcsec) ** 2) / 1e11, 0.3);
  });
  test('off-axis images: point mass and isothermal sphere', () => {
    const p = planeView({ ...gal, y: 0.5 });
    near(p.images.x[0], 1.28, 0.03);
    near(p.images.total, 2.18, 0.05);
    const s = planeView({ ...gal, kind: 1, y: 0.5 });
    near(s.images.x[0], 1.5, 0.03);
    near(s.images.total, 4, 0.1);
  });
  test('the depth: 2.46e11 solar masses and 263 km/s for a one-arcsecond ring', () => {
    const th = Math.PI / 648000;
    const dl = 3.0857e25;
    const m = (th * th * 299792458 ** 2 * dl * 2 * dl) / (4 * 6.6743e-11 * dl);
    near(m / 1.989e30 / 1e11, 2.46, 0.05);
    near(299792.458 * Math.sqrt((th * 2) / (4 * Math.PI)), 263, 3);
    expect(RINGS_DEEP.steps).toHaveLength(2);
  });
});

describe('A Lens Passing By: the numbers the steps write', () => {
  const base = {
    logM: Math.log10(0.3),
    dl: 6,
    v: 200,
    u0: 0.1,
    fs: 1,
    rho: 0,
    data: 0,
  };
  test('peak, time scales, degeneracy, blend and finite source', () => {
    const t = passingView(base);
    near(t.peak, 10.04, 0.1);
    near(t.tE, 16.6, 0.3);
    near(t.above, 33, 0.6);
    near(passingView({ ...base, v: 400 }).tE, 8.29, 0.2);
    near(t.massNear, 0.075, 0.005);
    near(t.massFar, 0.675, 0.03);
    near(passingView({ ...base, fs: 0.5 }).peak, 5.52, 0.1);
    near(passingView({ ...base, u0: 0.01, rho: 0.1 }).peak, 19.98, 0.3);
    near(passingView({ ...base, u0: 0.5 }).peak, 2.18, 0.03);
  });
  test('the depth: the fits of the synthetic event', () => {
    const d = eventData();
    near(d.free.tE, 25.2, 1.3);
    near(d.held.chi2 / d.held.dof, 2.13, 0.1);
    // The truth is inside the free fit's two-sigma band and outside the held one's.
    near(d.free.tE, EVENT.truth.tE, 2 * d.free.sigma.tE);
    expect(Math.abs(d.held.tE - EVENT.truth.tE)).toBeGreaterThan(
      10 * d.held.sigma.tE
    );
    near(d.free.chi2 / d.free.dof, 1, 0.1);
    near(d.free.fs, EVENT.truth.fs, 0.1);
    expect(PASSING_DEEP.steps).toHaveLength(6);
  });
  test('the data mode reports a chi-square for the current model', () => {
    const v = passingView({ ...base, u0: 0.15, fs: 0.6, v: 130, data: 1 });
    expect(v.data.chiPerDof).toBeLessThan(3);
    expect(passingView({ ...base, data: 1 }).data.chiPerDof).toBeGreaterThan(
      50
    );
  });
});

describe('the two languages agree', () => {
  test('the instrument words have the same keys', () => {
    expect(
      Object.keys(ES_LENSING)
        .filter(k => !k.startsWith('lessonFn.'))
        .sort()
    ).toEqual(Object.keys(EN_LENSING).sort());
    for (const k of Object.keys(EN_LENSING))
      expect(ES_LENSING[k].trim().length).toBeGreaterThan(0);
  });
  test.each([
    ['bending-light', ES_BENDING],
    ['einstein-rings-and-arcs', ES_RINGS],
    ['a-lens-passing-by', ES_PASSING],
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
    });
  });
  test.each([
    [BENDING_DEEP, ES_BENDING_DEEP],
    [RINGS_DEEP, ES_RINGS_DEEP],
    [PASSING_DEEP, ES_PASSING_DEEP],
  ])('the depth steps of %# follow the English in Spanish', (en, es) => {
    expect(es.steps).toHaveLength(en.steps.length);
    en.steps.forEach((s, i) => {
      expect(es.steps[i].title?.length).toBeGreaterThan(0);
      if (s.worked) expect(es.steps[i].worked?.length).toBeGreaterThan(0);
      if (s.options) expect(es.steps[i].options).toHaveLength(s.options.length);
      if (s.fields) expect(es.steps[i].fields).toHaveLength(s.fields.length);
    });
  });
});

// -----------------------------------------------------------------------------
// The revised tasks: predict first, set the lens or the fit, decide what the image
// or the curve allows. Each step's own check is run, with the readings a student's
// button presses would have recorded (`how`: the settings at the moment of the reading).
// -----------------------------------------------------------------------------

const step = (id, sid) => {
  const all = [
    ...lesson(id).steps,
    ...{
      'bending-light': BENDING_DEEP,
      'einstein-rings-and-arcs': RINGS_DEEP,
      'a-lens-passing-by': PASSING_DEEP,
    }[id].steps,
  ];
  const hit = all.find(x => x.sid === sid);
  must(hit, `${id} has ${sid}`);
  return hit;
};
/** A reading taken from a row, at these settings. */
const took = (settings, value) => ({ s: settings, value });
const check = (st, v, how = {}) => st.validate(v, {}, how);
const WIDGET = Object.fromEntries(LENSING_WIDGETS.map(w => [w.id, w]));

describe('every step names only rows and controls its instrument has', () => {
  test.each(IDS)('%s', id => {
    const steps = [
      ...lesson(id).steps,
      ...{
        'bending-light': BENDING_DEEP,
        'einstein-rings-and-arcs': RINGS_DEEP,
        'a-lens-passing-by': PASSING_DEEP,
      }[id].steps,
    ];
    for (const st of steps) {
      const w = WIDGET[st.tool.id];
      const rows = w.readout(
        {
          ...Object.fromEntries(w.controls.map(c => [c.id, c.value])),
          ...st.tool.values,
          data: 1,
        },
        null,
        {}
      );
      const ids = new Set(rows.map(r => r.id));
      for (const r of [...(st.tool.rows ?? []), ...(st.tool.withhold ?? [])]) {
        if (r === 'curve' || r === 'formula') continue;
        must(ids.has(r), `${st.sid}: no row ${r}`);
      }
      for (const f of st.fields ?? [])
        if (f.source?.tool)
          must(
            ids.has(f.source.tool),
            `${st.sid}: ${f.id} takes row ${f.source.tool}`
          );
    }
  });
  test('a step that asks for a row does not show it on the opening screen unless it is a reading to take', () => {
    // The row a prediction step would be answered from is hidden on that step.
    const far = step('bending-light', 'predict-the-far-ray').tool;
    expect(far.withhold).toEqual(expect.arrayContaining(['curve']));
    const ring = step('einstein-rings-and-arcs', 'predict-the-ring').tool;
    expect(ring.rows).not.toContain('thetaMas');
    expect(planeView(ring.values).images.x).toHaveLength(2);
    const peak = step('a-lens-passing-by', 'predict-the-peak').tool;
    expect(peak.withhold).toContain('peak');
  });
});

describe('Bending Light: the readings and the decision', () => {
  test('ten times the mass bends a limb ray ten times as far, and the Schwarzschild radius is 29.5 km', () => {
    const one = bendingView({ logM: 0, logB: 0 });
    const ten = bendingView({ logM: 1, logB: 0 });
    near(ten.arcsec / one.arcsec, 10, 1e-9);
    near(ten.rsKm, 29.5, 0.5);
    const st = step('bending-light', 'ten-times-the-mass');
    expect(check(st, { alpha: 17.5, rs: 29.5 }).level).toBe('ok');
    expect(check(st, { alpha: 1.75, rs: 2.95 }).level).toBe('error');
  });
  test('the Sun’s limb: a reading taken at the wrong setting is named, the Newtonian row is a named slip', () => {
    const st = step('bending-light', 'the-suns-limb');
    expect(check(st, { alpha: 1.75 }).level).toBe('ok');
    const wrong = check(
      st,
      { alpha: 3.5 },
      { alpha: took({ logM: 0.5, logB: 0 }) }
    );
    expect(wrong.level).toBe('error');
    expect(wrong.message).toMatch(/different mass or closest approach/);
    expect(st.fields[0].misconceptions[0].factor).toBe(0.5);
    near(bendingView({ logM: 0, logB: 0 }).newtonArcsec, 0.875, 0.001);
  });
  test('the instrument states its own limit of ten Schwarzschild radii, and the black hole is inside it', () => {
    expect(bendingView({ logM: 0, logB: 1 }).weak).toBe(true);
    const bh = bendingView({ logM: 8, logB: 3 });
    expect(bh.ratio).toBeLessThan(10);
    expect(bh.weak).toBe(false);
    expect(EN_LENSING['lensW.b.note']).toMatch(/ten Schwarzschild radii/);
    const trust = step('bending-light', 'trust-the-formula');
    expect(trust.answer).toBe(0);
    expect(trust.options[trust.answer]).toMatch(/ten Schwarzschild radii/);
    // the opening state of the measuring step is not the answer, and no preset sets it
    const start = bendingView(
      step('bending-light', 'where-the-formula-fails').tool.values
    );
    expect(Math.abs(start.ratio - 2.36)).toBeGreaterThan(1);
  });
  test('1919: the measurements are many error bars from the Newtonian half and none from zero', () => {
    const st = step('bending-light', 'what-1919-showed');
    const slips = st.misconceptions.map(m => m.option);
    expect(slips).toContain(1); // the Newtonian half
    expect(slips).toContain(2); // “Newton gives nothing”
    near((1.98 - 0.875) / 0.12, 9.2, 0.1);
    near((1.61 - 0.875) / 0.3, 2.45, 0.1);
  });
  test('the slope step and the crossing-time step refuse a reading at or below zero', () => {
    const slope = step('bending-light', 'read-the-slope');
    const ok = { b1: 1, a1: 1.75, b2: 100, a2: 0.0175 };
    expect(check(slope, ok, {}).level).toBe('ok');
    for (const bad of [{ a1: -1.75 }, { a2: 0 }, { b1: -1 }, { b2: 0 }]) {
      const r = check(slope, { ...ok, ...bad }, {});
      expect(r.level).toBe('error');
      expect(r.message).toMatch(/above zero/);
    }
    const two = step('a-lens-passing-by', 'two-masses-one-crossing-time');
    for (const bad of [{ ta: -3 }, { tb: 0 }]) {
      const r = check(two, { ta: 10, tb: 20, n: 0.5, ...bad }, {});
      expect(r.level).toBe('error');
      expect(r.message).toMatch(/crossing time is above zero/);
    }
  });
  test('the slope step: two readings a decade apart give −1, a pair of masses or a close pair is refused', () => {
    const st = step('bending-light', 'read-the-slope');
    const a = bendingView({ logM: 0, logB: 0 }).arcsec;
    const b = bendingView({ logM: 0, logB: 2 }).arcsec;
    near(Math.log10(b / a) / Math.log10(100), -1, 1e-9);
    const slope = st.fields
      .find(f => f.id === 'slope')
      .compute({ b1: 1, a1: 1.75, b2: 100, a2: 0.0175 });
    near(slope, -1, 1e-9);
    const mk = (m1, m2) => ({ a1: took({ logM: m1 }), a2: took({ logM: m2 }) });
    expect(
      check(st, { b1: 1, a1: 1.75, b2: 100, a2: 0.0175 }, mk(0, 0)).level
    ).toBe('ok');
    expect(
      check(st, { b1: 1, a1: 1.75, b2: 100, a2: 0.175 }, mk(0, 1)).level
    ).toBe('error');
    expect(
      check(st, { b1: 1, a1: 1.75, b2: 3.16, a2: 0.553 }, mk(0, 0)).level
    ).toBe('warn');
    const q = step('bending-light', 'what-the-slope-means');
    expect(q.options[q.answer]).toMatch(/inversely proportional/);
    expect(q.misconceptions.map(m => m.option).sort()).toEqual([1, 2]);
  });
  test('a body of the student’s choice: any heavy body outside the limit passes, an inside one and a wrong rule do not', () => {
    const st = step('bending-light', 'predict-a-new-body');
    const at = (logM, logB) => {
      const f = bendingView({ logM, logB });
      return { alpha: f.arcsec, s: { logM, logB }, f };
    };
    const ok = at(5, 6);
    expect(ok.f.weak).toBe(true);
    const pred = 1.75 * (1e5 / 1e6);
    near(pred / ok.alpha, 1, 0.01);
    expect(
      check(st, { pred, alpha: ok.alpha }, { alpha: took(ok.s) }).level
    ).toBe('ok');
    // the rule used wrongly (the closest approach squared)
    expect(
      check(
        st,
        { pred: (1.75 * 1e5) / 1e12, alpha: ok.alpha },
        { alpha: took(ok.s) }
      ).level
    ).toBe('error');
    // a body already used
    expect(
      check(
        st,
        { pred: 1.75, alpha: 1.75 },
        { alpha: took({ logM: 0, logB: 0 }) }
      ).message
    ).toMatch(/already used/);
    // a ray inside ten Schwarzschild radii: the check uses the same limit as the instrument
    const inside = at(8, 3);
    expect(inside.f.weak).toBe(false);
    expect(
      check(st, { pred: 1, alpha: inside.alpha }, { alpha: took(inside.s) })
        .message
    ).toMatch(/ten Schwarzschild radii/);
    // the check's own Schwarzschild radius agrees with the model's, so the two limits are the same limit
    for (const [lm, lb] of [
      [5, 6],
      [5, 4.5],
      [6, 6],
      [3, 2],
    ]) {
      const w = bendingView({ logM: lm, logB: lb }).weak;
      const said = check(
        st,
        { pred: 1, alpha: 1 },
        { alpha: took({ logM: lm, logB: lb }) }
      ).message.includes('ten Schwarzschild');
      expect(said).toBe(!w);
    }
  });
  test('depth: rays at b solar radii cross at b² times the limb distance (the lesson says four at two radii)', () => {
    const alpha = r =>
      bendingView({ logM: 0, logB: Math.log10(r) }).arcsec * (Math.PI / 648000);
    const cross = r => (r * 6.957e8) / alpha(r) / 1.496e11;
    near(cross(1), 548, 6);
    near(cross(2) / cross(1), 4, 0.01);
    near(cross(3) / cross(1), 9, 0.02);
    expect(step('bending-light', 'where-the-rays-cross').worked).toMatch(
      /four times as far/
    );
    const q = step('bending-light', 'a-line-of-foci');
    expect(q.options[q.answer]).toMatch(/greater distances/);
  });
});

describe('Einstein Rings and Arcs: the inversion', () => {
  const find = step('einstein-rings-and-arcs', 'find-the-lens');
  /** The three readings a student takes at these settings: outer, inner, total magnification. */
  const reading = v => {
    const f = planeView(v);
    return {
      out: f.images.x[0] * f.thetaEArcsec,
      inn: Math.abs(f.images.x[1]) * f.thetaEArcsec,
      mu: f.images.total,
      s: v,
    };
  };
  const point = { kind: 0, logM: 11.2, logD: 6, y: 1.5, size: 0.1 };
  const sphere = { kind: 1, logM: 11.4, logD: 6, y: 0.6, size: 0.1 };
  const sets = (a, b) => {
    const A = reading(a);
    const B = reading(b);
    return [
      {
        a_out: A.out,
        a_in: A.inn,
        a_mu: A.mu,
        b_out: B.out,
        b_in: B.inn,
        b_mu: B.mu,
      },
      {
        a_out: took(a),
        a_in: took(a),
        a_mu: took(a),
        b_out: took(b),
        b_in: took(b),
        b_mu: took(b),
      },
    ];
  };
  test('both kinds of lens reproduce the two positions, and have different magnifications', () => {
    for (const v of [point, sphere]) {
      const r = reading(v);
      near(r.out, 1.6, 0.16);
      near(r.inn, 0.4, 0.04);
    }
    expect(reading(point).mu).toBeLessThan(1.5);
    expect(reading(sphere).mu).toBeGreaterThan(3);
    // brightness ratio of the two images: sixteen to one for the point mass, four to one for the sphere
    const ratio = v => {
      const f = planeView(v).images.mu;
      return Math.abs(f[0] / f[1]);
    };
    near(ratio(point), 16, 0.5);
    near(ratio(sphere), 4, 0.1);
  });
  test('either order, and any lens inside the tolerance, passes', () => {
    expect(check(find, ...sets(point, sphere)).level).toBe('ok');
    expect(check(find, ...sets(sphere, point)).level).toBe('ok');
    // a different mass and distance, the same Einstein radius: the same images
    const other = { ...point, logM: 11.1, logD: 5.9 };
    expect(reading(other).out).toBeGreaterThan(1.44);
    expect(reading(other).out).toBeLessThan(1.76);
    expect(check(find, ...sets(other, sphere)).level).toBe('ok');
  });
  /** The same readings as printed: three significant figures, as a student writes them. */
  const printed = v =>
    Object.fromEntries(
      Object.entries(v).map(([k, x]) => [k, Number(x.toPrecision(3))])
    );
  test('readings as the instrument prints them (three figures), taken or typed, are accepted', () => {
    for (const [a, b] of [
      [point, sphere],
      [sphere, point],
    ]) {
      const [exact, how] = sets(a, b);
      expect(check(find, printed(exact), how).level).toBe('ok');
      // typed over, so no settings ride with the numbers: the numbers alone must still agree
      expect(check(find, printed(exact), {}).level).toBe('ok');
    }
  });
  // Settings across the control range (offset 0.05 to 3, mass 1 to 10^13, distance 1 kpc to 3 Gpc), so that the
  // agreement of the three numbers does not rest on one lucky setting: small and large offsets, both kinds.
  const POINTS = [
    { kind: 0, logM: 0, logD: 0.5, y: 0.05 },
    { kind: 0, logM: 6.5, logD: 3, y: 0.5 },
    { kind: 0, logM: 11, logD: 6, y: 1.5 },
    { kind: 0, logM: 13, logD: 6.5, y: 3 },
  ].map(v => ({ size: 0.1, ...v }));
  const SPHERES = [
    { kind: 1, logM: 1, logD: 1, y: 0.05 },
    { kind: 1, logM: 9, logD: 4.5, y: 0.3 },
    { kind: 1, logM: 11.4, logD: 6, y: 0.6 },
    { kind: 1, logM: 12, logD: 5.5, y: 0.95 },
  ].map(v => ({ size: 0.1, ...v }));
  /** The authored refusals that say the three numbers do not belong together. */
  const INCONSISTENT =
    /cannot be negative|zero or a negative|does not match the positions|must come from one setting/;
  test('the agreement check passes three-figure readings of a lens at any offset in the range, taken or typed', () => {
    for (const v of [...POINTS, ...SPHERES]) {
      const r = reading(v);
      const trio = x => ({
        [`${x}_out`]: r.out,
        [`${x}_in`]: r.inn,
        [`${x}_mu`]: r.mu,
      });
      const exact = { ...trio('a'), ...trio('b') };
      // an inner image so close to the lens that three figures cannot carry it is not asked for
      for (const how of [
        {},
        Object.fromEntries(Object.keys(exact).map(k => [k, took(v)])),
      ]) {
        const said = check(find, printed(exact), how);
        // the positions are not the lesson's, so the check may refuse for that, never for disagreement
        expect(said.message).not.toMatch(INCONSISTENT);
      }
    }
  });
  test('the same settings are accepted at three figures and refused, with the rounding named, at two', () => {
    const [ok, how] = sets(point, sphere);
    const twoFigures = x => Number(x.toPrecision(2));
    // positions of the lesson's target are exact at two figures; the magnifications are not
    const typedTwo = {
      ...ok,
      a_mu: twoFigures(ok.a_mu),
      b_mu: twoFigures(ok.b_mu),
    };
    const refused = check(find, typedTwo, {});
    expect(refused.level).toBe('error');
    expect(refused.message).toMatch(/rounded to two figures/);
    expect(refused.message).toMatch(/three figures the instrument prints/);
    expect(ES_LENSING[lessonKey(refused.message)]).toMatch(/dos cifras/);
    expect(ES_LENSING[lessonKey(refused.message)]).toMatch(/tres cifras/);
    // three figures pass; with the positions recorded and the magnifications typed over, two figures are refused too
    expect(check(find, printed(ok), {}).level).toBe('ok');
    const { a_mu, b_mu, ...positionsTaken } = how;
    expect(check(find, printed(ok), positionsTaken).level).toBe('ok');
    expect(check(find, typedTwo, positionsTaken).message).toMatch(
      /rounded to two figures/
    );
    // a magnification that is simply wrong, at three figures, is not called rounding
    const wrong = check(find, { ...ok, a_mu: 2.47 }, {});
    expect(wrong.message).not.toMatch(/rounded/);
    expect(wrong.message).toMatch(/does not match the positions/);
  });
  test('a negative, sub-unity or absurd total magnification is refused, however the readings were taken', () => {
    const [good, how] = sets(point, sphere);
    for (const mu of [-1, 0, 0.5]) {
      const bad = check(find, { ...good, a_mu: mu }, how);
      expect(bad.level).toBe('error');
      expect(bad.message).toMatch(/cannot be negative or below 1/);
    }
    // the case a reviewer reproduced: finite, both images at the target, one negative and one absurd
    const brief = check(
      find,
      { a_out: 1.6, a_in: 0.4, a_mu: -1, b_out: 1.6, b_in: 0.4, b_mu: 99 },
      { a_out: { s: { kind: 0 } }, b_out: { s: { kind: 1 } } }
    );
    expect(brief.level).toBe('error');
    expect(check(find, { ...good, b_mu: 99 }, how).message).toMatch(
      /does not match the positions/
    );
    expect(check(find, { ...good, b_mu: 99 }, {}).message).toMatch(
      /does not match the positions/
    );
    const flat = check(find, { ...good, b_in: -0.4 }, how);
    expect(flat.level).toBe('error');
    expect(flat.message).toMatch(/zero or a negative distance/);
  });
  test('a magnification that does not belong to the positions is refused, with and without the settings', () => {
    const [good, how] = sets(point, sphere);
    // the sphere's magnification (about 3.3) written beside the point mass's positions
    const swapped = { ...good, a_mu: good.b_mu };
    const withSettings = check(find, swapped, how);
    expect(withSettings.level).toBe('error');
    expect(withSettings.message).toMatch(
      /does not match the positions of its two images/
    );
    // typed over, the same numbers describe two isothermal spheres, which the lesson refuses too
    const typedOver = check(find, swapped, {});
    expect(typedOver.level).toBe('error');
    expect(typedOver.message).toMatch(
      /Both sets were taken with an isothermal/
    );
    // a magnification a few percent off the model's is not within what the instrument prints
    const off = check(find, { ...good, b_mu: good.b_mu * 1.03 }, how);
    expect(off.level).toBe('error');
    // positions from a different offset than the settings that are recorded beside them
    const [, other] = sets({ ...point, y: 1.2, logM: 10.8 }, sphere);
    const moved = check(find, good, {
      ...how,
      a_out: other.a_out,
      a_in: other.a_in,
      a_mu: other.a_mu,
    });
    expect(moved.level).toBe('error');
  });
  test('three readings taken at different settings are refused', () => {
    const [good, how] = sets(point, sphere);
    // the outer image from the point mass, the inner image and magnification from another point mass setting
    const second = { ...point, logM: 11.1, logD: 5.9 };
    const [, h2] = sets(second, sphere);
    const mixed = check(find, good, { ...how, a_in: h2.a_in, a_mu: h2.a_mu });
    expect(mixed.level).toBe('error');
    expect(mixed.message).toMatch(/must come from one setting/);
    // the second set's readings from two different kinds of lens
    const crossed = check(find, good, { ...how, b_mu: how.a_mu });
    expect(crossed.level).toBe('error');
    // a reading whose settings are not recorded (typed over) beside recorded ones is judged by its numbers
    expect(check(find, good, { ...how, a_in: undefined }).level).toBe('ok');
  });
  test('the same kind twice, or a pair off by more than a tenth, is refused with the authored message', () => {
    const twice = check(find, ...sets(point, { ...point, logM: 11.3 }));
    expect(twice.level).toBe('error');
    expect(twice.message).toMatch(/Both sets were taken with a point mass/);
    expect(
      check(find, ...sets(sphere, { ...sphere, logM: 11.3, y: 0.55 })).message
    ).toMatch(/isothermal sphere/);
    const tooSmall = check(find, ...sets({ ...point, logM: 10.6 }, sphere));
    expect(tooSmall.message).toMatch(
      /One of your lenses has the right proportions but is too small/
    );
    const tooLarge = check(find, ...sets(point, { ...sphere, logM: 12 }));
    expect(tooLarge.message).toMatch(
      /One of your lenses has the right proportions but is too big/
    );
    const lopsided = check(find, ...sets({ ...point, y: 0.5 }, sphere));
    expect(lopsided.message).toMatch(/at the wrong distances from each other/);
  });
  test('the offset 0 ring, and a source far off, are not solutions', () => {
    const ring = reading({ ...point, y: 0 });
    expect(Number.isFinite(ring.out)).toBe(true);
    expect(ring.inn).toBeCloseTo(ring.out, 6);
    const far = planeView({ ...sphere, y: 1.2 });
    expect(far.images.x).toHaveLength(1);
  });
  test('the opening state reproduces nothing, and the images read in arcseconds are the Einstein-radii rows times θE', () => {
    const open = reading(find.tool.values);
    expect(Math.abs(open.out - 1.6)).toBeGreaterThan(0.16);
    const f = planeView(point);
    near(f.images.x[0] * f.thetaEArcsec, reading(point).out, 1e-12);
  });
  test('tell the lenses apart: brightness, and the three wrong turns have a named reply', () => {
    const q = step('einstein-rings-and-arcs', 'tell-the-lenses-apart');
    expect(q.options[q.answer]).toMatch(/How bright/);
    expect(q.misconceptions.map(m => m.option).sort()).toEqual([1, 2, 3]);
  });
  test('the star ring opens with no ring and with the radius withheld', () => {
    const ring = step('einstein-rings-and-arcs', 'predict-the-ring').tool;
    const f = planeView(ring.values);
    expect(f.images.x).toHaveLength(2);
    expect(f.images.x[0]).not.toBeCloseTo(-f.images.x[1], 1);
    for (const hidden of ['thetaMas', 'thetaArcsec', 'radius', 'sigma'])
      expect(ring.rows).not.toContain(hidden);
  });
  test('weigh your own ring: the mass moves in proportion to D_s ÷ D_ls, and the slip of scaling only D_s is named', () => {
    const st = step('einstein-rings-and-arcs', 'weigh-your-own-ring');
    const k = 2.4;
    near(k / (k - 1) / 2, 0.857, 0.001);
    const mine = 2.51;
    expect(check(st, { mine, other: mine * 0.857 }).level).toBe('ok');
    expect(check(st, { mine, other: mine * 1.2 }).message).toMatch(/D_s alone/);
    expect(check(st, { mine, other: mine }).level).toBe('error');
    expect(check(st, { mine: NaN, other: 2 }).level).toBe('warn');
    // the model's own mass for the 1.0-arcsecond ring, from the instrument
    const m = 10 ** 11.4;
    near(
      planeView({ kind: 0, logM: 11.4, logD: 6, y: 0, size: 0.1 }).thetaEArcsec,
      1,
      0.02
    );
    expect(m).toBeGreaterThan(2e11);
  });
  test('why arcs uses the isothermal sphere, and the galaxy’s Euclidean distance is called rough', () => {
    const st = step('einstein-rings-and-arcs', 'why-arcs');
    expect(st.tool.values.kind).toBe(1);
    expect(st.body).toMatch(/extended lenses/);
    expect(step('einstein-rings-and-arcs', 'a-galaxy-ring').body).toMatch(
      /rough/
    );
    expect(
      lesson('einstein-rings-and-arcs').steps.map(x => x.sid)
    ).not.toContain('mass-by-hand');
  });
});

describe('A Lens Passing By: three lenses and the choice of fit', () => {
  const three = step('a-lens-passing-by', 'three-lenses-one-curve');
  const event = { u0: 0.15, fs: 0.6, rho: 0, data: 1 };
  // lenses that all give tE near 25 days: the reference event the instrument carries
  const lenses = [
    { logM: -1, dl: 1.5, v: 70 },
    { logM: -0.55, dl: 2, v: 130 },
    { logM: -0.05, dl: 2, v: 230 },
  ].map(l => ({ ...event, ...l }));
  const chi = v => passingView(v).data.chiPerDof;
  test('lenses of different mass reproduce the synthetic event within a chi-square per point of 1.3', () => {
    for (const l of lenses) expect(chi(l)).toBeLessThanOrEqual(1.3);
    near(passingView(lenses[0]).tE, passingView(lenses[2]).tE, 1.5);
    // the opening state does not
    expect(chi(three.tool.values)).toBeGreaterThan(5);
  });
  test('any three different lenses inside the tolerance pass; the same mass twice, a poor fit and a typed score do not', () => {
    const how = ls =>
      Object.fromEntries(['c1', 'c2', 'c3'].map((k, i) => [k, took(ls[i])]));
    const v = ls => ({ c1: chi(ls[0]), c2: chi(ls[1]), c3: chi(ls[2]) });
    expect(check(three, v(lenses), how(lenses)).level).toBe('ok');
    const twice = [lenses[0], lenses[1], { ...lenses[1], dl: 2.5, v: 140 }];
    expect(chi(twice[2])).toBeLessThanOrEqual(1.3);
    const same = check(three, v(twice), how(twice));
    expect(same.level).toBe('error');
    expect(same.message).toMatch(/nearly the same mass/);
    const poor = [lenses[0], lenses[1], { ...lenses[2], v: 400 }];
    const bad = check(three, v(poor), how(poor));
    expect(bad.level).toBe('error');
    expect(bad.message).toMatch(/above 1.3/);
    expect(check(three, v(lenses), {}).level).toBe('warn');
    const off = lenses.map(l => ({ ...l, data: 0 }));
    expect(check(three, v(lenses), how(off)).message).toMatch(/switched off/);
  });
  test('the reference curve is the synthetic event the instrument carries, and nothing reveals its truth before the last step', () => {
    expect(EVENT.truth.tE).toBe(25);
    const d = eventData();
    near(d.free.tE, 25.17, 0.01);
    near(d.held.tE, 17.41, 0.01);
    const core = lesson('a-lens-passing-by').steps;
    for (const st of core)
      expect(JSON.stringify([st.body, st.hints, st.because])).not.toMatch(
        /25 days|25\.2|0\.65/
      );
    const text = step('a-lens-passing-by', 'the-truth-of-the-event').body;
    expect(text).toMatch(/25 days/);
    expect(text).toMatch(/25\.17 ± 0\.65/);
    expect(text).toMatch(/17\.408 ± 0\.064/);
    near(d.free.sigma.tE, 0.65, 0.01);
    near(d.held.sigma.tE, 0.0645, 0.001);
    // L4: no hint of the free-fit step gives an error bar
    expect(JSON.stringify(PASSING_DEEP.steps.map(s => s.hints))).not.toMatch(
      /error bar is about/
    );
  });
  test('the fits are read from their own rows, in the order the order of the list gives', () => {
    const st = step('a-lens-passing-by', 'read-both-fits');
    expect(
      check(st, {
        free_tE: 25.17,
        free_chi: 1.01,
        held_tE: 17.41,
        held_chi: 2.13,
      }).level
    ).toBe('ok');
    expect(
      check(st, {
        free_tE: 17.41,
        free_chi: 2.13,
        held_tE: 25.17,
        held_chi: 1.01,
      }).level
    ).toBe('error');
    const d = eventData();
    expect(d.free.chi2 / d.free.dof).toBeLessThan(1.1);
    expect(d.held.chi2 / d.held.dof).toBeGreaterThan(2);
  });
  test('which fit to believe: the smaller error bar is a named slip, and the right answer mentions the chi-square', () => {
    const q = step('a-lens-passing-by', 'which-fit-to-believe');
    expect(q.options[q.answer]).toMatch(/chi-square per point is about 1/);
    expect(q.misconceptions.map(m => m.option)).toEqual([1, 2, 3]);
    expect(q.misconceptions[0].say).toMatch(/chi-squares you took/);
    // the verdict is said only after the choice: the step body does not say which fit is better
    expect(q.body).not.toMatch(/shorter|smaller error bar|wrong/i);
    const settle = step('a-lens-passing-by', 'what-would-settle-the-blend');
    expect(settle.options[settle.answer]).toMatch(
      /separate the source from its neighbors/
    );
  });
  test('a star with a size: a point source is 20.0 at 0.05, and a radius that barely moves the peak is refused', () => {
    const st = step('a-lens-passing-by', 'when-the-star-has-a-size');
    const at = rho =>
      passingView({ ...lenses[0], u0: 0.05, fs: 1, rho, data: 0 }).peak;
    near(at(0), 20.02, 0.03);
    const how = rho => ({ peak: took({ u0: 0.05, rho }) });
    const run = rho => check(st, { rho, peak: at(rho) }, how(rho));
    expect(run(0.01).level).toBe('error'); // 20.1: still a point
    expect(run(0.04).level).toBe('ok'); // 22.2
    expect(run(0.07).level).toBe('ok');
    expect(run(0.25).level).toBe('error'); // far past
    expect(
      check(
        st,
        { rho: 0.04, peak: at(0.04) },
        { peak: took({ u0: 0.05, rho: 0.1 }) }
      ).level
    ).toBe('warn');
    expect(
      check(
        st,
        { rho: 0.04, peak: at(0.04) },
        { peak: took({ u0: 0.3, rho: 0.04 }) }
      ).level
    ).toBe('error');
    // the hundred-fold reference stays in the feedback, not in the body
    expect(st.body).not.toMatch(/hundred/);
    expect(check(st, { rho: 0.04, peak: at(0.04) }, how(0.04)).message).toMatch(
      /hundred times brighter/
    );
    near(
      passingView({ ...lenses[0], u0: 0.01, fs: 1, rho: 0, data: 0 }).peak,
      100,
      0.01
    );
  });
  test('two masses: the crossing time goes as the square root of the mass, and the slips are named', () => {
    const st = step('a-lens-passing-by', 'two-masses-one-crossing-time');
    const base = { logM: -0.5, dl: 6, v: 200, u0: 0.1, fs: 1, rho: 0, data: 0 };
    const a = passingView(base).tE;
    const b = passingView({ ...base, logM: 0.1 }).tE;
    near(Math.log(b / a) / Math.log(10 ** 0.6), 0.5, 1e-9);
    const how = { ta: took(base), tb: took({ ...base, logM: 0.1 }) };
    expect(check(st, { ta: a, tb: b, n: 0.5 }, how).level).toBe('ok');
    expect(check(st, { ta: a, tb: b, n: 1 }, how).level).toBe('error');
    expect(
      check(
        st,
        { ta: a, tb: b, n: 0.5 },
        { ta: took(base), tb: took({ ...base, logM: 0.1, v: 300 }) }
      ).message
    ).toMatch(/more than the mass/);
    expect(
      check(
        st,
        { ta: a, tb: b, n: 0.5 },
        { ta: took(base), tb: took({ ...base, logM: -0.4 }) }
      ).message
    ).toMatch(/less than a factor of two/);
    expect(
      st.fields.find(f => f.id === 'n').misconceptions.map(m => m.equals)
    ).toEqual([1, -0.5]);
  });
  test('the predict step opens on a curve to reason from, and the lessons’ opening states are never the answer', () => {
    const open = step('a-lens-passing-by', 'predict-the-peak').tool.values;
    expect(open.u0).toBe(0.5);
    near(passingView(open).peak, 2.18, 0.05);
  });
});

describe('the checks speak both languages', () => {
  test('every sentence a check can return has a Spanish translation, keyed by the English', () => {
    const files = IDS.flatMap(id => [
      `js/data/investigations/${id}.js`,
      `js/data/investigations/depth/${id}.js`,
    ]);
    let counted = 0;
    for (const f of files) {
      const src = fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
      // message: 'text' (and the two sentences of a conditional, and the table of the inversion step)
      const re =
        /message:\s*\n?\s*(?:[^'`;]*?\?\s*\n?\s*)?'((?:[^'\\\n]|\\.)+)'(?:\s*:\s*\n?\s*'((?:[^'\\\n]|\\.)+)')?/g;
      let m;
      while ((m = re.exec(src))) {
        for (const t of [m[1], m[2]].filter(Boolean)) {
          const text = t.replace(/\\'/g, "'");
          if (text.length < 40) continue;
          counted++;
          must(ES_LENSING[lessonKey(text)], `${f}: ${text.slice(0, 60)}`);
        }
      }
    }
    expect(counted).toBeGreaterThan(40);
  });
});

// -----------------------------------------------------------------------------
// What the lessons say about the world, and what a held prediction leaves on screen.
// -----------------------------------------------------------------------------

describe('Bending Light: where the rays cross is eighteen times Neptune, from a distant source', () => {
  const worked = step('bending-light', 'where-the-rays-cross');
  const au =
    6.957e8 /
    (bendingView({ logM: 0, logB: 0 }).arcsec * (Math.PI / 648000)) /
    1.496e11;
  test('548 au is about eighteen times Neptune’s orbital radius (30.07 au), not thirteen', () => {
    near(au / 30.07, 18.2, 0.1);
    expect(worked.worked).toMatch(
      /about eighteen times Neptune’s orbital distance/
    );
    expect(worked.worked).not.toMatch(/thirteen/);
    expect(
      ES_BENDING_DEEP.steps.find(
        (s, i) => i === BENDING_DEEP.steps.indexOf(worked)
      ).worked
    ).toMatch(/unas dieciocho veces/);
    expect(JSON.stringify(ES_BENDING_DEEP)).not.toMatch(/trece/);
    expect(worked.answer).toBe(548);
    expect(worked.tolerance).toBe(6);
  });
  test('the rays come from a distant background source, and no ring of sunlight is described', () => {
    expect(worked.body).toMatch(/distant source behind the Sun/);
    expect(worked.body).not.toMatch(/ring of the Sun|limb light focused/);
    expect(worked.worked).toMatch(/four times as far/);
  });
});

describe('Bending Light: a held prediction leaves nothing on screen that answers it', () => {
  const held = ['predict-the-far-ray', 'predict-ten-times-the-mass'].map(sid =>
    step('bending-light', sid)
  );
  test.each([0, 1])(
    'the controls and presets are put away on prediction %i',
    i => {
      const tool = held[i].tool;
      expect(tool.presets).toBe(false);
      expect(tool.hide).toEqual(expect.arrayContaining(['logM', 'logB']));
      // nothing to set, so the opening state is the one the question names
      expect(tool.values).toEqual({ logM: 0, logB: 0 });
    }
  );
  test.each([0, 1])(
    'the readout names no rule and no Newtonian value on prediction %i',
    i => {
      const spec = held[i].tool;
      const rows = WIDGET['light-bending'].readout(
        { logM: 0, logB: 0 },
        null,
        spec
      );
      const text = rows.map(r => `${r.label} ${r.value}`).join(' ');
      expect(text).not.toMatch(/4GM/);
      expect(text).not.toMatch(/Half of that|newtonian/i);
      expect(rows.map(r => r.id)).not.toContain('newton');
      // the Sun's own bending, the comparison the question is made from, is still there
      expect(rows.find(r => r.id === 'alpha').value).toMatch(/1\.75/);
      // and the same rows say the rule on the steps that follow
      const after = WIDGET['light-bending'].readout(
        { logM: 0, logB: 0 },
        null,
        {}
      );
      expect(after.map(r => r.label).join(' ')).toMatch(/4GM/);
    }
  );
  test('the mass cannot be set to 10 and the target preset is gone on the ten-times prediction', () => {
    const { tool } = held[1];
    const controls = WIDGET['light-bending'].controls.filter(
      c => !tool.hide.includes(c.id)
    );
    expect(controls).toHaveLength(0);
    expect(tool.presets).toBe(false);
    // the steps after it keep their controls and the answer is read there
    const after = step('bending-light', 'ten-times-the-mass').tool;
    expect(after.hide ?? []).toEqual([]);
  });
  test('the Spanish readout has the same bare rows', () => {
    expect(ES_LENSING['lensW.b.row.alphaBare']).toBe('Desviación del rayo');
    expect(ES_LENSING['lensW.b.value.howBare']).not.toMatch(/4GM/);
    expect(EN_LENSING['lensW.b.value.howBare']).not.toMatch(/4GM/);
  });
});

describe('Einstein Rings and Arcs: no telescope is not an absolute, and interferometry is named', () => {
  const ring = step('einstein-rings-and-arcs', 'predict-the-ring');
  test('the star ring is too small for conventional imaging, and the GRAVITY measurement is cited', () => {
    expect(ring.options[ring.answer]).toBe('a milliarcsecond');
    expect(ring.because).toMatch(
      /conventional imaging, seeing-limited or with a single telescope/
    );
    expect(ring.because).toMatch(/interferometry/);
    expect(ring.because).toMatch(
      /1\.87 ± 0\.03 milliarcseconds, Dong et al\. 2019/
    );
    expect(ring.because).not.toMatch(/any telescope/);
    const es =
      ES_RINGS.steps[
        lesson('einstein-rings-and-arcs').steps.indexOf(
          lesson('einstein-rings-and-arcs').steps.find(
            s => s.sid === 'predict-the-ring'
          )
        )
      ];
    expect(es.because).toMatch(/^Alrededor de un milisegundo de arco\./);
    expect(es.because).toMatch(/1,87 ± 0,03 milisegundos de arco/);
    expect(es.options[0]).toBe('un milisegundo de arco');
  });
  test('the star-ring reading is confirmed without an absolute claim, in both languages', () => {
    const st = step('einstein-rings-and-arcs', 'a-star-ring');
    const ok = st.validate({ theta: 1.01 });
    expect(ok.message).toMatch(/Conventional imaging cannot resolve the ring/);
    expect(ok.message).not.toMatch(/No telescope/);
    expect(ES_LENSING[lessonKey(ok.message)]).toMatch(
      /^Alrededor de un milisegundo de arco/
    );
  });
  test('every sentence the inversion check can return has a Spanish line', () => {
    const find = step('einstein-rings-and-arcs', 'find-the-lens');
    const [good, how] = [
      { a_out: 1.6, a_in: 0.4, a_mu: 1.13, b_out: 1.6, b_in: 0.4, b_mu: 3.33 },
      {},
    ];
    const said = [
      find.validate({ ...good, a_mu: -1 }, {}, how),
      find.validate({ ...good, a_out: -1 }, {}, how),
      find.validate({ ...good, a_mu: 1.4 }, {}, how),
      find.validate(
        good,
        {},
        {
          a_in: { s: { kind: 0, logM: 11, logD: 6, y: 1.5 } },
          a_mu: { s: { kind: 0, logM: 11.1, logD: 6, y: 1.5 } },
        }
      ),
    ];
    for (const r of said) {
      expect(r.level).toBe('error');
      expect(ES_LENSING[lessonKey(r.message)]).toBeTruthy();
    }
  });
});

describe('Bending Light: the 1919 results are named as the paper gives them', () => {
  const st = step('bending-light', 'what-1919-showed');
  test('probable errors, Sobral carrying the evidence, Príncipe weaker, the choice unchanged', () => {
    expect(st.body).toMatch(/Dyson, Eddington and Davidson \(1920\)/);
    expect(st.body).toMatch(
      /1\.98 ± 0\.12 arcseconds from the 4-inch telescope at Sobral/
    );
    expect(st.body).toMatch(/1\.61 ± 0\.30 from Príncipe/);
    expect(st.body).toMatch(/probable error/);
    expect(st.body).toMatch(/counts for much less/);
    expect(st.body).toMatch(/astrographic[^.]*0\.93/);
    expect(st.because).toMatch(
      /Sobral result[^.]*carries most of the evidence/
    );
    expect(st.because).not.toMatch(/error bars?/);
    expect(st.options[st.answer]).toMatch(/Newtonian half is ruled out/);
    expect(st.answer).toBe(0);
    // the arithmetic in probable errors, with the instrument's Newtonian half
    near((1.98 - 0.88) / 0.12, 9.2, 0.1);
    near((1.61 - 0.88) / 0.3, 2.4, 0.1);
    const es =
      ES_BENDING.steps[
        lesson('bending-light').steps.indexOf(
          lesson('bending-light').steps.find(s => s.sid === 'what-1919-showed')
        )
      ];
    expect(es.body).toMatch(/un error probable/);
    expect(es.body).toMatch(/1,98 ± 0,12/);
    expect(es.because).toMatch(/errores probables/);
    expect(es.because).not.toMatch(/barras de error/);
  });
});
