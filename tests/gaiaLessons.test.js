// =============================================================================
// How far, and how sure? and What Gaia does not see, in two languages
// (Roadmap III, Prompt 233 Part B)
// -----------------------------------------------------------------------------
// Every number a step states is recomputed from the panels the lessons draw
// (js/gaiaWidgets.js over js/gaiaField.js and js/kernels/galactic/gaia.js) or held to
// tests/fixtures/gaia-workflows/results.json and the pack; the step validators accept
// the panel's own readings and refuse others; no number the lessons quote about NGC 2420
// is typed from memory; and the Spanish carries the same step structure.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
// The shared modules first: Jest's VM loses a module several imports link at once.
import '../js/kernels/galactic/gaia.js';
import { PACK } from '../js/data/observations/gaiaNgc2420.js';
import {
  distanceView,
  sampleView,
  prepareCluster,
  POE_THRESHOLD,
} from '../js/gaiaField.js';
import { GAIA_WIDGETS, provideGaiaData } from '../js/gaiaWidgets.js';
import {
  HOW_FAR_AND_HOW_SURE as FAR,
  HOW_FAR_AND_HOW_SURE_ES as FAR_ES,
  HOW_FAR_AND_HOW_SURE_DEEPER as FAR_DEEP,
  HOW_FAR_AND_HOW_SURE_DEEPER_ES as FAR_DEEP_ES,
  WHAT_GAIA_DOES_NOT_SEE as SEE,
  WHAT_GAIA_DOES_NOT_SEE_ES as SEE_ES,
  WHAT_GAIA_DOES_NOT_SEE_DEEPER as SEE_DEEP,
  WHAT_GAIA_DOES_NOT_SEE_DEEPER_ES as SEE_DEEP_ES,
} from '../js/data/investigations/gaia-sequence.js';
import { INSTRUCTOR } from '../js/data/investigations/gaia-instructor.js';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import { lessonAt } from '../js/investigations/depthPure.js';

const RESULTS = JSON.parse(
  readFileSync(
    new URL('./fixtures/gaia-workflows/results.json', import.meta.url),
    'utf8'
  )
);
const row = id => RESULTS.rows.find(r => r.id.startsWith(id));
const E1 = row('E1').measured;
const data = prepareCluster({
  PACK,
  SERIES: JSON.parse(
    readFileSync(new URL('../gaia/ngc2420.json', import.meta.url), 'utf8')
  ),
});
provideGaiaData(data);

const all = [...FAR.steps, ...FAR_DEEP.steps, ...SEE.steps, ...SEE_DEEP.steps];
const step = sid => all.find(s => s.sid === sid);
const ok = (sid, v) => expect(step(sid).validate(v).level).toBe('ok');
const bad = (sid, v) => expect(step(sid).validate(v).level).toBe('error');
const D = v => distanceView(v);
const S = v => sampleView(data, v);
const r1 = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const text = JSON.stringify([
  FAR,
  FAR_DEEP,
  SEE,
  SEE_DEEP,
  INSTRUCTOR.content,
  INSTRUCTOR.expectations,
]);

