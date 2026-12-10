// =============================================================================
// Why We Cannot See Earth From Here, and Architectures, in two languages (Roadmap III, Prompt 230)
// -----------------------------------------------------------------------------
// Every number a step states is recomputed from the panel the lesson draws
// (js/directImagingWidgets.js over js/directImagingField.js and js/kernels/imaging/), read in
// the form the validator takes and fed to the step's own validator; a wrong reading is refused;
// the Spanish carries the same step structure; and no number of a paper is typed.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
// The shared modules first: Jest's VM loses a module several imports link at once.
import '../js/kernels/imaging/index.js';
import { contrastView, architecturesView } from '../js/directImagingField.js';
import { DIRECT_IMAGING_WIDGETS } from '../js/directImagingWidgets.js';
import {
  WHY_NOT_EARTH as L1,
  WHY_NOT_EARTH_ES as L1_ES,
  WHY_NOT_EARTH_DEEPER as D1,
  WHY_NOT_EARTH_DEEPER_ES as D1_ES,
  ARCHITECTURES as L2,
  ARCHITECTURES_ES as L2_ES,
  ARCHITECTURES_DEEPER as D2,
  ARCHITECTURES_DEEPER_ES as D2_ES,
} from '../js/data/investigations/imaging-sequence.js';
import { INSTRUCTOR } from '../js/data/investigations/imaging-guides.js';

const all = [...L1.steps, ...D1.steps, ...L2.steps, ...D2.steps];
const step = sid => all.find(s => s.sid === sid);
const ok = (sid, v, got) =>
  expect(step(sid).validate(v, {}, got).level).toBe('ok');
const bad = (sid, v, got) =>
  expect(step(sid).validate(v, {}, got).level).toBe('error');
const warn = (sid, v, got) =>
  expect(step(sid).validate(v, {}, got).level).toBe('warn');
/** The reading state the lesson's capture records: the panel's controls when the button was pressed. */
const at = (s = {}) => ({
  s: { system: 0, distance: 10, telescope: 3, phase: 90, band: 0, ...s },
});
/** The text a row hands a field (js/directImagingWidgets.js), read back from the panel itself. */
const rowText = (id, vals) =>
  DIRECT_IMAGING_WIDGETS.flatMap(w => w.readout(vals)).find(r => r.id === id)
    ?.text;
const C = (v = {}) =>
  contrastView({ system: 0, distance: 10, telescope: 3, phase: 90, ...v });
const A = (v = {}) =>
  architecturesView({ view: 0, telescope: 3, distance: 10, ...v });

