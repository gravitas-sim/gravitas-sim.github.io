// =============================================================================
// The observing closeout (Roadmap III, Prompt 216)
// -----------------------------------------------------------------------------
// The five connecting investigations of js/data/investigations/observing-sequence.js:
// every number their steps state recomputed from the instruments and kernels they
// point at (the exposure planner, the night and turning-sky panels, the
// calibration and strategy panels, the instrument library and the sky kernel),
// fed to the step's own validator; the Spanish held to the English step for step;
// and the sequence, depths and guides that order and teach them. No browser and
// no download: the star file is read from the repository.
// =============================================================================
import { describe, test, expect, beforeAll } from '@jest/globals';
import { readFileSync } from 'node:fs';
// The shared kernel modules first: Jest's VM loses a module several imports link at once.
import '../js/kernels/detector/pipeline.js';
import {
  exposureView,
  SETUPS,
  EXPOSURE_WIDGETS,
} from '../js/exposureWidgets.js';
import { calibrationView } from '../js/photcalWidgets.js';
import {
  skyReady,
  setSkyStars,
  planFacts,
  turningFacts,
} from '../js/skyWidgets.js';
import {
  precessRigorous,
  ttFromUt,
  julianDate,
} from '../js/kernels/sky/time.js';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { SEQUENCES } from '../js/data/investigations/sequences.js';
import OBSERVING, {
  SHADOWS,
  DEPTH,
  DEPTH_ES,
} from '../js/data/investigations/observing-sequence.js';
import { INSTRUCTOR } from '../js/data/investigations/observing-instructor.js';
import { LESSON_BANDS } from '../js/data/instructorTimeBands.js';
import { getInstrument } from '../js/instruments/index.js';

const IDS = [
  'which-instrument-for-which-question',
  'the-sky-background',
  'coordinates-and-time',
  'a-night-at-the-telescope',
  'from-photons-to-a-number',
];
const lesson = id => OBSERVING.find(l => l.id === id);
const step = (id, sid) =>
  [...lesson(id).steps, ...DEPTH[id].steps].find(s => s.sid === sid);
const near = (got, want, tol) =>
  expect(Math.abs(got - want)).toBeLessThanOrEqual(tol);
const ok = (id, sid, v) => expect(step(id, sid).validate(v).level).toBe('ok');
const bad = (id, sid, v) =>
  expect(step(id, sid).validate(v).level).toBe('error');
const secs = (v = {}) =>
  exposureView({ kind: 0, target: 20, ...v }).plan.seconds;
const share = (v, term) =>
  100 *
  exposureView({ kind: 0, ...v }).plan.budget.find(b => b.term === term).share;

beforeAll(async () => {
  await skyReady.catch(() => {});
  setSkyStars(JSON.parse(readFileSync('sky/bright-stars.json', 'utf8')));
});