describe('the panels reproduce the validation record', () => {
  test('NGC 2420 with no cut is leg E1’s measurement, to the figure the record prints', () => {
    const v = S({});
    expect(v.members.length).toBe(E1.measured.members);
    expect(v.cluster.n).toBe(E1.measured.kept);
    expect(r1(v.cluster.mean, 5)).toBeCloseTo(E1.measured.meanParallaxMas, 5);
    expect(r1(v.cluster.meanZeroPoint, 4)).toBeCloseTo(
      E1.measured.meanZeroPointMas,
      4
    );
    expect(r1(v.record.distance, 4)).toBeCloseTo(E1.measured.distanceKpc, 4);
    expect(r1(v.record.interval.lo, 3)).toBeCloseTo(
      E1.measured.intervalKpc[0],
      3
    );
    expect(r1(v.record.interval.hi, 3)).toBeCloseTo(
      E1.measured.intervalKpc[1],
      3
    );
    const without = S({ zp: 0 });
    expect(r1(without.record.distance, 4)).toBeCloseTo(
      E1.variants.noZeroPoint.distanceKpc,
      4
    );
  });

  test('the pack says what the lessons say about it', () => {
    expect(data.n).toBe(993);
    expect(data.dropped).toBe(55);
    expect(PACK.version).toBe('1.1.0');
  });

  test('the inversion’s bias and coverage the lessons quote are the record’s', () => {
    const a1 = row('A1.').measured;
    expect(a1.map(x => r1(x.mc, 3))).toEqual([1.043, 1.01, 1.003]);
    expect(row('A1b').measured.median).toBeCloseTo(1.00007, 5);
    const c4 = row('C4').measured;
    const wrong = c4.filter(x => x.truthScale === 3).map(x => x.coverage68);
    expect(Math.round(100 * Math.min(...wrong))).toBe(22);
    expect(Math.round(100 * Math.max(...wrong))).toBe(42);
    expect(row('D3').measured.low.map(x => x.factor)[0]).toBeCloseTo(1.56, 2);
    const e3 = row('E3').measured;
    expect(e3.stars).toBe(1570);
    expect(e3.shareOverTenthOfError).toBeCloseTo(0.802, 3);
    expect(e3.largestRoundingMas).toBeCloseTo(0.00999, 5);
    expect(row('S1').measured.slope).toBeCloseTo(0.6, 2);
    expect(row('E1').status).toBe('not-run');
  });
});

describe('How far, and how sure?: the distance panel', () => {
  test('0.40 mas with an error of 0.05 mas', () => {
    const d = D({ plx: 0.4, err: 0.05 }).record;
    expect(d.distance).toBeCloseTo(2.5, 6);
    expect(d.interval.lo).toBeCloseTo(2.2222, 3);
    expect(d.interval.hi).toBeCloseTo(2.8572, 3);
    expect(d.poe).toBeCloseTo(8, 9);
    // the steps' 0.28 and 0.36
    expect(r1(d.distance - d.interval.lo, 2)).toBe(0.28);
    expect(r1(d.interval.hi - d.distance, 2)).toBe(0.36);
  });

  test('the threshold of five falls between 0.08 and 0.09 mas of error at 0.40 mas', () => {
    expect(POE_THRESHOLD).toBe(5);
    expect(D({ plx: 0.4, err: 0.08 }).record.status).toBe('ok');
    const t = D({ plx: 0.4, err: 0.09 }).record;
    expect(t.status).toBe('low-signal');
    expect(t.poe).toBeCloseTo(4.4444, 3);
  });

  test('a parallax as large as its error has no far end; a negative one has no distance', () => {
    const low = D({ plx: 0.1, err: 0.1 }).record;
    expect(low.status).toBe('low-signal');
    expect(low.interval.hi).toBeNull();
    expect(low.interval.lo).toBeCloseTo(5, 2);
    const mid = D({ plx: 0.15, err: 0.1 }).record;
    expect(mid.interval.lo).toBeCloseTo(4, 3);
    expect(mid.interval.hi).toBeCloseTo(20, 2);
    const neg = D({ plx: -0.1, err: 0.05 }).record;
    expect(neg.status).toBe('likelihood-only');
    expect(neg.distance).toBeNull();
    expect(D({ plx: -0.1, err: 0.05, mu: 5 }).velocity.value).toBeNull();
  });

  test('a speed is the distance’s interval times 4.74 and the proper motion', () => {
    const v = D({ plx: 0.4, err: 0.05, mu: 5 }).velocity;
    expect(v.value).toBeCloseTo(59.2559, 3);
    expect(v.interval.lo).toBeCloseTo(52.6718, 3);
    expect(v.interval.hi).toBeCloseTo(67.7212, 3);
  });

  test('a prior closes the weak interval, moves with its scale, and barely moves a strong one', () => {
    const a = D({ plx: 0.1, err: 0.1, prior: 1, L: 1 }).record;
    expect(a.status).toBe('prior-dominated');
    expect(a.posterior.median).toBeCloseTo(5.1132, 2);
    expect(a.posterior.interval.lo).toBeCloseTo(3.8516, 2);
    expect(a.posterior.interval.hi).toBeCloseTo(6.9309, 2);
    const b = D({ plx: 0.1, err: 0.1, prior: 1, L: 2 }).record;
    expect(b.posterior.interval.hi).toBeCloseTo(10.8119, 2);
    expect(b.posterior.interval.hi / a.posterior.interval.hi).toBeCloseTo(
      row('D3').measured.low[0].factor,
      2
    );
    const s1 = D({ plx: 0.4, err: 0.02, prior: 1, L: 1 }).record;
    const s2 = D({ plx: 0.4, err: 0.02, prior: 1, L: 2 }).record;
    expect(s1.posterior.median).toBeCloseTo(2.5093, 3);
    expect(s2.posterior.median).toBeCloseTo(2.5174, 3);
  });

  test('a zero point of -0.040 mas moves 0.40 mas to 2.27 kpc, outside the interval for an error of 0.02 mas', () => {
    const d = D({ plx: 0.4, err: 0.02, zp: -0.04 }).record;
    expect(d.distance).toBeCloseTo(2.2727, 3);
    const none = D({ plx: 0.4, err: 0.02 }).record;
    expect(none.interval.lo).toBeCloseTo(2.3809, 3);
    expect(none.interval.hi).toBeCloseTo(2.6316, 3);
    expect(d.distance).toBeLessThan(none.interval.lo);
  });

  test('the curves are drawn, with the prior and posterior only when the prior is on', () => {
    const off = D({}).curve;
    expect(off.likelihood.length).toBe(off.r.length);
    expect(off.prior).toBeUndefined();
    const on = D({ prior: 1 }).curve;
    expect(Math.max(...on.posterior)).toBeCloseTo(1, 6);
    expect(Math.max(...on.prior)).toBeCloseTo(1, 2);
    expect(Math.max(...on.likelihood)).toBeCloseTo(1, 6);
  });
});

