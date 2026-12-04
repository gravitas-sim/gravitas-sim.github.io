import { describe, test, expect, beforeAll } from '@jest/globals';
import { readFileSync } from 'node:fs';
import TURNING from '../js/data/investigations/the-turning-sky.js';
import SEASONS from '../js/data/investigations/the-sun-through-the-year.js';
import PHASES from '../js/data/investigations/phases-and-eclipses.js';
import WANDER from '../js/data/investigations/wanderers-on-the-sky.js';
import PLAN from '../js/data/investigations/plan-a-night.js';
import { DEEPER } from '../js/investigations/depthAll.js';
import { SEQUENCES } from '../js/data/investigations/sequences.js';
import { gradeAnswer, checkAnswer } from '../js/answerCheck.js';
import { SKY_MODELS, SKY_DEPTH_VALUES } from '../tools/authoring/skyModels.mjs';
import {
  SKY_WIDGETS,
  turningFacts,
  seasonFacts,
  phaseFacts,
  eclipseList,
  wandererFacts,
  planFacts,
  setSkyStars,
  skyReady,
  REF_JD,
  stamp,
} from '../js/skyWidgets.js';
import { EN_SKY } from '../js/i18n/en.sky.js';
import { ES_SKY } from '../js/i18n/es.sky.js';
import {
  riseTransitSet,
  apparentSun,
  ttFromUt,
} from '../js/kernels/sky/index.js';
import { WIDGET_IDS } from '../js/composer/widgetIds.js';
import { numberText } from '../js/investigations/figures.js';

// =============================================================================
// The sky investigations (Roadmap II, Prompt 89), graded headlessly
// -----------------------------------------------------------------------------
// Every numeric answer is recomputed from the Sky Lab kernel (the table in
// tools/authoring/skyModels.mjs) and the lesson's own checker is run on it: the
// kernel's value is accepted and one past the tolerance is not. The instruments
// are checked against the kernel and against published events (the eclipses of
// 2025, Mars's 2025 opposition, Venus's greatest elongation).
// =============================================================================

const LESSONS = {
  'the-turning-sky': TURNING,
  'the-sun-through-the-year': SEASONS,
  'phases-and-eclipses': PHASES,
  'wanderers-on-the-sky': WANDER,
  'plan-a-night': PLAN,
};
const stepOf = (id, sid) =>
  [...LESSONS[id].steps, ...(DEEPER[id] || [])].find(s => s.sid === sid);

beforeAll(async () => {
  await skyReady.catch(() => {});
  setSkyStars(JSON.parse(readFileSync('sky/bright-stars.json', 'utf8')));
});

describe('the numeric answers are the kernel’s', () => {
  for (const [key, model] of Object.entries({
    ...SKY_MODELS,
    ...SKY_DEPTH_VALUES,
  })) {
    const [id, sid] = key.split('/');
    test(`${key}: the kernel value is accepted, and one past the tolerance is not`, () => {
      const s = stepOf(id, sid);
      const v = model.value();
      expect(Math.abs(v - s.answer)).toBeLessThanOrEqual(s.tolerance);
      expect(gradeAnswer(s, `${v} ${s.unit}`).correct).toBe(true);
      expect(checkAnswer(s, v + 2 * s.tolerance)).toBe(false);
    });
  }
});