describe('the five investigations', () => {
  test('are in the catalog once each, with a guide, a flow, expectations and a band', () => {
    expect(OBSERVING.map(l => l.id)).toEqual(IDS);
    for (const id of IDS) {
      expect(INVESTIGATIONS.filter(i => i.id === id)).toHaveLength(1);
      for (const k of ['content', 'flow', 'expectations', 'bands'])
        expect(INSTRUCTOR[k][id]).toBeTruthy();
      expect(LESSON_BANDS[id].core).toBeTruthy();
    }
  });

  test('every sid is unique, every flow block names a core step and every expectation a step of the lesson', () => {
    for (const l of OBSERVING) {
      const sids = l.steps.map(s => s.sid);
      expect(new Set(sids).size).toBe(sids.length);
      // An expectation may name a deeper step of the same lesson.
      const laid = [...sids, ...DEPTH[l.id].steps.map(s => s.sid)];
      for (const sid of Object.keys(INSTRUCTOR.expectations[l.id]))
        expect(laid).toContain(sid);
      expect(INSTRUCTOR.flow[l.id]).toHaveLength(4);
      for (const b of INSTRUCTOR.flow[l.id]) {
        expect(sids).toContain(b.from);
        expect(sids).toContain(b.to);
      }
    }
  });

  test('the Spanish has a step, a field and an option for each of the English, deeper steps too', () => {
    for (const l of OBSERVING) {
      const es = SHADOWS[l.id];
      expect(es.title).toBeTruthy();
      expect(es.objectives).toHaveLength(l.objectives.length);
      expect(es.steps).toHaveLength(l.steps.length);
      const pairs = [
        ...l.steps.map((s, i) => [s, es.steps[i]]),
        ...DEPTH[l.id].steps.map((s, i) => [s, DEPTH_ES[l.id].steps[i]]),
      ];
      expect(DEPTH_ES[l.id].steps).toHaveLength(DEPTH[l.id].steps.length);
      for (const [s, t] of pairs) {
        expect(t.title).toBeTruthy();
        if (s.fields) expect(t.fields).toHaveLength(s.fields.length);
        if (s.options) expect(t.options).toHaveLength(s.options.length);
        if (s.misconceptions)
          expect(t.misconceptions).toHaveLength(s.misconceptions.length);
        if (s.type === 'question') expect(t.prompt).toBeTruthy();
      }
    }
  });

  test('deeper steps are laid after a core step that exists and offer the depths the lesson says', () => {
    for (const l of OBSERVING) {
      expect(l.depths).toEqual(['core', 'quantitative']);
      const sids = new Set(l.steps.map(s => s.sid));
      const chain = [];
      for (const d of DEPTH[l.id].steps) {
        expect(d.depth).toBe('quantitative');
        expect(sids.has(d.after) || chain.includes(d.after)).toBe(true);
        chain.push(d.sid);
      }
    }
  });

  test('sit in the Observing and instruments sequence, after the sky, with their needs earlier', () => {
    const seq = SEQUENCES.find(s => s.id === 'observing-and-instruments');
    expect(seq.after).toEqual(['the-sky']);
    const ids = seq.lessons.map(l => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of IDS) expect(ids).toContain(id);
    // survey first, the closing investigation last
    expect(ids.at(-1)).toBe('from-photons-to-a-number');
    expect(ids.indexOf('what-a-telescope-resolves')).toBeLessThan(
      ids.indexOf('which-instrument-for-which-question')
    );
    seq.lessons.forEach((l, i) => {
      for (const n of l.needs || []) expect(ids.indexOf(n)).toBeLessThan(i);
    });
  });
});

describe('Which Instrument for Which Question?', () => {
  const ID = 'which-instrument-for-which-question';
  test('one star on three facilities: 12,070, 602 and 15.2 seconds', () => {
    const t = setup => secs({ setup, mag: 22, exposures: 1 });
    ok(ID, 'the-same-star-three-ways', { t035: t(0), t1m: t(1), trub: t(3) });
    bad(ID, 'the-same-star-three-ways', { t035: 600, t1m: 602, trub: 15 });
    near(t(0) / t(1), step(ID, 'how-much-longer').answer, 0.6);
  });
  test('the pixel scale and seeing of the 0.35 m telescope: 1.8 pixels across', () => {
    const { setup } = exposureView({
      setup: 0,
      mag: 22,
      target: 20,
      exposures: 1,
    });
    ok(ID, 'pixels-across-the-seeing', {
      pix: setup.pixelScale,
      see: setup.fwhm,
    });
    near(setup.fwhm / setup.pixelScale, 1.78, 0.02);
    const r = exposureView({ setup: 1 }).setup;
    near(r.fwhm / r.pixelScale, 2.31, 0.03);
    const u = exposureView({ setup: 3 }).setup;
    near(u.fwhm / u.pixelScale, 3.25, 0.03);
  });
  test('the fields, the collecting areas and the survey-speed product are the library’s', () => {
    const a = getInstrument('lco-0m35').instrument;
    const b = getInstrument('lco-1m0').instrument;
    near(
      (a.fieldWidth.v * a.fieldHeight.v) / (b.fieldWidth.v / 60) ** 2,
      11.7,
      0.1
    );
    const rubin = getInstrument('rubin').instrument;
    expect(rubin.fieldArea.v).toBe(9.6);
    const area = 33.183;
    const speed = (area * 9.6) / (0.7854 * (b.fieldWidth.v / 60) ** 2);
    near(speed, 2079, 60);
    // The survey speed from the student's own runs: the field over the exposure, Rubin against the 1.0 m telescope.
    const fromRuns =
      9.6 /
      secs({ setup: 3, mag: 22, exposures: 1 }) /
      ((b.fieldWidth.v / 60) ** 2 / secs({ setup: 1, mag: 22, exposures: 1 }));
    near(fromRuns, step(ID, 'survey-speed-from-your-runs').answer, 70);
    // one star against a field: 40 against 2000
    near(
      secs({ setup: 1, mag: 22, exposures: 1 }) /
        secs({ setup: 3, mag: 22, exposures: 1 }),
      39.6,
      0.5
    );
  });
  test('the choices have their answer and a named mistake for each wrong one', () => {
    for (const sid of [
      'what-the-time-leaves-out',
      'a-big-galaxy',
      'the-wrong-wavelength',
      'a-faint-star',
      'a-large-field',
      'a-wavelength-no-row-covers',
    ]) {
      const s = step(ID, sid);
      expect(s.options.length).toBe(4);
      expect(s.misconceptions.length).toBeGreaterThan(0);
    }
    expect(step(ID, 'a-big-galaxy').answer).toBe(1);
    expect(step(ID, 'the-wrong-wavelength').answer).toBe(2);
  });
  test('the three questions: the faint star, the field and the wavelength each have the library’s answer', () => {
    // A magnitude-25 star: Rubin plans it, the 1.0 m telescope cannot reach it in four hours.
    const R = exposureView({ setup: 3, mag: 25, exposures: 1, target: 20 });
    expect(R.plan.ok).toBe(true);
    near(R.plan.seconds, 2794, 5);
    const L = exposureView({ setup: 1, mag: 25, exposures: 1, target: 20 });
    expect(L.plan.status).toBe('not-reachable');
    expect(step(ID, 'a-faint-star').answer).toBe(1);
    expect(step(ID, 'a-large-field').answer).toBe(2);
    expect(step(ID, 'a-wavelength-no-row-covers').answer).toBe(3);
    // 3 mm is about 100 GHz, far above the 1.15 to 1.73 GHz receiver the library lists.
    const gbt = getInstrument('gbt').instrument;
    expect(gbt.frequencyRange.v[1]).toBeLessThan(2);
    // The deeper steps carry the decision they ask.
    for (const sid of ['survey-speed-from-your-runs', 'one-star-or-a-field'])
      expect(
        DEPTH[ID].steps.find(x => x.sid === sid).decides.length
      ).toBeGreaterThan(20);
  });
});

