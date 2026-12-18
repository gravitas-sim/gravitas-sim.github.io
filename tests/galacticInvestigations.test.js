import './galacticFetch.js';
import { describe, test, expect, beforeAll } from '@jest/globals';
import SUN from '../js/data/investigations/the-suns-motion.js';
import SUN_ES from '../js/data/investigations/es/the-suns-motion.js';
import SUN_D from '../js/data/investigations/depth/the-suns-motion.js';
import SUN_D_ES from '../js/data/investigations/depth/es/the-suns-motion.js';
import DISK from '../js/data/investigations/the-rotating-disk.js';
import DISK_ES from '../js/data/investigations/es/the-rotating-disk.js';
import DISK_D, {
  ROTATION_DOTS,
  READING_SLACK,
  readingBand,
} from '../js/data/investigations/depth/the-rotating-disk.js';
import DISK_D_ES from '../js/data/investigations/depth/es/the-rotating-disk.js';
import CL from '../js/data/investigations/cluster-membership.js';
import CL_ES from '../js/data/investigations/es/cluster-membership.js';
import CL_D from '../js/data/investigations/depth/cluster-membership.js';
import CL_D_ES from '../js/data/investigations/depth/es/cluster-membership.js';
import { checkAnswer } from '../js/answerCheck.js';
import {
  GALACTIC_MODELS,
  GALACTIC_VALUES as V,
} from '../tools/authoring/galacticModels.mjs';
import {
  galacticReady,
  GALACTIC_WIDGETS,
  solarView,
  diskView,
  clusterView,
  galacticData,
} from '../js/galacticWidgets.js';
import { SCHONRICH_2010 } from '../js/galactic/model.js';
import { numberText } from '../js/investigations/figures.js';

// =============================================================================
// The galactic investigations (Roadmap II, Prompt 92, part 2): the instruments
// read the kernel, the lessons' validators and literal answers agree with the
// numbers on the screen, and the Spanish follows the English step for step.
// =============================================================================

const step = (lesson, sid) => lesson.steps.find(s => s.sid === sid);
const LESSONS = [
  [SUN, SUN_ES, SUN_D, SUN_D_ES],
  [DISK, DISK_ES, DISK_D, DISK_D_ES],
  [CL, CL_ES, CL_D, CL_D_ES],
];

beforeAll(async () => {
  expect(await galacticReady).toBe(true);
});

describe('the lessons', () => {
  test.each(LESSONS.map(l => [l[0].id, ...l]))(
    '%s: Spanish and depth files follow the English step for step',
    (_id, en, es, deep, deepEs) => {
      expect(es.steps).toHaveLength(en.steps.length);
      en.steps.forEach((s, i) => {
        const t = es.steps[i];
        expect(t.title).toBeTruthy();
        if (s.options) expect(t.options).toHaveLength(s.options.length);
        if (s.fields) expect(t.fields).toHaveLength(s.fields.length);
        if (s.hints) expect(t.hints).toHaveLength(s.hints.length);
      });
      expect(deepEs.steps).toHaveLength(deep.steps.length);
      deep.steps.forEach((s, i) => {
        if (s.options)
          expect(deepEs.steps[i].options).toHaveLength(s.options.length);
      });
      expect(new Set(en.steps.map(s => s.sid)).size).toBe(en.steps.length);
    }
  );

  test('every tool names an instrument the family declares, and every depth step is anchored', () => {
    const ids = GALACTIC_WIDGETS.map(w => w.id);
    for (const [en, , deep] of LESSONS) {
      for (const s of [...en.steps, ...deep.steps])
        if (s.tool) expect(ids).toContain(s.tool.id);
      for (const s of deep.steps)
        expect(
          en.steps.some(c => c.sid === s.after) ||
            deep.steps.some(c => c.sid === s.after)
        ).toBe(true);
    }
  });

  test('a predict step reveals a step that exists', () => {
    for (const [en] of LESSONS)
      for (const s of en.steps.filter(x => x.type === 'predict'))
        expect(step(en, s.reveal)).toBeTruthy();
  });

  test('every depth numeric answer is the model’s value within its tolerance', () => {
    for (const [, , deep] of LESSONS)
      for (const s of deep.steps.filter(x => x.kind === 'numeric')) {
        const key = `${deep.id}/${s.sid}`;
        const v = GALACTIC_MODELS[key].value();
        expect(Math.abs(v - s.answer)).toBeLessThan(s.tolerance);
        expect(checkAnswer(s, s.answer).correct ?? true).toBeTruthy();
      }
  });
});