describe('the measurement steps accept what the instrument shows', () => {
  const ok = (id, sid, values) => stepOf(id, sid).validate(values).level;
  test('shift on two stars: any rising star at any latitude is accepted, the checker reads the readings the instrument gives', () => {
    const rise = (lat, nights, star) =>
      turningFacts({ lat, nights, star }).riseMinAfterNoon;
    const pair = (lat, star) => [rise(lat, 0, star), rise(lat, 30, star)];
    const readings = (a, b) => ({
      r0: a[0],
      r30: a[1],
      r0b: b[0],
      r30b: b[1],
    });
    // Every star that rises at the latitude, at every latitude the slider reaches, gives the same shift.
    for (const lat of [-40, 0, 20, 40, 60]) {
      const shifts = [];
      for (let star = 0; star < 8; star++) {
        const [r0, r30] = pair(lat, star);
        if (r0 === null || r30 === null) continue;
        const per = r0 >= r30 ? (r0 - r30) / 30 : (r0 - r30 + 1440) / 31;
        shifts.push(per);
        expect(per).toBeCloseTo(3.93, 1);
      }
      expect(shifts.length).toBeGreaterThan(2);
    }
    // Two different choices are accepted, including a star that rises just after noon on night 0 (Capella at 40°).
    expect(
      ok(
        'the-turning-sky',
        'shift-on-two-stars',
        readings(pair(40, 1), pair(60, 6))
      )
    ).toBe('ok');
    expect(
      ok(
        'the-turning-sky',
        'shift-on-two-stars',
        readings(pair(40, 3), pair(0, 0))
      )
    ).toBe('ok');
    // The second night's reading read as the first is the wrong way round.
    const [a0, a30] = pair(40, 1);
    expect(
      ok(
        'the-turning-sky',
        'shift-on-two-stars',
        readings([a30, a0], pair(0, 0))
      )
    ).toBe('error');
    expect(
      ok(
        'the-turning-sky',
        'shift-on-two-stars',
        readings([a0, a30 + 50], pair(0, 0))
      )
    ).toBe('error');
  });
  test('shift on two stars: a circumpolar star gives no rising time to take, and the status row says why', () => {
    const rows = star =>
      SKY_WIDGETS.find(w => w.id === 'sky-turning').readout({
        lat: 60,
        nights: 0,
        star,
      });
    const vega = rows(2);
    const arcturus = rows(1);
    const row = (r, id) => r.find(x => x.id === id);
    // The row a reading is taken from has no number for Vega at 60°, so the take is refused with the engine's own message.
    expect(numberText(row(vega, 'rise'))).toBeNull();
    expect(numberText(row(arcturus, 'rise'))).toMatch(/^\d+\.\d$/);
    const status = r => r.find(x => x.label === EN_SKY['skyW.row.status']);
    expect(status(vega).value).toBe(EN_SKY['skyW.status.circumpolar']);
    expect(status(arcturus).value).toBe(EN_SKY['skyW.status.normal']);
  });
  test('shift on two stars: the same choice twice, or a pair taken at two stars or latitudes, is told', () => {
    const [r0, r30] = [738.5, 620.6];
    const got = (a, b, c, d) => ({
      r0: { s: a },
      r30: { s: b },
      r0b: { s: c },
      r30b: { s: d },
    });
    const s1 = { lat: 40, star: 1, nights: 0 };
    const s1b = { lat: 40, star: 1, nights: 30 };
    const v = { r0, r30, r0b: r0, r30b: r30 };
    const check = g =>
      stepOf('the-turning-sky', 'shift-on-two-stars').validate(v, null, g);
    expect(check(got(s1, s1b, s1, s1b)).level).toBe('warn');
    expect(
      check(got(s1, s1b, { ...s1, star: 0 }, { ...s1b, star: 0 })).level
    ).toBe('ok');
    expect(check(got(s1, { ...s1b, lat: 20 }, s1, s1b)).level).toBe('warn');
  });
  test('against the year: the shift measured agrees within the rounding, a rounded one is told', () => {
    const step = stepOf('the-turning-sky', 'shift-against-the-year');
    const year = 1440 / 366.2422;
    const r0 = turningFacts({ lat: 40, nights: 0, star: 1 }).riseMinAfterNoon;
    const r30 = turningFacts({ lat: 40, nights: 30, star: 1 }).riseMinAfterNoon;
    const mine = (Math.round(r0 * 10) / 10 - Math.round(r30 * 10) / 10) / 30;
    expect(step.validate({ mine, year }).level).toBe('ok');
    expect(step.validate({ mine: 3.9, year }).level).toBe('warn');
    expect(step.validate({ mine, year: 4.0 }).level).toBe('error');
  });
  test('sort the stars: two always up at 60°, six rising and setting, none never up; the line is 90° minus the latitude', () => {
    const status = star => turningFacts({ lat: 60, nights: 0, star }).status;
    const kinds = Array.from({ length: 8 }, (_, i) => status(i));
    expect(kinds.filter(k => k === 'circumpolar')).toHaveLength(2);
    expect(kinds.filter(k => k === 'normal')).toHaveLength(6);
    expect(kinds.filter(k => k === 'neverRises')).toHaveLength(0);
    const step = stepOf('the-turning-sky', 'sort-the-stars');
    const v = { always: 2, both: 6, never: 0 };
    expect(step.validate({ ...v, edge: 30 }).level).toBe('ok');
    expect(step.validate({ ...v, edge: 25 }).level).toBe('warn');
    expect(step.validate({ ...v, edge: 60 }).level).toBe('error');
    expect(step.validate({ always: 3, both: 5, never: 0 }).level).toBe('error');
  });
  test('sidereal clock', () => {
    const a = turningFacts({ lat: 40, nights: 0, star: 0 }).lstMidnightH;
    const b = turningFacts({ lat: 40, nights: 30, star: 0 }).lstMidnightH;
    expect(ok('the-turning-sky', 'sidereal-clock', { lst0: a, lst30: b })).toBe(
      'ok'
    );
  });
  test('highest and lowest noon: a date near a solstice is accepted, an equinox date is refused', () => {
    const alt = day => seasonFacts({ lat: 40, day, tilt: 23.44 }).noonAltDeg;
    const check = (hiDay, loDay, captured = true) =>
      stepOf('the-sun-through-the-year', 'highest-and-lowest-noon').validate(
        { hi: alt(hiDay), lo: alt(loDay) },
        null,
        captured
          ? {
              hi: { s: { lat: 40, day: hiDay, tilt: 23.44 } },
              lo: { s: { lat: 40, day: loDay, tilt: 23.44 } },
            }
          : {}
      ).level;
    // The solstices and a few days either side: the altitude is within the half degree.
    expect(check(171, 354)).toBe('ok');
    expect(check(165, 348)).toBe('ok');
    expect(check(177, 360)).toBe('ok');
    expect(check(171, 0)).toBe('ok');
    expect(check(171, 354, false)).toBe('ok');
    // Every date the check accepts keeps the altitude within half a degree of the extreme.
    for (let d = 159; d <= 183; d++)
      expect(alt(171) - alt(d)).toBeLessThan(0.55);
    for (const d of [343, 364, 0]) expect(alt(d) - alt(354)).toBeLessThan(0.55);
    // An equinox date, or a date one season off, is refused.
    expect(check(78, 354)).toBe('error');
    expect(check(171, 264)).toBe('error');
    expect(check(100, 354, false)).toBe('error');
    expect(check(354, 171)).toBe('error');
  });
  test('set the tilt: any tilt but the real one fits 90 minus the gap between 40 and the tilt, with latitude and date held', () => {
    const step = stepOf('the-sun-through-the-year', 'set-the-tilt');
    const at = tilt => ({
      alt: seasonFacts({ lat: 40, day: 171, tilt }).noonAltDeg,
      len: seasonFacts({ lat: 40, day: 171, tilt }).dayLengthH,
    });
    for (const tilt of [0, 10, 30, 45]) {
      expect(at(tilt).alt).toBeCloseTo(90 - Math.abs(40 - tilt), 0);
      const s = { lat: 40, day: 171, tilt };
      expect(
        step.validate({ tilt, ...at(tilt) }, null, {
          alt: { s },
          len: { s },
        }).level
      ).toBe(tilt === 23.44 ? 'warn' : 'ok');
    }
    expect(step.validate({ tilt: 23.44, ...at(23.44) }).level).toBe('warn');
    // Another day or latitude, or a tilt typed that is not the slider's, is told.
    const s = { lat: 40, day: 171, tilt: 10 };
    expect(
      step.validate({ tilt: 10, ...at(10) }, null, {
        alt: { s: { ...s, day: 100 } },
        len: { s },
      }).level
    ).toBe('warn');
    expect(
      step.validate({ tilt: 20, ...at(10) }, null, { alt: { s } }).level
    ).toBe('warn');
  });
  test('distance alone: with no tilt a January and a July date differ by distance only', () => {
    const step = stepOf('the-sun-through-the-year', 'distance-alone');
    const sun = day => seasonFacts({ lat: 40, day, tilt: 0 }).insolationWm2;
    const cap = (a, b) => ({
      jan: { s: { lat: 40, day: a, tilt: 0 } },
      jul: { s: { lat: 40, day: b, tilt: 0 } },
    });
    for (const [a, b] of [
      [2, 184],
      [0, 181],
      [30, 211],
      [15, 195],
    ]) {
      expect(
        step.validate({ jan: sun(a), jul: sun(b) }, null, cap(a, b)).level
      ).toBe('ok');
      expect(sun(a) / sun(b)).toBeGreaterThan(1.04);
      expect(sun(a) / sun(b)).toBeLessThan(1.08);
    }
    // With the real tilt the two dates differ by the tilt's change in the sunlight as well.
    const tilted = day =>
      seasonFacts({ lat: 40, day, tilt: 23.44 }).insolationWm2;
    expect(
      step.validate({ jan: tilted(2), jul: tilted(184) }, null, {
        jan: { s: { lat: 40, day: 2, tilt: 23.44 } },
        jul: { s: { lat: 40, day: 184, tilt: 23.44 } },
      }).level
    ).toBe('warn');
    expect(step.validate({ jan: tilted(2), jul: tilted(184) }).level).toBe(
      'error'
    );
    // Both dates in the same month, with no tilt, are too close to show the distance.
    expect(step.validate({ jan: sun(2), jul: sun(20) }).level).toBe('error');
  });
  test('three day lengths', () => {
    const len = lat => seasonFacts({ lat, day: 171, tilt: 23.44 }).dayLengthH;
    expect(
      ok('the-sun-through-the-year', 'three-day-lengths', {
        h0: len(0),
        h40: len(40),
        h65: len(65),
      })
    ).toBe('ok');
  });
  test('the instrument’s day length is the kernel’s rise-to-set within 3 minutes', () => {
    for (const [lat, day] of [
      [40, 171],
      [40, 354],
      [0, 78],
      [60, 100],
    ]) {
      const f = seasonFacts({ lat, day, tilt: 23.44 });
      const r = riseTransitSet({ type: 'sun' }, REF_JD + day, {
        latDeg: lat,
        lonDeg: 0,
      });
      expect(Math.abs(f.dayLengthH - (r.setJd - r.riseJd) * 24)).toBeLessThan(
        0.05
      );
    }
    const kernelDec = apparentSun(ttFromUt(REF_JD + 171.5)).decDeg;
    expect(seasonFacts({ lat: 40, day: 171, tilt: 23.44 }).decDeg).toBeCloseTo(
      kernelDec,
      1
    );
  });
  test('four phases: the lit fraction follows (1 - cos E)/2', () => {
    const lit = [3.7, 7.4, 11.1, 14.8].map(day => phaseFacts({ day }));
    expect(
      ok('phases-and-eclipses', 'four-phases', {
        l1: lit[0].illuminated,
        l2: lit[1].illuminated,
        l3: lit[2].illuminated,
        l4: lit[3].illuminated,
      })
    ).toBe('ok');
    for (const f of lit) {
      const E = (f.elongationDeg * Math.PI) / 180;
      expect(f.illuminated).toBeCloseTo((1 - Math.cos(E)) / 2, 2);
    }
  });
  test('Mars: retrograde from day 68 to 146, direct on 147; Jupiter 9 to 126', () => {
    const rate = (planet, day) => wandererFacts({ planet, day }).retrograde;
    expect([67, 68, 146, 147].map(d => rate(2, d))).toEqual([
      false,
      true,
      true,
      false,
    ]);
    expect([8, 9, 126, 127].map(d => rate(3, d))).toEqual([
      false,
      true,
      true,
      false,
    ]);
    expect(
      ok('wanderers-on-the-sky', 'retrograde-window', { start: 68, end: 147 })
    ).toBe('ok');
    expect(
      ok('wanderers-on-the-sky', 'jupiter-loop', { jstart: 9, jend: 127 })
    ).toBe('ok');
  });
  test('Venus peaks at 47.2 degrees on day 101', () => {
    let best = [0, 0];
    for (let d = 60; d <= 140; d += 0.5) {
      const e = wandererFacts({ planet: 1, day: d }).elongationDeg;
      if (e > best[1]) best = [d, e];
    }
    expect(best[1]).toBeCloseTo(47.2, 0);
    expect(
      ok('wanderers-on-the-sky', 'venus-elongation', {
        vmax: best[1],
        vday: Math.round(best[0]),
      })
    ).toBe('ok');
  });
  test('dark hours and the Moon', () => {
    const dark = day =>
      planFacts({ lat: 30, day, airmassMax: 2, moonSep: 30 }).darkHours;
    expect(
      ok('plan-a-night', 'dark-hours', { jan: dark(28), jun: dark(171) })
    ).toBe('ok');
    const reg = day =>
      planFacts({ lat: 30, day, airmassMax: 2, moonSep: 30 }).targets.find(
        t => t.name === 'Regulus'
      ).usableHours;
    expect(
      ok('plan-a-night', 'what-the-moon-costs', {
        newm: reg(28),
        fullm: reg(43),
      })
    ).toBe('ok');
  });
});

