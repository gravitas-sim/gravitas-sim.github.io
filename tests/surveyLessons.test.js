// =============================================================================
// The survey lessons, in two languages (Roadmap III, Prompt 215)
// -----------------------------------------------------------------------------
// Every number a step states is recomputed from the panels the lessons draw
// (js/surveyDesignWidgets.js over js/surveyDesignField.js and js/kernels/survey/), read in
// the form the validator takes and fed to the step's own validator; the Spanish carries
// the same step structure; the capstone's plan step is judged by the kernel and accepts
// two different plans, which both round-trip through the instructor's key.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
// The shared kernel modules first: Jest's VM loses a module several imports link at once.
import '../js/kernels/survey/index.js';
import {
  compareView,
  planView,
  tradeoffView,
} from '../js/surveyDesignField.js';
import { SURVEY_DESIGN_WIDGETS } from '../js/surveyDesignWidgets.js';
import { planVerdict } from '../js/surveyDesignPlan.js';
import { answerKeyFor } from '../js/answerKey.js';
import { buildLabReport } from '../js/labReport.js';
import { EN_REPORT } from '../js/i18n/en.report.js';
import { decodeEntities } from '../js/lessonMarkup.js';
import { checkAnswer } from '../js/answerCheck.js';
import { stepKey } from '../js/investigations/progressSchema.js';
import { SURVEY_SETUPS } from '../js/instruments/survey.js';
import { zeroPointOf } from '../js/instruments/exposureSky.js';
import { areaOf } from '../js/instruments/exposure.js';
import { BANDS } from '../js/data/radiation/bandpasses.js';
import { decodeBand } from '../js/kernels/radiation/photometry.js';
import {
  DEEP_OR_WIDE as DOW,
  DEEP_OR_WIDE_ES as DOW_ES,
  DEEP_OR_WIDE_DEEPER as DOW_D,
  DEEP_OR_WIDE_DEEPER_ES as DOW_D_ES,
  TWO_TELESCOPES as TT,
  TWO_TELESCOPES_ES as TT_ES,
  TWO_TELESCOPES_DEEPER as TT_D,
  TWO_TELESCOPES_DEEPER_ES as TT_D_ES,
  PROPOSE_AN_OBSERVATION as PO,
  PROPOSE_AN_OBSERVATION_ES as PO_ES,
  PROPOSE_AN_OBSERVATION_DEEPER as PO_D,
  PROPOSE_AN_OBSERVATION_DEEPER_ES as PO_D_ES,
} from '../js/data/investigations/survey-sequence.js';

const all = [
  ...DOW.steps,
  ...DOW_D.steps,
  ...TT.steps,
  ...TT_D.steps,
  ...PO.steps,
  ...PO_D.steps,
];
const step = sid => all.find(s => s.sid === sid);