const WIDGET = id => GALACTIC_WIDGETS.find(w => w.id === id);
const rowsOf = (id, values) => {
  const w = WIDGET(id);
  const all = Object.fromEntries(w.controls.map(c => [c.id, c.value]));
  return w.readout({ ...all, ...values });
};
const rowText = (rows, id) => numberText(rows.find(r => r.id === id));
const rowNum = (rows, id) => Number(rowText(rows, id).replace('−', '-'));

// What the reading buttons record: the printed number and the controls it was taken at.
const taken = (rows, row, s) => ({ k: 'c', r: row, x: rowText(rows, row), s });

describe('the Sun’s motion', () => {
  const m = () => galacticData().solar;
  const cross = f => ({ crossU: -f.U, crossV: -f.VStars });
  test('the instrument reads the kernel and the lesson accepts the Sun’s motion as minus the stars’ mean', () => {
    const f = solarView(m(), { maxPc: 100, frame: 0 });
    const s = step(SUN, 'read-the-mean-cross');
    const good = { ...cross(f), sunU: f.U, sunV: f.V, sunW: f.W };
    expect(s.validate(good).level).toBe('ok');
    expect(s.validate({ ...good, sunU: undefined })).toBeNull();
    expect(f.n).toBe(489);
  });
  test('a wrong sign is refused in the authored words, and so is the cross read as the Sun’s', () => {
    const f = solarView(m(), { maxPc: 100, frame: 0 });
    const s = step(SUN, 'read-the-mean-cross');
    const good = { ...cross(f), sunU: f.U, sunV: f.V, sunW: f.W };
    const starsSign = s.validate({
      ...good,
      sunU: -f.U,
      sunV: -f.V,
      sunW: -f.W,
    });
    expect(starsSign.level).toBe('error');
    // predict-the-mean holds that the Sun's motion is minus the stars' mean
    // until why-v-is-big, so the refusal sends the reader to the list and the
    // cross and does not state it.
    expect(starsSign.message).toMatch(/reading buttons/);
    expect(starsSign.message).not.toMatch(/opposite|minus/);
    const crossSign = s.validate({ ...good, crossU: f.U, crossV: f.V });
    expect(crossSign.level).toBe('error');
    expect(crossSign.message).toMatch(/side of each axis/);
    // The fields refuse the value the stars’ sign gives, with the same care.
    const U = s.fields.find(x => x.id === 'sunU');
    expect(U.misconceptions[0].factor).toBe(-1);
    for (const f2 of s.fields)
      for (const mc of f2.misconceptions ?? [])
        expect(mc.say).not.toMatch(/opposite|minus|sign of the Sun/);
    expect(U.want).toBe('10.5');
    // Taken in the wrong frame, V is the adopted value and the step sends the reader to the frame control.
    const sch = solarView(m(), { maxPc: 100, frame: 2 });
    const rd = { sunV: { k: 'c', r: 'V', s: { frame: 2, maxPc: 100 } } };
    const wrong = s.validate({ ...good, sunV: sch.V }, null, rd);
    expect(wrong.level).toBe('error');
    expect(wrong.message).toMatch(/Measure the Sun’s V against/);
  });
  test('the step opens at a state its own check refuses, and every reading has a row to be taken from', () => {
    const s = step(SUN, 'read-the-mean-cross');
    const rows = rowsOf('solar-motion', s.tool.start);
    const at = {
      crossU: -10,
      crossV: -22,
      sunU: rowNum(rows, 'U'),
      sunV: rowNum(rows, 'V'),
      sunW: rowNum(rows, 'W'),
    };
    expect(s.validate(at).level).toBe('error');
    for (const f of s.fields.filter(x => x.source))
      expect(rowText(rows, f.source.tool)).toBeTruthy();
    // The text a press takes is the number the row prints.
    const printed = rows.find(r => r.id === 'U').value;
    expect(printed.startsWith(rowText(rows, 'U'))).toBe(true);
  });
  test('three frames: the stars, Stromberg, and Schonrich adopted; the gap is found, not told', () => {
    const a = solarView(m(), { maxPc: 100, frame: 0 });
    const b = solarView(m(), { maxPc: 100, frame: 1 });
    const c = solarView(m(), { maxPc: 100, frame: 2 });
    expect(b.V).toBeCloseTo(a.V - a.lag, 9);
    expect(c.V).toBe(SCHONRICH_2010.V);
    expect(c.U).toBe(a.U);
    const s = step(SUN, 'read-both-frames');
    expect(s.validate({ stromberg: b.V, schonrich: c.V }).level).toBe('ok');
    expect(s.validate({ stromberg: c.V, schonrich: b.V }).level).toBe('error');
    const meanFrame = s.validate({ stromberg: a.V, schonrich: c.V });
    expect(meanFrame.level).toBe('error');
    expect(s.fields[0].misconceptions[0].equals).toBeCloseTo(a.V, 2);
    // Taken at the right frames the readings carry them; at the same frame twice they do not.
    const rows = (frame, maxPc = 100) =>
      rowsOf('solar-motion', { maxPc, frame });
    const rd = {
      stromberg: taken(rows(1), 'V', { frame: 1, maxPc: 100 }),
      schonrich: taken(rows(1), 'V', { frame: 1, maxPc: 100 }),
    };
    expect(
      s.validate({ stromberg: b.V, schonrich: c.V }, null, rd).message
    ).toMatch(/Schönrich frame/);
    // The page works out the gap.
    const gap = s.fields.find(x => x.id === 'gap');
    expect(gap.compute({ stromberg: b.V, schonrich: c.V })).toBeCloseTo(
      c.V - b.V,
      9
    );
    // The sample cannot choose: the two differ by far more than V's own error.
    expect(Math.abs(c.V - b.V)).toBeGreaterThan(4 * a.errV);
  });
  test('two samples of the student’s own: too small, too alike or the wrong way round are refused', () => {
    const s = step(SUN, 'choose-two-samples');
    const at = pc => {
      const f = solarView(m(), { maxPc: pc, frame: 0 });
      return { u: f.U, e: f.errU, n: f.n };
    };
    const fields = (a, b) => ({
      uA: a.u,
      eA: a.e,
      nA: a.n,
      uB: b.u,
      eB: b.e,
      nB: b.n,
    });
    expect(s.validate(fields(at(100), at(1000))).level).toBe('ok');
    expect(s.validate(fields(at(60), at(500))).level).toBe('ok');
    expect(s.validate(fields(at(25), at(1000))).message).toMatch(/few stars/);
    expect(s.validate(fields(at(100), at(150))).message).toMatch(
      /nearly the same number/
    );
    expect(s.validate(fields(at(1000), at(100))).level).toBe('error');
    // The uncertainty of a mean is the scatter over the square root of the count.
    for (const pc of [100, 1000]) {
      const f = solarView(m(), { maxPc: pc, frame: 0 });
      expect(f.errU).toBeCloseTo(f.sigma.U / Math.sqrt(f.n), 6);
    }
    // The opening readouts, written into both samples, are the same sample twice: the check refuses it.
    const rows = rowsOf('solar-motion', s.tool.values);
    const same = {
      u: rowNum(rows, 'U'),
      e: rowNum(rows, 'errU'),
      n: rowNum(rows, 'n'),
    };
    expect(s.validate(fields(same, same)).level).toBe('error');
  });
  test('the 1,000 pc sample and the apex claims', () => {
    const f = solarView(m(), { maxPc: 1000, frame: 0 });
    expect(f.n).toBe(1570);
    const b = solarView(m(), { maxPc: 100, frame: 1 });
    const c = solarView(m(), { maxPc: 100, frame: 2 });
    for (const x of [b, c]) {
      expect(x.apexL).toBeGreaterThan(15);
      expect(x.apexL).toBeLessThan(60);
    }
    expect(Math.abs(b.apexL - c.apexL)).toBeGreaterThan(20);
    // The step’s own words: about 20 and 49 degrees at 100 pc, tan l = V over U.
    expect(Math.round(b.apexL)).toBe(20);
    expect(Math.round(c.apexL)).toBe(49);
    expect(b.apexL).toBeCloseTo((Math.atan2(b.V, b.U) * 180) / Math.PI, 9);
  });
  test('the predictions of the lesson name evidence from the readings that follow them', () => {
    const p1 = step(SUN, 'predict-the-mean');
    expect(step(SUN, p1.reveal).evidence.map(e => e.step)).toContain(
      'read-the-mean-cross'
    );
    const p2 = step(SUN, 'predict-which-frame');
    expect(step(SUN, p2.reveal).evidence.map(e => e.step)).toContain(
      'read-both-frames'
    );
    // Strömberg takes the larger lag off: the answer the lesson reveals.
    const a = solarView(m(), { maxPc: 100, frame: 0 });
    const b = solarView(m(), { maxPc: 100, frame: 1 });
    const c = solarView(m(), { maxPc: 100, frame: 2 });
    expect(a.V - b.V).toBeGreaterThan(a.V - c.V);
    expect(p2.answer).toBe(0);
  });
});

