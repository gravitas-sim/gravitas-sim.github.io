// =============================================================================
// Planning a Transit Campaign: the student marks the transit nights and tabulates the weather draws
// -----------------------------------------------------------------------------
// The panel marks each night's window and which nights the weather took; it does not mark the planet's transits
// (checked below: no readout row names a transit), so the lesson has the student place them from the ephemeris and
// list the nights. The ten weather draws the table is checked against come from the panel's own field
// (js/strategyField.js), read in a child process because Jest's VM loses a module several imports link at once.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import {
  PLANNING_A_TRANSIT_CAMPAIGN as LESSON,
  PLANNING_A_TRANSIT_CAMPAIGN_ES as LESSON_ES,
  PLANNING_A_TRANSIT_CAMPAIGN_DEEPER as DEEP,
  PLANNING_A_TRANSIT_CAMPAIGN_DEEPER_ES as DEEP_ES,
  listedNights,
} from '../js/data/investigations/campaign-sequence.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = `
const S = await import(${JSON.stringify(ROOT)} + '/js/strategyField.js');
const base = { site: 0, target: 0, nights: 10, perNight: 3, spacing: 1.5, exposure: 300, overhead: 60, pClear: 0.6, persistence: 0.5, seed: 3, period: 0.8, snr: 5, run: 0 };
const view = o => S.planView({ ...base, ...o });
const clearOf = (o, nights) => { const r = view(o).rows; return nights.filter(k => r[k - 1].status === 'observed').length; };
const first = view({});
const out = {
  windows: first.rows.map(r => [r.opensH, r.closesH]),
  draws: (p) => [0,1,2,3,4,5,6,7,8,9].map(s => clearOf({ seed: s, persistence: p }, [1, 3, 5, 7, 9])),
};
out.at05 = out.draws(0.5);
out.at09 = out.draws(0.9);
delete out.draws;
// The even nights: a transit at the first transit's hour plus 24 hours is not inside any window's span of 4.8 hours.
out.north = view({ target: 1 }).rows.map(r => r.opensH === null ? null : r.closesH - r.opensH);
console.log(JSON.stringify(out));
`;
const F = JSON.parse(
  execFileSync(process.execPath, ['--input-type=module', '-e', SCRIPT], {
    encoding: 'utf8',
    timeout: 240000,
    maxBuffer: 1 << 26,
  })
);

const all = [...LESSON.steps, ...DEEP.steps];
const step = sid => all.find(s => s.sid === sid);
const near = (x, y, tol) => Math.abs(x - y) <= tol;

describe('the nights the student marks', () => {
  test('a transit every 2 days from 1.0 h after midnight, 2.4 h each side, fits the window on nights 1, 3, 5, 7 and 9 only', () => {
    const period = 48;
    const fits = n => {
      const [opens, closes] = F.windows[n - 1];
      // Transit centers, in hours from this night's local midnight: 1.0 + 48 k - 24 (n - 1), for any whole k.
      for (let k = -1; k <= 6; k++) {
        const c = 1.0 + period * k - 24 * (n - 1);
        if (c - 2.4 >= opens && c + 2.4 <= closes) return true;
      }
      return false;
    };
    const nights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(fits);
    expect(nights).toEqual([1, 3, 5, 7, 9]);
  });

  test('the typed list is read as night numbers: commas, spaces and repeats do not matter, and the count is of different nights', () => {
    expect(listedNights('1, 3, 5, 7, 9')).toEqual([1, 3, 5, 7, 9]);
    expect(listedNights('9 7 5 3 1 1')).toEqual([1, 3, 5, 7, 9]);
    expect(listedNights('night 3 and 5; 11')).toEqual([3, 5]);
    expect(listedNights('')).toEqual([]);
    const count = LESSON.steps.find(s => s.sid === 'mark-the-transit-nights')
      .fields[1];
    expect(count.compute({ nights_text: '1,3,5,7,9' })).toBe(5);
    expect(count.compute({ nights_text: '' })).toBe(0);
  });

  test('the right list passes; a night with no transit and a missing night each fail with their own message', () => {
    const v = step('mark-the-transit-nights').validate;
    expect(v({ nights_text: '1, 3, 5, 7, 9' }).level).toBe('ok');
    expect(v({ nights_text: '1 2 3 5 7 9' }).level).toBe('error');
    expect(v({ nights_text: '1 3 5 7' }).level).toBe('error');
    expect(v({ nights_text: '1 2 3 5 7 9' }).message).toMatch(/no transit/);
    expect(v({ nights_text: '1 3 5 7' }).message).toMatch(/missing/);
    expect(v({ nights_text: '' })).toBeNull();
    // The message never says which night: it supports another attempt without handing the answer over.
    expect(v({ nights_text: '1 2 3 5 7 9' }).message).not.toMatch(/night 2\b/);
  });

  test('no readout row of the panel marks a transit: the lesson says so and the student places them', () => {
    expect(LESSON.steps[0].body).toMatch(/does not mark/);
    expect(
      LESSON.steps.find(s => s.sid === 'mark-the-transit-nights').body
    ).toMatch(/Work out when the transit falls/);
  });
});

describe('the weather draws the student tabulates', () => {
  test('the counts of clear nights among the five, draws 0 to 9 at the panel’s settings, are the table the step checks (mean 3.1)', () => {
    expect(F.at05).toEqual([3, 3, 2, 2, 4, 4, 2, 2, 4, 5]);
    const mean = F.at05.reduce((a, b) => a + b, 0) / 10;
    expect(near(mean, 3.1, 1e-9)).toBe(true);
    const v = step('run-the-weather-draws').validate;
    const table = Object.fromEntries(F.at05.map((c, i) => [`d${i}`, c]));
    expect(v(table).level).toBe('ok');
  });

  test('a wrong count names the draw to check again and not its value; a count above five is refused', () => {
    const v = step('run-the-weather-draws').validate;
    const table = Object.fromEntries(F.at05.map((c, i) => [`d${i}`, c]));
    const bad = v({ ...table, d4: 1 });
    expect(bad.level).toBe('error');
    expect(bad.message).toMatch(/draw 4/);
    expect(bad.message).not.toMatch(/count of|should be|is 4/);
    expect(v({ ...table, d1: 6 }).level).toBe('error');
    expect(v({ ...table, d1: 2.5 }).level).toBe('error');
    expect(v({ ...table, d9: NaN })).toBeNull();
  });

  test('the mean of ten draws is near the expected 3.0 and not equal to it', () => {
    const mean = F.at05.reduce((a, b) => a + b, 0) / 10;
    expect(mean).not.toBe(3);
    expect(near(mean, 5 * 0.6, 0.2)).toBe(true);
    const s = step('the-expected-count');
    expect(s.answer).toBe(3);
  });

  test('at a persistence of 0.9 the ten counts run from 0 to 5 with a mean of 2.9; at 0.5 they run from 2 to 5', () => {
    expect(F.at09).toEqual([3, 0, 4, 2, 5, 5, 0, 1, 5, 4]);
    expect(Math.min(...F.at09)).toBe(0);
    expect(Math.max(...F.at09)).toBe(5);
    expect(near(F.at09.reduce((a, b) => a + b, 0) / 10, 2.9, 1e-9)).toBe(true);
    expect(Math.min(...F.at05)).toBe(2);
    // The spread widens while the mean stays.
    const sd = a => {
      const m = a.reduce((x, y) => x + y, 0) / a.length;
      return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length);
    };
    expect(sd(F.at09)).toBeGreaterThan(sd(F.at05));
    const v = step('clumped-weather').validate;
    expect(v({ low: 0, high: 5, mean: 2.9 }).level).toBe('ok');
    expect(v({ low: 2, high: 5, mean: 3.1 }).level).toBe('error');
  });

  test('the step that asks for persistence 0.9 does not open at it, and a lesson with a table has the time band it states', () => {
    const s = step('clumped-weather');
    expect(s.tool.values.persistence).toBe(0.9);
    expect(s.tool.start.persistence).toBe(0.5);
    expect(LESSON.duration).toBe('10-14 min');
    expect(LESSON.canvas).toBe('quiet');
    expect(LESSON.steps.every(x => x.stage === undefined)).toBe(true);
  });
});

describe('the lesson’s structure, its retired steps and its Spanish', () => {
  test('the two retired steps name their successors, in both languages, and the new ids are in the lesson', () => {
    const sids = all.map(s => s.sid);
    for (const [old, to] of [
      ['which-nights', 'mark-the-transit-nights'],
      ['what-the-weather-left', 'run-the-weather-draws'],
    ]) {
      expect(LESSON.retired[old].to).toBe(to);
      expect(sids).toContain(to);
      expect(sids).not.toContain(old);
      expect(LESSON.retired[old].was.en.length).toBeGreaterThan(20);
      expect(LESSON.retired[old].was.es.length).toBeGreaterThan(20);
    }
  });

  test('the Spanish has the same structure as the English, step for step, with the decimal comma', () => {
    expect(LESSON_ES.steps).toHaveLength(LESSON.steps.length);
    expect(DEEP_ES.steps).toHaveLength(DEEP.steps.length);
    for (const [en, es] of [
      [LESSON.steps, LESSON_ES.steps],
      [DEEP.steps, DEEP_ES.steps],
    ])
      en.forEach((s, i) => {
        if (s.options) expect(es[i].options).toHaveLength(s.options.length);
        if (s.fields) expect(es[i].fields).toHaveLength(s.fields.length);
        if (s.hints) expect(es[i].hints).toHaveLength(s.hints.length);
        if (s.misconceptions)
          expect(es[i].misconceptions).toHaveLength(s.misconceptions.length);
      });
    expect(LESSON_ES.steps[1].body).toMatch(/1,0 hora/);
    expect(LESSON_ES.steps[1].body).toMatch(/0,8 días/);
  });

  test('a deeper step hangs on a step of this lesson, and no step states the held numbers before the step that measures them', () => {
    const core = LESSON.steps.map(s => s.sid);
    const sids = new Set(all.map(s => s.sid));
    for (const d of DEEP.steps) {
      expect(sids.has(d.after)).toBe(true);
      expect(
        core.includes(d.after) || DEEP.steps.some(x => x.sid === d.after)
      ).toBe(true);
    }
    // The ephemeris inputs are stated; the answers (five nights, the counts) are not in any body before their step.
    const before = LESSON.steps
      .slice(0, 2)
      .map(s => s.body)
      .join(' ');
    expect(before).not.toMatch(
      /nights 1, 3, 5, 7 and 9|every second night|five nights|Five nights/
    );
    expect(before).not.toMatch(/8\.8 hours|8\.81/);
  });
});