describe('What Gaia does not see: the sample panel', () => {
  test('what the cuts remove, the counts the steps state', () => {
    expect(S({ mag: 16 }).cuts.alone[0].removed).toBe(526);
    const m15 = S({ mag: 15 });
    expect(m15.cuts.alone[0].removed).toBe(755);
    expect(m15.kept).toBe(238);
    expect(755 + 238).toBe(data.n);
    const p10 = S({ poe: 10 });
    expect(p10.cuts.alone[0].removed).toBe(513);
    expect(p10.kept).toBe(480);
    const three = S({ mag: 16, poe: 5, ruwe: 1.1 });
    const alone = Object.fromEntries(
      three.cuts.alone.map(a => [a.id, a.removed])
    );
    expect(alone.parallaxOverError).toBe(189);
    expect(three.cuts.steps.map(s => s.removed)).toEqual([526, 5, 100]);
    expect(S({ ruwe: 1.1 }).cuts.alone[0].removed).toBe(168);
    expect(S({ ruwe: 1.1 }).record.distance).toBeCloseTo(2.3249, 3);
  });

  test('parallax over error removes mostly faint stars (means 16.7 and 14.9)', () => {
    const v = S({ poe: 10 });
    const mean = ids => ids.reduce((s, i) => s + data.g[i], 0) / ids.length;
    expect(r1(mean(v.removed))).toBe(16.7);
    expect(r1(mean([...v.members, ...v.others]))).toBe(14.9);
  });

  test('the cut moves the distance outside the first interval, as the steps say', () => {
    const none = S({});
    const cut = S({ poe: 10 });
    expect(r1(cut.record.distance, 3)).toBe(2.299);
    expect(r1(cut.record.interval.lo, 3)).toBe(2.291);
    expect(r1(cut.record.interval.hi, 3)).toBe(2.308);
    expect(cut.record.interval.hi).toBeLessThan(none.record.interval.lo);
    const half = (none.record.interval.hi - none.record.interval.lo) / 2;
    expect((none.record.distance - cut.record.distance) / half).toBeGreaterThan(
      3
    );
    expect(r1(cut.cluster.mean, 4)).toBe(0.4349);
    expect(r1(none.cluster.mean, 4)).toBe(0.4303);
  });

  test('the zero point follows the stars kept, and the velocities have a scatter', () => {
    expect(r1(S({}).cluster.meanZeroPoint, 4)).toBe(-0.0368);
    expect(r1(S({ poe: 10 }).cluster.meanZeroPoint, 4)).toBe(-0.0417);
    const v = S({}).velocity;
    expect(r1(v.scatterRa, 2)).toBe(1.04);
    expect(r1(v.scatterDec, 2)).toBe(0.97);
  });

  test('every readout row of both panels is text and nothing is undefined', () => {
    const [dist, samp] = GAIA_WIDGETS;
    expect(dist.id).toBe('gaia-distance');
    expect(samp.id).toBe('gaia-sample');
    const cases = [
      [dist, {}],
      [dist, { plx: 0.1, err: 0.1, prior: 1, mu: 5 }],
      [dist, { plx: -0.1, err: 0.05, mu: 5 }],
      [dist, { plx: 0.4, err: 0.02, zp: -0.04 }],
      [samp, {}],
      [samp, { mag: 15, poe: 10, ruwe: 1.1, view: 1 }],
      [samp, { zp: 0 }],
      [samp, { mag: 12 }],
    ];
    for (const [panel, v] of cases) {
      const base = Object.fromEntries(panel.controls.map(c => [c.id, c.value]));
      const rows = panel.readout({ ...base, ...v });
      expect(rows.length).toBeGreaterThanOrEqual(4);
      for (const r of rows) {
        expect(typeof r.value).toBe('string');
        expect(r.value).not.toMatch(/undefined|NaN|\{[a-z]+\}/);
      }
    }
  });
});