describe('The Sky Background', () => {
  const ID = 'the-sky-background';
  const R = { setup: 3, mag: 23, exposures: 2, target: 20 };
  test('the sky inside the aperture is magnitude 20.0, sixteen times the star', () => {
    const { setup } = exposureView(R);
    const m =
      setup.skyMag - 2.5 * Math.log10(Math.PI * (1.5 * setup.fwhm) ** 2);
    near(m, 20.01, 0.1);
    near(10 ** (0.4 * (23 - m)), step(ID, 'sky-against-the-star').answer, 0.8);
  });
  test('the aperture control runs below its opening value, and the shortest plan is at 0.75 times the seeing', () => {
    const at = aperture => secs({ ...R, aperture });
    const radii = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5];
    const totals = radii.map(at);
    const best = radii[totals.indexOf(Math.min(...totals))];
    expect(best).toBe(0.75);
    const control = EXPOSURE_WIDGETS[0].controls.find(c => c.id === 'aperture');
    expect([control.min, control.max, control.step]).toEqual([0.5, 2.5, 0.25]);
    // The decision step: the best radius passes; the opening one, a wider one and a near miss fail with a message.
    ok(ID, 'the-best-aperture', {
      opening: at(1.5),
      radius: 0.75,
      chosen: at(0.75),
    });
    for (const r of [1.5, 2.5, 1]) {
      const v = step(ID, 'the-best-aperture').validate({
        opening: at(1.5),
        radius: r,
        chosen: at(r),
      });
      expect(v.level).toBe('error');
      expect(v.message.length).toBeGreaterThan(40);
    }
  });
  test('the dark plan, 2 and 3 magnitudes of Moon, and the bright star', () => {
    const m2 = secs({ ...R, moon: 2 });
    ok(ID, 'two-magnitudes-brighter', { dark: secs(R), moon: m2 });
    near(m2 / secs(R), 5.55, 0.05);
    near(
      secs({ ...R, moon: 3 }) / secs(R),
      step(ID, 'three-magnitudes-brighter').answer,
      0.5
    );
    const L = { setup: 1, exposures: 1, target: 20 };
    ok(ID, 'the-moon-on-two-stars', {
      f0: secs({ ...L, mag: 20 }),
      f3: secs({ ...L, mag: 20, moon: 3 }),
      b0: secs({ ...L, mag: 17 }),
      b3: secs({ ...L, mag: 17, moon: 3 }),
    });
  });
  test('Rubin’s sky is 5.15 times brighter in i than in g', () => {
    const b = getInstrument('rubin');
    expect(b).toBeTruthy();
    near(
      10 ** (0.4 * (22.26 - 20.48)),
      step(ID, 'sky-in-g-and-i').answer,
      0.15
    );
  });
  test('the Moon is up for none of the dark on 2025-01-29 and all of it on 2025-01-13', () => {
    const at = day => planFacts({ lat: 30, day, airmassMax: 2, moonSep: 30 });
    near(at(12).darkHours, at(12).moonUpHours, 0.01);
    expect(at(28).moonUpHours).toBe(0);
    // The night the student chooses: 8 hours of dark without the Moon on 2025-01-29, under 6 on 2025-01-21, none on 2025-01-13.
    const free = day => at(day).darkHours - at(day).moonUpHours;
    expect(free(28)).toBeGreaterThan(8);
    expect(free(20)).toBeLessThan(8);
    expect(free(12)).toBeLessThan(0.01);
    expect(DEPTH[ID].steps.find(x => x.sid === 'choose-the-night').answer).toBe(
      2
    );
  });
});