describe('the instruments', () => {
  test('the known eclipses of 2025 and 2026 are the ones flagged', () => {
    const flagged = m =>
      eclipseList({ month: m })
        .events.filter(e => e.possible)
        .map(e => stamp(e.jd).slice(0, 10));
    expect(flagged(0)).toEqual(['2025-03-14', '2025-03-29']);
    expect(flagged(6)).toEqual(['2025-09-07', '2025-09-21']);
    expect(flagged(12)).toEqual(['2026-02-17', '2026-03-03']);
  });
  test('Mars is at opposition near 2025-01-16 and moves west at about 0.4 degrees a day', () => {
    const f = wandererFacts({ planet: 2, day: 107 });
    expect(stamp(f.jd).slice(0, 10)).toBe('2025-01-16');
    expect(f.elongationDeg).toBeGreaterThan(175);
    expect(f.rateDegPerDay).toBeLessThan(-0.39);
  });
  test('every instrument has a title, controls with defaults inside their range, and a readout', () => {
    expect(SKY_WIDGETS.map(w => w.id)).toEqual([
      'sky-turning',
      'sky-seasons',
      'sky-phases',
      'sky-eclipses',
      'sky-wanderers',
      'sky-plan',
    ]);
    for (const w of SKY_WIDGETS) {
      expect(WIDGET_IDS).toContain(w.id);
      const v = {};
      for (const c of w.controls) {
        expect(c.value).toBeGreaterThanOrEqual(c.min);
        expect(c.value).toBeLessThanOrEqual(c.max);
        v[c.id] = c.value;
      }
      const rows = w.readout(v);
      expect(rows.length).toBeGreaterThan(3);
      for (const r of rows)
        expect(String(r.value)).not.toMatch(/undefined|NaN/);
    }
  });
  test('English and Spanish catalogs have the same ids and every placeholder', () => {
    expect(Object.keys(ES_SKY).sort()).toEqual(Object.keys(EN_SKY).sort());
    for (const k of Object.keys(EN_SKY)) {
      const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
      expect(ph(ES_SKY[k])).toBe(ph(EN_SKY[k]));
    }
  });
});

describe('the sky sequence', () => {
  test('is the first sequence and lists the five lessons in order', () => {
    expect(SEQUENCES[0].id).toBe('the-sky');
    expect(SEQUENCES[0].lessons.map(l => l.id)).toEqual(Object.keys(LESSONS));
  });
});