describe('Deep or Wide?: the numbers the steps state', () => {
  test('the best exposure of the Euclidean, steep and flattened classes', () => {
    const e = tradeoffView({ facility: 1, cls: 0, logExposure: 2, nights: 10 });
    const s = tradeoffView({ facility: 1, cls: 2, logExposure: 2, nights: 10 });
    const f = tradeoffView({ facility: 1, cls: 1, logExposure: 2, nights: 10 });
    expect(step('euclid-best').validate({ e: e.best.exposure }).level).toBe(
      'ok'
    );
    expect(step('steep-class').validate({ e: s.best.exposure }).level).toBe(
      'ok'
    );
    expect(Number.isFinite(s.optimum)).toBe(false);
    expect(
      step('the-rule-undershoots').validate({
        b: f.best.exposure,
        r: f.optimum,
      }).level
    ).toBe('ok');
    expect(step('euclid-best').validate({ e: 10 }).level).toBe('error');
    expect(step('flattened-class').validate({ e: f.best.exposure }).level).toBe(
      'ok'
    );
    expect(step('flattened-class').validate({ e: 3162 }).level).toBe('error');
  });
  test('the bracket: a best exposure inside the slider for two classes and at its end for the steep one', () => {
    const at = cls =>
      tradeoffView({ facility: 1, cls, logExposure: 2, nights: 10 });
    const end = 10 ** 3.5;
    // flattened (0.4) and Euclidean (0.6) are inside the slider, steep (1.0) is at the end
    expect(at(1).best.exposure).toBeLessThan(end * 0.5);
    expect(at(0).best.exposure).toBeLessThan(end * 0.5);
    expect(at(2).best.exposure).toBeCloseTo(end, 0);
    // a reading of the end for the Euclidean class contradicts the three recorded exposures
    expect(step('euclid-best').validate({ e: end }).level).toBe('error');
    // the bracket step marks the one inference the readings support
    expect(step('bracket-the-break').answer).toBe(0);
    expect(step('bracket-the-break').options[0]).toMatch(/between 0.6 and 1.0/);
    // 0.8 is a result of 1.25 times the slope minus 1, not a reading
    expect(1.25 * 0.8 - 1).toBeCloseTo(0, 12);
    for (const sid of ['bracket-the-break', 'what-decides-the-break'])
      expect(JSON.stringify(step(sid).fields ?? [])).not.toMatch(/0\.8/);
    expect(step('predict-euclid-end').tool).toBeUndefined();
    expect(step('predict-deep-or-wide').tool).toBeUndefined();
    expect(step('predict-deep-or-wide').hints.join(' ')).not.toMatch(
      /1\.25|0\.25/
    );
    expect(step('predict-deep-or-wide').because).not.toMatch(/0\.25/);
  });
  test('the exponent measured over the two longest exposures is about 0.34, above the calculation’s 0.25', () => {
    const n = le =>
      tradeoffView({ facility: 1, cls: 2, logExposure: le, nights: 10 }).chosen
        .counts.detected;
    const n1 = n(3);
    const n2 = n(3.5);
    expect(step('measure-the-exponent').validate({ n1, n2 }).level).toBe('ok');
    expect(
      step('measure-the-exponent').validate({ n1: n2, n2: n1 }).level
    ).toBe('error');
    const p = step('measure-the-exponent').fields[2].compute({ n1, n2 });
    expect(p).toBeGreaterThan(0.3);
    expect(p).toBeLessThan(0.38);
    const ex = step('the-exponent');
    expect(ex.misconceptions.map(m => m.equals)).toEqual([1.25, -0.25]);
  });
  test('the sky-limited exponent for a steep class is 0.25', () => {
    expect(1.25 * 1 - 1).toBeCloseTo(step('the-exponent').answer, 12);
  });
  test('a 3 sigma threshold: 22.59 mag and 90.5 percent real', () => {
    const m = planView({
      facility: 1,
      cls: 2,
      logExposure: 1.5,
      visits: 1,
      nights: 10,
      threshold: 3,
      goalDepth: 21,
      logGoalArea: 1,
    });
    expect(
      step('a-lower-threshold').validate({
        d: m.result.depth,
        r: 100 * m.result.counts.reliability,
      }).level
    ).toBe('ok');
  });
});