describe('Why We Cannot See Earth From Here: the numbers the steps state', () => {
  test('Earth at ten parsecs: 0.100 arcsecond, 5.3 lambda/D for 6 m at 550 nm, about 1.18e-10, 8.5 billion times fainter', () => {
    const v = C();
    expect(v.separation.arcsec).toBeCloseTo(0.1, 6);
    expect(v.scale.lambdaOverDArcsec).toBeCloseTo(0.0189, 4);
    expect(v.separationOverScale).toBeCloseTo(5.29, 2);
    expect(v.contrast.reflected).toBeCloseTo(1.18e-10, 12);
    expect(1 / v.contrast.total / 1e9).toBeGreaterThan(8.4);
    expect(1 / v.contrast.total / 1e9).toBeLessThan(8.6);
    expect(v.verdict.observable).toBe(true);
  });
  test('the 2.4 m example: lambda/D 0.047, Earth 2.1 lambda/D, inside the 3 lambda/D working angle', () => {
    const v = C({ telescope: 1 });
    expect(v.scale.lambdaOverDArcsec).toBeCloseTo(0.0473, 4);
    expect(v.separationOverScale).toBeCloseTo(2.12, 2);
    expect(v.innerWorkingArcsec).toBeCloseTo(0.1418, 4);
    expect(v.verdict.code).toBe('inside-inner-working-angle');
    expect(v.verdict.message).toBe('not observable with this instrument');
  });
  test('at 10 micrometres: about twelve million times fainter, lambda/D 0.34 arcsecond, Earth 0.29 lambda/D, 254 K, 18 times the scale', () => {
    const v = C({ band: 1 });
    expect(1 / v.contrast.total / 1e6).toBeGreaterThan(11.5);
    expect(1 / v.contrast.total / 1e6).toBeLessThan(12.5);
    expect(v.scale.lambdaOverDArcsec).toBeCloseTo(0.3438, 4);
    expect(v.separationOverScale).toBeCloseTo(0.29, 2);
    expect(v.contrast.irradiationTeqK).toBeGreaterThan(253);
    expect(v.contrast.irradiationTeqK).toBeLessThan(255);
    expect(v.scale.lambdaOverDArcsec / C().scale.lambdaOverDArcsec).toBeCloseTo(
      18.18,
      1
    );
    expect(v.verdict.code).toBe('inside-inner-working-angle');
  });
  test('the phase trade: full phase is 3.7e-10 and behind the star; 90 degrees is 3.1 times fainter', () => {
    const full = C({ phase: 0 });
    const quad = C({ phase: 90 });
    expect(full.separation.arcsec).toBe(0);
    expect(full.contrast.reflected).toBeCloseTo(3.71e-10, 12);
    expect(full.contrast.reflected / quad.contrast.reflected).toBeCloseTo(
      Math.PI,
      6
    );
  });
  test('the young giant: 3.0 arcsecond, 70.5 lambda/D for 8 m, 25 K from starlight, 1500 K stated, about 7e-4 at 1.65 micrometres', () => {
    const v = C({ system: 2, telescope: 2 });
    expect(v.separation.arcsec).toBeCloseTo(3.0, 3);
    expect(v.separationOverScale).toBeCloseTo(70.5, 1);
    expect(v.contrast.irradiationTeqK).toBeGreaterThan(24);
    expect(v.contrast.irradiationTeqK).toBeLessThan(26);
    expect(v.contrast.planetTeffK).toBe(1500);
    expect(v.contrast.selfLuminous).toBe(true);
    expect(v.contrast.total).toBeGreaterThan(7e-4);
    expect(v.contrast.total).toBeLessThan(7.5e-4);
  });
  test('the hot Jupiter has an easy contrast and an impossible angle; the example 6 m instrument sees only Earth', () => {
    const hj = C({ system: 3 });
    expect(hj.separation.arcsec).toBeCloseTo(0.005, 4);
    expect(hj.verdict.code).toBe('inside-inner-working-angle');
    for (const t of [0, 1, 2])
      expect(C({ telescope: t }).verdict.observable).toBe(false);
    expect(C({ telescope: 3 }).verdict.observable).toBe(true);
  });
});