describe('the paths a student meets', () => {
  const path = (id, depth) =>
    lessonAt(
      withAllDepths(INVESTIGATIONS.find(i => i.id === id)),
      depth
    ).steps.map(x => x.sid);
  const FAR_QUANT = [
    'the-relative-error',
    'find-the-error-that-ends-the-distance',
    'an-interval-with-no-far-end',
    'from-parallax-to-speed',
    'why-one-over-p-is-biased',
    'justify-a-report',
  ];
  const FAR_ADV = [
    'add-a-prior',
    'double-the-scale-length',
    'when-the-data-win',
    'what-the-prior-assumes',
    'the-zero-point',
    'the-cluster-and-the-zero-point',
    'what-the-interval-leaves-out',
  ];
  const SEE_QUANT = [
    'cuts-overlap',
    'which-way-it-pushes',
    'the-zero-point-under-cuts',
    'the-velocity-scatter',
    'answer-a-colleague',
  ];
  const SEE_ADV = [
    'far-stars-need-to-be-bright',
    'the-diagram-changes-shape',
    'what-the-pack-already-cut',
    'a-pack-that-gives-no-distance',
    'say-what-the-sample-is',
  ];
  test('how far, and how sure? lists its steps at each depth and the quantitative path has no advanced step', () => {
    const far = d => path('how-far-and-how-sure', d);
    expect(far('core')).toHaveLength(8);
    expect(far('quantitative')).toHaveLength(14);
    expect(far('advanced')).toHaveLength(21);
    for (const sid of FAR_QUANT) expect(far('quantitative')).toContain(sid);
    for (const sid of FAR_ADV) {
      expect(far('quantitative')).not.toContain(sid);
      expect(far('advanced')).toContain(sid);
    }
    // The core student meets the low-signal question first; the others meet the interval with no far end first.
    for (const d of ['quantitative', 'advanced'])
      expect(far(d).indexOf('an-interval-with-no-far-end')).toBeLessThan(
        far(d).indexOf('when-it-is-too-faint')
      );
  });
  test('what Gaia does not see lists its steps at each depth and the quantitative path has no advanced step', () => {
    const see = d => path('what-gaia-does-not-see', d);
    expect(see('core')).toHaveLength(9);
    expect(see('quantitative')).toHaveLength(14);
    expect(see('advanced')).toHaveLength(19);
    for (const sid of SEE_QUANT) expect(see('quantitative')).toContain(sid);
    for (const sid of SEE_ADV) {
      expect(see('quantitative')).not.toContain(sid);
      expect(see('advanced')).toContain(sid);
    }
    for (const d of ['core', 'quantitative', 'advanced']) {
      const p = see(d);
      expect(p.indexOf('will-the-distance-move')).toBeLessThan(
        p.indexOf('the-distance-before-and-after')
      );
      expect(p.indexOf('the-distance-before-and-after')).toBeLessThan(
        p.indexOf('the-distance-moves')
      );
    }
  });
  test('the two retired steps name their successors, in both languages', () => {
    const was = FAR_DEEP.retired['where-the-threshold-falls'];
    expect(was.to).toBe('find-the-error-that-ends-the-distance');
    expect(was.was.en).toBeTruthy();
    expect(was.was.es).toBeTruthy();
    const cut = SEE.retired['a-cut-on-parallax-over-error'];
    expect(cut.to).toBe('the-distance-before-and-after');
    expect(cut.was.es).toBeTruthy();
    const ids = new Set([...all, ...SEE.steps].map(x => x.sid));
    expect(ids.has('where-the-threshold-falls')).toBe(false);
    expect(ids.has('a-cut-on-parallax-over-error')).toBe(false);
  });
  test('the lessons stage nothing behind the panels', () => {
    for (const x of [FAR, SEE]) {
      expect(x.canvas).toBe('quiet');
      expect(x.steps.some(st => st.stage)).toBe(false);
    }
  });
  test('the steps that ask the student to set or add something open before the answer', () => {
    const open = sid => {
      const st = step(sid);
      const tool = st.tool;
      return { ...tool.values, ...tool.start };
    };
    expect(step('commit-to-a-distance').tool.start.plx).toBe(0);
    expect(D(open('commit-to-a-distance')).record.distance).toBeNull();
    expect(open('find-the-error-that-ends-the-distance').err).toBe(0.02);
    expect(open('commit-to-a-cut').mag).toBe(17.5);
    expect(S(open('the-distance-before-and-after')).kept).toBe(993);
    // The student text no longer pairs 2.5 kpc with 0.4 mas before the prediction, nor prints the shift.
    const first = step('a-parallax-is-not-a-distance').body;
    expect(first).not.toMatch(/2\.5 kpc|0\.4 mas/);
    expect(step('when-it-is-too-faint').body).not.toMatch(/no far end/);
    expect(step('commit-to-a-cut').body).not.toMatch(/faint/);
    expect(step('the-distance-moves').body).not.toMatch(/2\.29|2\.32/);
    expect(step('which-way-it-pushes').body).not.toMatch(/0\.43/);
  });
});