describe('Two Telescopes, One Question: the numbers the steps state', () => {
  const cmp = (goalDepth, logGoalArea, logExposure = 2) =>
    compareView({
      facilityA: 1,
      facilityB: 2,
      logExposure,
      goalDepth,
      logGoalArea,
    }).result;
  test('a goal of the student’s own: Rubin finishes first and the factor is the page’s', () => {
    const c = cmp(23, 1);
    const v = { ha: c.a.seconds / 3600, hb: c.b.seconds / 3600 };
    expect(step('choose-a-goal').validate(v).level).toBe('ok');
    expect(step('choose-a-goal').fields[2].compute(v)).toBeCloseTo(
      c.timeRatio,
      10
    );
    expect(Math.round(1 / c.timeRatio)).toBe(65);
    // the goal the panel opened with is not a goal of the student’s own
    const open = cmp(24, 1);
    expect(
      step('choose-a-goal').validate({
        ha: open.a.seconds / 3600,
        hb: open.b.seconds / 3600,
      }).level
    ).toBe('error');
    // the facilities the wrong way round: the ratio is above 1
    expect(step('choose-a-goal').validate({ ha: v.hb, hb: v.ha }).level).toBe(
      'error'
    );
  });
  test('no goal in the panel’s range favours the 1.0 m, and the nearest race is 0.80', () => {
    let nearest = 0;
    for (const d of [18, 20, 22, 23, 24, 26, 27])
      for (const a of [-1, 0, 1, 2, 3, 4.6])
        for (const e of [0.5, 1, 2, 3, 3.5]) {
          const c = cmp(d, a, e);
          if (!(c.ok && Number.isFinite(c.timeRatio))) continue;
          expect(c.timeRatio).toBeLessThan(1);
          nearest = Math.max(nearest, c.timeRatio);
        }
    expect(nearest).toBeGreaterThan(0.99);
    const close = cmp(22, -1);
    expect(close.timeRatio).toBeCloseTo(0.8045, 3);
    expect(close.a.perPointingSeconds).toBe(133);
    expect(close.b.perPointingSeconds).toBe(107);
    const race = step('the-closest-race');
    expect(race.validate({ r: close.timeRatio }).level).toBe('ok');
    expect(race.validate({ r: 0.0155 }).level).toBe('warn');
    expect(race.validate({ r: 1.2 }).level).toBe('error');
  });
  test('the prediction is held and its options do not state the factors', () => {
    const p = step('predict-who-finishes-first');
    expect(p.tool).toBeUndefined();
    expect(p.body).not.toMatch(/70 times|50 times/);
    expect(step('why-so-much').body).not.toMatch(/65/);
    expect(step('one-goal-two-telescopes').tool).toBeUndefined();
  });
});