describe('Coordinates and Time at Depth', () => {
  const ID = 'coordinates-and-time';
  const f = nights => turningFacts({ lat: 40, nights, star: 0 });
  test('a sidereal day is 235.9 seconds short; the panel gains 3.93 minutes a night', () => {
    expect(step(ID, 'the-short-day').type).toBe('read');
    expect(step(ID, 'the-short-day').body).toContain('235.9');
    ok(ID, 'earlier-each-night', {
      t0: f(0).transitMinAfterNoon,
      t30: f(30).transitMinAfterNoon,
    });
    near(
      (f(0).transitMinAfterNoon - f(30).transitMinAfterNoon) / 30,
      3.93,
      0.02
    );
  });
  test('the student’s own crossing is checked against the two readings, and the panel’s row is refused', () => {
    const t = f(0);
    const lst = t.lstMidnightH;
    const ra = t.star.raDeg / 15;
    const mine = 720 - (60 * (lst - ra)) / 1.0027379;
    ok(ID, 'compute-the-crossing', { lst, ra, cross: mine });
    ok(ID, 'compute-the-crossing', { lst, ra, cross: mine + 0.4 });
    // the panel's own row is a minute later: it is refused, with a message that does not hand over the value
    const refused = step(ID, 'compute-the-crossing').validate({
      lst,
      ra,
      cross: t.transitMinAfterNoon,
    });
    expect(refused.level).toBe('error');
    expect(refused.message).not.toMatch(/\d{3}\.\d/);
    bad(ID, 'compute-the-crossing', { lst, ra, cross: mine + 20 });
    // a star the student chooses: Aldebaran, night 30
    const o = turningFacts({ lat: 40, nights: 30, star: 3 });
    if (o.ready) {
      const r = o.star.raDeg / 15;
      let d = (o.lstMidnightH - r) % 24;
      if (d > 12) d -= 24;
      if (d < -12) d += 24;
      ok(ID, 'compute-the-crossing', {
        lst: o.lstMidnightH,
        ra: r,
        cross: 720 - (60 * d) / 1.0027379,
      });
    }
  });
  test('the panel is later than the arithmetic by 1.1 minutes for Sirius', () => {
    const t = f(0);
    const mine = 720 - (60 * (t.lstMidnightH - t.star.raDeg / 15)) / 1.0027379;
    near(t.transitMinAfterNoon - mine, 1.1, 0.3);
    ok(ID, 'the-gap-to-the-panel', { panel: t.transitMinAfterNoon, mine });
    bad(ID, 'the-gap-to-the-panel', {
      panel: t.transitMinAfterNoon,
      mine: t.transitMinAfterNoon,
    });
    bad(ID, 'the-gap-to-the-panel', {
      panel: t.transitMinAfterNoon,
      mine: 600,
    });
  });
  test('precession moves Sirius 67.1 seconds of time and −99.5 arcseconds in 25 years', () => {
    const s = f(0).star;
    const p = precessRigorous(
      s.raDeg,
      s.decDeg,
      ttFromUt(julianDate(2025, 1, 1, 0))
    );
    near(((p.raDeg - s.raDeg) / 15) * 3600, 67.1, 0.3);
    near((p.decDeg - s.decDeg) * 3600, -99.5, 1);
    // the years until the catalog position is off by half the 26.5 arcminute frame
    const cosD = Math.cos((s.decDeg * Math.PI) / 180);
    const yearly = Math.hypot(
      ((p.raDeg - s.raDeg) * 3600 * cosD) / 25,
      ((p.decDeg - s.decDeg) * 3600) / 25
    );
    near(
      (13.25 * 60) / yearly,
      step(ID, 'years-to-half-the-frame').answer,
      0.3
    );
    // after 25 years the star is off the frame: the held prediction's answer
    expect(25 * yearly).toBeGreaterThan(13.25 * 60);
    expect(step(ID, 'will-it-be-on-the-frame').answer).toBe(2);
    expect(step(ID, 'will-it-be-on-the-frame').type).toBe('predict');
    expect(step(ID, 'will-it-be-on-the-frame').body).not.toMatch(/\d\.\d+ s\b/);
    // the first-order formulas give the same years inside the tolerance
    const a = (s.raDeg * Math.PI) / 180;
    const d = (s.decDeg * Math.PI) / 180;
    const first = Math.hypot(
      (3.075 + 1.336 * Math.sin(a) * Math.tan(d)) * 15 * cosD,
      20.04 * Math.cos(a)
    );
    near((13.25 * 60) / first, step(ID, 'years-to-half-the-frame').answer, 0.6);
    // the slip that leaves out cos δ is named, not accepted
    expect(
      (13.25 * 60) /
        Math.hypot(
          (3.075 + 1.336 * Math.sin(a) * Math.tan(d)) * 15,
          20.04 * Math.cos(a)
        )
    ).toBeCloseTo(19.7, 0);
  });
});

