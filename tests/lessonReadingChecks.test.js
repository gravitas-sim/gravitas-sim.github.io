// Reading checks and held answers in five lessons: the wrong-orbit and wrong-moon
// readings are caught, identical temperatures print no NaN, the instructor key
// lists the answer for each pair of cutoffs, and no checklist states the outcome
// of the prediction after it.
import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { answerKeyFor } from '../js/answerKey.js';

const lesson = id => INVESTIGATIONS.find(i => i.id === id);
const step = (id, sid) => lesson(id).steps.find(s => s.sid === sid);
const cap = (k, s) => ({ k: 'c', r: 'x', x: '1', l: 'x', s });

describe('reading checks', () => {
  test('two wobbles taken at different orbit sizes are refused', () => {
    const s = step('radial-velocity', 'read-the-two-wobbles');
    const v = { light: 0.001, heavy: 0.002 };
    expect(
      s.validate(v, {}, { light: cap(1, { a: 0.05 }), heavy: cap(1, { a: 1 }) })
        .level
    ).toBe('warn');
    expect(
      s.validate(
        v,
        {},
        { light: cap(1, { a: 0.05 }), heavy: cap(1, { a: 0.05 }) }
      ).level
    ).toBe('ok');
  });

  test('how-sure-is-the-sum names a reading taken on the wrong moon', () => {
    const s = step('moons-of-the-giants', 'how-sure-is-the-sum');
    const v = {
      q1: 1.7682,
      e1: 0.0001,
      q2: 3.548,
      e2: 0.00025,
      q3: 7.1413,
      e3: 0.00047,
    };
    const moons = { q1: 1, e1: 1, q2: 2, e2: 2, q3: 3, e3: 3 };
    const how = bad =>
      Object.fromEntries(
        Object.entries(moons).map(([id, m]) => [
          id,
          cap(1, { moon: id === bad ? m + 1 : m, cadence: 1 }),
        ])
      );
    expect(s.validate(v, {}, how(null)).level).toBe('ok');
    for (const id of Object.keys(moons))
      expect(
        s.validate({ ...v, [id]: v[id] * 50 }, {}, how(id)).message
      ).toMatch(/another moon/);
  });

  test('two binaries that share a wrong chirp mass are refused', () => {
    const s = step('listening-to-spacetime', 'compare-two-different-binaries');
    const taken = (a, b) => ({
      mc_a: cap(1, { m1: 36, m2: 29 }),
      mc_b: cap(1, { m1: 50, m2: 21.6 }),
      ...(a && { mc_a: a }),
      ...(b && { mc_b: b }),
    });
    const got = taken();
    expect(s.validate({ mc_a: 28.1, mc_b: 28.12 }, {}, got).level).toBe('ok');
    const off = s.validate({ mc_a: 14, mc_b: 14.02 }, {}, got);
    expect(off.level).toBe('warn');
    expect(off.message).toMatch(/28\.1/);
    expect(s.validate({ mc_a: 28.1, mc_b: 28.3 }, {}, got).level).toBe('ok');
  });

  test('identical temperatures are said to match, not NaN', () => {
    const s = step('lives-of-stars', 'compare-two-moments');
    const v = {
      ageA: 1,
      ageB: 5,
      lumA: 1,
      lumB: 1.44,
      radA: 1,
      radB: 1.2,
      teffA: 5772,
      teffB: 5772,
    };
    const r = s.validate(v, {}, {});
    expect(r.message).not.toMatch(/NaN/);
    expect(r.message).toMatch(/exactly the same/);
  });

  test('the key shows the count and bin for each pair of cutoffs', () => {
    const key = answerKeyFor(lesson('extending-an-experiment'));
    const e = key.entries.find(x => x.sid === 'which-trial-moved');
    const hint = id => e.fields.find(f => f.id === id).hint;
    expect(hint('count')).toMatch(/2\|4: 2/);
    expect(hint('where')).toMatch(/4\|6: 0/);
  });

  test('held answers stay held in the checklists before them', () => {
    const a = step('missing-mass', 'what-the-speed-tells-you').checklist.join(
      ' '
    );
    expect(a).not.toMatch(/straight line/);
    const b = step('missing-mass', 'what-the-halo-is-holding').checklist.join(
      ' '
    );
    expect(b).not.toMatch(/star leave|see it stay/);
  });

  test('no step before a held prediction has the reader take the answer', () => {
    const halo = step('missing-mass', 'what-the-halo-is-holding');
    expect(halo.checklist.join(' ')).not.toMatch(/drag the halo slider to OFF/);
    expect(halo.body).not.toMatch(/take the halo away/);
    const speed = step('missing-mass', 'what-the-speed-tells-you');
    expect(speed.checklist.join(' ')).not.toMatch(/Switch to/);
  });

  test('the comb explanation is shown at the reveal', () => {
    const s = step('design-the-schedule', 'what-the-window-says');
    expect(s.compare).toMatch(/same orbital phase/);
  });
});
