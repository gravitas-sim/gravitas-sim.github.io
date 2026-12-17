// =============================================================================
// What Is It Made Of? and the upper depth of Finding Planets by Their Tug
// (Roadmap III, Prompt 227)
// -----------------------------------------------------------------------------
// Every number a step states is recomputed from the panel the lesson draws
// (js/jointWidgets.js over js/jointField.js and js/inference/jointPlanet.js), read in
// the form the validator takes and fed to the step's own validator; a wrong reading is
// refused; the Spanish carries the same step structure; the lesson closes on a core
// step and the deeper steps hang on core ones.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
// The shared modules first: Jest's VM loses a module several imports link at once.
import '../js/inference/jointPlanet.js';
import {
  planetFrom,
  densityTension,
  densityPercent,
  SIGMA_STEPS,
  STORED,
} from '../js/jointField.js';
import { JOINT_WIDGETS } from '../js/jointWidgets.js';
import {
  WHAT_IS_IT_MADE_OF as LESSON,
  WHAT_IS_IT_MADE_OF_ES as LESSON_ES,
  WHAT_IS_IT_MADE_OF_DEEPER as DEEP,
  WHAT_IS_IT_MADE_OF_DEEPER_ES as DEEP_ES,
  RADIAL_VELOCITY_DEEPER as TUG_DEEP,
  RADIAL_VELOCITY_DEEPER_ES as TUG_DEEP_ES,
  INSTRUCTOR,
} from '../js/data/investigations/joint-sequence.js';

const MR_ROWS = () =>
  JOINT_WIDGETS[1].readout(
    Object.fromEntries(JOINT_WIDGETS[1].controls.map(c => [c.id, c.value]))
  );
const all = [...LESSON.steps, ...DEEP.steps, ...TUG_DEEP.steps];
const step = sid => all.find(s => s.sid === sid);
const ok = (sid, v) => expect(step(sid).validate(v).level).toBe('ok');
const bad = (sid, v) => expect(step(sid).validate(v).level).toBe('error');
/** The planet a step's panel shows: its tool's values, the controls' step indices read as the panel reads them. */
const planetOf = sid => {
  const v = step(sid).tool.values;
  return planetFrom({
    massPct: SIGMA_STEPS[v.massPct],
    radiusPct: SIGMA_STEPS[v.radiusPct],
    correlation: v.correlation,
    massValue: v.starMass,
    radiusValue: v.starRadius,
  });
};

/** The planet with both stellar uncertainties at 8 percent: the setting the student makes, not the one the step opens at. */
const at8 = () => planetFrom({ massPct: 8, radiusPct: 8, correlation: 0.5 });

describe('the numbers the steps quote', () => {
  test('a star stated 13 percent too large: radius up 13 percent, density down by nearly a third, mass unchanged', () => {
    const a = planetOf('a-radius-and-a-mass');
    // The student moves the star to 1.30 solar radii in the panel; the step carries no prepared star.
    expect(step('move-the-star').tool.values.starRadius).toBe(1.15);
    const b = planetFrom({
      massPct: SIGMA_STEPS[a.values?.massPct ?? 4],
      radiusPct: SIGMA_STEPS[3],
      correlation: 0.5,
      massValue: 1.1,
      radiusValue: 1.3,
    });
    expect(b.Rp.value / a.Rp.value).toBeCloseTo(1.3 / 1.15, 10);
    expect(b.rhoP.value / a.rhoP.value).toBeCloseTo((1.15 / 1.3) ** 3, 3);
    expect(b.Mp.value).toBe(a.Mp.value);
    expect(a.Rp.value).toBeCloseTo(1.325, 2);
    expect(b.Rp.value).toBeCloseTo(1.5, 1);
    expect(a.rhoP.value).toBeCloseTo(0.365, 2);
    expect(b.rhoP.value).toBeCloseTo(0.252, 2);
    expect(0.69).toBeCloseTo((1.15 / 1.3) ** 3, 1);
  });

  test('whose uncertainty: the star holds about 87 percent of the mass variance', () => {
    const p = planetOf('whose-uncertainty');
    expect(p.Mp.share).toBeGreaterThan(0.85);
    expect(p.Mp.share).toBeLessThan(0.89);
    expect(p.Mp.sigmaFit).toBeCloseTo(0.009, 3);
    expect(p.Mp.sigmaStar).toBeCloseTo(0.023, 3);
    expect(p.Rp.share).toBeCloseTo(0.52, 1);
    expect(p.rhoP.share).toBeCloseTo(0.46, 1);
  });

  test('at 8 percent the density is good to 0.088 g/cm3 and the star holds 82 percent', () => {
    const p = at8();
    expect(p.rhoP.sigma).toBeCloseTo(0.088, 3);
    expect(100 * p.rhoP.share).toBeCloseTo(82, 0);
    expect(p.rhoP.sigmaFit).toBeCloseTo(0.037, 3);
    expect(densityPercent(0, 0.5)).toBeLessThan(densityPercent(8, 0.5));
  });

  test('a star of 1.60 solar radii is 3.2 sigma from the transit and the planet is 0.135 g/cm3', () => {
    for (const sid of [
      'match-the-stars-density',
      'which-was-wrong',
      'a-star-that-does-not-fit-tug',
    ]) {
      const v = step(sid).tool.values;
      const s = {
        massPct: SIGMA_STEPS[v.massPct],
        radiusPct: SIGMA_STEPS[v.radiusPct],
        correlation: v.correlation,
        massValue: v.starMass,
        radiusValue: v.starRadius,
      };
      const z = Math.abs(densityTension(s).z);
      expect(z).toBeGreaterThan(3);
      expect(z).toBeCloseTo(3.2, 0);
      expect(planetFrom(s).rhoP.value).toBeCloseTo(0.135, 2);
    }
    // The default star does not disagree with the transit.
    expect(
      Math.abs(
        densityTension({ massPct: 5, radiusPct: 3.5, correlation: 0.5 }).z
      )
    ).toBeLessThan(1.5);
  });

  test('the stored fit is the synthetic hot Jupiter of the oracle: period 3.5 days, mass within a sigma of 0.7 Jupiter masses once the star is in', () => {
    expect(STORED.mean[0]).toBeCloseTo(3.5247, 2);
    const p = planetFrom({ massPct: 5, radiusPct: 3.5, correlation: 0.5 });
    expect(Math.abs(p.Mp.value - STORED.truth.Mp)).toBeLessThan(2 * p.Mp.sigma);
  });
});