describe('A Night at the Telescope', () => {
  const ID = 'a-night-at-the-telescope';
  const N = { setup: 1, mag: 19, target: 50, exposures: 1, airmass: 1.1 };
  test('station 1: 10.5 hours of dark, 8.08 usable hours of Regulus at airmass 1.05', () => {
    const p = planFacts({ lat: 30, day: 28, airmassMax: 2, moonSep: 30 });
    const reg = p.targets.find(t => t.name === 'Regulus');
    ok(ID, 'station-when', {
      dark: p.darkHours,
      usable: reg.usableHours,
      airmass: reg.bestAirmass,
    });
    near(p.moonUpHours, 0, 0.01);
  });
  test('station 2: 59.3 seconds, 49 percent of the noise squared the star’s; then the student’s own target and goal', () => {
    ok(ID, 'station-expose', { total: secs(N), source: share(N, 'source') });
    const mine = {
      setup: 1,
      mag: 17.5,
      target: 80,
      exposures: 1,
      airmass: 1.1,
    };
    ok(ID, 'choose-and-expose', { mag: 17.5, goal: 80, total: secs(mine) });
    bad(ID, 'choose-and-expose', { mag: 25, goal: 80, total: secs(mine) });
    bad(ID, 'choose-and-expose', { mag: 17.5, goal: 400, total: secs(mine) });
    expect(exposureView(N).plan.dominant).toBe('source');
    near(secs({ ...N, moon: 2 }) / secs(N), 2.08, 0.04);
    near(secs({ ...N, exposures: 2 }) / secs(N), 1.19, 0.02);
  });
  test('station 3 and 4: the calibration, and the frame', () => {
    const c = calibrationView({ night: 0, airmass: 1.1 });
    ok(ID, 'station-calibrate', {
      z: c.solution.parameters.Z1.value,
      k: c.solution.parameters.k.value,
      sigma: c.calibrated.sigma,
    });
    // the chain closes at the student's own goal, whichever plan they chose
    for (const mine of [
      N,
      { setup: 1, mag: 17.5, target: 80, exposures: 1, airmass: 1.1 },
      { setup: 0, mag: 16, target: 30, exposures: 1, airmass: 1.1 },
    ]) {
      const fr = exposureView({ kind: 0, ...mine }).frame;
      ok(ID, 'take-your-frame', {
        goal: mine.target,
        pred: fr.predicted.snr,
        meas: fr.measured.snr,
        sigcal: 0.008,
      });
    }
    // a chain that does not close at the goal fails with the authored message
    const fr = exposureView({ kind: 0, ...N }).frame;
    const open = step(ID, 'take-your-frame').validate({
      goal: 90,
      pred: fr.predicted.snr,
      meas: fr.measured.snr,
      sigcal: 0.008,
    });
    expect(open.level).toBe('error');
    expect(open.message).toMatch(/not near your goal/);
  });
  test('the report: one value from the planner’s unrounded signal-to-noise, 0.0234 magnitude, in both lessons', () => {
    const snr = exposureView({ kind: 0, ...N }).frame.predicted.snr;
    near(Math.hypot(1.0857 / snr, 0.008), 0.0234, 0.00005);
    near(
      Math.hypot(0.02195, 0.008),
      step('from-photons-to-a-number', 'adding-in-quadrature').answer,
      0.0012
    );
    expect(step(ID, 'which-term-dominates').answer).toBe(1);
    expect(step(ID, 'which-term-dominates').body).not.toMatch(/0\.0\d\d/);
    // the floor is taught in the photons lesson only: no step of this lesson has it as its task
    expect(lesson(ID).steps.some(x => /floor/.test(x.sid))).toBe(false);
    expect(DEPTH[ID].steps.some(x => /floor/.test(x.sid))).toBe(false);
  });
});