describe('the steps', () => {
  test('the validators accept the readings the panels give and refuse others', () => {
    const d = D({ plx: 0.4, err: 0.05 }).record;
    ok('read-the-distance', {
      distance: d.distance,
      lo: d.interval.lo,
      hi: d.interval.hi,
    });
    bad('read-the-distance', { distance: 2.5, lo: 2.5, hi: 2.5 });
    bad('read-the-distance', { distance: 0.4, lo: 0.35, hi: 0.45 });
    // The threshold: a corrected parallax of five times the error still gives a point distance; one step more does not.
    const status = err => D({ plx: 0.4, err }).record.status;
    expect(status(0.08)).not.toBe(status(0.09));
    expect(status(0.09)).toBe(D({ plx: 0.1, err: 0.1 }).record.status);
    ok('find-the-error-that-ends-the-distance', { error: 0.08 });
    ok('find-the-error-that-ends-the-distance', { error: 0.09 - 0.005 });
    bad('find-the-error-that-ends-the-distance', { error: 0.2 });
    bad('find-the-error-that-ends-the-distance', { error: 0.04 });
    ok('the-relative-error', { relative: 12.5 });
    bad('the-relative-error', { relative: 8 });
    ok('an-interval-with-no-far-end', { lo: 5, hi: 20 });
    bad('an-interval-with-no-far-end', { lo: 10, hi: 20 });
    const v = D({ plx: 0.4, err: 0.05, mu: 5 }).velocity;
    ok('from-parallax-to-speed', {
      speed: v.value,
      lo: v.interval.lo,
      hi: v.interval.hi,
    });
    bad('from-parallax-to-speed', { speed: 11.9, lo: 10, hi: 13 });
    const p = D({ plx: 0.1, err: 0.1, prior: 1, L: 1 }).record.posterior;
    ok('add-a-prior', {
      median: p.median,
      lo: p.interval.lo,
      hi: p.interval.hi,
    });
    bad('add-a-prior', { median: 10, lo: 5, hi: 20 });
    ok('the-zero-point', {
      distance: D({ plx: 0.4, err: 0.02, zp: -0.04 }).record.distance,
    });
    bad('the-zero-point', { distance: 2.5 });
    ok('the-cluster-and-the-zero-point', {
      with: S({}).record.distance,
      without: S({ zp: 0 }).record.distance,
    });
    bad('the-cluster-and-the-zero-point', { with: 2.555, without: 2.324 });
    ok('read-what-is-left', { removed: 755, left: 238 });
    bad('read-what-is-left', { removed: 238, left: 755 });
    ok('cuts-overlap', { alone: 189, after: 5 });
    bad('cuts-overlap', { alone: 189, after: 189 });
    ok('the-zero-point-under-cuts', {
      zp: S({ poe: 10 }).cluster.meanZeroPoint,
    });
    bad('the-zero-point-under-cuts', { zp: -0.0368 });
    ok('the-velocity-scatter', { scatter: S({}).velocity.scatterRa });
    bad('the-velocity-scatter', { scatter: 10 });
  });

  test('every choice has a real answer, the answers spread over the positions, and no distractor is the answer', () => {
    for (const s of all) {
      if (s.type === 'question' && s.kind === 'choice') {
        expect(Number.isInteger(s.answer)).toBe(true);
        expect(s.options[s.answer]).toBeTruthy();
        for (const m of s.misconceptions ?? [])
          expect(m.option).not.toBe(s.answer);
      }
    }
    const positions = new Set(
      all
        .filter(s => s.kind === 'choice' || s.type === 'predict')
        .map(s => s.answer)
    );
    expect(positions.size).toBeGreaterThanOrEqual(3);
  });

  test('the short answers carry a rubric of the four kinds the key prints', () => {
    for (const sid of [
      'justify-a-report',
      'what-the-interval-leaves-out',
      'answer-a-colleague',
      'say-what-the-sample-is',
    ]) {
      const s = step(sid);
      expect(s.kind).toBe('short');
      expect(new Set(s.rubricCriteria.map(c => c.kind))).toEqual(
        new Set(['completion', 'correctness', 'reasoning', 'uncertainty'])
      );
    }
  });

  test('deeper steps hang before the closing step, which is core, in both lessons', () => {
    for (const [core, deep] of [
      [FAR, FAR_DEEP],
      [SEE, SEE_DEEP],
    ]) {
      const sids = new Set(core.steps.map(s => s.sid));
      for (const s of deep.steps) {
        expect(sids.has(s.after)).toBe(true);
        sids.add(s.sid);
      }
      expect(core.steps.at(-1).sid).toBe('what-you-worked-out');
    }
    expect(new Set(all.map(s => s.sid)).size).toBe(
      FAR.steps.length +
        FAR_DEEP.steps.length +
        SEE.steps.length +
        SEE_DEEP.steps.length -
        1 // what-you-worked-out is the closing step of both lessons
    );
  });
});