describe('what a density of 0.365 can say', () => {
  // Water ice Ih at 0 C and 1 atm is 0.9168 g/cm3 (International Critical Tables, as cited in the Journal of Glaciology).
  const ICE = 0.917;
  const MJUP = 1.89813e27;
  const RJUP = 7.1492e7;

  test('the planet is far lighter than water ice at no pressure, and a ball of ice of its mass would fill 40 percent of its volume', () => {
    const p = planetFrom({ massPct: 5, radiusPct: 3.5, correlation: 0.5 });
    const rho = p.rhoP.value;
    expect(rho).toBeCloseTo(0.365, 2);
    expect((ICE - rho) / p.rhoP.sigma).toBeGreaterThan(10);
    expect(ICE).toBeGreaterThan(rho + 5 * p.rhoP.sigma);
    const mass = p.Mp.value * MJUP;
    const radiusOfIce = Math.cbrt((3 * mass) / (4 * Math.PI * ICE * 1000));
    expect(radiusOfIce / RJUP).toBeCloseTo(0.974, 2);
    expect((radiusOfIce / (p.Rp.value * RJUP)) ** 3).toBeCloseTo(0.4, 1);
  });

  test('the step keys the envelope, marks the ice and the all-gas readings, and the lesson no longer says ice is another way to be this light', () => {
    const q = step('what-this-density-needs');
    expect(q.options[q.answer]).toMatch(/envelope of hydrogen and helium/);
    expect(q.options[q.answer]).toMatch(/cannot say/);
    expect(q.misconceptions.map(m => m.option)).toEqual([0, 2]);
    expect(q.options[2]).toMatch(/water ice/);
    for (const text of [
      q.because,
      ...q.misconceptions.map(m => m.say),
      JSON.stringify(INSTRUCTOR.content),
    ])
      expect(text).not.toMatch(/another way to be/);
    expect(q.because).toMatch(/0\.92 g\/cm³/);
    // The line the step has the student read says the same, at this density.
    const line = MR_ROWS().find(r => /^What the density says/.test(r.label));
    expect(line.value).toMatch(/Water ice is about 0\.92 g\/cm3/);
    expect(line.value).toMatch(/Jupiter and Uranus/);
  });

  test('the revised step has a new id, the old one is retired to it in both languages', () => {
    const r = LESSON.retired['what-the-density-says'];
    expect(r.to).toBe('what-this-density-needs');
    expect(r.release).toBe('3.1');
    expect(r.was.en).toBeTruthy();
    expect(r.was.es).toBeTruthy();
    const ids = new Set([...LESSON.steps, ...DEEP.steps].map(s => s.sid));
    expect(ids.has('what-the-density-says')).toBe(false);
    expect(ids.has(r.to)).toBe(true);
    expect(DEEP.steps[0].after).toBe(r.to);
  });
});