describe('From Photons to a Number', () => {
  const ID = 'from-photons-to-a-number';
  const N = { setup: 1, mag: 19, target: 50, exposures: 1, airmass: 1.1 };
  test('the retyped counts are gone and the planner’s predicted signal-to-noise is 49.45', () => {
    expect(lesson(ID).steps.some(x => x.sid === 'the-counts')).toBe(false);
    const m = exposureView({ kind: 0, ...N });
    near(m.frame.predicted.snr, 49.45, 0.05);
    expect(step(ID, 'the-magnitude-uncertainty').prompt).not.toMatch(/49\.45/);
    expect(step(ID, 'adding-in-quadrature').body).not.toMatch(
      /0\.02195|0\.008/
    );
  });
  test('steps 2 and 3: 0.02195 magnitude, and the rate gives magnitude 19.00', () => {
    const m = exposureView({ kind: 0, ...N });
    near(
      1.0857 / m.frame.predicted.snr,
      step(ID, 'the-magnitude-uncertainty').answer,
      0.0008
    );
    const rate = m.frame.predicted.signal / m.plan.seconds;
    const mag = -2.5 * Math.log10(rate / SETUPS[1].zeroPoint) - 0.2 * 0.1;
    near(mag, step(ID, 'the-rate-to-a-magnitude').answer, 0.03);
    near(SETUPS[1].zeroPoint, 3.5e9, 1e7);
  });
  test('steps 4 to 6: the calibration, the total, the shares and the 3.2 times', () => {
    const c = calibrationView({ night: 0, airmass: 1.1 });
    ok(ID, 'the-calibration-term', {
      sigz: c.solution.parameters.Z1.sigma ?? 0.003,
      sigt: c.calibrated.sigma,
    });
    near(
      Math.hypot(0.02195, 0.008),
      step(ID, 'adding-in-quadrature').answer,
      0.0012
    );
    near(0.02195 ** 2 / (0.02195 ** 2 + 0.008 ** 2), 0.88, 0.01);
    ok(ID, 'halve-it', { t50: secs(N), t100: secs({ ...N, target: 100 }) });
    near(secs({ ...N, target: 100 }) / secs(N), 3.23, 0.05);
  });
  test('the goal sweep: the flat-field warning begins at a goal of 105, an exposure of 209 s', () => {
    const at = target => exposureView({ kind: 0, ...N, target }).plan;
    let first = null;
    for (let g = 20; g <= 200; g += 5)
      if (
        first === null &&
        at(g)
          .warnings.map(x => x.code)
          .includes('beyond-flat-field-accuracy')
      )
        first = g;
    expect(first).toBe(105);
    ok(ID, 'sweep-the-goal', {
      t50: at(50).seconds,
      floor: first,
      tfloor: at(first).seconds,
    });
    bad(ID, 'sweep-the-goal', {
      t50: at(50).seconds,
      floor: 100,
      tfloor: at(100).seconds,
    });
    bad(ID, 'sweep-the-goal', {
      t50: at(50).seconds,
      floor: 105,
      tfloor: at(50).seconds,
    });
    expect(step(ID, 'sweep-the-goal').depth).toBe('quantitative');
  });
});