describe('the cut’s shift is judged from the student’s two readings with their intervals', () => {
  const none = S({}).record;
  const cut = S({ poe: 10 }).record;
  const readings = {
    before: none.distance,
    beforeLo: none.interval.lo,
    after: cut.distance,
    afterHi: cut.interval.hi,
  };
  test('the readings the panel gives are accepted and the two intervals do not touch', () => {
    ok('the-distance-before-and-after', readings);
    expect(cut.interval.hi).toBeLessThan(none.interval.lo);
  });
  test('a shift read without the cut, or with the wrong ends, fails with the authored message', () => {
    bad('the-distance-before-and-after', {
      ...readings,
      after: readings.before,
    });
    const same = step('the-distance-before-and-after').validate({
      ...readings,
      after: readings.before,
    });
    expect(same.message).toMatch(/second reading|same/);
    bad('the-distance-before-and-after', {
      ...readings,
      afterHi: none.interval.hi,
    });
    bad('the-distance-before-and-after', {
      ...readings,
      beforeLo: none.interval.hi,
    });
    expect(
      step('the-distance-before-and-after').validate({
        ...readings,
        afterHi: 2.332,
      }).message
    ).toMatch(/twice/);
  });
  test('judging the shift without the interval is met with its own feedback', () => {
    const moves = step('the-distance-moves');
    const miss = moves.misconceptions.map(m => m.option).sort();
    expect(miss).toEqual([0, 1, 2]);
    expect(moves.answer).toBe(3);
  });
  test('the prediction held before the readings is authored for the plausible wrong turn', () => {
    const p = step('will-the-distance-move');
    expect(p.reveal).toBe('the-distance-before-and-after');
    expect(p.answer).toBe(1);
    expect(p.misconceptions.length).toBeGreaterThan(0);
    expect(
      step('which-way-it-pushes').misconceptions.some(m => m.option === 1)
    ).toBe(true);
  });
});