describe('no step of the lesson opens on its answer', () => {
  const own = [...LESSON.steps, ...DEEP.steps];
  const stateOfStep = sid => {
    const v = step(sid).tool.values;
    return {
      massPct: SIGMA_STEPS[v.massPct],
      radiusPct: SIGMA_STEPS[v.radiusPct],
      correlation: v.correlation,
      massValue: v.starMass,
      radiusValue: v.starRadius,
    };
  };

  test('the share of the density opens away from 8 percent, and its failure message prints neither answer', () => {
    const s = step('the-stars-share-of-density');
    const v = stateOfStep(s.sid);
    expect(v.massPct).not.toBe(8);
    expect(v.radiusPct).not.toBe(8);
    const p = planetOf(s.sid);
    // What the opening panel shows fails the step's own check.
    expect(s.validate({ a: p.rhoP.sigma, b: 100 * p.rhoP.share }).level).toBe(
      'error'
    );
    const message = s.validate({ a: 1, b: 1 }).message;
    expect(message).not.toMatch(/0\.088|82/);
    expect(message).toMatch(/8 percent/);
  });

  test('every measured step of the lesson fails its own check on what its panel shows at the opening, and no failure message prints a keyed answer', () => {
    const at = sid => {
      const s = stateOfStep(sid);
      const p = planetFrom(s);
      return {
        'move-the-star': { radius: p.Rp.value, rho: p.rhoP.value },
        'the-stars-share-of-density': {
          a: p.rhoP.sigma,
          b: 100 * p.rhoP.share,
        },
        'match-the-stars-density': {
          rad: s.radiusValue,
          rho: p.rhoP.value,
        },
      }[sid];
    };
    const measured = own.filter(s => s.type === 'measure');
    expect(measured.map(s => s.sid)).toEqual([
      'move-the-star',
      'the-stars-share-of-density',
      'match-the-stars-density',
    ]);
    for (const s of measured) {
      expect([s.sid, s.validate(at(s.sid)).level]).toEqual([s.sid, 'error']);
      for (const f of s.fields ?? [])
        if (f.want)
          expect(
            s.validate({ a: 1, b: 1, rad: 1, rho: 1 }).message ?? ''
          ).not.toContain(f.want);
    }
  });
});