describe('the rotating disk', () => {
  const pts = () => galacticData().rotation;
  test('the Oort fit and the weights', () => {
    const o = V.oort();
    const s = step(DISK, 'measure-a-and-b');
    expect(s.validate({ A: o.A, B: o.B }).level).toBe('ok');
    // The unweighted fit is the failure the lesson shows: wrong sign and 5x the error.
    const f = V.oortFlat();
    expect(f.A).toBeLessThan(5);
    expect(f.errA).toBeGreaterThan(4 * o.errA);
    expect(s.validate({ A: f.A, B: f.B }).level).toBe('error');
    // The instrument opens at the unweighted fit, which the step refuses; the setting is the student's to find.
    const rows = rowsOf('rotating-disk', s.tool.start);
    expect(
      s.validate({
        A: rowNum(rows, 'A'),
        B: rowNum(rows, 'B'),
      }).level
    ).toBe('error');
    const A = s.fields.find(x => x.id === 'A');
    expect(A.misconceptions[0].when.setting.weight).toBe(1);
    // (A − B) × R0 is the circular speed the lesson says needs the Sun's distance.
    expect(8.3 * o.omega).toBeGreaterThan(240);
    expect(8.3 * o.omega).toBeLessThan(250);
  });
  test('the binned data is a double wave: longitudes 180 degrees apart match in sign', () => {
    const p = V.oort().points;
    const dip = Math.min(...p.map(q => q.y));
    expect(dip).toBeLessThan(-20);
    expect(p[0].y).toBeGreaterThan(dip + 10);
  });
  test('the fits the lesson quotes, and the claims about the halo', () => {
    const stars = diskView(pts(), { fit: 2 });
    const halo = diskView(pts(), { fit: 1 });
    expect(
      step(DISK, 'fit-stars-only').validate({
        reduced: stars.reduced,
        disc: stars.model.discMass / 1e10,
      }).level
    ).toBe('ok');
    const at = V.atSun(halo.model);
    expect(
      step(DISK, 'read-the-halo-fit').validate({
        reduced: halo.reduced,
        halo: halo.model.haloVFlat,
        atSun: at.total,
      }).level
    ).toBe('ok');
    expect(stars.reduced / halo.reduced).toBeGreaterThan(8);
    expect(at.visible).toBeGreaterThan(at.halo);
    // The fitted speed at the Sun overshoots the 244 km/s adopted for it.
    expect(at.total).toBeGreaterThan(244);
    const far = Object.fromEntries(
      [20].map(r => [r, require_curve(halo.model, r)])
    );
    // Far out the halo is the larger part (the statement of the lesson).
    expect(far[20].halo).toBeGreaterThan(far[20].visible);
    // A reading taken from the other fit is sent back to the control.
    const wrong = step(DISK, 'fit-stars-only').validate(
      { reduced: halo.reduced, disc: halo.model.discMass / 1e10 },
      null,
      { reduced: { k: 'c', s: { fit: 1 } } }
    );
    expect(wrong.message).toMatch(/stars-only best fit/);
  });
  test('the points are the 15 the fit uses, from 2.6 to 18.6 kpc, and the lesson says so', () => {
    const r = pts().map(p => p.r);
    expect(r).toHaveLength(15);
    expect(Math.min(...r)).toBeCloseTo(2.57, 1);
    expect(Math.max(...r)).toBeCloseTo(18.64, 1);
    const text = step(DISK, 'the-rotation-curve').body;
    expect(text).toMatch(/15 points between 2\.6 and 18\.6 kpc/);
  });
  test('a sliders-only model is the instrument’s own chi-square, and a stars-only fit by hand is held to the bound', () => {
    const f = diskView(pts(), {
      fit: 0,
      mdisk: 10.7,
      rd: 2.6,
      vh: 150,
      rc: 8,
    });
    expect(f.fitted).toBe(false);
    expect(f.reduced).toBeGreaterThan(50);
    const s = step(DISK, 'fit-by-hand');
    const best = diskView(pts(), { fit: 2 });
    const hand = (mdisk, rd, vh = 0) =>
      diskView(pts(), { fit: 0, mdisk, rd, vh, rc: 8 });
    const read = (f, set) => ({
      v: { hand: f.reduced, handDisc: f.model.discMass / 1e10 },
      rd: { hand: { k: 'c', s: set } },
    });
    // Under the bound no hand fit beats the instrument's best.
    const ok = hand(10.9, 2.7);
    expect(ok.reduced).toBeGreaterThan(best.reduced);
    expect(
      s.validate(read(ok, {}).v, null, read(ok, { vh: 0, mdisk: 10.9 }).rd)
        .level
    ).toBe('ok');
    // The slider goes higher than the stars can supply: the fit beats the best one and the step says why.
    const heavy = hand(11, 3.1);
    expect(heavy.reduced).toBeLessThan(best.reduced);
    expect(s.validate(read(heavy, {}).v).message).toMatch(
      /heavier than the stars/
    );
    // A halo left on is named; the opening guess is no better than the start.
    const halo = hand(10.9, 2.7, 250);
    expect(
      s.validate(read(halo, {}).v, null, read(halo, { vh: 250 }).rd).message
    ).toMatch(/halo speed above 0/);
    expect(
      s.validate({ hand: f.reduced, handDisc: f.model.discMass / 1e10 }).message
    ).toMatch(/starting guess/);
    // Each field names its own slip through the one matcher.
    expect(s.fields[0].misconceptions[0].when.setting.vh.min).toBe(1);
    expect(
      s.fields[1].misconceptions[0].when.setting.mdisk.min
    ).toBeGreaterThan(10.9);
  });
  test('a stars-only fit by hand cannot have a negative disk mass or a negative chi-square', () => {
    const s = step(DISK, 'fit-by-hand');
    for (const v of [
      { hand: 60, handDisc: -8 },
      { hand: 60, handDisc: 0 },
      { hand: -60, handDisc: 8 },
      { hand: 0, handDisc: 8 },
    ]) {
      const r = s.validate(v);
      expect(r.level).toBe('error');
      expect(r.message).toMatch(/above zero/);
    }
    // The same fit with a physical mass is judged as before.
    expect(s.validate({ hand: 60, handDisc: 8 }).level).toBe('ok');
    // Taken from the panel with a halo left on, the halo is still named first.
    expect(
      s.validate({ hand: 60, handDisc: -8 }, null, {
        hand: { k: 'c', s: { vh: 250 } },
      }).message
    ).toMatch(/above zero/);
  });
  test('the radii and speeds the mass step reads are the plotted points', () => {
    const m = step(DISK_D, 'mass-at-two-radii');
    // The lesson's table of dots is the instrument's rotation curve.
    expect(ROTATION_DOTS).toHaveLength(pts().length);
    pts().forEach((q, i) => {
      expect(ROTATION_DOTS[i][0]).toBeCloseTo(q.r, 2);
      expect(ROTATION_DOTS[i][1]).toBeCloseTo(q.v, 1);
    });
    const outer = { r2: 16.05, v2: 320.7 };
    const inner = { r1: 4.51, v1: 247.9 };
    // Reading a dot is accepted at every plotted radius, as inner or as outer
    // radius (with a partner far enough from it), and the same dot read
    // wrongly by more than the slack is refused.
    for (const [r, v] of ROTATION_DOTS) {
      if (r < 10)
        expect(m.validate({ r1: r, v1: v, ...outer }).level).toBe('ok');
      if (r > 8)
        expect(m.validate({ ...inner, r2: r, v2: v }).level).toBe('ok');
      for (const d of [-READING_SLACK - 1, READING_SLACK + 1]) {
        if (r < 10)
          expect(m.validate({ r1: r, v1: v + d, ...outer }).level).toBe(
            'error'
          );
        if (r > 8)
          expect(m.validate({ ...inner, r2: r, v2: v + d }).level).toBe(
            'error'
          );
      }
    }
    // The band is the slack at a dot and the gap between neighbours midway.
    const [a, b] = [ROTATION_DOTS[12], ROTATION_DOTS[13]];
    expect(readingBand(a[0])).toEqual([
      a[1] - READING_SLACK,
      a[1] + READING_SLACK,
    ]);
    const [lo, hi] = readingBand((a[0] + b[0]) / 2);
    expect(lo).toBeCloseTo(a[1] - READING_SLACK, 6);
    expect(hi).toBeCloseTo(b[1] + READING_SLACK, 6);
    // A radius between two dots takes a speed between them.
    expect(m.validate({ ...inner, r2: 15.3, v2: 290 }).level).toBe('ok');
    expect(m.validate({ ...inner, r2: 15.3, v2: 200 }).level).toBe('error');
    // The two speeds the page gave an 'ok' to before, swapped, gave masses
    // in the wrong order; neither reading is the plotted one.
    expect(m.validate({ r1: 4.51, v1: 340, r2: 14.59, v2: 180 }).level).toBe(
      'error'
    );
    // The dots the page tells the student to read give the larger mass outside.
    const m1 = m.fields.find(x => x.id === 'm1');
    const m2 = m.fields.find(x => x.id === 'm2');
    const ok = { r1: 4.51, v1: 247.9, r2: 14.59, v2: 251.4 };
    expect(m2.compute(ok)).toBeGreaterThan(m1.compute(ok));
  });
  test('the deeper steps: the mass at two radii and the halo share under two disks', () => {
    const m = step(DISK_D, 'mass-at-two-radii');
    const o = { r1: 4.5, v1: 248, r2: 14.6, v2: 251 };
    expect(m.validate(o).level).toBe('ok');
    expect(m.validate({ ...o, r2: 22 }).message).toMatch(/inside them/);
    expect(m.validate({ ...o, r2: 5 }).message).toMatch(/half as far again/);
    expect(m.validate({ ...o, v2: 40 }).message).toMatch(/vertical axis/);
    // A speed inside the 180 to 340 band that is not what the points show at
    // that radius is refused, and the message sends the student back to the plot.
    const swapped = m.validate({ r1: 4.51, v1: 340, r2: 14.59, v2: 180 });
    expect(swapped.level).toBe('error');
    expect(swapped.message).toMatch(/inner and outer speeds/);
    expect(swapped.message).toMatch(/horizontal axis/);
    expect(m.validate({ ...o, v1: 300 }).message).toMatch(/^Your inner speed/);
    expect(m.validate({ ...o, v2: 200 }).message).toMatch(/^Your outer speed/);
    // M = v² r / G, in 10^10 solar masses: the page works it out.
    const m1 = m.fields.find(x => x.id === 'm1');
    expect(m1.compute(o)).toBeCloseTo((248 * 248 * 4.5) / 4.3e-6 / 1e10, 6);
    expect(m.fields.find(x => x.id === 'm2').compute(o)).toBeGreaterThan(
      m1.compute(o)
    );
    const halo = diskView(pts(), { fit: 1 });
    const share = model => {
      const a = V.atSun(model);
      return (a.halo / a.total) ** 2 * 100;
    };
    const h = step(DISK_D, 'halo-share-two-disks');
    const light = diskView(pts(), {
      fit: 0,
      mdisk: 10.6,
      rd: 2.7,
      vh: 300,
      rc: 4,
    });
    expect(share(light.model)).toBeGreaterThan(share(halo.model));
    expect(
      h.validate({
        shareFit: share(halo.model),
        chiLight: light.reduced,
        shareLight: share(light.model),
      }).level
    ).toBe('ok');
    expect(
      h.validate({
        shareFit: share(halo.model),
        chiLight: 40,
        shareLight: 60,
      }).message
    ).toMatch(/too poorly/);
    expect(
      h.validate({
        shareFit: share(halo.model),
        chiLight: 6,
        shareLight: share(halo.model) - 5,
      }).message
    ).toMatch(/lighter than the disk/);
    // The share row the step reads agrees with the arithmetic it replaces.
    const rows = rowsOf('rotating-disk', { view: 1, fit: 1 });
    expect(rowNum(rows, 'share')).toBeCloseTo(share(halo.model), 1);
    expect(rowNum(rows, 'atSun')).toBeCloseTo(V.atSun(halo.model).total, 0);
  });
});