describe('Why We Cannot See Earth From Here: the one-at-a-time comparison', () => {
  const base = { system: 0, distance: 10, phase: 90, band: 0 };
  test('the panel hands each field the number the step asks for, from its own rows', () => {
    expect(rowText('separation', { ...base, telescope: 3 })).toBe('0.100');
    expect(rowText('scale', { ...base, telescope: 1 })).toBe('2.1');
    expect(rowText('scale', { ...base, telescope: 3 })).toBe('5.3');
    expect(rowText('iwa', { ...base, telescope: 1 })).toBe('3');
    expect(rowText('iwa', { ...base, telescope: 3 })).toBe('3');
    expect(rowText('contrast', { ...base, telescope: 3 })).toBe('1.2');
  });
  test('changing only the telescope multiplies Earth’s separation in λ/D by the ratio of the apertures', () => {
    const ratio =
      C({ telescope: 3 }).separationOverScale /
      C({ telescope: 1 }).separationOverScale;
    expect(ratio).toBeCloseTo(6 / 2.4, 6);
  });
  test('read-the-separation takes the reading at Earth, 10 parsecs, 90 degrees', () => {
    ok('read-the-separation', { arc: 0.1 }, { arc: at() });
    bad('read-the-separation', { arc: 0.5 }, { arc: at() });
    warn('read-the-separation', { arc: 0.1 }, { arc: at({ phase: 45 }) });
  });
  test('separation-by-telescope: both instruments, the working angle unchanged, a reading from the wrong instrument is told so', () => {
    const got = {
      k24: at({ telescope: 1 }),
      iwa24: at({ telescope: 1 }),
      k6: at({ telescope: 3 }),
      iwa6: at({ telescope: 3 }),
    };
    ok(
      'separation-by-telescope',
      { k24: 2.1, iwa24: 3, k6: 5.3, iwa6: 3 },
      got
    );
    bad(
      'separation-by-telescope',
      { k24: 5.3, iwa24: 3, k6: 2.1, iwa6: 3 },
      got
    );
    bad(
      'separation-by-telescope',
      { k24: 2.1, iwa24: 3, k6: 2.1, iwa6: 3 },
      {}
    );
    warn(
      'separation-by-telescope',
      { k24: 2.1, iwa24: 3, k6: 5.3, iwa6: 3 },
      { ...got, k24: at({ telescope: 1, band: 1 }) }
    );
    warn(
      'separation-by-telescope',
      { k24: 2.1, iwa24: 3, k6: 5.3, iwa6: 3 },
      { ...got, k6: at({ telescope: 2 }) }
    );
  });
  test('the verdict the panel prints for each instrument follows from its floor and its working angle (the assumption the lesson names before the verdict)', () => {
    expect(C({ telescope: 1 }).verdict.code).toBe('inside-inner-working-angle');
    expect(C({ telescope: 3 }).verdict.observable).toBe(true);
    expect(C({ telescope: 3 }).telescope.contrastFloor).toBe(1e-10);
    expect(C({ telescope: 3 }).contrast.reflected).toBeGreaterThan(1e-10);
    expect(step('verdict-and-its-floor').body).toMatch(
      /chosen for this teaching panel/
    );
  });
  test('the bodies no longer print the numbers the student is to take', () => {
    for (const sid of [
      'predict-the-ratio',
      'separation-by-telescope',
      'verdict-and-its-floor',
      'the-infrared',
    ])
      expect(step(sid).body).not.toMatch(/5\.3|2\.1 |0\.019|0\.047/);
  });
  test('the direction of the wavelength trade is not stated before it is asked', () => {
    const asked = L1.steps.findIndex(s => s.sid === 'predict-the-band');
    const before = L1.steps
      .slice(0, asked + 1)
      .map(s => `${s.body} ${s.prompt ?? ''}`)
      .join(' ');
    expect(before).not.toMatch(/grows in proportion|thermal curve rises/);
  });
});

describe('Why We Cannot See Earth From Here: the validators', () => {
  test('read-the-contrast', () => {
    ok('read-the-contrast', { a: 1.18 });
    ok('read-the-contrast', { a: 1.2 });
    bad('read-the-contrast', { a: 5.45 });
    bad('read-the-contrast', { a: 0.118 });
    ok('read-the-contrast', { a: 1.18 }, { a: at() });
    warn('read-the-contrast', { a: 1.18 }, { a: at({ phase: 45 }) });
  });
  test('young-giant-angle', () => {
    ok('young-giant-angle', { a: 70.5 });
    bad('young-giant-angle', { a: 3 });
    bad('young-giant-angle', { a: 5.3 });
  });
});