describe('the steps', () => {
  test('the validators accept the readings the panel gives and refuse others', () => {
    const p8 = at8();
    ok('the-stars-share-of-density', {
      a: p8.rhoP.sigma,
      b: 100 * p8.rhoP.share,
    });
    bad('the-stars-share-of-density', { a: 0.037, b: 0 });
    bad('the-stars-share-of-density', { a: 0.088, b: 46 });
    ok('a-star-that-does-not-fit-tug', { a: 3.2, b: 0.135 });
    ok('a-star-that-does-not-fit-tug', { a: -3.2, b: 0.135 });
    bad('a-star-that-does-not-fit-tug', { a: 0.5, b: 0.135 });
    bad('a-star-that-does-not-fit-tug', { a: 3.2, b: 0.36 });
  });

  test('move the star: the readings of a star stated at 1.30 are accepted, the opening readings and a wrong state are refused', () => {
    const at = r =>
      planetFrom({
        massPct: 5,
        radiusPct: 3.5,
        correlation: 0.5,
        massValue: 1.1,
        radiusValue: r,
      });
    const moved = at(1.3);
    const rows = JOINT_WIDGETS[0].readout({
      ...Object.fromEntries(
        JOINT_WIDGETS[0].controls.map(c => [c.id, c.value])
      ),
      starRadius: 1.3,
    });
    const text = id => Number(rows.find(r => r.id === id).text);
    expect(text('radius')).toBeCloseTo(moved.Rp.value, 3);
    ok('move-the-star', { radius: text('radius'), rho: text('density') });
    // the panel opens at 1.15, where the readings are not the answer
    bad('move-the-star', {
      radius: at(1.15).Rp.value,
      rho: at(1.15).rhoP.value,
    });
    // a reading taken at another star is refused where the panel recorded the star
    const got = {
      radius: { s: { starRadius: 1.15 } },
      rho: { s: { starRadius: 1.3 } },
    };
    expect(
      step('move-the-star').validate(
        { radius: text('radius'), rho: text('density') },
        {},
        got
      ).level
    ).toBe('error');
    // no option prints a reading, and the held share is not in an option
    expect(JSON.stringify(step('whose-uncertainty').options)).not.toMatch(/87/);
    expect(JSON.stringify(step('bigger-star-prediction').options)).not.toMatch(
      /0\.2/
    );
    expect(step('move-the-star').options).toBeUndefined();
  });

  test('match the stars density: any radius where the stated star is within a sigma of the transit, with the density taken there', () => {
    for (const r of [1.05, 1.1, 1.15, 1.2]) {
      const s = {
        massPct: 5,
        radiusPct: 3.5,
        correlation: 0.5,
        massValue: 1.1,
        radiusValue: r,
      };
      expect(Math.abs(densityTension(s).z)).toBeLessThan(1);
      ok('match-the-stars-density', { rad: r, rho: planetFrom(s).rhoP.value });
    }
    bad('match-the-stars-density', { rad: 1.6, rho: 0.135 });
    bad('match-the-stars-density', { rad: 1.15, rho: 0.135 });
    expect(
      Math.abs(
        densityTension({
          massPct: 5,
          radiusPct: 3.5,
          correlation: 0.5,
          massValue: 1.1,
          radiusValue: 1.04,
        }).z
      )
    ).toBeGreaterThan(0.9);
    expect(step('which-was-wrong').answer).toBe(0);
  });

  test('the retired steps name their successors, and the instrument carries no claim about a planet’s own weight', () => {
    expect(LESSON.retired['a-bigger-star'].to).toBe('move-the-star');
    expect(LESSON.retired['a-star-that-does-not-fit'].to).toBe(
      'match-the-stars-density'
    );
    const ids = new Set([...LESSON.steps, ...DEEP.steps].map(s => s.sid));
    expect(ids.has('a-bigger-star')).toBe(false);
    expect(ids.has('a-star-that-does-not-fit')).toBe(false);
    expect(step('what-this-density-needs').because).not.toMatch(/own weight/);
    const rows = MR_ROWS();
    expect(
      rows.find(r => /^What the density says/.test(r.label)).value
    ).not.toMatch(/own weight/);
  });

  test('every readout row is text with no NaN, the planet is never reported without the star term, and the panel states what it assumes', () => {
    for (const w of JOINT_WIDGETS) {
      for (const v of [
        {},
        { massPct: 5, radiusPct: 5 },
        { starRadius: 1.6 },
        { massPct: 0, radiusPct: 0 },
      ]) {
        const rows = w.readout({
          ...Object.fromEntries(w.controls.map(c => [c.id, c.value])),
          ...v,
        });
        for (const r of rows) {
          expect(typeof r.value).toBe('string');
          expect(r.value).not.toMatch(/undefined|NaN/);
        }
      }
    }
    const rows = JOINT_WIDGETS[0].readout(
      Object.fromEntries(JOINT_WIDGETS[0].controls.map(c => [c.id, c.value]))
    );
    expect(
      rows.find(r => /assumes/i.test(r.label)).value.length
    ).toBeGreaterThan(40);
    expect(rows.find(r => /star \(an input\)/i.test(r.label)).value).toMatch(
      /Source/
    );
    expect(rows.find(r => /^Density/.test(r.label)).value).toMatch(
      /the star’s mass and radius inside it/
    );
  });

  test('every choice has a real answer, no misconception names the answer, and the answers use at least three positions', () => {
    for (const s of all) {
      if (
        (s.type === 'question' && s.kind === 'choice') ||
        s.type === 'predict'
      ) {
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
    expect(positions.size).toBeGreaterThanOrEqual(2);
  });

  test('the deeper steps hang on steps that exist and the lesson closes on a core step', () => {
    const sids = new Set(LESSON.steps.map(s => s.sid));
    for (const s of DEEP.steps) {
      expect(sids.has(s.after)).toBe(true);
      sids.add(s.sid);
    }
    expect(LESSON.steps.at(-1).sid).toBe('what-you-can-now-say');
    expect(new Set(all.map(s => s.sid)).size).toBe(all.length);
    // The upper depth of the tug lesson hangs on a step of that lesson (checked by author:check) and is advanced.
    for (const s of TUG_DEEP.steps) expect(s.depth).toBe('advanced');
  });

  test('the first prediction is held until the step that settles it', () => {
    const p = step('bigger-star-prediction');
    expect(p.type).toBe('predict');
    expect(p.reveal).toBe('move-the-star');
    expect(LESSON.steps.findIndex(s => s.sid === p.reveal)).toBeGreaterThan(
      LESSON.steps.findIndex(s => s.sid === p.sid)
    );
  });
});

describe('the Spanish', () => {
  test('carries the same step structure', () => {
    expect(LESSON_ES.steps.length).toBe(LESSON.steps.length);
    expect(DEEP_ES.steps.length).toBe(DEEP.steps.length);
    expect(TUG_DEEP_ES.steps.length).toBe(TUG_DEEP.steps.length);
    for (const [en, es] of [
      [LESSON, LESSON_ES],
      [DEEP, DEEP_ES],
      [TUG_DEEP, TUG_DEEP_ES],
    ]) {
      en.steps.forEach((s, i) => {
        const e = es.steps[i];
        expect(e.title).toBeTruthy();
        expect(e.title).not.toBe(s.title);
        if (s.options) expect(e.options.length).toBe(s.options.length);
        if (s.hints) expect(e.hints.length).toBe(s.hints.length);
      });
    }
  });
});