import { curveAt } from '../js/kernels/galactic/index.js';
function require_curve(model, r) {
  return curveAt(r, model);
}

describe('cluster membership', () => {
  const rows = () => galacticData().cluster;
  test('the count, the motion and the threshold', () => {
    const v = clusterView(rows(), { dims: 1, threshold: 0.5 });
    expect(
      step(CL, 'measure-the-cluster').validate({
        pmra: v.pmRa,
        pmdec: v.pmDec,
        members: v.members,
      }).level
    ).toBe('ok');
    const strict = clusterView(rows(), { dims: 1, threshold: 0.99 });
    const loose = clusterView(rows(), { dims: 1, threshold: 0.1 });
    expect(
      step(CL, 'move-the-threshold').validate({
        strict: strict.members,
        loose: loose.members,
      }).level
    ).toBe('ok');
    // Membership is a probability: most are near 0 or 1, a handful between.
    expect(v.uncertain).toBe(4);
    expect(loose.members - strict.members).toBeLessThan(20);
    expect(clusterView(rows(), { dims: 0, threshold: 0.5 }).uncertain).toBe(8);
  });
  test('the distance step', () => {
    const v = clusterView(rows(), { dims: 1, threshold: 0.5 });
    expect(
      step(CL, 'read-the-distance').validate({
        parallax: v.means.mean[2],
        distance: 1 / v.means.mean[2],
      }).level
    ).toBe('ok');
    expect(
      step(CL, 'read-the-distance').validate({ parallax: 2.6, distance: 0.385 })
        .level
    ).toBe('error');
  });
});

describe('the widgets', () => {
  test('each declares controls with labels, presets with labels, and a readout and a draw', () => {
    for (const w of GALACTIC_WIDGETS) {
      expect(w.title).toBeTruthy();
      expect(w.controls.length).toBeGreaterThan(1);
      for (const c of w.controls) expect(c.label).toBeTruthy();
      for (const p of w.presets) expect(p.label).toBeTruthy();
      const values = Object.fromEntries(w.controls.map(c => [c.id, c.value]));
      const rows = w.readout(values);
      expect(rows.length).toBeGreaterThan(4);
      for (const r of rows)
        expect(String(r.value)).not.toMatch(/undefined|NaN/);
      expect(typeof w.draw).toBe('function');
    }
  });
});
