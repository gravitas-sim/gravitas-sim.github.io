// =============================================================================
// The exposure lessons, in two languages (Roadmap III, Prompt 210)
// -----------------------------------------------------------------------------
// Every number a step states is recomputed from the planner the lesson draws
// (js/exposureWidgets.js over planExposure), read in the form the validator takes,
// and fed to the step's own validator; the Spanish carries the same step
// structure; the new upper-depth steps of Signal, Noise and Exposure are
// recomputed from the existing instrument (snrView); and the supplied zero points
// of the panel are held to the radiation kernel's passbands.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
// The shared kernel modules first: Jest's VM loses a module several imports link at once.
import '../js/kernels/detector/pipeline.js';
import { exposureView, SETUPS, THROUGHPUT } from '../js/exposureWidgets.js';
import { snrView } from '../js/detectorWidgets.js';
import { areaOf } from '../js/instruments/exposure.js';
import { zeroPointOf } from '../js/instruments/exposureSky.js';
import { BANDS } from '../js/data/radiation/bandpasses.js';
import { decodeBand } from '../js/kernels/radiation/photometry.js';
import {
  PLAN_AN_EXPOSURE,
  PLAN_AN_EXPOSURE_ES,
} from '../js/data/investigations/exposure-sequence.js';
import SNR_DEEP from '../js/data/investigations/depth/signal-noise-and-exposure.js';
import SNR_DEEP_ES from '../js/data/investigations/depth/es/signal-noise-and-exposure.js';

const step = sid => PLAN_AN_EXPOSURE.steps.find(s => s.sid === sid);
const view = (v = {}) =>
  exposureView({ setup: 3, kind: 0, mag: 24, target: 20, exposures: 2, ...v });

describe('Plan an Exposure: the numbers the steps state', () => {
  test('the plan: 455.3 s and a 5 sigma limit of 25.51', () => {
    const p = view().plan;
    const ok = step('the-plan').validate({
      total: p.seconds,
      limit: p.limitingMagnitude,
    });
    expect(ok.level).toBe('ok');
    expect(p.seconds).toBeCloseTo(455.27, 1);
    expect(p.dominant).toBe('sky');
    expect(step('the-plan').validate({ total: 300, limit: 25.5 }).level).toBe(
      'error'
    );
  });
  test('twenty exposures: 512 s, the read noise 12.5 percent', () => {
    const p = view({ exposures: 20 }).plan;
    const read = 100 * p.budget.find(b => b.term === 'read').share;
    expect(
      step('twenty-exposures').validate({ total: p.seconds, read }).level
    ).toBe('ok');
    expect(p.seconds).toBeGreaterThan(view().plan.seconds);
  });
  test('the air and the moon', () => {
    const air = view({ airmass: 2 }).plan.seconds / view().plan.seconds;
    expect(Math.abs(air - step('airmass-cost').answer)).toBeLessThan(
      step('airmass-cost').tolerance
    );
    const at = moon =>
      view({ setup: 1, mag: 22, exposures: 1, moon }).plan.seconds;
    expect(Math.abs(at(2) / at(0) - step('the-moon').answer)).toBeLessThan(
      step('the-moon').tolerance
    );
  });
  test('the frame: predicted and measured are taken, and the judgment names the scatter', () => {
    const f = view().frame;
    expect(
      step('read-the-frame').validate({
        predicted: f.predicted.snr,
        measured: f.measured.snr,
      }).level
    ).toBe('ok');
    expect(
      step('read-the-frame').validate({ predicted: 20, measured: 8 }).level
    ).toBe('error');
    // The two values are taken from the panel rows by their ids.
    expect(step('read-the-frame').fields.map(x => x.source.tool)).toEqual([
      'frame',
      'measured',
    ]);
    // The gap the student judges is far inside the scatter one draw has.
    expect(Math.abs(f.measured.snr - f.predicted.snr)).toBeLessThan(
      f.predicted.snr / 20
    );
    const judge = step('does-the-frame-agree');
    expect(judge.answer).toBe(0);
    // A frame judged against the wrong direction, the target or an overreach fails with an authored message.
    expect(judge.misconceptions.map(m => m.option)).toEqual([1, 2, 3]);
    for (const m of judge.misconceptions)
      expect(m.say.length).toBeGreaterThan(40);
    // The estimate is held and revealed by the judgment.
    const guess = step('predict-the-frame');
    expect(guess.kind).toBe('estimate');
    expect(guess.reveal).toBe('does-the-frame-agree');
    expect(guess.tool).toBeUndefined();
    expect(step('predict-the-limit').tool).toBeUndefined();
  });
  test('a target the limit forbids is refused with the SNR four hours reach', () => {
    const p = view({ mag: 29 }).plan;
    expect(p.status).toBe('not-reachable');
    expect(p.reachedSnr).toBeCloseTo(1.1, 1);
    expect(p.seconds).toBeUndefined();
  });
  test('a bright target warns about the flat-field floor', () => {
    const p = view({ mag: 16, target: 150 }).plan;
    expect(p.warnings.map(w => w.code)).toContain('beyond-flat-field-accuracy');
  });
});