describe('Architectures: the numbers the steps state', () => {
  test('94 planets with an axis and a mass, 70 beyond Neptune, 93 heavier than Jupiter, medians 169.5 AU and 12.25 Jupiter masses', () => {
    const v = A();
    expect(v.counts.table).toBe(98);
    expect(v.counts.withAxisAndMass).toBe(94);
    expect(v.counts.withDistanceToo).toBe(88);
    expect(v.imagedBeyondNeptune).toBe(70);
    expect(v.imagedHeavierThanJupiter).toBe(93);
    expect(v.median.imagedAxisAu).toBeCloseTo(169.5, 6);
    expect(v.median.imagedMassJup).toBeCloseTo(12.25, 6);
  });
  test('the Solar System at ten parsecs: 0.039 to 3.007 arcseconds; 5 of 8 outside the 2.4 m example, 2 of 8 outside the 0.25 m one', () => {
    const v = A({ telescope: 1 });
    expect(v.solar[0].arcsec).toBeCloseTo(0.0387, 4);
    expect(v.solar[7].arcsec).toBeCloseTo(3.007, 3);
    expect(v.counts.solarOutside).toBe(5);
    expect(A({ telescope: 0 }).counts.solarOutside).toBe(2);
    expect(v.innerWorkingArcsec).toBeCloseTo(0.1418, 4);
  });
  test('49 of 88 imaged planets with a distance lie outside the 0.25 m example’s 1.36 arcsecond', () => {
    const v = A({ telescope: 0 });
    expect(v.innerWorkingArcsec).toBeCloseTo(1.3613, 4);
    expect(v.counts.imagedOutside).toBe(49);
    expect(v.counts.withDistanceToo).toBe(88);
  });
});

describe('Architectures: the validators', () => {
  test('count-the-seen', () => {
    ok('count-the-seen', { a: 49 });
    bad('count-the-seen', { a: 88 });
    bad('count-the-seen', { a: 0 });
    ok('count-the-seen', { a: 49 }, { a: { s: { view: 1, telescope: 0 } } });
    warn('count-the-seen', { a: 49 }, { a: { s: { view: 1, telescope: 1 } } });
  });
  test('the panel hands the median reading its two numbers, and read-the-median-planet accepts them', () => {
    const vals = { view: 0, telescope: 3, distance: 10 };
    const axis = Number(rowText('imagedAxis', vals));
    const mass = Number(rowText('imagedMass', vals));
    expect(axis).toBe(170);
    expect(mass).toBeCloseTo(12.3, 1);
    ok('read-the-median-planet', { axis, mass });
    ok('read-the-median-planet', { axis: 169.5, mass: 12.25 });
    bad('read-the-median-planet', { axis: 5, mass: 12 });
    bad('read-the-median-planet', { axis: 170, mass: 1 });
    expect(rowText('window', { view: 1, telescope: 0, distance: 10 })).toBe(
      '49'
    );
  });
  test('the prediction is made before the diagram: where-do-they-sit carries no tool, and the tool opens on the step after it', () => {
    const ids = L2.steps.map(s => s.sid);
    expect(ids.slice(0, 3)).toEqual([
      'where-do-they-sit',
      'two-kinds-of-system',
      'read-the-median-planet',
    ]);
    expect(L2.steps[0].tool).toBeUndefined();
    expect(L2.steps[1].tool.id).toBe('imaging-architectures');
    expect(L2.steps[0].reveal).toBe('why-so-wide');
    expect(step('why-so-wide').because).not.toMatch(/Mercury|Venus|Earth/);
  });
  test('the retired steps are recorded with their successors and are gone from the lesson', () => {
    expect(L2.retired['the-median-planet'].to).toBe('read-the-median-planet');
    expect(L2.retired['median-orbit-and-mass'].to).toBeNull();
    expect(L1.retired['the-angle'].to).toBe('separation-by-telescope');
    expect(L1.retired['two-numbers'].to).toBe('verdict-and-its-floor');
    for (const id of [
      'the-median-planet',
      'median-orbit-and-mass',
      'the-angle',
      'two-numbers',
    ])
      expect(step(id)).toBeUndefined();
  });
});