describe('the published numbers come from a file', () => {
  test('the cluster’s distance is stated with its labels and the unconfirmed value is gone', () => {
    expect(text).toContain('2.324');
    expect(text).toContain('2.316 to 2.332');
    expect(text).toMatch(/no systematic floor/);
    expect(text).toMatch(/NOT RUN|was not run/);
    expect(text).toMatch(/not validated|has not been validated/);
    expect(text).not.toMatch(/about 2\.6 kpc|2\.6 kpc/);
    // the figures are the record's, to the digits printed
    expect(E1.measured.distanceKpc.toFixed(3)).toBe('2.324');
    expect(E1.measured.intervalKpc.map(x => x.toFixed(3))).toEqual([
      '2.316',
      '2.332',
    ]);
    expect(E1.variants.noZeroPoint.distanceKpc.toFixed(3)).toBe('2.555');
    expect(E1.measured.meanZeroPointMas.toFixed(4)).toBe('-0.0368');
    expect(E1.sources.P1.distanceKpc.toFixed(2)).toBe('2.48');
    expect(E1.sources.P4.distanceKpc.toFixed(2)).toBe('2.59');
    expect(E1.sources.P3.distanceKpc.toFixed(2)).toBe('2.78');
    expect(E1.sources.P3.intervalKpc[0].toFixed(2)).toBe('2.38');
    expect(E1.measured.distanceKpc).toBeLessThan(E1.sources.P3.intervalKpc[0]);
  });

  test('no step grades a universal correction or a distance from the rounded pack', () => {
    expect(text).not.toMatch(/Lutz.{0,3}Kelker correction (is|was) applied/);
    expect(text).not.toMatch(
      /distance from the (rounded )?neighbourhood pack/i
    );
  });
});