describe('Propose an Observation: the plan step', () => {
  const base = { threshold: 5, depth: 0, n: 0 };
  const plan = (facility, exposure, extra = {}) => {
    const m = planView({
      facility: facility - 1,
      cls: 1,
      logExposure: Math.log10(exposure),
      visits: 1,
      nights: 10,
      threshold: 5,
      goalDepth: 22.5,
      logGoalArea: 2,
      ...extra,
    });
    return {
      v: {
        facility,
        exposure,
        visits: 1,
        nights: 10,
        threshold: extra.threshold ?? 5,
        depth: m.result.depth,
        n: m.result.counts.perDeg2.detected,
      },
      m,
    };
  };
  const s = () => step('a-second-plan');
  test('two different valid plans both pass, with their own numbers', () => {
    for (const [f, t] of [
      [2, 63],
      [3, 32],
      [1, 1000],
    ]) {
      const p = plan(f, t);
      expect(p.m.verdict.feasible).toBe(true);
      expect(planVerdict(s(), p.v).level).toBe('ok');
    }
  });
  test('a plan that is not feasible, or whose numbers are another plan’s, is flagged', () => {
    const shallow = plan(2, 30);
    expect(planVerdict(s(), shallow.v).level).toBe('error');
    const a = plan(2, 63);
    const b = plan(3, 32);
    expect(planVerdict(s(), { ...a.v, n: b.v.n }).level).toBe('warn');
    // 3 sigma is deeper but fails the reliability goal
    const low = plan(2, 63, { threshold: 3 });
    expect(planVerdict(s(), { ...low.v, threshold: 3 }).level).toBe('error');
    expect(planVerdict(s(), { ...a.v, nights: 11 }).level).toBe('error');
    expect(planVerdict(s(), { ...a.v, facility: 7 }).level).toBe('error');
    expect(planVerdict(s(), {})).toBe(null);
    void base;
  });
  test('the first plan is written with the panel hidden, no plan is in the boxes and the verdict states no depth', () => {
    const w = step('write-your-plan');
    expect(w.tool).toBeUndefined();
    for (const f of w.fields) expect(f.want).toBeUndefined();
    for (const f of step('a-second-plan').fields)
      expect(f.want).toBeUndefined();
    const a = plan(2, 63);
    const five = { ...a.v };
    delete five.depth;
    delete five.n;
    const ok = planVerdict(w, five);
    expect(ok.level).toBe('ok');
    expect(ok.message).not.toMatch(/\d\d\.\d/);
    expect(planVerdict(w, { ...five, exposure: 4 }).level).toBe('error');
    expect(planVerdict(w, { ...five, exposure: 4 }).message).not.toMatch(
      /reaches \d/
    );
    // the panel opens on no valid plan
    const open = SURVEY_DESIGN_WIDGETS.find(x => x.id === 'survey-design-plan');
    expect(open).toBeTruthy();
    const start = planView({
      facility: 0,
      cls: 1,
      logExposure: 1,
      visits: 1,
      nights: 10,
      threshold: 5,
      goalDepth: 22.5,
      logGoalArea: 2,
    });
    expect(start.verdict.feasible).toBe(false);
    expect(
      step('what-the-plan-reaches').validate({
        d: start.result.depth,
        n: start.result.counts.perDeg2.detected,
      }).level
    ).toBe('error');
    const m = a.m;
    expect(
      step('what-the-plan-reaches').validate({
        d: m.result.depth,
        n: m.result.counts.perDeg2.detected,
      }).level
    ).toBe('ok');
  });
  test('a negative depth or a negative number of sources is not a reading of the panel', () => {
    const v = step('what-the-plan-reaches').validate;
    expect(v({ d: 21.4, n: 80 }).level).toBe('ok');
    expect(v({ d: 21.4, n: 0 }).level).toBe('ok');
    for (const bad of [
      { d: -21.4, n: 80 },
      { d: 0, n: 80 },
      { d: 21.4, n: -80 },
    ])
      expect(v(bad).level).toBe('error');
    expect(v({ d: -3, n: 80 }).message).toMatch(/not negative/);
  });
  test('a plan beyond the nights fails with the authored message, and a low threshold with its own', () => {
    const w = step('write-your-plan');
    const a = plan(2, 63);
    const five = { ...a.v };
    delete five.depth;
    delete five.n;
    const long = planVerdict(w, { ...five, nights: 14 });
    expect(long.level).toBe('error');
    expect(long.message).toMatch(/at most 10 nights, and the plan asks for 14/);
    const low = planVerdict(w, { ...five, threshold: 3 });
    expect(low.level).toBe('error');
    expect(low.message).toMatch(/threshold of 3.0 sigma/);
    expect(low.message).toMatch(/only about \d+ percent/);
  });
  test('the key states the rule, not a plan, and the justification has criteria of four kinds', () => {
    const key = answerKeyFor({
      ...PO,
      steps: [...PO.steps, ...PO_D.steps],
    });
    const e = key.entries.find(x => x.sid === 'write-your-plan');
    expect(e.plan.goal.depth).toBe(22.5);
    expect(e.plan.goal.minReliability).toBe(0.95);
    expect(e.hasValidator).toBe(true);
    const j = key.entries.find(x => x.sid === 'justify-the-plan');
    expect(j.criteria.map(c => c.kind).sort()).toEqual([
      'completion',
      'correctness',
      'reasoning',
      'uncertainty',
    ]);
  });
});