describe('the panels', () => {
  test('every readout row is text, a verdict is never "observable" without its condition, and λ/D is said not to be a working angle', () => {
    const [contrast, arch] = DIRECT_IMAGING_WIDGETS;
    expect(contrast.id).toBe('imaging-contrast');
    expect(arch.id).toBe('imaging-architectures');
    for (let s = 0; s < 4; s++)
      for (let t = 0; t < 4; t++) {
        const rows = contrast.readout({
          system: s,
          distance: 10,
          telescope: t,
          phase: 90,
          band: 0,
        });
        for (const r of rows) {
          expect(typeof r.value).toBe('string');
          expect(r.value).not.toMatch(/undefined|NaN/);
        }
        const verdict = rows.find(r => /see it/.test(r.label)).value;
        expect(verdict).toMatch(
          /not observable with this instrument|necessary condition/i
        );
      }
    const rows = contrast.readout({});
    expect(rows.find(r => r.label === 'Diffraction scale').value).toMatch(
      /not a coronagraph’s inner working angle/
    );
    expect(rows.find(r => r.label === 'Inner working angle').value).toMatch(
      /not a cited specification/
    );
    for (const v of [0, 1])
      for (const r of arch.readout({ view: v }))
        expect(r.value).not.toMatch(/undefined|NaN/);
  });
  test('the temperature note says when a planet shines by its own heat', () => {
    const rows = DIRECT_IMAGING_WIDGETS[0].readout({ system: 2, telescope: 2 });
    expect(rows.find(r => r.label === 'Temperature').value).toMatch(
      /shines by its own heat/
    );
  });
});

describe('the lessons', () => {
  test('no step grades a planet as seen without its instrument, and the two lessons are three-depth lessons with four objectives', () => {
    for (const L of [L1, L2]) {
      expect(L.depths).toEqual(['core', 'quantitative', 'advanced']);
      expect(L.objectives.length).toBe(4);
      expect(L.steps.length).toBe(L === L1 ? 9 : 6);
      expect(L.steps.every(s => s.sid)).toBe(true);
      expect(L.canvas).toBe('quiet');
    }
    expect(new Set(all.map(s => s.sid)).size).toBe(all.length);
  });
  test('every choice has its answer inside the options, and deeper steps hang on a real step', () => {
    for (const s of all.filter(x => x.options)) {
      expect(s.answer).toBeGreaterThanOrEqual(0);
      expect(s.answer).toBeLessThan(s.options.length);
      expect(s.because.length).toBeGreaterThan(40);
    }
    const sids = new Set(all.map(s => s.sid));
    for (const s of [...D1.steps, ...D2.steps])
      expect(sids.has(s.after)).toBe(true);
  });
  test('the Spanish has the same step structure', () => {
    const pair = (en, es) => {
      expect(es.steps.length).toBe(en.steps.length);
      en.steps.forEach((s, i) => {
        if (s.options)
          expect(es.steps[i].options.length).toBe(s.options.length);
        if (s.hints) expect(es.steps[i].hints.length).toBe(s.hints.length);
        if (s.fields) expect(es.steps[i].fields.length).toBe(s.fields.length);
        if (s.rubricCriteria)
          expect(es.steps[i].rubricCriteria.length).toBe(
            s.rubricCriteria.length
          );
        if (s.misconceptions)
          expect(es.steps[i].misconceptions.length).toBe(
            s.misconceptions.length
          );
      });
    };
    pair(L1, L1_ES);
    pair(D1, D1_ES);
    pair(L2, L2_ES);
    pair(D2, D2_ES);
    expect(L1_ES.objectives.length).toBe(4);
    expect(L2_ES.objectives.length).toBe(4);
  });
  test('the instructor content covers both lessons and states the limits', () => {
    for (const id of ['why-we-cannot-see-earth', 'architectures']) {
      const c = INSTRUCTOR.content[id];
      expect(c.keyConcepts.length).toBe(3);
      expect(c.misconceptions.length).toBeGreaterThanOrEqual(3);
      expect(INSTRUCTOR.flow[id].length).toBeGreaterThanOrEqual(3);
    }
    const text = JSON.stringify(INSTRUCTOR.content);
    expect(text).toMatch(/teaching examples/);
    expect(text).toMatch(/not retrieved/);
    expect(text).toMatch(/Part B/);
  });
});