describe('the Spanish', () => {
  test('carries the same step structure as the English', () => {
    expect(FAR_ES.steps.length).toBe(FAR.steps.length);
    expect(FAR_DEEP_ES.steps.length).toBe(FAR_DEEP.steps.length);
    expect(SEE_ES.steps.length).toBe(SEE.steps.length);
    expect(SEE_DEEP_ES.steps.length).toBe(SEE_DEEP.steps.length);
    const pairs = [
      ...FAR.steps.map((s, i) => [s, FAR_ES.steps[i]]),
      ...FAR_DEEP.steps.map((s, i) => [s, FAR_DEEP_ES.steps[i]]),
      ...SEE.steps.map((s, i) => [s, SEE_ES.steps[i]]),
      ...SEE_DEEP.steps.map((s, i) => [s, SEE_DEEP_ES.steps[i]]),
    ];
    for (const [en, es] of pairs) {
      expect(es.title).toBeTruthy();
      expect(es.body).toBeTruthy();
      if (en.options) expect(es.options.length).toBe(en.options.length);
      if (en.hints) expect(es.hints.length).toBe(en.hints.length);
      if (en.misconceptions)
        expect(es.misconceptions.length).toBe(en.misconceptions.length);
      if (en.fields) expect(es.fields.length).toBe(en.fields.length);
      if (en.checklist) expect(es.checklist.length).toBe(en.checklist.length);
      if (en.rubricCriteria) {
        expect(es.rubricCriteria.length).toBe(en.rubricCriteria.length);
        en.rubricCriteria.forEach((c, i) =>
          expect(es.rubricCriteria[i].levels.length).toBe(c.levels.length)
        );
      }
    }
    expect(FAR_ES.objectives.length).toBe(FAR.objectives.length);
    expect(SEE_ES.objectives.length).toBe(SEE.objectives.length);
  });

  test('the Spanish carries the labels of the cluster’s distance too', () => {
    const es = JSON.stringify([FAR_ES, FAR_DEEP_ES, SEE_ES, SEE_DEEP_ES]);
    expect(es).toContain('2,324');
    expect(es).toContain('2,316 a 2,332');
    expect(es).toMatch(/suelo sistemático/);
    expect(es).toMatch(/NO SE EJECUTÓ|no se ejecutó/);
    expect(es).not.toMatch(/2,6 kpc/);
  });
});

describe('the instructor content', () => {
  test('a guide, a flow, expectations and time bands for each lesson, none of it for a step the lesson does not have', () => {
    for (const [id, core] of [
      ['how-far-and-how-sure', FAR],
      ['what-gaia-does-not-see', SEE],
    ]) {
      const c = INSTRUCTOR.content[id];
      expect(c.teachingNotes.length).toBeGreaterThan(0);
      expect(c.discussion.length).toBeGreaterThan(0);
      expect(c.extensions.length).toBeGreaterThan(0);
      const sids = new Set(core.steps.map(s => s.sid));
      // An expectation may name a deeper step; it is held against the laid lesson.
      const laid = new Set(withAllDepths(core).steps.map(s => s.sid));
      for (const sid of Object.keys(INSTRUCTOR.expectations[id]))
        expect({ sid, known: laid.has(sid) }).toEqual({ sid, known: true });
      for (const f of INSTRUCTOR.flow[id]) {
        expect(sids.has(f.from)).toBe(true);
        expect(sids.has(f.to)).toBe(true);
      }
      // The documented rule of tests/timeBands.test.js: extra steps at twice the core's minutes a step.
      expect(INSTRUCTOR.bands[id].advanced).toBe(
        id === 'how-far-and-how-sure' ? 'long' : 'medium'
      );
    }
  });
});