describe('Plan an Exposure: the two languages agree', () => {
  test('the Spanish follows the English step by step', () => {
    expect(PLAN_AN_EXPOSURE_ES.steps).toHaveLength(
      PLAN_AN_EXPOSURE.steps.length
    );
    PLAN_AN_EXPOSURE.steps.forEach((s, i) => {
      const es = PLAN_AN_EXPOSURE_ES.steps[i];
      expect(es.title).toBeTruthy();
      expect(Boolean(es.options)).toBe(Boolean(s.options));
      if (s.options) expect(es.options).toHaveLength(s.options.length);
      expect(es.fields?.length ?? 0).toBe(s.fields?.length ?? 0);
      expect((es.misconceptions ?? []).length).toBe(
        (s.misconceptions ?? []).length
      );
    });
  });
});

describe('Signal, Noise and Exposure: the new upper-depth steps', () => {
  const dstep = sid => SNR_DEEP.steps.find(s => s.sid === sid);
  const share = (v, term) => {
    const a = snrView(v);
    return (100 * a.terms[term]) / a.terms.variance;
  };
  test('the cross-regime prediction: which pairs are read-limited, and the shares the test step accepts', () => {
    const at = (mag, exposure) => ({ mag, exposure, radius: 3, sky: 0 });
    // The four listed pairs: the right option names the two 10 s exposures.
    expect(snrView(at(15, 60)).dominant).toBe('source');
    expect(snrView(at(17, 10)).dominant).toBe('read');
    expect(snrView(at(19, 10)).dominant).toBe('read');
    expect(snrView(at(19, 300)).dominant).toBe('sky');
    const predict = dstep('which-pairs-are-read-limited');
    expect(predict.options[predict.answer]).toMatch(/two 10 s exposures/);
    // The test step: shares of 45 percent or more are read-limited, 30 or less are not.
    const test = dstep('test-the-pairs');
    const v = (a, b, c) => test.validate({ first: a, second: b, third: c });
    const s = (m, e) => share(at(m, e), 'read');
    expect(s(19, 10)).toBeGreaterThan(45);
    expect(s(15, 60)).toBeLessThan(30);
    expect(v(s(19, 10), s(17, 10), s(15, 60)).level).toBe('ok');
    // A wrong decision (all three read-limited, or none) fails with the authored message.
    expect(v(s(19, 10), s(17, 10), s(18, 10)).level).toBe('error');
    expect(v(s(15, 60), s(19, 300), s(16, 60)).level).toBe('error');
    expect(v(s(15, 60), s(19, 300), s(16, 60)).message).toMatch(/none/i);
  });
  test('a share of the noise squared is above 0 and below 100 percent', () => {
    const test = dstep('test-the-pairs');
    const v = (a, b, c) => test.validate({ first: a, second: b, third: c });
    // Impossible shares do not show that the pairs reach both sides.
    for (const bad of [
      [-5, 10, 150],
      [-5, 10, 77],
      [77, 10, 100.5],
      [77, 10, 105],
      [77, 10, 100],
      [0, 10, 77],
    ]) {
      const r = v(...bad);
      expect(r.level).toBe('error');
      expect(r.message).toMatch(/above 0 and below 100 percent/);
    }
    // The read noise, the star and the sky each add some: the instrument never prints an end.
    for (const [m, e] of [
      [19, 10],
      [15, 60],
      [13, 5],
    ]) {
      const s = share({ mag: m, exposure: e, radius: 3, sky: 0 }, 'read');
      expect(s).toBeGreaterThan(0);
      expect(s).toBeLessThan(100);
    }
    expect(v(77, 10, 45).level).toBe('ok');
  });
  test('the read-noise crossover is where the sky and dark variance equal it', () => {
    const a = snrView({ mag: 19, exposure: 10, radius: 3, sky: 0 });
    const t = 8 ** 2 / (a.p.skyRate + a.p.darkRate);
    expect(Math.abs(t - dstep('read-noise-crossover').answer)).toBeLessThan(
      dstep('read-noise-crossover').tolerance
    );
  });
  test('the Spanish deeper steps stay index-aligned', () => {
    expect(SNR_DEEP_ES.steps).toHaveLength(SNR_DEEP.steps.length);
    SNR_DEEP_ES.steps.forEach(s =>
      expect((s.worked ?? s.because ?? s.fields)?.length).toBeGreaterThan(0)
    );
  });
});

describe('the panel’s supplied zero points', () => {
  test('each is the radiation kernel’s passband through the library’s area at the supplied throughput', () => {
    for (const sx of SETUPS) {
      const band = decodeBand(BANDS.find(b => b.id === sx.band));
      const z = zeroPointOf(band, areaOf(sx.id).areaM2, THROUGHPUT, sx.system);
      expect(Math.abs(z / sx.zeroPoint - 1)).toBeLessThan(1e-9);
    }
  });
});