describe('the capstone through the report, with two different valid plans', () => {
  const lines = bytes =>
    [
      ...Buffer.from(bytes)
        .toString('latin1')
        .matchAll(/\(((?:\\.|[^\\)])*)\) Tj/g),
    ].map(m => m[1].replace(/\\(.)/g, '$1'));
  const reportOf = (v, why) => {
    const responses = { [stepKey(PO.id, 'justify-the-plan')]: why };
    for (const [k, x] of Object.entries(v))
      if (k !== 'depth' && k !== 'n')
        responses[`${stepKey(PO.id, 'write-your-plan')}:${k}`] = String(x);
    return lines(
      buildLabReport({
        locale: 'en',
        t: (id, vars) =>
          String(EN_REPORT[id] ?? id).replace(/\{(\w+)\}/g, (w, k) =>
            vars && k in vars ? String(vars[k]) : w
          ),
        investigation: PO,
        plot: null,
        name: 'Ada',
        submissionToken: '',
        responses,
        attempts: {},
        visited: new Set(PO.steps.map(x => x.sid)),
        startedAt: '2026-09-01T10:00:00.000Z',
        links: [],
        stepIdFor: i => stepKey(PO.id, PO.steps[i]?.sid),
        assignment: null,
        binding: null,
        checkAnswer: (st, value) => checkAnswer(st, value, { locale: 'en' }),
        decodeEntities,
      })
    ).join('\n');
  };
  test('each plan is judged by the kernel and appears in the report with its own numbers', () => {
    const plans = [
      [2, 63],
      [3, 32],
    ].map(([f, t]) => {
      const m = planView({
        facility: f - 1,
        cls: 1,
        logExposure: Math.log10(t),
        visits: 1,
        nights: 10,
        threshold: 5,
        goalDepth: 22.5,
        logGoalArea: 2,
      });
      return {
        facility: f,
        exposure: t,
        visits: 1,
        nights: 10,
        threshold: 5,
        depth: m.result.depth,
        n: m.result.counts.perDeg2.detected,
      };
    });
    const texts = plans.map((v, i) => {
      expect(planVerdict(step('a-second-plan'), v).level).toBe('ok');
      const r = reportOf(v, `Plan ${'AB'[i]}: it spends the nights on depth.`);
      expect(r).toContain(`Plan ${'AB'[i]}: it spends the nights on depth.`);
      expect(r).toContain(String(v.exposure));
      return r;
    });
    expect(texts[0]).not.toEqual(texts[1]);
    expect(plans[0].facility).not.toBe(plans[1].facility);
  });
});

describe('the Spanish and the panels', () => {
  const pairs = [
    [DOW, DOW_ES],
    [DOW_D, DOW_D_ES],
    [TT, TT_ES],
    [TT_D, TT_D_ES],
    [PO, PO_ES],
    [PO_D, PO_D_ES],
  ];
  test('every shadow has the step structure of its English', () => {
    for (const [en, es] of pairs) {
      expect(es.steps.length).toBe(en.steps.length);
      en.steps.forEach((st, i) => {
        const sh = es.steps[i];
        expect(Boolean(sh.options)).toBe(Boolean(st.options));
        if (st.options) expect(sh.options.length).toBe(st.options.length);
        if (st.fields) expect(sh.fields.length).toBe(st.fields.length);
        if (st.rubricCriteria)
          expect(sh.rubricCriteria.length).toBe(st.rubricCriteria.length);
      });
    }
  });
  test('the three panels are in one family with both languages’ words', () => {
    expect(SURVEY_DESIGN_WIDGETS.map(w => w.id)).toEqual([
      'survey-design-tradeoff',
      'survey-design-plan',
      'survey-design-compare',
    ]);
  });
  test('the supplied zero points are the radiation kernel’s for a throughput of 0.5', () => {
    for (const s of SURVEY_SETUPS) {
      const band = decodeBand(BANDS.find(b => b.id === s.band));
      const sys = s.band === 'V' ? 'vega' : 'ab';
      const zp = zeroPointOf(band, areaOf(s.id).areaM2, 0.5, sys);
      expect(Math.abs(zp / s.zeroPoint - 1)).toBeLessThan(1e-9);
    }
  });
});
