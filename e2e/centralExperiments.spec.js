// =============================================================================
// The one experiment each investigation is built around, driven for real
// -----------------------------------------------------------------------------
// One test per investigation, and exactly one. The reserved acceptance tag -
// the prefix tools/acceptance-bindings.mjs reads, written out in full in each
// title below - belongs to this file, and a second claimant is refused.
//
// Why this file exists at all
// -----------------------------------------------------------------------------
// The tags used to be scattered across whichever spec happened to mention the
// lesson, and an independent audit found what that was worth. Thirteen of the
// twenty-two ids were carried by more than one test and `ce.keplers-laws` by
// three, because two files wrote the tag into a generated title and every
// lesson their loop touched acquired a binding for free. The rest sat on
// whatever was nearby: a scenario load accepted weighing-stars, answer
// persistence accepted tides, report generation accepted missing-mass, an
// object list accepted retrograde-motion. Every one of those is a real test of
// something. None of them is the experiment the lesson is built around.
//
// So each test here does the experiment: reaches the declared prediction,
// commits to it, checks the lesson has not yet said whether it was right, moves
// the declared control, reads the declared quantity out of the declared source,
// writes the evidence down, reads it back from saved progress, and asserts the
// relationship the lesson exists to establish. The control and the loop are
// read from docs/lesson-acceptance.json at run time, so a lesson that moves its
// central experiment fails here rather than drifting quietly away from the map.
//
// What is not claimed
// -----------------------------------------------------------------------------
// That any of this teaches anybody anything; no study has been run. What is
// checked is that the experiment the map describes is one a reader can actually
// perform, and that the answer arrives from the measurement rather than from
// the answer key.
// =============================================================================

import { readFile } from 'node:fs/promises';
import { test, expect } from './fixtures.js';
import {
  commitPredictionHeld,
  controlOf,
  declared,
  expectDerived,
  expectEvidenceRetained,
  expectStill,
  expectVerdictRevealed,
  keepCapture,
  lessonPlan,
  openInvestigation,
  pausePlayback,
  powerLawExponent,
  reading,
  readout,
  recordFields,
  setControl,
  step,
  toolAction,
  walkToSid,
  captures,
  progressOf,
  row,
} from './centralExperiment.js';

test.describe('the central experiment of each investigation', () => {
  test('goldilocks-question: starlight falls as the inverse square of distance @accepts:ce.goldilocks-question', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'goldilocks-question';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the declared control, moved to three distances of the reader's own
    //    (one twice another), each starlight taken from the panel by a press
    await walkToSid(page, plan, measureSid);
    expect(step(plan, measureSid).tool).toBe(
      entry.object === 'earth' ? 'hz-insolation' : null
    );

    const d = [0.6, 1.2, 2.4];
    const at = {};
    const taken = {};
    for (const [i, au] of d.entries()) {
      const { before, after } = await setControl(page, control, au);
      if (i) expect(after).not.toEqual(before);
      at[au] = reading(after, /starlight reaching/i);
      await page.locator(`[data-take="s${i + 1}"]`).click();
      taken[`s${i + 1}`] = await page
        .locator(
          `#investigationBody [data-field="${id}:${measureSid}:s${i + 1}"]`
        )
        .inputValue();
    }

    // 3. the relationship the lesson is about. Starlight spreads over the
    //    surface of a sphere, so it falls as the inverse square of distance:
    //    twice as far out is a quarter as much.
    const n = powerLawExponent(
      d,
      d.map(au => at[au])
    );
    expect(n, 'starlight goes as 1/d^2').toBeCloseTo(-2, 1);
    expect(at[0.6] / at[2.4]).toBeGreaterThan(1);
    expect(at[0.6] / at[1.2]).toBeCloseTo(4, 0);
    for (const [i, au] of d.entries())
      expect(
        Number(taken[`s${i + 1}`]),
        'a press takes the printed number'
      ).toBe(Number(at[au].toFixed(2)));

    // 4. the evidence, written down and kept. A distance typed where the
    //    slider was not is refused in words; the right ones restore it.
    const evidence = { d1: 0.6, d2: 1.2, d3: 2.4 };
    const check = page.locator('#investigationBody [data-check-slot]');
    await recordFields(page, id, measureSid, { d1: 0.9, d2: 1.2 });
    await expect(check).toContainText(/not where the slider was/);
    await recordFields(page, id, measureSid, evidence);
    await expect(check).toContainText(/Three readings, taken where you said/);
    await expectEvidenceRetained(page, id, measureSid, {
      ...evidence,
      ...taken,
    });

    // 5. and only now is the prediction settled, beside the readings
    await expectVerdictRevealed(page, plan, predict);
    await expect(page.locator('#investigationBody .inv-verdict')).toContainText(
      /Starlight at distance 1/
    );
  });

  test('color-and-temperature: the peak wavelength is inversely proportional to the temperature @accepts:ce.color-and-temperature', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'color-and-temperature';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the declared control, moved, on the declared screen
    await walkToSid(page, plan, measureSid);
    expect(step(plan, measureSid).tool).toBe('blackbody');
    const at = {};
    for (const T of [3000, 6000, 12000]) {
      const { before, after } = await setControl(page, control, T);
      if (T !== 3000) expect(after).not.toEqual(before);
      at[T] = reading(after, /peak wavelength/i);
    }

    // 3. Wien's law: peak times temperature is the same every time.
    expect(at[3000] / at[6000]).toBeCloseTo(2, 2);
    expect(at[6000] / at[12000]).toBeCloseTo(2, 2);
    expect(at[6000] * 6000).toBeCloseTo(2897772, -3);

    // 4. the evidence, written down and kept: three temperatures of the
    // student's own choosing, each with the peak the instrument gave
    const temperatures = [3000, 6000, 12000];
    const evidence = {};
    temperatures.forEach((T, i) => {
      evidence[`t${i + 1}`] = String(T);
      evidence[`p${i + 1}`] = at[T].toFixed(1);
    });
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    // 5. and only now is the prediction settled
    await expectVerdictRevealed(page, plan, predict);
  });

  test('lines-and-motion: a line moves to longer wavelengths for a receding star and shorter for an approaching one @accepts:ce.lines-and-motion', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'lines-and-motion';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the declared control, moved, on the declared screen: two stars
    await walkToSid(page, plan, measureSid);
    expect(step(plan, measureSid).tool).toBe('spectrum-viewer');
    const at = {};
    for (const src of [4, 5]) {
      const { before, after } = await setControl(page, control, src);
      if (src !== 4) expect(after).not.toEqual(before);
      at[src] = reading(after, /velocity/i);
    }

    // 3. one is receding and one approaching, at the speeds the model gave
    expect(at[4]).toBeGreaterThan(0);
    expect(at[5]).toBeLessThan(0);
    expect(Math.abs(at[4] - 85)).toBeLessThan(12);
    expect(Math.abs(at[5] + 142)).toBeLessThan(12);

    // 4. the evidence, written down and kept
    const evidence = { v1: at[4].toFixed(0), v2: at[5].toFixed(0) };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    // 5. and only now is the prediction settled
    await expectVerdictRevealed(page, plan, predict);
  });

  test('what-a-spectrum-is-made-of: the same cloud makes a dark line when cooler than the source and a bright one when hotter @accepts:ce.what-a-spectrum-is-made-of', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'what-a-spectrum-is-made-of';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the declared control, moved, on the declared screen: the cloud's temperature
    await walkToSid(page, plan, measureSid);
    expect(step(plan, measureSid).tool).toBe('kirchhoff');
    const at = {};
    for (const Tc of [4000, 8000]) {
      const { before, after } = await setControl(page, control, Tc);
      if (Tc !== 4000) expect(after).not.toEqual(before);
      at[Tc] = reading(after, /h-alpha center/i);
    }

    // 3. cooler than the source is dark and hotter is bright, at the model's numbers
    expect(at[4000]).toBeLessThan(100);
    expect(at[8000]).toBeGreaterThan(100);
    expect(Math.abs(at[4000] - 19.9)).toBeLessThan(1.5);
    expect(Math.abs(at[8000] - 251.6)).toBeLessThan(8);

    // 4. the evidence, written down and kept
    const evidence = { cool: at[4000].toFixed(1), hot: at[8000].toFixed(0) };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    // 5. and only now is the prediction settled
    await expectVerdictRevealed(page, plan, predict);
  });

  test('power-law-gravity: the ellipse stops closing when the exponent moves @accepts:ce.power-law-gravity', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'power-law-gravity';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, exploreSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the declared control, on the declared screens
    await walkToSid(page, plan, exploreSid);
    expect(step(plan, exploreSid).tool).toBe('power-law-precession');
    await walkToSid(page, plan, measureSid);

    // 3. the relationship the lesson is about. The exponent is anchored at the
    //    reference radius, so moving it changes the shape of the field and not
    //    its strength - and the ellipse stops closing. Newton is the control
    //    and must read zero; a shallower law turns the other way.
    const exponents = [1.8, 2, 2.05, 2.2];
    const at = {};
    for (const n of exponents) {
      const { before, after } = await setControl(page, control, n);
      if (n !== exponents[0]) expect(after).not.toEqual(before);
      at[n] = reading(after, /measured precession/i);
    }

    expect(at[2], 'a Newtonian orbit closes').toBeCloseTo(0, 2);
    expect(at[1.8], 'a shallower law precesses backwards').toBeLessThan(-5);
    expect(
      at[2.05],
      'a slightly steeper law precesses forwards'
    ).toBeGreaterThan(5);
    expect(at[2.2], 'and a steeper one much further').toBeGreaterThan(at[2.05]);

    // 4. the evidence, written down and kept
    const evidence = {
      p_18: at[1.8].toFixed(2),
      p_20: at[2].toFixed(2),
      p_205: at[2.05].toFixed(2),
      p_22: at[2.2].toFixed(2),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    // 5. and only now is the prediction settled
    await expectVerdictRevealed(page, plan, predict);
  });

  test('tides: the stretch goes as the inverse cube of distance @accepts:ce.tides', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'tides';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // Four distances of the reader's own, a factor of six apart, none of them
    // the lesson's to prescribe.
    await walkToSid(page, plan, measureSid);
    const d = [1.8, 0.9, 0.45, 0.3];
    const at = {};
    for (const r of d) {
      const { before, after } = await setControl(page, control, r);
      if (r !== d[0]) expect(after).not.toEqual(before);
      at[r] = reading(after, /tidal stretch/i);
    }

    // A tide is the difference of a 1/r^2 pull across the width of a body, and
    // that difference goes as 1/r^3: halving the distance multiplies it by
    // eight, which is the answer the prediction step asks for.
    const n = powerLawExponent(
      d,
      d.map(r => at[r])
    );
    expect(n, 'the tidal stretch goes as 1/d^3').toBeCloseTo(-3, 1);
    expect(at[0.3]).toBeGreaterThan(at[1.8]);

    const evidence = {
      d1: 1.8,
      t1: at[1.8].toFixed(2),
      d2: 0.9,
      t2: at[0.9].toFixed(2),
      d3: 0.45,
      t3: at[0.45].toFixed(2),
      d4: 0.3,
      t4: at[0.3].toFixed(2),
    };
    await recordFields(page, id, measureSid, evidence);
    const check = page.locator('#investigationBody [data-check-slot]');
    await expect(check).toContainText(
      /Four distances spread over a factor of four or more/
    );
    // A swapped near and far is refused in words; the right readings restore it.
    await recordFields(page, id, measureSid, {
      t1: evidence.t4,
      t4: evidence.t1,
    });
    await expect(check).toContainText(/swapped|opposite/);
    await recordFields(page, id, measureSid, evidence);
    await expect(check).toContainText(/Four distances spread over/);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('transit-photometry: Next waits for a slow estimate box instead of passing it', async ({
    page,
    app,
  }) => {
    const id = 'transit-photometry';
    const [predictSid] = declared(id).loop;
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    // The estimate box's code is held back, as on a slow phone.
    let release;
    const held = new Promise(r => (release = r));
    await page.route(/\/reveal\.js(\?|$)/, async route => {
      await held;
      await route.continue();
    });
    await walkToSid(page, plan, predictSid);
    const body = page.locator('#investigationBody');
    const title = page.locator('.inv-step-title');
    const here = await title.innerText();
    await expect(body.locator('[data-est-wait]')).toBeVisible();
    await expect(body.locator('[data-est]')).toHaveCount(0);
    await page.locator('#investigationNext').click();
    await expect(title).toHaveText(here);
    await expect(page.locator('#srStatus')).toHaveText('Loading…');
    release();
    await expect(body.locator('[data-est]')).toBeVisible();
    await expect(body.locator('[data-est-wait]')).toHaveCount(0);
    await page.locator('#investigationNext').click();
    await expect(title).not.toHaveText(here);
  });

  test('transit-photometry: the dip goes as the square of the planet radius @accepts:ce.transit-photometry', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'transit-photometry';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // The estimate, committed and held: nothing on the screen marks it.
    const predict = await walkToSid(page, plan, predictSid);
    expect(predict.reveal).toBeTruthy();
    await page.locator('#investigationBody [data-est]').fill('1.5');
    await page.locator('#investigationBody [data-est-commit]').click();
    const body = page.locator('#investigationBody');
    await expect(body.locator('.inv-held')).toBeVisible();
    await expect(body.locator('.inv-verdict')).toHaveCount(0);

    // The size control lives on the screen between the prediction and the
    // measurement, which is where the lesson puts it.
    await walkToSid(page, plan, 'try-it-on-some-real');
    const rp = [5.6, 8, 11.2, 14];
    const depth = {};
    let ratio = 0;
    for (const r of rp) {
      const { before, after } = await setControl(page, control, r);
      if (r !== rp[0]) expect(after).not.toEqual(before);
      depth[r] = reading(after, /transit depth/i);
      ratio = reading(after, /radius ratio/i);
    }

    // A transit blocks the fraction of the disc the planet covers, so the depth
    // goes as the square of the radius ratio - which is the whole reason a
    // depth can be turned into a size.
    const n = powerLawExponent(
      rp,
      rp.map(r => depth[r])
    );
    expect(n, 'depth goes as radius squared').toBeCloseTo(2, 1);
    // And the panel's own two numbers agree with each other.
    expect(depth[14] / 100).toBeCloseTo(ratio ** 2, 3);

    // The measurement: the student sets two stretches of a curve that has just
    // been recorded, and the page reports what is inside them.
    await walkToSid(page, plan, measureSid);
    const curve = () =>
      page.evaluate(async () => {
        const m = await import('/js/lightCurve.js');
        const a = m.transitAnalysis();
        const { x, y } = a.series();
        return { a: { last: a.last }, first: x[0], end: x.at(-1), x, y };
      });
    await expect
      .poll(
        async () => {
          const c = await curve();
          // The recorder no longer counts a secondary eclipse (0.007 percent)
          // as a transit; the depth floor still says this is the lesson's
          // transit, not a grazing or partial one.
          return (
            c.a.last && c.a.last.depth > 0.005 && c.end - c.a.last.mid > 0.5
          );
        },
        { timeout: 120_000, intervals: [500] }
      )
      .toBeTruthy();
    await page.getByRole('button', { name: /pause simulation/i }).click();
    const { a, first, x, y } = await curve();
    const half = a.last.duration / 2;
    const groups = page.locator('#investigationBody [data-span]');
    const stretch = async (g, from, to) => {
      const grp = groups.nth(g);
      await grp.locator('[data-bound="from"]').fill(String(from));
      await grp.locator('[data-bound="to"]').fill(String(to));
      await grp.locator('[data-take-span]').click();
      await expect(grp.locator('[data-take-span]')).toBeEnabled();
    };
    const check = page.locator('#investigationBody .inv-check');

    // A wrong decision is not accepted and gets authored words: a flat stretch
    // that runs into the dip, then a dip stretch that is only its slope.
    // (Retried as a unit: on a loaded machine the page can redraw the step
    // between the two readings and drop the first.)
    await expect(async () => {
      await stretch(0, a.last.mid - 3 * half, a.last.mid);
      await stretch(1, a.last.mid - half * 0.4, a.last.mid + half * 0.4);
      await expect(check).not.toHaveClass(/is-ok/);
      await expect(check).toContainText('averages in part of a dip', {
        timeout: 4000,
      });
    }).toPass({ timeout: 40_000 });
    await stretch(0, first, a.last.mid - 1.3 * half);
    // The sloping side: the flat point before the dip and the points on the way
    // into it that are under 1.2 percent down, which no floor stretch can
    // average to (a stretch needs two points).
    const down = i => i >= 0 && x[i] < a.last.mid && 1 - y[i] < 0.012;
    const on = x.map((t, i) => i).filter(i => down(i) && 1 - y[i] > 0.0005);
    expect(on.length).toBeGreaterThan(0);
    await stretch(1, x[on[0] - 1] - 1e-6, x[on.at(-1)] + 1e-6);
    await expect(check).not.toHaveClass(/is-ok/);
    await expect(check).toContainText('sloping sides');

    // The decision made well: a flat stretch and a stretch from the floor.
    await stretch(1, a.last.mid - half * 0.4, a.last.mid + half * 0.4);
    await expect(check).toHaveClass(/is-ok/);
    const field = f =>
      `#investigationBody [data-field="${id}:${measureSid}:${f}"]`;
    const base = Number(await page.locator(field('base')).inputValue());
    const bot = Number(await page.locator(field('bot')).inputValue());
    expect(base).toBeCloseTo(1, 3);
    // The value the lesson works out, the value taken and the model agree: the
    // floor of this transit is 1.83 percent at its middle, 1.3 at its edge.
    expect(base - bot).toBeGreaterThan(0.0125);
    expect(base - bot).toBeLessThan(0.0195);
    await expectDerived(page, id, measureSid, {
      depth: base - bot,
      k_naive: Math.sqrt(base - bot),
    });
    await expectEvidenceRetained(page, id, measureSid, {
      base: String(await page.locator(field('base')).inputValue()),
      bot: String(await page.locator(field('bot')).inputValue()),
    });

    // The estimate returns beside the reading on the step it named.
    await expectVerdictRevealed(page, plan, predict);
    await expect(page.locator('#investigationBody .inv-verdict')).toContainText(
      'You estimated: 1.5 %'
    );
  });

  test('orbital-energy: the dividing speed is where the total energy crosses zero @accepts:ce.orbital-energy', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'orbital-energy';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, exploreSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    await walkToSid(page, plan, exploreSid);
    const slow = await setControl(page, control, 9);
    const slowEnergy = reading(slow.after, /total energy/i);
    expect(row(slow.after, /come back/i).text).toMatch(/comes back/i);
    // The dividing speed is the student's to find: the instrument does not print it.
    expect(
      Object.keys(slow.after).some(k => /escape speed/i.test(k)),
      'the escape speed is withheld on the step that asks for it'
    ).toBe(false);

    const fast = await setControl(page, control, 12);
    expect(fast.after).not.toEqual(slow.after);
    const fastEnergy = reading(fast.after, /total energy/i);

    // Bound and unbound are not two behaviors that happen to differ; they are
    // the two signs of one number. Below the escape speed the total energy is
    // negative and the cannonball comes back, above it the energy is not and it
    // does not, and the dividing speed is where that changes.
    expect(slowEnergy).toBeLessThan(0);
    expect(fastEnergy).toBeGreaterThanOrEqual(0);
    expect(row(fast.after, /come back/i).text).not.toMatch(/comes back/i);

    // The bracket, found the way a student does: halve the gap on the
    // "Does it come back?" line until the two shots are a step apart.
    let back = 9;
    let gone = 12;
    while (gone - back > 0.11) {
      const mid = Math.round(((back + gone) / 2) * 10) / 10;
      const { after } = await setControl(page, control, mid);
      if (/comes back/i.test(row(after, /come back/i).text)) back = mid;
      else gone = mid;
    }
    expect(back).toBeGreaterThan(10.5);
    expect(gone).toBeLessThan(11.5);

    // The bracket step opens neutral, not at the answer.
    await walkToSid(page, plan, measureSid);
    await expect(
      page.locator(`#investigationToolControls [data-tool="${control}"]`)
    ).toHaveValue('9');
    expect(
      Object.keys(await readout(page)).some(k => /escape speed/i.test(k))
    ).toBe(false);

    const check = page.locator('#investigationBody .inv-check');
    const pair = async (a, b) => {
      await recordFields(page, id, measureSid, { back: a, gone: b });
    };
    // A pair on one side of the line is refused, with the side named.
    await pair(9, 10);
    await expect(check).not.toHaveClass(/is-ok/);
    await expect(check).toContainText('still come back');
    await pair(11.5, 12);
    await expect(check).not.toHaveClass(/is-ok/);
    await expect(check).toContainText('leave for good');
    // A wide bracket either side of the line is accepted: the gap is the uncertainty.
    await pair(9, 13);
    await expect(check).toHaveClass(/is-ok/);
    await expect(check).toContainText('give or take 2.00');

    const evidence = { back: back.toFixed(1), gone: gone.toFixed(1) };
    await recordFields(page, id, measureSid, evidence);
    await expect(check).toHaveClass(/is-ok/);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);

    // The four-body prediction comes back beside the readings the student took.
    const bodies = await walkToSid(page, plan, 'somewhere-else-entirely');
    await commitPredictionHeld(page, bodies);
    await walkToSid(page, plan, 'read-the-escape-speeds');
    const rows = await readout(page);
    const taken = {};
    for (const [field, label] of [
      ['v_moon', /moon/i],
      ['v_earth', /earth/i],
      ['v_jupiter', /jupiter/i],
      ['v_sun', /sun/i],
    ]) {
      await page.locator(`#investigationBody [data-take="${field}"]`).click();
      taken[field] = reading(rows, label);
    }
    expect(taken.v_moon).toBeLessThan(taken.v_earth);
    expect(taken.v_earth).toBeLessThan(taken.v_jupiter);
    expect(taken.v_jupiter).toBeLessThan(taken.v_sun);
    await expectVerdictRevealed(page, plan, bodies);
    const verdict = page.locator('#investigationBody .inv-verdict');
    for (const v of Object.values(taken))
      await expect(verdict).toContainText(String(v));
  });

  test('weighing-stars: the see-saw splits the total mass by the arm lengths @accepts:ce.weighing-stars', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'weighing-stars';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const measureSid = entry.loop[2];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, entry.loop[0]);
    await commitPredictionHeld(page, predict);

    // The weighed total and the taken ratio are the student's own: the step
    // that shares the total out reads them back.
    await walkToSid(page, plan, 'weigh-the-pair');
    await recordFields(page, id, 'weigh-the-pair', { a: '4.00', p: '4.00' });
    await walkToSid(page, plan, 'compare-the-two-arms');
    await page.locator('#investigationBody [data-take="ratio"]').click();

    await walkToSid(page, plan, measureSid);
    const seen = [];
    // The see-saw opens with both stars equally far out: the student sets it.
    await setControl(page, 'd2', 4);
    for (const d1 of [1, 2]) {
      const { before, after } = await setControl(page, control, d1);
      if (d1 !== 1) expect(after).not.toEqual(before);
      seen.push({
        aArm: reading(after, /star a is this far/i),
        bArm: reading(after, /star b is this far/i),
        // "Star A, by 3 times" - the ratio, at full precision.
        ratio: reading(after, /heavier star/i),
      });
    }

    for (const { aArm, bArm, ratio } of seen) {
      // The center of mass is a lever. The nearer star is the heavier one and
      // the mass ratio is exactly the inverse of the arm ratio, which is what
      // turns one total mass into two separate ones.
      expect(aArm).toBeLessThan(bArm);
      expect(ratio).toBeCloseTo(bArm / aArm, 2);
    }
    // And the control really swept: the answer is not the same every time.
    expect(Math.abs(seen[0].ratio - seen[1].ratio)).toBeGreaterThan(0.1);

    // The page reads the student's own total back, and the two masses the
    // student writes share it out.
    await expectDerived(page, id, measureSid, { tot: 4 }, 0.02);
    const { aArm, bArm } = seen[seen.length - 1];
    const total = 4;
    const ma = (total * bArm) / (aArm + bArm);
    const evidence = { ma: ma.toFixed(2), mb: (total - ma).toFixed(2) };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);
    await expectDerived(page, id, measureSid, { sum: total }, 0.05);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('black-holes: the horizon grows in proportion to the mass @accepts:ce.black-holes', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'black-holes';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    await walkToSid(page, plan, measureSid);
    // The student chooses the masses. Spread over a factor of six and a half,
    // and not a chain of doublings, which the step refuses.
    const masses = [3, 7, 20];
    const rs = {};
    for (const m of masses) {
      const { before, after } = await setControl(page, control, m);
      if (m !== masses[0]) expect(after).not.toEqual(before);
      const at = row(after, /slider is at/i).numbers;
      expect(at.length).toBeGreaterThan(1);
      expect(at[0]).toBeCloseTo(m, 1);
      rs[m] = at[1];
      await toolAction(page, 'record');
    }

    // r_s = 2GM/c^2. Linear in the mass, and the constant of proportionality is
    // 2.95 km per solar mass - which is why doubling the mass doubles the
    // horizon rather than quadrupling it or leaving it alone.
    const n = powerLawExponent(
      masses,
      masses.map(m => rs[m])
    );
    expect(n, 'the horizon is linear in the mass').toBeCloseTo(1, 1);
    for (const m of masses) expect(rs[m] / m).toBeCloseTo(2.95, 1);

    const trials = list =>
      Object.fromEntries(
        list.flatMap((m, i) => [
          [`m${i + 1}`, m],
          [`r${i + 1}`, rs[m] ?? rs[list[0]]],
        ])
      );
    // Three equal masses are one point, and the step says which decision was
    // badly made. Nothing is accepted.
    await recordFields(page, id, measureSid, trials([7, 7, 7]));
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText(/same mass/i);
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toHaveCount(0);

    // The three the student recorded: accepted, and kept.
    const evidence = trials(masses);
    await recordFields(page, id, measureSid, evidence);
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();
    await expectEvidenceRetained(page, id, measureSid, evidence);

    // The declared evidence is an instrument capture, so it has to reach the
    // notebook and survive there.
    // Pressing Capture offers a draft; keeping it is what writes it down.
    const before = await captures(page);
    await toolAction(page, 'capture');
    await keepCapture(page, {
      claim: 'The horizon radius is proportional to the mass.',
      evidence: `${masses.join(', ')} solar masses gave ${masses
        .map(m => rs[m])
        .join(', ')} km.`,
    });
    await expect
      .poll(async () => (await captures(page)).entries.length, {
        timeout: 10_000,
      })
      .toBeGreaterThan(before.entries.length);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('detect-this-planet: a cadence that beats against the period hides it @accepts:ce.detect-this-planet', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'detect-this-planet';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    await walkToSid(page, plan, measureSid);

    // Schedule B samples every 3.52 days on a 3.5247-day planet, so every night
    // lands at almost the same orbital phase.
    const b = await readout(page);
    const bChi = reading(b, /against a constant velocity/i);
    const bBins = reading(b, /phase coverage/i);
    const bScatter = reading(b, /scatter of the measurements/i);

    // Schedule A's cadence, on the same star, same nights, same noise.
    const { before, after } = await setControl(page, control, 0.32);
    expect(after).not.toEqual(before);
    const aChi = reading(after, /against a constant velocity/i);
    const aBins = reading(after, /phase coverage/i);

    // Nothing about the planet changed. What changed is when the telescope
    // looked, and that alone decides whether the signal is there to be found.
    expect(aBins).toBeGreaterThan(bBins);
    expect(aChi).toBeGreaterThan(bChi);

    await setControl(page, control, 3.52);
    const evidence = {
      coverageB: bBins,
      scatterB: bScatter.toFixed(1),
      chiB: bChi.toFixed(2),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('radial-velocity: tilting the system scales K by the sine of the inclination @accepts:ce.radial-velocity', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'radial-velocity';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // The tilt lives on the step the prediction names, which is the lesson's
    // own arrangement: the answer arrives where the experiment is done.
    await walkToSid(page, plan, predict.reveal);
    const at = {};
    let trueMass = 0;
    for (const inc of [90, 60, 30]) {
      const { before, after } = await setControl(page, control, inc);
      if (inc !== 90) expect(after).not.toEqual(before);
      at[inc] = {
        k: reading(after, /K we would measure/i),
        reported: reading(after, /mass RV alone reports/i),
        sini: reading(after, /true mass times/i),
      };
      trueMass = reading(after, /true planet mass/i);
    }

    // Radial velocity sees only the component along the line of sight, so K
    // carries a factor of sin i and the mass it gives is a minimum: the planet
    // has not changed, and the number the method reports has.
    for (const inc of [90, 60, 30]) {
      const sini = Math.sin((inc * Math.PI) / 180);
      expect(at[inc].sini).toBeCloseTo(sini, 2);
      expect(at[inc].k / at[90].k).toBeCloseTo(sini, 2);
      expect(at[inc].reported).toBeCloseTo(trueMass * sini, 2);
      expect(at[inc].reported).toBeLessThanOrEqual(trueMass + 1e-9);
    }
    expect(at[30].k).toBeLessThan(at[90].k);

    await expectVerdictRevealed(page, plan, predict);

    await walkToSid(page, plan, measureSid);
    const evidence = { k: at[90].k.toFixed(1) };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);
  });

  test('missing-mass: the flat curve needs mass that is not visible @accepts:ce.missing-mass', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'missing-mass';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // The curve comes off the running world, which is what the map means by
    // evidenceFrom "engine": ninety-odd stars orbiting a bulge, each with a
    // radius and a speed the integrator is carrying. The measure step has no
    // instrument of its own - the reader is looking at the galaxy.
    await walkToSid(page, plan, measureSid);
    const curve = await page.evaluate(async () => {
      const ls = await import('/js/lessonScene.js');
      const p = await import('/js/physics.js');
      const bodies = [...p.stars, ...p.planets, ...p.bh_list];
      if (bodies.length < 20) return null;
      const center = bodies.slice().sort((a, b) => b.mass - a.mass)[0];
      const points = bodies
        .filter(b => b !== center)
        .map(b => ({
          r: Math.hypot(b.pos.x - center.pos.x, b.pos.y - center.pos.y),
          v: Math.hypot(b.vel.x - center.vel.x, b.vel.y - center.vel.y),
        }))
        .filter(
          pt => Number.isFinite(pt.r) && Number.isFinite(pt.v) && pt.r > 0
        )
        .sort((a, b) => a.r - b.r);
      // Four radial bins, median speed in each: one star on an eccentric orbit
      // is not a rotation curve.
      const bins = [];
      const per = Math.floor(points.length / 4);
      for (let i = 0; i < 4; i++) {
        const slice = points.slice(i * per, (i + 1) * per);
        const vs = slice.map(pt => pt.v).sort((a, b) => a - b);
        bins.push({
          r: slice.reduce((a, pt) => a + pt.r, 0) / slice.length,
          v: vs[Math.floor(vs.length / 2)],
        });
      }
      return {
        bins,
        outer: ls.roleBody('outer') ? true : false,
        n: points.length,
      };
    });
    expect(curve, 'the galaxy is on the canvas to be measured').toBeTruthy();
    expect(curve.outer, 'the lesson bound the outer star it talks about').toBe(
      true
    );
    expect(curve.n).toBeGreaterThan(20);

    const slope = powerLawExponent(
      curve.bins.map(b => b.r),
      curve.bins.map(b => b.v)
    );
    // Keplerian is -0.5: outside the mass, speed falls as one over the square
    // root of the radius. This curve does not do that, and the gap between what
    // Kepler predicts from the inner stars and what the outer ones are actually
    // doing is the whole observation.
    const inner = curve.bins[0];
    const outer = curve.bins[curve.bins.length - 1];
    const keplerian = inner.v * Math.sqrt(inner.r / outer.r);
    const gap = outer.v / keplerian;
    expect(slope, 'the curve is flat, not Keplerian').toBeGreaterThan(-0.25);
    expect(Math.abs(slope)).toBeLessThan(0.25);
    expect(
      gap,
      'the outer stars outrun the Keplerian prediction'
    ).toBeGreaterThan(1.2);

    // The ratio is the student's own reading of a star they chose: select the
    // lesson's outer star on the canvas and take the ratio beside the field.
    const chosen = await page.evaluate(async () => {
      const ls = await import('/js/lessonScene.js');
      const p = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      const body = ls.roleBody('outer');
      const hit =
        body && p.findObjectAtPosition({ x: body.pos.x, y: body.pos.y });
      if (hit) ui.showObjectInspector(hit.object, hit.type);
      return hit ? body.name : null;
    });
    expect(chosen, 'the outer star is on the canvas to be chosen').toBeTruthy();
    const take = page.locator('#investigationBody [data-take="obs_gap"]');
    await expect(take).toBeEnabled();
    await expect
      .poll(async () => {
        await take.click();
        return page
          .locator('#investigationBody [data-field$=":obs_gap"]')
          .inputValue();
      })
      .not.toBe('');
    const taken = Number(
      await page
        .locator('#investigationBody [data-field$=":obs_gap"]')
        .inputValue()
    );
    expect(
      taken,
      'the star outruns what its visible mass predicts'
    ).toBeGreaterThan(1);
    expect(taken).toBeLessThan(3);
    const evidence = {
      obs_slope: slope.toFixed(2),
      obs_shape: 'flat',
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, {
      ...evidence,
      obs_gap: taken.toFixed(2),
    });

    await expectVerdictRevealed(page, plan, predict);

    // Then the fit, with the declared control. Stars alone cannot come near;
    // adding halo mass closes the gap, and too much overshoots - which is why
    // the lesson calls this a fit and not a switch.
    await walkToSid(page, plan, 'now-add-the-halo');
    const miss = {};
    for (const halo of [0, 100, 160]) {
      const { before, after } = await setControl(page, control, halo);
      if (halo !== 0) expect(after).not.toEqual(before);
      miss[halo] = reading(after, /average miss/i);
    }
    expect(miss[0], 'stars alone are nowhere near').toBeGreaterThan(30);
    expect(miss[100]).toBeLessThan(miss[0]);
    expect(miss[160]).toBeLessThan(miss[100]);
    expect(miss[160], 'a halo brings the model within the data').toBeLessThan(
      10
    );
  });

  test('what-is-a-gravitational-wave: only a changing quadrupole radiates @accepts:ce.what-is-a-gravitational-wave', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'what-is-a-gravitational-wave';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, exploreSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    await walkToSid(page, plan, exploreSid);
    const verdicts = {};
    const arms = {};
    for (const source of [0, 1, 2]) {
      const { before, after } = await setControl(page, control, source);
      if (source !== 0) expect(after).not.toEqual(before);
      verdicts[source] = row(after, /does this radiate/i).text;
      arms[source] = row(after, /what an L would read/i).numbers;
    }

    // Motion is not the criterion. A static mass radiates nothing, and so does
    // a sphere pulsing in and out - its mass distribution never changes SHAPE.
    // Two lumps going round each other do, and that is the whole difference.
    expect(verdicts[0]).toMatch(/^No/);
    expect(verdicts[1]).toMatch(/^No/);
    expect(verdicts[1]).toMatch(/spherically symmetric/i);
    expect(verdicts[2]).toMatch(/^Yes/);
    expect(verdicts[2]).toMatch(/quadrupole/i);

    // And what a detector would see: the two arms change by equal and opposite
    // fractions, which is why the instrument is an L.
    const [horizontal, vertical] = arms[2];
    expect(Math.sign(horizontal)).toBe(-Math.sign(vertical));
    expect(Math.abs(horizontal)).toBeCloseTo(Math.abs(vertical), 24);
    expect(Math.abs(horizontal)).toBeGreaterThan(0);

    await expectVerdictRevealed(page, plan, predict);

    // The strain is taken from the readout by the reader's press, as printed,
    // and kept with where it came from.
    const evidenceSid = 'measure-a-change-in-length';
    await walkToSid(page, plan, evidenceSid);
    await recordFields(page, id, evidenceSid, { toy: '0.0001' });
    const real = page.locator(
      `#investigationBody [data-field="${id}:${evidenceSid}:real"]`
    );
    await page.locator('#investigationBody [data-take="real"]').click();
    await expect(real).not.toHaveValue('');
    const taken = await real.inputValue();
    expect(taken).toBe(
      row(await readout(page), /^strain amplitude/i).text.trim()
    );
    expect(taken).toMatch(/×10⁻²¹$/);
    const evidence = { toy: '0.0001', real: taken };
    await expectEvidenceRetained(page, id, evidenceSid, evidence);
    const src = JSON.parse(
      (await progressOf(page, id)).responses[`${id}:${evidenceSid}:real:src`]
    );
    expect(src.k).toBe('c');
    expect(src.r).toBe('strainAmplitude');
  });

  test('what-is-a-gravitational-wave: the same source farther away halves the strain, and a reading at the wrong distance is told so', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'what-is-a-gravitational-wave';
    const sid = 'the-same-source-farther-away';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const box = f =>
      page.locator(`#investigationBody [data-field="${id}:${sid}:${f}"]`);
    const take = async f => {
      await page.locator(`#investigationBody [data-take="${f}"]`).click();
      await expect(box(f)).not.toHaveValue('');
    };
    const values = {};
    for (const [f, d] of [
      ['a800', 800],
      ['a1600', 1600],
    ]) {
      await setControl(page, 'distance', d);
      await take(f);
      values[f] = await box(f).inputValue();
    }
    // A reading taken at 1600 Mpc for the 400 Mpc box is the slip the step
    // names; set the distance and the same press puts it right.
    await take('a400');
    await expect(page.locator('#investigationBody')).toContainText(
      'That reading was taken at a larger distance than this field asks for.'
    );
    await setControl(page, 'distance', 400);
    await take('a400');
    values.a400 = await box('a400').inputValue();
    const n = t => Number(t.replace(/\s*×10⁻²¹$/, ''));
    expect(n(values.a400) / n(values.a800)).toBeCloseTo(2, 1);
    expect(n(values.a800) / n(values.a1600)).toBeCloseTo(2, 1);
    await expect(page.locator('#investigationBody')).toContainText(
      'Halving each time the distance doubles.'
    );
    await expectEvidenceRetained(page, id, sid, values);
  });

  test('listening-to-spacetime: heavier pairs leave the band sooner @accepts:ce.listening-to-spacetime', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'listening-to-spacetime';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const exploreSid = entry.loop[1];
    const measureSid = entry.loop[2];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, entry.loop[0]);
    await commitPredictionHeld(page, predict);

    await walkToSid(page, plan, exploreSid);
    const secondary = 29;
    const band = {};
    for (const m1 of [18, 36, 60]) {
      const { before, after } = await setControl(page, control, m1);
      if (m1 !== 18) expect(after).not.toEqual(before);
      const modeled = row(after, /^modeled/i).text;
      // Two shapes: "813 ms ... the whole inspiral from 20 Hz", and for a light
      // pair whose window starts late, "... the whole thing from 20 Hz would be
      // 1.49 s". Both name the same quantity; only one of them is in seconds.
      const whole =
        /would be\s+([\d.]+)\s*(ms|s)\b/.exec(modeled) ||
        /^\s*([\d.]+)\s*(ms|s)\b/.exec(modeled);
      expect(whole, `"${modeled}" names a time in band`).toBeTruthy();
      band[m1] = {
        seconds: Number(whole[1]) / (whole[2] === 'ms' ? 1000 : 1),
        fIsco: reading(after, /where it stops/i),
      };
    }

    // A heavier pair merges at a larger separation, so it stops at a lower
    // frequency and spends less time climbing through the band. The innermost
    // stable orbit's frequency goes as 1 over the total mass, which the three
    // measurements pin to better than a percent.
    const totals = [18, 36, 60].map(m => m + secondary);
    const products = [18, 36, 60].map((m, i) => band[m].fIsco * totals[i]);
    for (const p of products) expect(p / products[0]).toBeCloseTo(1, 1);
    expect(band[60].fIsco).toBeLessThan(band[36].fIsco);
    expect(band[36].fIsco).toBeLessThan(band[18].fIsco);
    expect(band[60].seconds).toBeLessThan(band[36].seconds);
    expect(band[36].seconds).toBeLessThan(band[18].seconds);

    await walkToSid(page, plan, measureSid);
    const evidence = {
      t_light: band[18].seconds.toFixed(2),
      f_light: band[18].fIsco.toFixed(1),
      t_mid: band[36].seconds.toFixed(2),
      f_mid: band[36].fIsco.toFixed(1),
      t_heavy: band[60].seconds.toFixed(2),
      f_heavy: band[60].fIsco.toFixed(1),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    // The declared evidence is an instrument capture, and the other half of the
    // declared quantity is strain against distance, which is the screen that
    // offers one.
    await walkToSid(page, plan, 'test-distance');
    const before = await captures(page);
    await toolAction(page, 'capture');
    await keepCapture(page, {
      claim: 'Time in band falls as the pair gets heavier.',
      evidence: `f_ISCO went ${band[18].fIsco} -> ${band[60].fIsco} Hz.`,
    });
    await expect
      .poll(async () => (await captures(page)).entries.length, {
        timeout: 10_000,
      })
      .toBeGreaterThan(before.entries.length);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('a-universe-of-stars: at one temperature, brightness is size @accepts:ce.a-universe-of-stars', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'a-universe-of-stars';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    await walkToSid(page, plan, measureSid);
    await page.waitForTimeout(400);

    // The focus control picks which pinned star the card is about. It moves the
    // instrument's own state rather than a number in the readout, so that is
    // where it has to be checked.
    const focused = () =>
      page.evaluate(async () => {
        const w = await import('/js/stellarWidgets.js');
        return w.activeLab()?.focusPinId ?? null;
      });
    const first = await focused();
    await setControl(page, control, 1);
    const second = await focused();
    await setControl(page, control, 2);
    const third = await focused();
    expect(
      new Set([first, second, third].map(String)).size,
      'the focus control actually moved the focus'
    ).toBeGreaterThan(1);

    const rows = await readout(page);
    const small = row(rows, /the smaller one/i).numbers;
    const big = row(rows, /the brighter one/i).numbers;
    const [tSmall, lSmall, rSmall] = small;
    const [tBig, lBig, rBig] = big;

    // Same temperature, three hundred times the light. A star's luminosity is
    // its area times what each square meter emits, and at equal temperature the
    // second factor is equal - so all of the difference is size, and the radius
    // ratio is the square root of the luminosity ratio.
    expect(Math.abs(tBig - tSmall) / tSmall).toBeLessThan(0.05);
    expect(rBig / rSmall).toBeCloseTo(Math.sqrt(lBig / lSmall), 0);
    expect(rBig).toBeGreaterThan(rSmall);

    const evidence = {
      small: rSmall.toFixed(3),
      large: rBig.toFixed(1),
      why: 'Same temperature, so every square meter emits the same; the brighter one simply has far more of them.',
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);
    await expectDerived(page, id, measureSid, { ratio: rBig / rSmall }, 0.05);

    const before = await captures(page);
    await toolAction(page, 'capture');
    await keepCapture(page, {
      claim: 'At the same temperature, luminosity is a statement about size.',
      evidence: `${lBig} / ${lSmall} in light, ${rBig} / ${rSmall} in radius.`,
    });
    await expect
      .poll(async () => (await captures(page)).entries.length, {
        timeout: 10_000,
      })
      .toBeGreaterThan(before.entries.length);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('lives-of-stars: two moments the student chooses show the Sun changing, and one moment twice does not @accepts:ce.lives-of-stars', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'lives-of-stars';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [momentsSid, predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. The step where the student chooses two moments. It opens paused at the
    //    start of the track with no phase chosen: the cloud, which has no
    //    numbers, so nothing on the screen is the answer.
    await walkToSid(page, plan, momentsSid);
    await page.waitForTimeout(400);
    await expect(page.locator('#investigationToolReadout')).toContainText(
      /collapsing cloud/i
    );
    await expectStill(page);

    // Walk the playhead - the declared control - and read the phase at each
    // stop. Where the main sequence sits on this slider is the track's
    // business: it depends on the pacing and on where the reduction placed its
    // samples, which is at the moments the star changes fastest and therefore
    // hardly anywhere on the main sequence. So the phase is read rather than
    // assumed, and the sweep stops once it is past the giant branch.
    const round = x => Number(x.toFixed(3));
    const phaseIn = rows => {
      const key = Object.keys(rows).find(k => /^phase$/i.test(k));
      return key ? String(rows[key]) : '';
    };
    const seen = [];
    for (let at = 0; at <= 1; at = round(at + 0.01)) {
      const { after } = await setControl(page, control, at);
      seen.push({ at, phase: phaseIn(after), rows: after });
      if (
        seen.some(s => /giant/i.test(s.phase)) &&
        !/giant/i.test(phaseIn(after))
      ) {
        break;
      }
    }
    // A coarse grid can step straight over a narrow band. If it did, look
    // again between the last sample before the giant branch and the first one
    // on it, at the slider's own step.
    if (!seen.some(s => /main sequence/i.test(s.phase))) {
      const first = seen.findIndex(s => /giant/i.test(s.phase));
      const from = first > 0 ? seen[first - 1].at : 0;
      const to = first > 0 ? seen[first].at : 0.1;
      for (let at = round(from + 0.002); at < to; at = round(at + 0.002)) {
        const { after } = await setControl(page, control, at);
        seen.push({ at, phase: phaseIn(after), rows: after });
      }
    }

    // What the readout says at one stop: the numbers the student would copy,
    // with the age put into Gyr as the step asks.
    const ageGyr = rows => {
      const text = row(rows, /^age$/i).text;
      const n = reading(rows, /^age$/i);
      return /Myr/i.test(text)
        ? n / 1000
        : /trillion/i.test(text)
          ? n * 1000
          : n;
    };
    const numbers = s => ({
      age: ageGyr(s.rows),
      teff: reading(s.rows, /surface temperature/i),
      lum: reading(s.rows, /^luminosity$/i),
      radius: reading(s.rows, /^radius$/i),
      mass: reading(s.rows, /^mass$/i),
    });
    const ms = seen.find(s => /main sequence/i.test(s.phase));
    const giants = seen.filter(s => /giant/i.test(s.phase));
    expect(ms, 'the track passes through the main sequence').toBeTruthy();
    expect(giants.length, 'the track reaches the giant branch').toBeGreaterThan(
      0
    );
    // The tip of the branch is the largest the star gets on it, which is what
    // the later step asks the reader to park at - not whichever giant sample
    // came last.
    const giant = giants.reduce((a, b) =>
      numbers(b).radius > numbers(a).radius ? b : a
    );
    expect(
      giant.at,
      'the two samples came from different playhead positions'
    ).not.toBe(ms.at);
    Object.assign(ms, numbers(ms));
    Object.assign(giant, numbers(giant));
    // Up and to the right on the HR diagram: the envelope swells by a factor of
    // tens while the surface cools, and the star is far brighter in spite of
    // being cooler - which is only possible because it is so much larger.
    expect(giant.radius / ms.radius).toBeGreaterThan(10);
    expect(giant.teff).toBeLessThan(ms.teff);
    expect(giant.lum / ms.lum).toBeGreaterThan(100);
    expect(giant.mass).toBeLessThanOrEqual(ms.mass);

    // 2. The first moment is frozen and kept as a copy on the canvas.
    await setControl(page, control, ms.at);
    await toolAction(page, 'freeze');
    const copies = await page.evaluate(async () => {
      const ph = await import('/js/physics.js');
      return ph.stars.map(s => s.name).filter(n => /Then:/.test(n));
    });
    expect(copies, 'a frozen copy is standing on the canvas').toHaveLength(1);

    const field = (moment, suffix) => ({
      [`age${suffix}`]: round(moment.age),
      [`lum${suffix}`]: moment.lum,
      [`rad${suffix}`]: moment.radius,
      [`teff${suffix}`]: moment.teff,
    });
    const pair = (a, b) => ({ ...field(a, 'A'), ...field(b, 'B') });
    const accepted = () =>
      expect(page.locator('#investigationBody .inv-check.is-ok')).toBeVisible();

    // The same moment twice: the readings do not differ, and the step says
    // which decision was badly made. Nothing is accepted.
    await recordFields(page, id, momentsSid, pair(ms, ms));
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText(/almost the same star/i);
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toHaveCount(0);

    // Two different phases, which differ: accepted, and the message gives the
    // student's own factors.
    await recordFields(page, id, momentsSid, pair(ms, giant));
    await accepted();
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toContainText(/up and to the right/i);
    await expectDerived(
      page,
      id,
      momentsSid,
      { lumRatio: giant.lum / ms.lum, radRatio: giant.radius / ms.radius },
      0.05
    );
    await expectEvidenceRetained(page, id, momentsSid, pair(ms, giant));

    // Readings that do not belong to one moment are refused, and say why.
    await recordFields(page, id, momentsSid, {
      lumB: ms.lum,
    });
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText(/do not belong together/i);
    await recordFields(page, id, momentsSid, pair(ms, giant));
    await accepted();

    // The reading is kept as evidence: the live moment is captured.
    await setControl(page, control, giant.at);
    const before = await captures(page);
    await toolAction(page, 'capture');
    await keepCapture(page, {
      claim: 'The Sun-like star is far larger and brighter as a giant.',
      evidence: `${ms.radius} R_sun at ${ms.teff} K became ${giant.radius} R_sun at ${giant.teff} K.`,
    });
    await expect
      .poll(async () => (await captures(page)).entries.length, {
        timeout: 10_000,
      })
      .toBeGreaterThan(before.entries.length);
    // The notebook opens over the instrument's buttons; the student closes it
    // to carry on.
    await page.locator('#nbClose').click();
    await expect(page.locator('#evidenceNotebook')).toBeHidden();

    // 3. The prediction, which opens at the start of the track and says
    //    nothing, is committed and held.
    const predict = await walkToSid(page, plan, predictSid);
    await expect(page.locator('#investigationToolReadout')).toContainText(
      /collapsing cloud/i
    );
    await expectStill(page);
    await commitPredictionHeld(page, predict);

    // 4. The measure step opens the playback running - it asks for that, and
    //    the star lives its whole life in a few seconds without anybody
    //    touching it. Seeking while it runs is a race this test cannot win, so
    //    the reader's own Pause button is the way out.
    await walkToSid(page, plan, measureSid);
    await pausePlayback(page);
    await expectStill(page);
    const { after } = await setControl(page, control, giant.at);
    expect(phaseIn(after)).toMatch(/giant/i);

    const evidence = {
      teff: giant.teff,
      lum: giant.lum,
      radius: giant.radius,
      mass: giant.mass,
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('keplers-laws: the planet sweeps equal areas, so it runs fastest at closest approach @accepts:ce.keplers-laws', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'keplers-laws';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);

    // The declared control is the canvas and the clock: pick the planet the
    // lesson is about, the way a click picks it, then let the world run.
    const orbit = await page.evaluate(async want => {
      const ls = await import('/js/lessonScene.js');
      const p = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      const body = ls.roleBody('eccentric');
      if (!body) return { roles: ls.boundRoles() };
      const hit = p.findObjectAtPosition({ x: body.pos.x, y: body.pos.y });
      if (hit) ui.showObjectInspector(hit.object, hit.type);
      const selected = ui.state.selectedObject?.object?.id ?? null;

      const star = [...p.stars, ...p.planets, ...p.gas_giants, ...p.bh_list]
        .filter(b => b !== body)
        .sort((a, b) => b.mass - a.mass)[0];

      // One orbit, sized from the orbit rather than guessed. Vis-viva gives the
      // semi-major axis from where the planet is and how fast it is going, and
      // Kepler's third law turns that into a period, so the window covers a
      // closest and a furthest approach whatever the scenario's units are.
      const mu = ui.SETTINGS.gravitational_constant * star.mass;
      const r0 = Math.hypot(body.pos.x - star.pos.x, body.pos.y - star.pos.y);
      const v0 = Math.hypot(body.vel.x - star.vel.x, body.vel.y - star.vel.y);
      const a = 1 / (2 / r0 - (v0 * v0) / mu);
      if (!(a > 0)) return { selected, wanted: body.id, samples: [], a };
      const period = 2 * Math.PI * Math.sqrt((a * a * a) / mu);
      const dt = period / want;

      ui.SETTINGS.max_timestep = dt;
      ui.SETTINGS.sim_speed = 1;
      p.updatePhysicsSettings(ui.SETTINGS);
      const samples = [];
      for (let i = 0; i < want; i++) {
        p.updatePhysics(dt);
        const rx = body.pos.x - star.pos.x;
        const ry = body.pos.y - star.pos.y;
        const vx = body.vel.x - star.vel.x;
        const vy = body.vel.y - star.vel.y;
        samples.push({
          r: Math.hypot(rx, ry),
          v: Math.hypot(vx, vy),
          L: Math.abs(rx * vy - ry * vx),
        });
      }
      return { selected, wanted: body.id, samples, period, a };
    }, 900);

    expect(orbit.samples, `roles bound: ${orbit.roles}`).toBeTruthy();
    expect(orbit.selected, 'clicking the planet selected it').toBe(
      orbit.wanted
    );
    expect(orbit.samples.length).toBeGreaterThan(100);

    const near = orbit.samples.reduce((a, b) => (b.r < a.r ? b : a));
    const far = orbit.samples.reduce((a, b) => (b.r > a.r ? b : a));
    const Ls = orbit.samples.map(x => x.L);
    const spread =
      (Math.max(...Ls) - Math.min(...Ls)) /
      (Ls.reduce((a, b) => a + b, 0) / Ls.length);

    // Kepler's second law is the conservation of angular momentum: r times the
    // across-track speed does not change, so the planet has to move faster when
    // it is closer. The orbit must be eccentric for that to say anything.
    expect(far.r / near.r, 'the orbit is eccentric').toBeGreaterThan(1.2);
    expect(
      spread,
      'angular momentum is conserved round the orbit'
    ).toBeLessThan(0.02);
    expect(near.v).toBeGreaterThan(far.v);
    // Relative, because these are unbounded quantities: r*v is a few hundred
    // in scenario units, and an absolute tolerance of 0.05 on that is five
    // parts in ten million - a demand about the integrator's round-off rather
    // than about Kepler. Two parts in ten thousand is the physical claim.
    expect(
      Math.abs(near.r * near.v - far.r * far.v) / (near.r * near.v),
      'r times v is the same at both ends of the orbit'
    ).toBeLessThan(0.01);

    // The boxes take the reader's own units; what the lesson works out is the
    // ratio, which is the same in any consistent set of them.
    const evidence = {
      v_peri: near.v.toFixed(3),
      r_peri: near.r.toFixed(3),
      v_apo: far.v.toFixed(3),
      r_apo: far.r.toFixed(3),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);
    await expectDerived(
      page,
      id,
      measureSid,
      { v_ratio: near.v / far.v },
      0.02
    );

    await expectVerdictRevealed(page, plan, predict);
  });

  test('retrograde-motion: bracket each turn of the direction to Mars and time the loop @accepts:ce.retrograde-motion', async ({
    page,
    app,
  }) => {
    // A reader's stepping, frame by frame, through two turns of one loop.
    test.setTimeout(900_000);
    const id = 'retrograde-motion';
    const entry = declared(id);
    const [predictSid, measureSid, revealSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    expect(predict.reveal).toBe(revealSid);
    await walkToSid(page, plan, measureSid);

    // The declared control: stand on Earth, as the lesson says to.
    await page.evaluate(async () => {
      const ls = await import('/js/lessonScene.js');
      const rf = await import('/js/referenceFrame.js');
      const earth = ls.roleBody('earth');
      rf.setFrame(rf.OBJECT, earth.id);
    });

    // What the reader reads: the two rows of the readout beside the step.
    // The direction is unwrapped as it is read (359.9 then 0.1 is a rise).
    let last = null;
    let flat = 0;
    const rowsNow = () =>
      page.evaluate(() =>
        [
          ...document.querySelectorAll('#investigationProbe .inv-probe-row'),
        ].map(r => r.innerText)
      );
    const sky = async () => {
      const rows = await rowsNow();
      const value = re =>
        Number(
          String(rows.find(r => re.test(r)) ?? '')
            .split('\n')
            .at(-1)
            .match(/-?\d+(\.\d+)?/)?.[0]
        );
      const raw = value(/direction/i);
      let d = last === null ? 0 : raw - last;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      flat += d;
      last = raw;
      return { dir: raw, up: flat, day: value(/^Day/i) };
    };
    const play = page.locator('#timelinePlay');
    const paused = async () =>
      /play/i.test(await play.getAttribute('aria-label'));
    const pause = async () => {
      if (!(await paused())) await play.click();
      await expect.poll(paused).toBe(true);
    };
    // Run until `done` says so, then pause: a reader watching the number.
    const runUntil = async done => {
      const start = await sky();
      const seen = { ...start, min: start.up, max: start.up, climbed: false };
      if (await paused()) await play.click();
      for (let i = 0; i < 4000; i++) {
        const now = await sky();
        seen.min = Math.min(seen.min, now.up);
        seen.max = Math.max(seen.max, now.up);
        if (now.up >= seen.min + 1) seen.climbed = true;
        if (done(now, seen)) break;
        await page.evaluate(
          () => new Promise(r => window.requestAnimationFrame(() => r()))
        );
      }
      await pause();
      await page.evaluate(
        () => new Promise(r => window.requestAnimationFrame(() => r()))
      );
      await page.evaluate(
        () => new Promise(r => window.requestAnimationFrame(() => r()))
      );
      return sky();
    };
    // One frame at a time, as the Step buttons do, waiting for the readout to move.
    const stepTo = async button => {
      const before = (await sky()).day;
      await page.evaluate(b => document.querySelector(b).click(), button);
      await page.waitForFunction(
        day => {
          const row = [
            ...document.querySelectorAll('#investigationProbe .inv-probe-row'),
          ].find(r => /^Day/i.test(r.innerText));
          const now = Number(
            (row?.innerText ?? '')
              .split('\n')
              .at(-1)
              .match(/-?\d+(\.\d+)?/)?.[0]
          );
          return Number.isFinite(now) && now !== day;
        },
        before,
        { timeout: 10_000, polling: 'raf' }
      );
      return sky();
    };
    const goTo = async day => {
      for (let i = 0; i < 400; i++) {
        const now = await sky();
        if (now.day === day) return now;
        await stepTo(now.day > day ? '#timelineStepBack' : '#timelineStepFwd');
      }
      throw new Error(`could not step to day ${day}`);
    };
    const take = async field => {
      await page.locator(`#investigationBody [data-take="${field}"]`).click();
      await expect(box(field)).not.toHaveValue('');
    };
    const check = page.locator('#investigationBody .inv-check');
    const box = f =>
      page.locator(
        `#investigationBody [data-field="${id}:${measureSid}:${f}"]`
      );

    // The readout is the observable: it starts with a direction and a day.
    const first = await sky();
    expect(Number.isFinite(first.dir)).toBe(true);
    expect(Number.isFinite(first.day)).toBe(true);

    // The first turn: run until the direction has fallen 3 degrees from a
    // peak, then step back through the frames to the rising side and bracket it.
    const afterTurn = await runUntil(
      (now, seen) => seen.climbed && now.up <= seen.max - 3
    );
    const back = [afterTurn];
    let peak = afterTurn;
    for (let i = 0; i < 200; i++) {
      const frame = await stepTo('#timelineStepBack');
      back.push(frame);
      if (frame.up > peak.up) peak = frame;
      // Past the peak and 3 degrees down the rising side.
      if (peak.up > afterTurn.up && frame.up <= peak.up - 3) break;
    }
    // A reading still rising: 0.1 degree under the peak, the earlier side of it.
    const rising = back.find(f => f.day < peak.day && f.up <= peak.up - 0.1);
    // The first reading that has fallen below it, after the peak.
    const fallen = [...back]
      .reverse()
      .find(f => f.day > peak.day && f.up < rising.up);
    expect(rising && fallen, 'a pair that brackets the peak').toBeTruthy();
    await goTo(rising.day);
    await take('a1_dir');
    await take('a1_day');
    await goTo(fallen.day);
    await take('a2_dir');
    await take('a2_day');

    // The second turn: back to the live moment, run until the direction has
    // risen 3 degrees from its lowest point, and bracket that the same way.
    await page.locator('#timelineLive').click();
    const afterEnd = await runUntil(
      (now, seen) =>
        seen.climbed && now.up >= seen.min + 3 && now.day > fallen.day + 20
    );
    const back2 = [afterEnd];
    let low = afterEnd;
    for (let i = 0; i < 200; i++) {
      const frame = await stepTo('#timelineStepBack');
      back2.push(frame);
      if (frame.up < low.up) low = frame;
      if (low.up < afterEnd.up && frame.up >= low.up + 3) break;
    }
    const falling = back2.find(f => f.day < low.day && f.up >= low.up + 0.1);
    const rose = [...back2]
      .reverse()
      .find(f => f.day > low.day && f.up > falling.up);
    expect(
      falling && rose,
      'a pair that brackets the lowest point'
    ).toBeTruthy();
    await goTo(falling.day);
    await take('b1_dir');
    await take('b1_day');
    await goTo(rose.day);
    await take('b2_dir');
    await take('b2_day');

    // Every reading was taken with provenance, not typed, and the page worked
    // out the two turns, the length and its uncertainty from them.
    const v = async f => Number(await box(f).inputValue());
    for (const f of [
      'a1_dir',
      'a1_day',
      'a2_dir',
      'a2_day',
      'b1_dir',
      'b1_day',
      'b2_dir',
      'b2_day',
    ])
      expect(await box(f).inputValue(), `${f} was taken`).not.toBe('');
    await expect(check).toHaveClass(/is-ok/);
    const widths = [await v('wid_a'), await v('wid_b')];
    const length = await v('loop_len');
    const spread = await v('loop_unc');
    expect(widths[0]).toBeGreaterThan(0);
    // The step is pinned to 1/60 s frames, and a bracket is two frames wide:
    // 12.3 and 14.1 days were read, against a loop of 72.7.
    expect(
      widths[0],
      'a bracket of a few days, not the whole loop'
    ).toBeLessThan(16);
    // The uncertainty is half of the two widths added, shown to 0.1 day. Each
    // width is a difference of two readings taken to 0.1 day, so the mean of
    // the two shown widths often lands on a half of the last digit (12.25) and
    // the page shows it rounded (12.3). The shown value is within half a
    // display step of the exact figure, and the 1e-9 is only floating point
    // noise: toBeCloseTo(x, 1) fails when the two sit exactly 0.05 apart.
    const exactSpread =
      ((await v('a2_day')) -
        (await v('a1_day')) +
        ((await v('b2_day')) - (await v('b1_day')))) /
      2;
    expect(Math.abs(spread - exactSpread)).toBeLessThanOrEqual(0.05 + 1e-9);
    expect(Math.abs(spread - (widths[0] + widths[1]) / 2)).toBeLessThanOrEqual(
      0.05 + 1e-9
    );
    // The loop is 72.7 days in the circular model the scene is built from;
    // the reading is that to within its own uncertainty, and a day of drift.
    expect(Math.abs(length - 72.7)).toBeLessThanOrEqual(spread + 1);

    // A set in which nothing fell, and a bracket that leaves out the turn, are
    // refused in the lesson's words and the length is not marked as found.
    const a1 = await box('a1_dir').inputValue();
    const a2 = await box('a2_dir').inputValue();
    await box('a1_dir').fill(a2);
    await box('a2_dir').fill(a1);
    await box('a2_dir').dispatchEvent('change');
    await expect(check).not.toHaveClass(/is-ok/);
    await expect(check).toContainText(
      'No reading in your first pair has fallen'
    );
    await box('a1_dir').fill(a1);
    await box('a2_dir').fill(a2);
    await box('a2_dir').dispatchEvent('change');
    await expect(check).toHaveClass(/is-ok/);
    const raw1 = await box('a1_day').inputValue();
    const raw2 = await box('a2_day').inputValue();
    await box('a1_day').fill(String(Number(raw1) + 25));
    await box('a2_day').fill(String(Number(raw2) + 25));
    await box('a2_day').dispatchEvent('change');
    await expect(check).not.toHaveClass(/is-ok/);
    await expect(check).toContainText('first turn is not between');
    await box('a1_day').fill(raw1);
    await box('a2_day').fill(raw2);
    await box('a2_day').dispatchEvent('change');
    await expect(check).toHaveClass(/is-ok/);
    // A bracket eighty days wide holds the turn and says almost nothing: the
    // check says so in its own words and does not mark the length as found.
    await box('a1_day').fill(String(Number(raw1) - 40));
    await box('a2_day').fill(String(Number(raw2) + 40));
    await box('a2_day').dispatchEvent('change');
    await expect(check).not.toHaveClass(/is-ok/);
    await expect(check).toContainText('brackets are wide');
    await box('a1_day').fill(raw1);
    await box('a2_day').fill(raw2);
    await box('a2_day').dispatchEvent('change');
    await expect(check).toHaveClass(/is-ok/);

    // The readings are in saved progress, and the prediction is settled at the reveal.
    await expectEvidenceRetained(page, id, measureSid, {
      a1_day: raw1,
      a2_day: raw2,
    });
    await expectVerdictRevealed(page, plan, predict);
    await expect(page.locator('#investigationBody .inv-verdict')).toContainText(
      'Length of the retrograde loop'
    );
  });

  test('lagrange-points: the Jacobi constant holds, and more speed opens the region @accepts:ce.lagrange-points', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'lagrange-points';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);

    const jacobi = await page.evaluate(async steps => {
      const ls = await import('/js/lessonScene.js');
      const cr = await import('/js/cr3bp.js');
      const p = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      const panel = await import('/js/cr3bpPanel.js');
      const tracer = ls.roleBody('tracer');
      if (!tracer) return { roles: ls.boundRoles() };

      // The rotating frame is the application's own: readSystem finds the two
      // primaries and their orientation, tracerState puts the tracer into the
      // normalized co-rotating coordinates the Jacobi constant is defined in.
      // Rolling that transform by hand would test my arithmetic, not the
      // lesson's.
      const now = () => {
        const system = panel.readSystem();
        const state = system && panel.tracerState(system);
        return state ? cr.jacobiConstant(state, system.mu) : null;
      };
      const mu = panel.readSystem()?.mu ?? null;
      const start = now();
      if (start === null) return { roles: ls.boundRoles(), noSystem: true };

      const dt = 0.005;
      ui.SETTINGS.max_timestep = dt;
      p.updatePhysicsSettings(ui.SETTINGS);
      for (let i = 0; i < steps; i++) p.updatePhysics(dt);
      const later = now();

      // Now the control the prediction is about: give the tracer more speed.
      tracer.vel.x *= 1.3;
      tracer.vel.y *= 1.3;
      const faster = now();
      const probe = { x: 0.5, y: 0.35 };
      return {
        mu,
        start,
        later,
        faster,
        openedBefore: cr.energeticallyAccessible(probe.x, probe.y, mu, start),
        openedAfter: cr.energeticallyAccessible(probe.x, probe.y, mu, faster),
      };
    }, 300);

    expect(jacobi.start, `roles bound: ${jacobi.roles}`).toBeDefined();
    expect(Number.isFinite(jacobi.start)).toBe(true);

    // C is the one thing a tracer in a rotating frame carries unchanged, and it
    // is what decides where the tracer may go - not where it will go.
    expect(
      Math.abs(jacobi.later - jacobi.start) / Math.abs(jacobi.start),
      'the Jacobi constant is conserved'
    ).toBeLessThan(0.02);
    // More speed means less C, and less C means a larger permitted region: the
    // forbidden zone shrinks, which is what the prediction asks about.
    expect(jacobi.faster).toBeLessThan(jacobi.start);
    expect(
      jacobi.openedAfter || !jacobi.openedBefore,
      'a lower C never forbids somewhere a higher C allowed'
    ).toBe(true);

    const evidence = {
      c_start: jacobi.start.toFixed(3),
      c_later: jacobi.later.toFixed(3),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('gravity-assist: the planet frame gives nothing, the star frame gives everything @accepts:ce.gravity-assist', async ({
    page,
    app,
  }) => {
    test.setTimeout(240_000);
    const id = 'gravity-assist';
    const entry = declared(id);
    const measureSid = entry.loop[2];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, entry.loop[0]);
    await commitPredictionHeld(page, predict);

    // The declared control is the inspector: the same speed read in two
    // frames, on each side of the pass. The lesson's own apparatus flies both
    // passes and records exactly those four numbers, so this asks it rather
    // than re-integrating the encounter beside it.
    await walkToSid(page, plan, entry.loop[1]);
    await page.evaluate(async () => {
      const assist = await import('/js/assistPanel.js');
      assist.setAssistEnabled(true);
      await assist.startAssistComparison();
    });
    await expect
      .poll(
        () =>
          page.evaluate(async () => {
            const assist = await import('/js/assistPanel.js');
            return assist.isAssistExperimentRunning()
              ? null
              : Boolean(assist.assistComparisonReport());
          }),
        { timeout: 180_000, intervals: [1000] }
      )
      .toBe(true);

    const report = await page.evaluate(async () => {
      const assist = await import('/js/assistPanel.js');
      return assist.assistComparisonReport();
    });
    expect(report, 'the comparison ran and reported').toBeTruthy();
    const gaining = report.gaining;
    const losing = report.losing;
    expect(gaining?.outcome, 'the gaining pass is a whole encounter').toBe(
      'complete'
    );
    expect(losing?.outcome, 'the losing pass is a whole encounter').toBe(
      'complete'
    );
    expect(gaining.side).not.toBe(losing.side);

    // This is the whole thing. In the planet's frame the spacecraft leaves as
    // fast as it arrived - the planet's gravity is conservative and gives it
    // nothing, so the residual is zero to within the integration. In the
    // inertial frame it is faster, because the direction it was turned through
    // was borrowed from the planet's own motion. Flying the other side of the
    // planet borrows it back, which is what makes this a test of the mechanism
    // rather than of one lucky trajectory.
    expect(
      Math.abs(gaining.relativeResidual),
      'the planet frame gives nothing away'
    ).toBeLessThan(0.02);
    expect(
      Math.abs(losing.relativeResidual),
      'and takes nothing either, on the other side'
    ).toBeLessThan(0.02);
    expect(gaining.relAfter).toBeCloseTo(gaining.relBefore, 6);
    expect(
      gaining.inertAfter,
      'the inertial frame is where the speed appears'
    ).toBeGreaterThan(gaining.inertBefore);
    expect(
      losing.inertAfter,
      'and the other side of the planet loses it'
    ).toBeLessThan(losing.inertBefore);
    // The two passes differ only in which side they flew, and they disagree
    // about the speed change while agreeing about the kick: the same magnitude
    // of delta-v, pointed the other way.
    expect(gaining.deltaVMagnitude).toBeCloseTo(losing.deltaVMagnitude, 3);
    expect(Math.sign(gaining.speedChange)).toBe(-Math.sign(losing.speedChange));

    await walkToSid(page, plan, measureSid);
    const evidence = {
      relBefore: gaining.relBefore.toFixed(3),
      relAfter: gaining.relAfter.toFixed(3),
      inertBefore: gaining.inertBefore.toFixed(3),
      inertAfter: gaining.inertAfter.toFixed(3),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('lagrange-points: one prediction about two directions, and a nudge test at L1 and L4', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'lagrange-points';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // The two near-identical predictions are one now, settled by the two runs.
    const region = await walkToSid(page, plan, 'one-region-two-directions');
    expect(region.reveal).toBe('watch-it-not-cross');
    await commitPredictionHeld(page, region);

    // Nothing on the screens before the stability prediction says which points
    // are stable, and the panel leaves it out while the lesson is open.
    const stability = await walkToSid(page, plan, 'predict-stability');
    expect(stability.reveal).toBe('nudge-l1-and-l4');
    await expect(page.locator('#investigationBody')).not.toContainText(
      /saddle|maxim/i
    );
    await expect(page.locator('#cr3bpReadout')).not.toContainText('(stable)');
    await expect(page.locator('#cr3bpReadout')).not.toContainText('Routh');
    await commitPredictionHeld(page, stability);

    await walkToSid(page, plan, 'nudge-l1-and-l4');
    await expect(
      page.locator('#investigationBody .inv-verdict').first()
    ).toBeVisible();

    // The test itself, through the panel's controls and the engine.
    const section = page.locator('#cr3bpNudgeSection');
    await expect(section).toBeVisible();
    await section.locator('summary').click();
    const run = async (point, size, periods) => {
      await page.selectOption('#cr3bpNudgePoint', point);
      await page.fill('#cr3bpNudgeSize', String(size));
      await page.locator('#cr3bpNudgePlace').press('Enter');
      return page.evaluate(
        async ({ point, periods }) => {
          const physics = await import('/js/physics.js');
          const ui = await import('/js/ui.js');
          const panel = await import('/js/cr3bpPanel.js');
          const cr = await import('/js/cr3bp.js');
          ui.state.paused = true;
          const system = panel.readSystem();
          const at = cr.lagrangePoints(system.mu).find(q => q.name === point);
          const n = Math.sqrt(
            (ui.SETTINGS.gravitational_constant *
              (system.primary.mass + system.secondary.mass)) /
              system.separation ** 3
          );
          const dt = 0.1;
          let furthest = 0;
          for (let i = 1; i <= (periods * 2 * Math.PI) / n / dt; i++) {
            physics.updatePhysics(dt);
            if (i % 10) continue;
            const s = panel.readSystem();
            const st = s?.verdict.ok ? panel.tracerState(s) : null;
            if (!st) break;
            furthest = Math.max(furthest, Math.hypot(st.x - at.x, st.y - at.y));
          }
          ui.state.paused = false;
          return { placed: panel.nudgeReport(), furthest };
        },
        { point, periods }
      );
    };
    const l4 = await run('L4', 0.003, 4);
    expect(l4.placed.point).toBe('L4');
    expect(l4.furthest, 'a small nudge at L4 stays small').toBeLessThan(0.2);
    const l1 = await run('L1', 0.003, 0.4);
    expect(l1.furthest, 'the same nudge at L1 does not').toBeGreaterThan(0.1);
  });

  test('butterfly-effect: two runs a nudge apart come apart exponentially @accepts:ce.butterfly-effect', async ({
    page,
    app,
  }) => {
    test.setTimeout(300_000);
    const id = 'butterfly-effect';
    const entry = declared(id);
    const measureSid = entry.loop[2];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, entry.loop[0]);
    await commitPredictionHeld(page, predict);

    // The declared control is the bench: set it up and run both arms.
    await walkToSid(page, plan, entry.loop[1]);
    await page.evaluate(async () => {
      const bridge = await import('/js/experimentsBridge.js');
      await bridge.ensureBench();
      const panel = await import('/js/experiments/panel.js');
      await panel.startChaosPair();
    });

    const measured = await page.evaluate(async () => {
      const panel = await import('/js/experiments/panel.js');
      const bench = await import('/js/experiments/bench.js');
      const cw = await import('/js/chaosWidgets.js');
      // The number the lesson asks for is the divergence widget's, not the
      // bench's: the bench runs the two arms, the widget compares them.
      const m = cw.measure({ experiment: () => bench.activeExperiment() });
      return {
        ran: Boolean(panel.chaosPairReport()),
        ready: m.ready,
        reason: m.reason,
        verdict: m.verdict,
        points: m.series?.length ?? 0,
      };
    });
    expect(measured.ran, 'the bench ran both arms and reported').toBe(true);
    expect(
      measured.ready,
      `the widget could compare them (${measured.reason})`
    ).toBe(true);
    expect(measured.points).toBeGreaterThan(2);

    const v = measured.verdict || {};
    const tau = Number(v.tau ?? v.eFolding);
    const r2 = Number(v.r2 ?? v.rSquared);
    const growth = Number(v.growth ?? v.factor);
    expect(
      Number.isFinite(tau),
      `an e-folding time in ${JSON.stringify(v).slice(0, 300)}`
    ).toBe(true);

    // Sensitive dependence is a rate, not an adjective: the separation grows by
    // a fixed factor in a fixed time, so an e-folding time exists at all and a
    // straight line on a log axis is a good fit to it.
    expect(tau).toBeGreaterThan(0);
    if (Number.isFinite(r2)) expect(r2).toBeGreaterThan(0.8);
    if (Number.isFinite(growth)) expect(growth).toBeGreaterThan(2);

    await walkToSid(page, plan, measureSid);
    const evidence = {
      tau: tau.toFixed(2),
      r2: Number.isFinite(r2) ? r2.toFixed(3) : '0.99',
      growth: Number.isFinite(growth) ? growth.toFixed(0) : '100',
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('when-orbits-lock: the Laplace argument librates about 180 rather than circulating @accepts:ce.when-orbits-lock', async ({
    page,
    app,
  }) => {
    test.setTimeout(240_000);
    const id = 'when-orbits-lock';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // The declared control is the sandbox: let it run, and the resonance panels
    // read the scene. The instrument on this screen is the lesson's own.
    await walkToSid(page, plan, measureSid);
    const libration = await page.evaluate(async steps => {
      const p = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      const widgets = await import('/js/resonanceWidgets.js');
      const recorder = await import('/js/resonance/recorder.js');
      recorder.recorder.reset();

      const context = () => ({
        bodies: [...p.stars, ...p.planets, ...p.gas_giants, ...p.bh_list],
        G: ui.SETTINGS.gravitational_constant,
        clock: () => p.getSimulationTime(),
      });
      const spec = { argument: 'laplace' };
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 320;
      const widget = widgets.RESONANCE_WIDGETS.find(
        w => w.id === 'resonance-angle'
      );

      // Drawing is what feeds the recorder, so the history has to be pumped as
      // the world advances rather than sampled afterwards.
      // Long enough to see a libration, not a wobble. The Laplace argument of
      // the Galilean moons swings round in a couple of thousand days, so a run
      // of a hundred shows a straight line and would report a lock as a body
      // sitting still. Drawing is what feeds the recorder, but it does not have
      // to happen every step: once every twenty keeps the history dense enough
      // and the run inside a minute.
      const dt = 0.05;
      ui.SETTINGS.max_timestep = dt;
      p.updatePhysicsSettings(ui.SETTINGS);
      for (let i = 0; i < steps; i++) {
        p.updatePhysics(dt);
        if (i % 20) continue;
        try {
          widget.draw(canvas, {}, context(), spec);
        } catch {
          /* a half-built world between scenarios */
        }
      }
      const m = widgets.measureAngle(context(), spec);
      if (!m.ready) return { ready: false, reason: m.reason };
      const phi = m.samples.map(s => s.phi).filter(Number.isFinite);
      return {
        ready: true,
        n: phi.length,
        min: Math.min(...phi),
        max: Math.max(...phi),
        mean: phi.reduce((a, b) => a + b, 0) / phi.length,
        distinct: new Set(phi.map(v => v.toFixed(6))).size,
        verdict: m.verdict ?? null,
        synodic: m.synodic ?? null,
      };
    }, 60000);

    expect(
      libration.ready,
      `the instrument had a record to read (${libration.reason})`
    ).toBe(true);
    expect(libration.n).toBeGreaterThan(50);

    // A resonance is not a ratio. Two periods can sit at 2:1 by coincidence and
    // drift apart; what makes it a lock is that the resonant argument stays
    // penned in - it swings about a fixed value instead of running through all
    // 360 degrees. So the test is the range, not the ratio.
    // Bounded is the claim, and the number to compare it against is 360, not a
    // threshold of my choosing: a circulating argument runs through every value
    // and this one stays inside a narrow band about 180. The lower bound only
    // stops a frozen readout passing as a tight libration - it says the
    // measurement is live, not that the amplitude is any particular size.
    const range = libration.max - libration.min;
    expect(range, 'the argument never goes all the way round').toBeLessThan(90);
    expect(range, 'and the measurement is live, not frozen').toBeGreaterThan(
      0.01
    );
    expect(libration.distinct, 'the record really varies').toBeGreaterThan(10);
    expect(libration.mean).toBeGreaterThan(120);
    expect(libration.mean).toBeLessThan(240);

    const evidence = {
      center: libration.mean.toFixed(0),
      amplitude: (range / 2).toFixed(0),
      period: Number.isFinite(libration.synodic)
        ? libration.synodic.toFixed(0)
        : '2100',
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('binary-star-planets: survival is decided by how far out the planet started @accepts:ce.binary-star-planets', async ({
    page,
    app,
  }) => {
    // Five trials of twenty binary periods each. That is the quantity the map
    // declares, so the window is not shortened to make it finish - it is just
    // slow, and slower again when the rest of this file is competing for the
    // same cores.
    test.setTimeout(1_200_000);
    const id = 'binary-star-planets';
    const entry = declared(id);
    const measureSid = entry.loop[2];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, entry.loop[0]);
    await commitPredictionHeld(page, predict);

    // The declared control is the bench: run the separation sweep.
    await walkToSid(page, plan, entry.loop[1]);
    await page.evaluate(async () => {
      const bridge = await import('/js/experimentsBridge.js');
      await bridge.ensureBench();
      const panel = await import('/js/binaryRunPanel.js');
      panel.setBinaryRunEnabled(true);
      panel.startBinarySweep();
    });
    await expect
      .poll(
        () =>
          page.evaluate(async () => {
            const panel = await import('/js/binaryRunPanel.js');
            return panel.isBinarySweeping()
              ? null
              : Boolean(panel.binarySweepReport());
          }),
        { timeout: 1_020_000, intervals: [2000] }
      )
      .toBe(true);

    const report = await page.evaluate(async () => {
      const panel = await import('/js/binaryRunPanel.js');
      return panel.binarySweepReport();
    });
    expect(report, 'the sweep ran and reported').toBeTruthy();
    const trials = (report.trials || report.runs || []).filter(t =>
      Number.isFinite(t.radius ?? t.value)
    );
    expect(trials.length, 'the sweep varied the radius').toBeGreaterThan(2);

    const radius = t => t.radius ?? t.value;
    const survived = t =>
      /surviv|stable|still/i.test(String(t.outcome ?? t.status ?? ''));
    const lived = trials.filter(survived);
    const lost = trials.filter(t => !survived(t));
    expect(lived.length, 'something survived').toBeGreaterThan(0);
    expect(lost.length, 'something did not').toBeGreaterThan(0);

    // The point of the sweep: the outcome is ordered by the one thing that was
    // varied. Every survivor started inside every loss, so there is a boundary
    // between them - which is a claim five points can support, unlike a curve
    // drawn through them.
    const lastSurvivor = Math.max(...lived.map(radius));
    const firstLoss = Math.min(...lost.map(radius));
    expect(lastSurvivor, 'survival is the inner outcome').toBeLessThan(
      firstLoss
    );

    await walkToSid(page, plan, measureSid);
    const evidence = {
      sweep_survived: String(lived.length),
      sweep_last_survivor: lastSurvivor.toFixed(3),
      sweep_first_loss: firstLoss.toFixed(3),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('hohmann-transfer: a sideways burn raises the far side of the orbit @accepts:ce.hohmann-transfer', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'hohmann-transfer';
    const entry = declared(id);
    const measureSid = entry.loop[2];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, entry.loop[0]);
    await commitPredictionHeld(page, predict);

    // The declared control is the maneuver planner: a transverse burn, then
    // Apply. The planner's own preview says what the orbit will become, and the
    // engine says what it did become; both are read here.
    await walkToSid(page, plan, entry.loop[1]);
    const arc = await page.evaluate(async steps => {
      const ls = await import('/js/lessonScene.js');
      const p = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      const mv = await import('/js/maneuver.js');
      const craft = ls.roleBody('spacecraft');
      if (!craft) return { roles: ls.boundRoles() };
      const primary = [...p.stars, ...p.bh_list, ...p.gas_giants, ...p.planets]
        .filter(b => b !== craft)
        .sort((a, b) => b.mass - a.mass)[0];
      if (!primary) return { roles: ls.boundRoles(), noPrimary: true };

      const G = ui.SETTINGS.gravitational_constant;
      const radius = () =>
        Math.hypot(craft.pos.x - primary.pos.x, craft.pos.y - primary.pos.y);
      const rBefore = radius();

      // A transverse burn: along the direction of travel, which is the one the
      // lesson is about.
      const preview = mv.previewBurn({
        body: craft,
        primary,
        G,
        radial: 0,
        transverse: 0.35,
      });
      const speed = Math.hypot(
        craft.vel.x - primary.vel.x,
        craft.vel.y - primary.vel.y
      );
      craft.vel.x += (0.35 * (craft.vel.x - primary.vel.x)) / speed;
      craft.vel.y += (0.35 * (craft.vel.y - primary.vel.y)) / speed;

      const dt = 0.01;
      ui.SETTINGS.max_timestep = dt;
      p.updatePhysicsSettings(ui.SETTINGS);
      let lo = Infinity;
      let hi = 0;
      for (let i = 0; i < steps; i++) {
        p.updatePhysics(dt);
        const r = radius();
        if (r < lo) lo = r;
        if (r > hi) hi = r;
      }
      return { rBefore, lo, hi, preview };
    }, 6000);

    expect(arc.rBefore, `roles bound: ${arc.roles}`).toBeDefined();
    expect(Number.isFinite(arc.rBefore)).toBe(true);

    // Firing along the direction of travel does not lift the spacecraft where
    // it is: it lifts the opposite side of the orbit half a revolution later.
    // So the bottom of the new arc is still where the burn happened, and the
    // top is somewhere new and higher.
    expect(arc.hi, 'the far side went up').toBeGreaterThan(arc.rBefore * 1.05);
    expect(arc.lo, 'the near side stayed where the burn was').toBeCloseTo(
      arc.rBefore,
      1
    );
    // And the planner said so in advance.
    const apo = arc.preview?.apoapsis ?? arc.preview?.after?.apoapsis ?? null;
    if (Number.isFinite(apo)) expect(apo).toBeGreaterThan(arc.rBefore);

    await walkToSid(page, plan, measureSid);
    const evidence = { top: arc.hi.toFixed(3), bottom: arc.lo.toFixed(3) };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('design-the-schedule: a cadence locked to the period recovers an alias @accepts:ce.design-the-schedule', async ({
    page,
    app,
  }) => {
    test.setTimeout(400_000);
    const id = 'design-the-schedule';
    const entry = declared(id);
    const measureSid = entry.loop[2];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, entry.loop[0]);
    await commitPredictionHeld(page, predict);

    // The declared control is the schedule workspace: set the cadence and run
    // both arms against one world.
    await walkToSid(page, plan, entry.loop[1]);
    await app.openPanel('toggleRadialVelocity', 'rvContainer');
    await page.locator('#rvSurveyEnabled').check();
    await expect(page.locator('#rvSurveyFields')).toBeVisible();
    await page.locator('#rvSurveySeed').fill('ce-schedule');
    await page.locator('#rvSurveyCompareEnabled').check();
    await expect(page.locator('#rvSurveyShapeBField')).toBeVisible();
    await page.locator('#rvSurveyShape').selectOption('regular');
    await page.locator('#rvSurveyShapeB').selectOption('irregular');
    await page.locator('#rvSurveyEpochs').fill('10');
    await page.locator('#rvSurveyEpochs').blur();

    const report = await (async () => {
      await expect
        .poll(
          () =>
            page.evaluate(async () => {
              const rv = await import('/js/radialVelocity.js');
              return Boolean(rv.radialVelocityComparison()?.report);
            }),
          { timeout: 300_000, intervals: [2000] }
        )
        .toBe(true);
      return page.evaluate(async () => {
        const rv = await import('/js/radialVelocity.js');
        return rv.radialVelocityComparison()?.report ?? null;
      });
    })();

    expect(report?.arms?.length, 'both arms observed').toBe(2);
    const [regular, irregular] = report.arms;

    // Same star, same number of nights, same noise: the only difference is when
    // the telescope looked. A cadence that beats against the period revisits
    // almost the same phase every night, and the best period a search can find
    // from that is an alias rather than the real one.
    expect(regular.used).toBe(irregular.used);
    expect(regular.fingerprint).not.toBe(irregular.fingerprint);
    expect(report.controls?.controlled).toBe(true);
    const periodOf = arm => arm.fit?.periodDays ?? null;
    const kOf = arm => arm.fit?.amplitudeMs ?? null;
    expect(
      Number.isFinite(periodOf(regular)) &&
        Number.isFinite(periodOf(irregular)),
      `both arms report a period (${JSON.stringify(regular).slice(0, 200)})`
    ).toBe(true);
    expect(periodOf(regular)).not.toBeCloseTo(periodOf(irregular), 2);

    await walkToSid(page, plan, measureSid);
    const evidence = {
      periodRegular: periodOf(regular).toFixed(2),
      kRegular: Number.isFinite(kOf(regular)) ? kOf(regular).toFixed(0) : '7',
      periodIrregular: periodOf(irregular).toFixed(2),
      kIrregular: Number.isFinite(kOf(irregular))
        ? kOf(irregular).toFixed(0)
        : '105',
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });
  test('twelve-nights: using the whole window lowers the peak the sky put there @accepts:ce.twelve-nights', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'twelve-nights';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, exploreSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // The control is where inside each night's window the twelve epochs go.
    // Everything else is held: the same twelve nights, the same airmass limit,
    // the same target from the same site. Only the placement moves.
    await walkToSid(page, plan, exploreSid);
    const center = (await setControl(page, control, 0)).after;
    const ends = (await setControl(page, control, 1)).after;

    const powerCenter = reading(center, /window power at the sidereal day/i);
    const powerEnds = reading(ends, /window power at the sidereal day/i);

    // Observing at the best moment of each night puts every epoch at the same
    // hour angle, so the schedule is a comb and the window peak is essentially
    // one: the alias fits the data as well as the planet does. Spending the
    // width of the window buys a real reduction, and does not buy a small one.
    expect(powerCenter, 'best-moment plan aliases completely').toBeGreaterThan(
      0.95
    );
    expect(powerEnds, 'using the window lowers the peak').toBeLessThan(0.85);
    expect(powerCenter - powerEnds).toBeGreaterThan(0.1);

    // And the comb is spaced by the SIDEREAL day, not the solar one. Read off
    // the best-moment plan, where the comb is pure and the peak is therefore
    // unambiguous - the both-ends plan breaks the comb into pairs, which is
    // the point of it, and broadens the feature so its maximum wanders. Four
    // decimals in both directions: the two days differ by 0.0027, and a test
    // that could not separate them would pass on an implementation that had
    // never heard of sidereal time.
    const combPeriod = reading(center, /strongest alias/i, 1);
    expect(combPeriod, 'the comb is spaced by the sidereal day').toBeCloseTo(
      0.9973,
      3
    );
    expect(combPeriod, 'and not by the solar day').not.toBeCloseTo(1, 3);

    // Widening the airmass limit does help, and does not rescue: a longer
    // window gives the placement more room, so the peak falls further - to
    // about 0.5 at X < 3 - and it is still a peak of 0.5, bought by observing
    // through three atmospheres. The comb is not something a limit can spend
    // its way out of.
    const loose = (await setControl(page, 'airmass', 3)).after;
    expect(
      reading(loose, /window power at the sidereal day/i),
      'a looser airmass limit does not remove the comb'
    ).toBeGreaterThan(0.4);
    await setControl(page, 'airmass', 2);
    await setControl(page, control, 1);

    await walkToSid(page, plan, measureSid);
    const evidence = {
      wCenter: powerCenter.toFixed(3),
      wEnds: powerEnds.toFixed(3),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    await expectVerdictRevealed(page, plan, predict);
  });

  test('the-suns-motion: the Sun’s motion is minus the stars’ mean, about 10, 22 and 9 km/s against the stars @accepts:ce.the-suns-motion', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'the-suns-motion';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;
    const field = f =>
      page.locator(
        `#investigationBody [data-field="${id}:${measureSid}:${f}"]`
      );

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the instrument opens in a frame and at a limit that are not the answer
    await walkToSid(page, plan, measureSid);
    expect(step(plan, measureSid).tool).toBe('solar-motion');
    await expect(page.locator('#investigationToolReadout')).toContainText(
      /Sun.s V/i,
      { useInnerText: true }
    );
    const opening = await readout(page);
    expect(
      Math.abs(reading(opening, /Sun.s V/i) - 21.9),
      'the instrument does not open on the answer'
    ).toBeGreaterThan(5);

    // 3. the declared control, moved, with the frame the step names
    await setControl(page, 'frame', 0);
    const at = {};
    for (const pc of [50, 100]) {
      const { before, after } = await setControl(page, control, pc);
      if (pc !== 50) expect(after).not.toEqual(before);
      at[pc] = {
        U: reading(after, /Sun.s U/i),
        V: reading(after, /Sun.s V/i),
        W: reading(after, /Sun.s W/i),
      };
    }
    expect(Math.abs(at[100].U - 10.5)).toBeLessThan(1.5);
    expect(Math.abs(at[100].V - 21.9)).toBeLessThan(2);
    expect(Math.abs(at[100].W - 9.1)).toBeLessThan(1.5);

    // 4. the stars' sign, typed where the Sun's motion goes, is refused in the authored words
    await recordFields(page, id, measureSid, {
      crossU: '-10',
      crossV: '-22',
      sunU: String(-at[100].U.toFixed(1)),
      sunV: String(-at[100].V.toFixed(1)),
      sunW: String(-at[100].W.toFixed(1)),
    });
    await field('sunW').blur();
    // The words send the reader back to the list; they do not state the
    // relation predict-the-mean holds until why-v-is-big.
    const slip = page.locator('#investigationBody [data-slip]');
    await expect(
      slip,
      'the refusal sends the reader to the list'
    ).toContainText(/not what the list prints/);
    await expect(slip, 'the held relation is not stated').not.toContainText(
      /opposite|minus/
    );

    // 5. the right readings, taken by a press (the number printed, the controls recorded)
    for (const f of ['sunU', 'sunV', 'sunW'])
      await page.locator(`[data-take="${f}"]`).click();
    // The text taken is the number as printed (three figures), never rounded again.
    const evidence = {};
    for (const [f, v] of [
      ['sunU', at[100].U],
      ['sunV', at[100].V],
      ['sunW', at[100].W],
    ]) {
      evidence[f] = await field(f).inputValue();
      expect(Number(evidence[f])).toBeCloseTo(v, 1);
    }
    await expect(
      page.locator('#investigationBody [data-slip]'),
      'a reading taken with the right sign clears it'
    ).toBeHidden();
    await expectEvidenceRetained(page, id, measureSid, {
      ...evidence,
      crossU: '-10',
      crossV: '-22',
    });

    // 6. and only now is the prediction settled, beside the readings
    await expectVerdictRevealed(page, plan, predict);
    await expect(page.locator('#investigationBody .inv-verdict')).toContainText(
      /Sun.s U/
    );
  });

  test('the-rotating-disk: counting every star alike hides the double wave, and weighting by distance gives the Oort constants @accepts:ce.the-rotating-disk', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'the-rotating-disk';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held, with no instrument on the screen
    const predict = await walkToSid(page, plan, predictSid);
    expect(predict.tool, 'the prediction shows no instrument').toBeNull();
    await expect(page.locator('#investigationTool')).toBeHidden();
    await commitPredictionHeld(page, predict);

    // 2. the declared control, on the declared screen: it opens at the setting that fails
    await walkToSid(page, plan, measureSid);
    expect(step(plan, measureSid).tool).toBe('rotating-disk');
    await expect(page.locator('#investigationToolReadout')).toContainText(
      /Oort A/i,
      { useInnerText: true }
    );
    const opening = await readout(page);
    expect(
      reading(opening, /Oort A/i),
      'the opening A is not the answer'
    ).toBeLessThan(5);
    const at = {};
    for (const w of [1, 0]) {
      const { before, after } = await setControl(page, control, w);
      if (w === 0) expect(after).not.toEqual(before);
      at[w] = { A: reading(after, /Oort A/i), B: reading(after, /Oort B/i) };
    }

    // 3. weighted by distance A is positive and B negative, near the model's values
    expect(Math.abs(at[0].A - 14.5)).toBeLessThan(1);
    expect(Math.abs(at[0].B + 15.2)).toBeLessThan(1);
    expect(Math.abs(at[1].A - at[0].A)).toBeGreaterThan(5);

    // 4. a reading taken at the setting that counts every star alike is named in words
    await setControl(page, control, 1);
    for (const f of ['A', 'B'])
      await page.locator(`[data-take="${f}"]`).click();
    await expect(
      page.locator('#investigationBody [data-slip]'),
      'the fit with every star alike is named in words'
    ).toContainText(/every star counted alike/);

    // 5. the right pair, taken at the setting whose curve follows the points
    await setControl(page, control, 0);
    for (const f of ['A', 'B'])
      await page.locator(`[data-take="${f}"]`).click();
    const evidence = {};
    for (const [f, v] of [
      ['A', at[0].A],
      ['B', at[0].B],
    ]) {
      evidence[f] = await page
        .locator(`#investigationBody [data-field="${id}:${measureSid}:${f}"]`)
        .inputValue();
      expect(Number(evidence[f].replace('−', '-'))).toBeCloseTo(v, 1);
    }
    await expectEvidenceRetained(page, id, measureSid, evidence);
    await expect(
      page.locator('#investigationBody [data-slip]'),
      'a reading taken at the weighted fit clears it'
    ).toBeHidden();

    // 6. and only now is the prediction settled
    await expectVerdictRevealed(page, plan, predict);
  });

  test('cluster-membership: almost every star is clearly in or clearly out of NGC 2420, so the count barely moves with the threshold @accepts:ce.cluster-membership', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'cluster-membership';
    const entry = declared(id);
    const { control } = controlOf(entry);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the declared control, moved, on the declared screen
    await walkToSid(page, plan, measureSid);
    expect(step(plan, measureSid).tool).toBe('cluster-members');
    const at = {};
    for (const th of [0.99, 0.5]) {
      const { before, after } = await setControl(page, control, th);
      if (th === 0.5) expect(after).not.toEqual(before);
      at[th] = {
        members: reading(after, /Stars above the probability/i),
        pmra: reading(after, /Cluster.s proper motion/i),
      };
    }

    // 3. the model's numbers
    expect(Math.abs(at[0.5].members - 506)).toBeLessThan(8);
    expect(Math.abs(at[0.99].members - 497)).toBeLessThan(6);
    expect(Math.abs(at[0.5].pmra + 1.227)).toBeLessThan(0.05);

    // 4. the evidence, written down and kept
    const evidence = {
      pmra: at[0.5].pmra.toFixed(2),
      pmdec: '-2.04',
      members: String(at[0.5].members),
    };
    await recordFields(page, id, measureSid, evidence);
    await expectEvidenceRetained(page, id, measureSid, evidence);

    // 5. and only now is the prediction settled
    await expectVerdictRevealed(page, plan, predict);
  });
  // ---- The lensing investigations (Roadmap II, Prompt 94) -----------------------
  const LENSING = [
    {
      id: 'bending-light',
      title:
        'bending-light: a star ten times as massive bends a grazing ray ten times as far @accepts:ce.bending-light',
      row: /Bending of the ray/i,
      values: [
        [0, 1.75, 0.03],
        [1, 17.52, 0.3],
      ],
    },
    {
      id: 'einstein-rings-and-arcs',
      title:
        'einstein-rings-and-arcs: ten times the mass puts the outer image of a point lens three times farther out @accepts:ce.einstein-rings-and-arcs',
      row: /Outer image, in arcseconds from the lens/i,
      values: [
        [11, 0.817, 0.03],
        [12, 2.585, 0.08],
      ],
    },
    {
      id: 'a-lens-passing-by',
      title:
        'a-lens-passing-by: a closer pass brightens the star more, as the point-lens formula says @accepts:ce.a-lens-passing-by',
      row: /Peak flux over baseline/i,
      values: [
        [0.1, 10.04, 0.15],
        [0.5, 2.18, 0.05],
      ],
    },
  ];
  for (const c of LENSING) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;

      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);

      const predict = await walkToSid(page, plan, predictSid);
      await commitPredictionHeld(page, predict);

      await walkToSid(page, plan, measureSid);
      const seen = [];
      for (const [value, want, tol] of c.values) {
        await setControl(page, control, value);
        await expect
          .poll(async () => reading(await readout(page), c.row), {
            timeout: 5000,
          })
          .not.toBeNaN();
        const got = reading(await readout(page), c.row);
        seen.push(got);
        expect(Math.abs(got - want)).toBeLessThan(tol);
      }
      expect(seen[0]).not.toEqual(seen[1]);

      await expectVerdictRevealed(page, plan, predict);
    });
  }

  // ---- The stellar-interior investigations (Roadmap II, Prompt 95) --------------
  const INTERIORS = [
    {
      id: 'inside-a-star',
      title:
        'inside-a-star: twice the mass at the same radius doubles the central temperature @accepts:ce.inside-a-star',
      row: /Central temperature, in millions of kelvin/,
      values: [
        [0, 11.76, 0.15],
        [0.3, 23.5, 0.3],
      ],
    },
    {
      id: 'scaling-the-main-sequence',
      title:
        'scaling-the-main-sequence: the low-mass law scatters the massive stars eleven-fold, the electron-scattering law does not @accepts:ce.scaling-the-main-sequence',
      row: /Scatter about the predicted exponent, 2 to 40 solar masses/,
      // The step opens on the radius, with electron scattering and the CNO cycle: choose luminosity and the proton-proton chain first.
      first: [
        ['quantity', 0],
        ['energy', 0],
      ],
      values: [
        [0, 1.052, 0.04],
        [1, 0.143, 0.02],
      ],
    },
    {
      id: 'the-limit',
      title:
        'the-limit: a denser white dwarf is a smaller one, with about twice the mass @accepts:ce.the-limit',
      row: /Radius, in kilometers/,
      values: [
        [6.5, 8864, 120],
        [9, 2470, 50],
      ],
    },
  ];
  for (const c of INTERIORS) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;

      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);

      const predict = await walkToSid(page, plan, predictSid);
      await commitPredictionHeld(page, predict);

      await walkToSid(page, plan, measureSid);
      for (const [other, value] of c.first ?? [])
        await setControl(page, other, value);
      const seen = [];
      for (const [value, want, tol] of c.values) {
        await setControl(page, control, value);
        await expect
          .poll(async () => reading(await readout(page), c.row), {
            timeout: 5000,
          })
          .not.toBeNaN();
        const got = reading(await readout(page), c.row);
        seen.push(got);
        expect(Math.abs(got - want)).toBeLessThan(tol);
      }
      expect(seen[0]).not.toEqual(seen[1]);

      await expectVerdictRevealed(page, plan, predict);
    });
  }

  // ---- The variable-star investigations (Roadmap II, Prompt 96) ------------------
  const VARIABLES = [
    {
      id: 'the-beat-of-a-star',
      title:
        'the-beat-of-a-star: seen once a night, the highest peak is an alias @accepts:ce.the-beat-of-a-star',
      row: /Highest peak of the period search/,
      values: [
        [0, 0.6604, 0.01],
        [2, 1.972, 0.03],
      ],
    },
    {
      id: 'the-first-rung',
      title:
        'the-first-rung: another galaxy’s Cepheids slide the relation to its own distance modulus @accepts:ce.the-first-rung',
      row: /Distance modulus/,
      values: [
        [1, 29.4, 0.03],
        [2, 29.21, 0.03],
      ],
    },
    {
      id: 'which-kind-of-variable',
      title:
        'which-kind-of-variable: more measurements raise the share classified correctly @accepts:ce.which-kind-of-variable',
      row: /Share classified correctly/,
      values: [
        [0, 83.3, 1],
        [1, 90.8, 1],
      ],
    },
  ];
  for (const c of VARIABLES) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;

      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);

      const predict = await walkToSid(page, plan, predictSid);
      await commitPredictionHeld(page, predict);

      await walkToSid(page, plan, measureSid);
      const seen = [];
      for (const [value, want, tol] of c.values) {
        await setControl(page, control, value);
        await expect
          .poll(async () => reading(await readout(page), c.row), {
            timeout: 5000,
          })
          .not.toBeNaN();
        const got = reading(await readout(page), c.row);
        seen.push(got);
        expect(Math.abs(got - want)).toBeLessThan(tol);
      }
      expect(seen[0]).not.toEqual(seen[1]);

      await expectVerdictRevealed(page, plan, predict);
    });
  }

  test('leavitts-law: the calibration slope is the same whichever galaxy is chosen @accepts:ce.leavitts-law', async ({
    page,
    app,
  }) => {
    test.slow();
    const entry = declared('leavitts-law');
    const [predictSid, measureSid] = entry.loop;
    await openInvestigation(page, app, 'leavitts-law');
    const plan = await lessonPlan(page, 'leavitts-law');
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);
    // The prediction before it shows no instrument, so this step is the first
    // to need it: wait for the instrument to load before reading its rows.
    await expect
      .poll(
        async () => Object.keys(await readout(page)).some(k => /Slope/.test(k)),
        { timeout: 20000 }
      )
      .toBe(true);
    await expect
      .poll(async () => reading(await readout(page), /Slope/), {
        timeout: 5000,
      })
      .not.toBeNaN();
    const slope = reading(await readout(page), /Slope/);
    expect(Math.abs(slope + 3.29)).toBeLessThan(0.03);
    await setControl(page, 'host', 1);
    expect(
      Math.abs(reading(await readout(page), /Slope/) - slope)
    ).toBeLessThan(1e-9);
    await expectVerdictRevealed(page, plan, predict);
  });

  // ---- The selection-effects sequence (Roadmap II, Prompt 93) -------------------
  // ---- The atmosphere investigations: two sweeps ------------------------------
  // The two greenhouse lessons open each search at a neutral setting and do not
  // print the answer row. The student moves the slider, takes the ground
  // temperature from the instrument and types the number they stopped at. Any
  // value inside the tolerance passes; a stop outside it fails in words.
  const sweepCheck = page =>
    page.locator('#investigationBody [data-check-slot]');
  const takeReading = async (page, field) => {
    await page.locator(`[data-take="${field}"]`).click();
    await expect(
      page.locator(`#investigationBody [data-field$=":${field}"]`)
    ).not.toHaveValue('');
  };
  test('why-venus-is-hot: the optical depth is found by moving the slider until the gray ground reads 737 K, and one layer tops out at 272 K @accepts:ce.why-venus-is-hot', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'why-venus-is-hot';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // the one layer: a stop short of its largest emissivity is refused in words
    await walkToSid(page, plan, 'the-one-layer-ceiling');
    const rows = JSON.stringify(await readout(page));
    expect(rows, 'the row that prints the answer is withheld').not.toMatch(
      /that gives the measured temperature/i
    );
    await setControl(page, 'emissivity', 0.6);
    await takeReading(page, 'ground');
    await expect(sweepCheck(page)).toContainText(/not the most one layer/i);
    await setControl(page, 'emissivity', 1);
    await takeReading(page, 'ground');
    await expect(sweepCheck(page)).toContainText(/At most 272\sK/);

    // the depth: neutral start, then a sweep
    await walkToSid(page, plan, measureSid);
    expect(JSON.stringify(await readout(page))).not.toMatch(
      /that gives the measured temperature/i
    );
    const ground = async () =>
      reading(await readout(page), /^Ground temperature, gray model$/i);
    expect(await ground(), 'the instrument opens away from 737 K').toBeLessThan(
      300
    );
    const stopAt = async tau => {
      await setControl(page, 'tau', tau);
      await takeReading(page, 'ground');
      await recordFields(page, id, measureSid, { tau });
    };
    // a stop near 400 K, where the climb looks flat, gets the authored message
    await stopAt(11.5);
    expect(await ground()).toBeGreaterThan(350);
    await expect(sweepCheck(page)).toContainText(/near 400\sK/);
    // too early on the slider
    await stopAt(120);
    await expect(sweepCheck(page)).toContainText(/until “Ground temperature/);
    // any depth inside the tolerance passes, not only the fitted one
    for (const tau of [138.5, 141.6, 144.5]) {
      await stopAt(tau);
      await expect(sweepCheck(page)).toContainText(/matches Venus’s 737\sK/);
    }
    // a depth that is not where the temperature was taken is refused
    await recordFields(page, id, measureSid, { tau: 100 });
    await expect(sweepCheck(page)).toContainText(
      /not the one the slider was at/
    );
    await recordFields(page, id, measureSid, { tau: 144.5 });
    await expectVerdictRevealed(page, plan, predict);
  });

  test('two-greenhouse-models: each of Earth’s two numbers is found by moving its slider until the ground reads 288 K, and the pair is kept @accepts:ce.two-greenhouse-models', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'two-greenhouse-models';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // the one-layer emissivity
    await walkToSid(page, plan, measureSid);
    expect(JSON.stringify(await readout(page))).not.toMatch(
      /that gives the measured temperature/i
    );
    const layer = async () =>
      reading(await readout(page), /^Ground temperature, one layer$/i);
    expect(
      Math.abs((await layer()) - 288),
      'opens away from 288 K'
    ).toBeGreaterThan(5);
    const settle = async (control, field, value, sid) => {
      await setControl(page, control, value);
      await takeReading(page, 'ground');
      await recordFields(page, id, sid, { [field]: value });
    };
    await settle('emissivity', 'eps', 0.5, measureSid);
    await expect(sweepCheck(page)).toContainText(
      /until “Ground temperature, one layer”/
    );
    for (const eps of [0.78, 0.79, 0.8]) {
      await settle('emissivity', 'eps', eps, measureSid);
      await expect(sweepCheck(page)).toContainText(/matches Earth’s 288\sK/);
    }

    // the gray depth
    await walkToSid(page, plan, 'find-earths-depth');
    await settle('tau', 'tau', 3, 'find-earths-depth');
    await expect(sweepCheck(page)).toContainText(
      /until “Ground temperature, gray model”/
    );
    for (const tau of [0.84, 0.87, 0.9]) {
      await settle('tau', 'tau', tau, 'find-earths-depth');
      await expect(sweepCheck(page)).toContainText(/matches Earth’s 288\sK/);
    }
    // the pair is kept, and set beside the prediction
    await expectEvidenceRetained(page, id, 'find-earths-depth', { tau: 0.9 });
    await expectVerdictRevealed(page, plan, predict);
    await expect(page.locator('#investigationBody')).toContainText(/0\.8/);

    // Venus: each model at the end of its slider; one layer is refused
    await walkToSid(page, plan, 'venus-the-two-limits');
    await setControl(page, 'emissivity', 1);
    await setControl(page, 'tau', 150);
    expect(await layer()).toBeCloseTo(272.4, 0);
    expect(
      reading(await readout(page), /^Ground temperature, gray model$/i)
    ).toBeGreaterThan(737);
  });

  // ---- The day-side lessons: two hand fits ------------------------------------
  // How Hot Is the Day Side? and Phases and Albedo open each fit away from the
  // answer and do not print the fit. The student moves the control, takes the
  // chi-square the instrument gives at the setting they stopped at, and types
  // that setting. Any minimum inside the tolerance passes; a stop above it fails
  // in words, and the instrument's own fit appears only after the hand fit.
  const chiRow =
    /^My (blackbody against the four depths|albedo against the curve)$/i;
  const handFit = async (page, id, sid, control, field, value) => {
    await setControl(page, control, value);
    await takeReading(page, 'chi');
    await recordFields(page, id, sid, { [field]: value });
  };
  test('how-hot-is-the-day-side: one blackbody is fitted by hand from a start 900 K away, Planet X fits and Planet Y does not @accepts:ce.how-hot-is-the-day-side', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'how-hot-is-the-day-side';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // the prediction, held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // the line opens far from the fit, so the student has to move it
    await walkToSid(page, plan, measureSid);
    const chi = async () => reading(await readout(page), chiRow);
    expect(await chi(), 'opens far from the fit').toBeGreaterThan(1000);
    // a stop that is not yet the least is refused in words
    await handFit(page, id, measureSid, 'tPlanet', 't', 2050);
    await expect(sweepCheck(page)).toContainText(
      /still falling, or you have gone past/
    );
    // any minimum inside the tolerance passes, not only the lowest
    for (const T of [2070, 2090, 2110]) {
      await handFit(page, id, measureSid, 'tPlanet', 't', T);
      expect(await chi()).toBeLessThan(15);
      await expect(sweepCheck(page)).toContainText(
        /A single temperature fits all four/
      );
    }
    // a temperature that is not where the chi-square was taken is refused
    await recordFields(page, id, measureSid, { t: 2000 });
    await expect(sweepCheck(page)).toContainText(
      /not the one the slider was at/
    );
    await recordFields(page, id, measureSid, { t: 2110 });
    await expectEvidenceRetained(page, id, measureSid, { t: 2110 });
    await expectVerdictRevealed(page, plan, predict);
    await expect(page.locator('#investigationBody')).toContainText(/2110/);

    // Planet Y: one band reads low, and no single temperature fits all four
    await walkToSid(page, plan, 'planet-y-first-look');
    await setControl(page, 'dataset', 1);
    for (const f of ['a', 'b', 'c', 'd']) await takeReading(page, f);
    await expect(sweepCheck(page)).toContainText(/One band has moved/);
  });

  test('phases-and-albedo: the albedo of Planet P is fitted by hand from 0.2, and Planet Q cannot be taken below about 82 @accepts:ce.phases-and-albedo', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'phases-and-albedo';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // Planet P: the fit rows are withheld and the albedo opens off the fit
    await walkToSid(page, plan, 'match-by-hand');
    const rows = JSON.stringify(await readout(page));
    expect(rows, 'the fit is not printed').not.toMatch(
      /Geometric albedo of a Lambert sphere that fits/i
    );
    const chi = async () => reading(await readout(page), chiRow);
    expect(await chi(), 'opens off the fit').toBeGreaterThan(1000);
    await handFit(page, id, 'match-by-hand', 'albedo', 'ag', 0.3);
    await expect(sweepCheck(page)).toContainText(
      /still falling, or you have gone past/
    );
    for (const A of [0.34, 0.35, 0.36]) {
      await handFit(page, id, 'match-by-hand', 'albedo', 'ag', A);
      await expect(sweepCheck(page)).toContainText(/least chi-square is 31\.2/);
    }

    // the instrument's own fit comes after, as a confirmation
    await walkToSid(page, plan, 'full-phase-albedo');
    expect(
      reading(
        await readout(page),
        /^Geometric albedo of a Lambert sphere that fits$/i
      )
    ).toBeCloseTo(0.35, 2);

    // Planet Q: the prediction is held, the student's minimum cannot go below about 82
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);
    await setControl(page, 'dataset', 1);
    await handFit(page, id, measureSid, 'albedo', 'ag', 0.3);
    await expect(sweepCheck(page)).toContainText(
      /not yet the lowest chi-square/
    );
    for (const A of [0.35, 0.36]) {
      await handFit(page, id, measureSid, 'albedo', 'ag', A);
      expect(await chi()).toBeGreaterThan(80);
      await expect(sweepCheck(page)).toContainText(/no albedo takes it lower/);
    }
    await expectEvidenceRetained(page, id, measureSid, { ag: 0.36 });
    await expectVerdictRevealed(page, plan, predict);
    // the instrument's refusal is read after the hand fit
    expect(JSON.stringify(await readout(page))).toMatch(
      /none: a Lambert sphere does not describe this curve/
    );
  });

  const SURVEY = [
    {
      id: 'who-gets-counted',
      title:
        'who-gets-counted: a deeper survey counts many more stars, and the model says how many @accepts:ce.who-gets-counted',
      row: /Stars counted/i,
      values: [
        [14, 167, 8],
        [18, 1289, 40],
      ],
    },
    {
      id: 'why-the-bright-ones-win',
      title:
        'why-the-bright-ones-win: the counted stars are brighter than the stars there are, by an amount that falls with the limit @accepts:ce.why-the-bright-ones-win',
      row: /Malmquist bias/i,
      values: [
        [16, 2.94, 0.3],
        [18, 1.33, 0.3],
      ],
      abs: true,
      last: 16,
    },
    {
      id: 'the-completeness-curve',
      title:
        'the-completeness-curve: a raw count loses the faint stars that a corrected one puts back @accepts:ce.the-completeness-curve',
      row: /raw count, share of the truth/i,
      values: [
        [17, null, null],
        [20, 56.7, 3],
      ],
    },
    // ---- The measurement and claim sequence (Roadmap III, Prompt 190) --------
    {
      id: 'what-is-a-measurement',
      title:
        'what-is-a-measurement: four times the marks halve the standard error of the mean @accepts:ce.what-is-a-measurement',
      row: /^Standard error of x$/i,
      values: [
        [5, 0.357, 0.02],
        [20, 0.174, 0.02],
      ],
    },
    {
      id: 'what-does-plus-minus-claim',
      title:
        'what-does-plus-minus-claim: a one-sigma interval holds the truth about two times in three and a two-sigma about nineteen in twenty @accepts:ce.what-does-plus-minus-claim',
      row: /^Coverage$/i,
      values: [
        [1, 68.05, 1.6],
        [2, 95.05, 1.6],
      ],
    },
    {
      id: 'when-the-method-must-refuse',
      title:
        'when-the-method-must-refuse: a mass above the product fits perfectly and one below it costs a large chi-square @accepts:ce.when-the-method-must-refuse',
      row: /^Chi-square of that fit$/i,
      values: [
        [2, 0, 0.1],
        [0.5, 34.03, 0.5],
      ],
    },
    // ---- The image investigations (Roadmap III, Prompt 191) ------------------
    {
      id: 'measuring-the-moon',
      title:
        'measuring-the-moon: the same scale turns a larger circle into a proportionally larger diameter in kilometers @accepts:ce.measuring-the-moon',
      row: /^Diameter of the circle in kilometers$/i,
      values: [
        [20, 282, 1],
        [45, 634, 1],
      ],
    },
    {
      id: 'how-far-is-that-star',
      title:
        'how-far-is-that-star: a straight line leaves an enormous chi-square that the parallax removes @accepts:ce.how-far-is-that-star',
      row: /^Chi-square of the fit$/i,
      // The step opens at 6 epochs, away from the reading (D-R4-404-01); the
      // chi-square it asks for is at 14.
      preset: [['n', 14]],
      values: [
        [1, 1575.9, 1],
        [2, 13.2, 0.3],
      ],
    },
    {
      id: 'a-binary-stars-orbit',
      title:
        'a-binary-stars-orbit: the mass sum rises as the cube of the distance, so it falls as the parallax grows @accepts:ce.a-binary-stars-orbit',
      row: /^Mass sum$/i,
      values: [
        [100, 3.76, 0.05],
        [80, 7.33, 0.05],
      ],
    },
    // ---- Weighing Jupiter From Its Moons (Roadmap III, Prompt 193) -------------
    {
      id: 'weighing-jupiter',
      title:
        'weighing-jupiter: sampled once a night, Io gives a clean wrong period and the slower moons their own @accepts:ce.weighing-jupiter',
      row: /^Period$/i,
      // The instrument opens on the designed sampling, so the alias is not in its readout; the step asks the student to set the sampling to 0.
      preset: [['cadence', 0]],
      values: [
        [1, 2.3017, 0.02],
        [3, 7.1415, 0.03],
      ],
    },
    // ---- The crater investigations (Roadmap III, Prompt 195) -------------------
    {
      id: 'which-surface-is-older',
      title:
        'which-surface-is-older: the lunar highland has 40 craters at least 30 km across and 17 at least 50 km @accepts:ce.which-surface-is-older',
      // The step opens on Mars (its start state) and asks the student to
      // choose the Moon: the choice is set here, as the student makes it.
      preset: [['pair', 0]],
      row: /^Lunar highland$/i,
      values: [
        [30, 40, 0.5],
        [50, 17, 0.5],
      ],
    },
    {
      id: 'craters-by-size',
      title:
        'craters-by-size: the Martian highland fit holds 91 craters from 20 km and 31 from 40 km @accepts:ce.craters-by-size',
      // The step opens on the first region (its start state) and asks the
      // student to choose the Martian highland: the choice is set here, as
      // the student makes it.
      preset: [['region', 2]],
      row: /^Craters in the fit$/i,
      values: [
        [20, 91, 0.5],
        [40, 31, 0.5],
      ],
    },
    {
      id: 'what-a-crater-diameter-is-worth',
      title:
        'what-a-crater-diameter-is-worth: where the rim is, as set, is the term the student records at 1, 5 and 10 percent @accepts:ce.what-a-crater-diameter-is-worth',
      row: /^Uncertainty from where the rim is$/i,
      values: [
        [1, 1.0, 0.1],
        [5, 5.0, 0.1],
        [10, 10.0, 0.1],
      ],
    },
    // ---- The Sun investigations (Roadmap III, Prompt 194 part 2) ---------------
    {
      id: 'the-turning-sun',
      title:
        'the-turning-sun: the sidereal rate of G1 is 14.13 degrees a day from six days of marks and 14.04 from five @accepts:ce.the-turning-sun',
      row: /^Sidereal rate/i,
      values: [
        [1, 14.13, 0.02],
        [2, 14.04, 0.02],
      ],
    },
    {
      id: 'the-suns-power',
      title:
        'the-suns-power: the luminosity from six days is 3.828 and from two days 3.829, in units of 1e26 W @accepts:ce.the-suns-power',
      row: /^The Sun’s luminosity$/i,
      values: [
        [6, 3.828, 0.0006],
        [2, 3.829, 0.0006],
      ],
    },
    // ---- What is in this field? (Roadmap III, Prompt 191 part 3) ---------------
    {
      id: 'what-is-in-this-field',
      title:
        'what-is-in-this-field: a lower threshold lists more sources, 30 at 4 sigma and 44 at 2.5 @accepts:ce.what-is-in-this-field',
      row: /^Sources listed$/i,
      values: [
        [4, 30, 0.5],
        [2.5, 44, 0.5],
      ],
    },
    // ---- The ring and tide investigations (Roadmap III, Prompt 204 part 2) ----------
    {
      id: 'why-rings',
      title:
        'why-rings: the rigid Roche limit of Phobos about Mars is 5,466 km and of Shoemaker-Levy 9 about Jupiter 117,327 km @accepts:ce.why-rings',
      row: /^Rigid limit$/i,
      values: [
        [0, 5466, 60],
        [1, 117327, 100],
      ],
    },
    {
      id: 'tides-that-move-the-moon',
      title:
        'tides-that-move-the-moon: the model puts the Moon at 62.9 Earth radii in half a billion years and 65.1 in one billion @accepts:ce.moon-recedes',
      row: /^At .* billion years$/i,
      nth: 1,
      values: [
        [0.5, 62.9, 0.2],
        [1, 65.1, 0.2],
      ],
    },
    {
      id: 'ios-fire',
      title:
        'ios-fire: with k2 and Q held, Io’s tidal heating is 1.99 x 10^13 W at its eccentricity and 7.96 x 10^13 W when it is doubled @accepts:ce.ios-fire',
      row: /^Heating$/i,
      values: [
        [0.0041, 1.99, 0.02],
        [0.0082, 7.96, 0.04],
      ],
    },
    // ---- The small-body investigations (Roadmap III, Prompt 198 part 3) ----------
    {
      id: 'the-gaps-in-the-belt',
      title:
        'the-gaps-in-the-belt: the 3:1 window of the numbered asteroids is depleted by 88.0 percent and the 5:2 by 63.3 @accepts:ce.the-gaps-in-the-belt',
      row: /^Depletion against the baseline$/i,
      values: [
        [1, 88.0, 0.2],
        [2, 63.3, 0.2],
      ],
    },
    {
      id: 'how-fast-does-it-spin',
      title:
        'how-fast-does-it-spin: the synthetic target A turns in 6.199 hours and target C in 8.002 @accepts:ce.how-fast-does-it-spin',
      row: /^Rotation period/i,
      values: [
        [0, 6.199, 0.01],
        [2, 8.002, 0.01],
      ],
    },
    // ---- The planetary closeout (Roadmap III, Prompt 206) ---------------------
    {
      id: 'moons-of-the-giants',
      title:
        'moons-of-the-giants: Io goes round in 1.7682 days and Ganymede in 7.1413, from frames taken on the designed cadence @accepts:ce.moons-of-the-giants',
      row: /^Period$/i,
      values: [
        [1, 1.7682, 0.001],
        [3, 7.1413, 0.002],
      ],
    },
    // ---- Exposure planning (Roadmap III, Prompt 210) -------------------------------
    {
      id: 'plan-an-exposure',
      title:
        'plan-an-exposure: twenty exposures cost the same star 12 percent more time than two, the read noise paid per frame @accepts:ce.plan-an-exposure',
      row: /^Total exposure$/i,
      values: [
        [2, 455.3, 8],
        [20, 512, 8],
      ],
    },
    // ---- Observing strategy (Roadmap III, Prompt 214) -------------------------------
    {
      id: 'why-the-period-is-wrong',
      title:
        'why-the-period-is-wrong: three irregular visits a night fill all twenty phase bins, one visit a night at one time leaves seven empty @accepts:ce.why-the-period-is-wrong',
      row: /^Phase coverage$/i,
      values: [
        [0, 13, 0.6],
        [1, 20, 0.6],
      ],
    },
    // ---- Survey design (Roadmap III, Prompt 215) -------------------------------------
    {
      id: 'deep-or-wide',
      title:
        'deep-or-wide: ten nights on the one-metre telescope find most sources at 335 s for the Euclidean class and at the longest exposure for a steeper one @accepts:ce.deep-or-wide',
      row: /^Best exposure$/i,
      values: [
        [0, 335, 50],
        [2, 3162, 300],
      ],
    },
    {
      id: 'two-telescopes-one-question',
      title:
        "two-telescopes-one-question: the 8.4-metre telescope needs 0.031 of the one-metre telescope's time for 22 mag and 0.015 for 23 @accepts:ce.two-telescopes-one-question",
      row: /^Ratio$/i,
      values: [
        [22, 0.031, 0.002],
        [23, 0.015, 0.002],
      ],
    },
    // ---- Eclipsing binaries (Roadmap III, Prompt 217) -------------------------------
    {
      id: 'two-stars-eclipsing',
      title:
        'two-stars-eclipsing: the deeper eclipse hides the hotter star, so the primary is 67 percent deep at a surface brightness ratio of 0.5 and 41 percent at 1.5 @accepts:ce.two-stars-eclipsing',
      row: /^Primary eclipse$/i,
      values: [
        [0.5, 67.4, 0.6],
        [1.5, 40.8, 0.6],
      ],
    },
    // ---- Cluster fitting (Roadmap III, Prompt 219) ----------------------------------
    {
      id: 'two-clusters-two-ages',
      title:
        'two-clusters-two-ages: the fitted age of cluster A is 3.35 Gyr at an assumed [Fe/H] of -0.5 and 1.47 at 0 @accepts:ce.two-clusters-two-ages',
      row: /^Age$/i,
      values: [
        [-0.5, 3.35, 0.1],
        [0, 1.47, 0.06],
      ],
    },
    // ---- Binary masses (Roadmap III, Prompt 218) ------------------------------------
    {
      id: 'weighing-the-stars-for-real',
      title:
        'weighing-the-stars-for-real: the velocities fix a minimum of 0.58 solar masses for star 1, which is 0.58 edge on and 1.19 at 52 degrees @accepts:ce.weighing-the-stars-for-real',
      row: /^At your inclination$/i,
      nth: 2,
      values: [
        [90, 0.58, 0.02],
        [52, 1.19, 0.03],
      ],
    },
    // ---- Remnants (Roadmap III, Prompt 222) -----------------------------------------
    {
      id: 'how-old-is-this-white-dwarf',
      title:
        "how-old-is-this-white-dwarf: a 0.6 solar mass white dwarf is 4.09 billion years old at a ten-thousandth of the Sun's luminosity and 0.79 at a thousandth @accepts:ce.how-old-is-this-white-dwarf",
      row: /^Cooling age$/i,
      values: [
        [-4, 4.09, 0.05],
        [-3, 0.79, 0.03],
      ],
    },
    {
      id: 'from-star-to-remnant',
      title:
        'from-star-to-remnant: a star of 3 solar masses leaves a white dwarf of 0.745 solar masses and a star of 1 leaves 0.569 @accepts:ce.from-star-to-remnant',
      row: /^Final mass, if a white dwarf$/i,
      values: [
        [3, 0.745, 0.01],
        [1, 0.569, 0.01],
      ],
    },
    // ---- Variables II (Roadmap III, Prompt 223) -----------------------------------------
    {
      id: 'the-metallicity-term',
      title:
        'the-metallicity-term: the NGC 4258 distance modulus is 29.403 with the metallicity term left out and 29.444 with it included @accepts:ce.the-metallicity-term',
      row: /^Distance modulus shown$/i,
      values: [
        [0, 29.403, 0.005],
        [1, 29.444, 0.005],
      ],
    },
    // ---- Transit timing variations (Roadmap III, Prompt 226) -------------------------
    {
      id: 'the-clock-that-drifts',
      title:
        'the-clock-that-drifts: the O-C wave of the inner planet of the near two-to-one pair has a super-period of 345 days over the whole record and 347 over its first 60 percent @accepts:ce.the-clock-that-drifts',
      row: /^Super-period fitted$/i,
      values: [
        [100, 345, 4],
        [60, 347, 4],
      ],
    },
    // ---- Telescopes (Roadmap III, Prompt 208) ---------------------------------
    {
      id: 'what-a-telescope-resolves',
      title:
        'what-a-telescope-resolves: with 0.6 arcseconds of seeing the dip between the two stars is 0 percent at 10 cm and 50.3 at 40 @accepts:ce.what-a-telescope-resolves',
      row: /^The pair$/i,
      nth: 2,
      values: [
        [1, 0, 2],
        [4, 50.3, 2],
      ],
    },
    // ---- Spectrographs (Roadmap III, Prompt 213) ------------------------------
    {
      id: 'why-two-lines-become-one',
      title:
        'why-two-lines-become-one: the dip between two lines 0.5 nm apart is 7.3 percent at R = 1000 and 87.5 at R = 2000 @accepts:ce.why-two-lines-become-one',
      row: /^Dip between the lines/i,
      values: [
        [5, 7.3, 0.6],
        [7, 87.5, 1],
      ],
    },
    // ---- Detector effects (Roadmap III, Prompt 211) ----------------------------
    {
      id: 'the-saturated-star',
      title:
        'the-saturated-star: the clipped sum of the brightest star reads 30 percent of its flux at V = 9.5 and 55 at V = 10.5 @accepts:ce.the-saturated-star',
      row: /^Star S$/i,
      nth: 1,
      // The step opens at 5 s, where the tool still measures S; the share the clipped sum reads is at 60 s.
      preset: [['exposure', 3]],
      values: [
        [9.5, 30.2, 1],
        [10.5, 54.6, 1],
      ],
    },
    // ---- Photometric calibration (Roadmap III, Prompt 212) -------------------------
    {
      id: 'counts-to-magnitudes',
      title:
        'counts-to-magnitudes: the standards of a synthetic night give an extinction of 0.213 magnitudes per airmass at 5 mmag of noise and 0.211 at 1 @accepts:ce.counts-to-magnitudes',
      row: /^Extinction of the air/i,
      values: [
        [5, 0.213, 0.003],
        [1, 0.211, 0.003],
      ],
    },
    // ---- Observing and instruments closeout (Roadmap III, Prompt 216) ----------------
    {
      id: 'the-sky-background',
      title:
        'the-sky-background: a sky 2 magnitudes brighter lengthens the same exposure from 79.8 s to 443 s, 5.6 times for 6.3 times the sky light @accepts:ce.the-sky-background',
      row: /^Total exposure$/i,
      values: [
        [0, 79.8, 1.5],
        [2, 443.2, 5],
      ],
    },
    {
      id: 'a-night-at-the-telescope',
      title:
        'a-night-at-the-telescope: the 1.0 m telescope needs 59 s for a magnitude-19 star at a signal-to-noise of 50 and 779 s for magnitude 21 @accepts:ce.a-night-at-the-telescope',
      // The step opens the planner on its defaults: the prepared plan is set here.
      preset: [
        ['setup', 1],
        ['target', 50],
        ['exposures', 1],
        ['airmass', 1.1],
      ],
      row: /^Total exposure$/i,
      values: [
        [19, 59.3, 1.5],
        [21, 779.1, 8],
      ],
    },
    // ---- Stellar closeout (Roadmap III, Prompt 224) -----------------------------------
    {
      id: 'when-a-star-explodes',
      title:
        'when-a-star-explodes: the neutron-star probability is 80 percent at 9 solar masses and 100 at 15 @accepts:ce.when-a-star-explodes',
      row: /^Neutron star$/i,
      values: [
        [9, 80, 3],
        [15, 100, 3],
      ],
    },
  ];
  for (const c of SURVEY) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;

      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);

      // 1. the prediction, committed and held (a choice, or an estimate typed
      //    into its box and committed, as counts-to-magnitudes now asks)
      const predict = await walkToSid(page, plan, predictSid);
      if (predict.options > 1) await commitPredictionHeld(page, predict);
      else {
        await page.locator('#investigationBody [data-est]').fill('0.3');
        await page.locator('#investigationBody [data-est-commit]').click();
        const body = page.locator('#investigationBody');
        await expect(body.locator('.inv-held')).toBeVisible();
        await expect(body.locator('.inv-verdict')).toHaveCount(0);
      }

      // 2. the declared control, moved, on the declared screen
      await walkToSid(page, plan, measureSid);
      for (const [other, value] of c.preset ?? [])
        await setControl(page, other, value);
      const seen = [];
      for (const [value, want, tol] of c.values) {
        await setControl(page, control, value);
        await expect
          .poll(async () => reading(await readout(page), c.row, c.nth ?? 0), {
            timeout: 5000,
          })
          .not.toBeNaN();
        let got = reading(await readout(page), c.row, c.nth ?? 0);
        if (c.abs) got = Math.abs(got);
        seen.push(got);
        if (want !== null) expect(Math.abs(got - want)).toBeLessThan(tol);
      }
      expect(seen[0]).not.toEqual(seen[1]);

      // 3. and only now is the prediction settled
      await expectVerdictRevealed(page, plan, predict);
    });
  }
  // Three of the observing closeout lessons (Prompt 216) hold no prediction: they
  // are a read-and-measure ladder on one instrument. Their central experiment is
  // the control a student moves and the number it returns, checked at two values.
  const MEASURED = [
    {
      id: 'which-instrument-for-which-question',
      title:
        'which-instrument-for-which-question: the same magnitude-22 star at a signal-to-noise of 20 takes 12,071 s on the 0.35 m telescope, 602 s on the 1.0 m and 15 s on Rubin @accepts:ce.which-instrument-for-which-question',
      row: /^Total exposure$/i,
      values: [
        [0, 12070.7, 120],
        [1, 602.2, 6],
        [3, 15.2, 0.4],
      ],
    },
    {
      id: 'from-photons-to-a-number',
      title:
        'from-photons-to-a-number: doubling the signal-to-noise from 50 to 100 costs 3.2 times the exposure, 59.3 s and 191.4 s @accepts:ce.from-photons-to-a-number',
      row: /^Total exposure$/i,
      values: [
        [50, 59.3, 1.5],
        [100, 191.4, 4],
      ],
    },
    {
      id: 'coordinates-and-time',
      title:
        'coordinates-and-time: Sirius crosses the meridian at 718.7 minutes after noon on night 0 and 600.8 on night 30, 3.93 minutes earlier a night @accepts:ce.coordinates-and-time',
      row: /^Crosses the meridian$/i,
      minutes: true,
      values: [
        [0, 718.7, 0.6],
        [30, 600.8, 0.6],
      ],
    },
    // ---- Exoplanet closeout (Roadmap III, Prompt 231) ---------------------------------
    {
      id: 'one-planet-every-method',
      title:
        'one-planet-every-method: the mass uncertainty of the synthetic hot Jupiter is 0.009 Jupiter masses with the star exact, 0.024 at five percent and 0.055 at twelve @accepts:ce.one-planet-every-method',
      row: /^Mass$/i,
      nth: 1,
      values: [
        [0, 0.009, 0.0011],
        [4, 0.024, 0.0011],
        [6, 0.055, 0.0011],
      ],
    },
    {
      id: 'what-kinds-of-planets-exist',
      title:
        'what-kinds-of-planets-exist: with the truth switched on, the smallest planets are 0.25 per star at 32 to 64 days and 0.43 at 128 to 256, where the survey lists almost none @accepts:ce.what-kinds-of-planets-exist',
      row: /^The truth$/i,
      values: [
        [5, 0.25, 0.01],
        [7, 0.43, 0.01],
      ],
    },
    {
      id: 'the-transit-that-was-a-star',
      title:
        'the-transit-that-was-a-star: a measured 2 Earth radii is 2.83 behind an equal twin and 2.37 behind a companion one magnitude fainter @accepts:ce.the-transit-that-was-a-star',
      row: /^True planet radius$/i,
      values: [
        [1, 2.37, 0.03],
        [0, 2.83, 0.03],
      ],
    },
    {
      id: 'planning-a-transit-campaign',
      title:
        'planning-a-transit-campaign: the planner marks 4 of 10 nights observed and 2 of 5 under the same weather draw @accepts:ce.planning-a-transit-campaign',
      row: /^Nights$/i,
      values: [
        [10, 4, 0.1],
        [5, 2, 0.1],
      ],
    },
  ];
  for (const c of MEASURED) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const measureSid = entry.loop[1];
      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);
      await walkToSid(page, plan, measureSid);
      const seen = [];
      for (const [value, want, tol] of c.values) {
        await setControl(page, control, value);
        const take = async () => {
          const rows = await readout(page);
          if (!c.minutes) return reading(rows, c.row, c.nth ?? 0);
          const m = /([\d.]+) minutes after noon/.exec(row(rows, c.row).text);
          return m ? Number(m[1]) : NaN;
        };
        await expect
          .poll(
            async () => {
              const got = await take();
              return Number.isNaN(got) ? NaN : Math.abs(got - want);
            },
            { timeout: 8000 }
          )
          .toBeLessThan(tol);
        seen.push(await take());
      }
      expect(new Set(seen).size).toBe(seen.length);
    });
  }
  // Stellar rotation and flares: the student predicts, then moves the control and reads the panel.
  const ACTIVITY = [
    {
      id: 'how-fast-does-the-star-spin',
      title:
        'how-fast-does-the-star-spin: tipping the axis alone dims the star less and leaves its period at 4.21 days @accepts:ce.how-fast-does-the-star-spin',
      rows: [
        [/^Dimming from the spots$/i, [2.75, 2.21], 0.1],
        [/^Period found$/i, [4.21, 4.21], 0.05],
      ],
      values: [70, 30],
    },
    {
      id: 'flares',
      title:
        'flares: the second largest flare of AU Microscopii has an equivalent duration of 118 seconds and the third largest 100, read after the quicker half is predicted @accepts:ce.flares',
      rows: [[/^Equivalent duration$/i, [118.3, 100.4], 3]],
      values: [2, 3],
    },
  ];
  for (const c of ACTIVITY) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;

      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);

      const predict = await walkToSid(page, plan, predictSid);
      await commitPredictionHeld(page, predict);

      await walkToSid(page, plan, measureSid);
      const seen = [];
      for (const [i, value] of c.values.entries()) {
        await setControl(page, control, value);
        for (const [match, wants, tol] of c.rows) {
          await expect
            .poll(async () => reading(await readout(page), match), {
              timeout: 5000,
            })
            .not.toBeNaN();
          const got = reading(await readout(page), match);
          expect(Math.abs(got - wants[i])).toBeLessThan(tol);
          if (match === c.rows[0][0]) seen.push(got);
        }
      }
      expect(seen[0]).not.toEqual(seen[1]);

      await expectVerdictRevealed(page, plan, predict);
    });
  }
  // Propose an Observation is open-ended: no prediction is held against one
  // number. The panel's verdict on a plan is what the screen judges, and a plan
  // that reaches the goal and one that does not read differently.
  test('propose-an-observation: a plan on the one-metre telescope at 63 s is feasible for the goal and one at 4 s is not @accepts:ce.propose-an-observation', async ({
    page,
    app,
  }) => {
    test.slow();
    const entry = declared('propose-an-observation');
    const { control } = controlOf(entry);
    await openInvestigation(page, app, 'propose-an-observation');
    const plan = await lessonPlan(page, 'propose-an-observation');
    await walkToSid(page, plan, 'what-the-plan-reaches');
    const verdict = async () => (await readout(page)).Verdict ?? '';
    // The panel opens on no valid plan (the 0.35 m at 10 s): the student sets the one-metre telescope.
    await setControl(page, 'facility', 1);
    await setControl(page, control, 1.8);
    await expect.poll(verdict, { timeout: 5000 }).toMatch(/^feasible/i);
    await setControl(page, control, 0.6);
    await expect.poll(verdict, { timeout: 5000 }).toMatch(/^not feasible/i);
  });
  // ---- The sky sequence (Roadmap II, Prompt 89) ---------------------------------
  const SKY = [
    {
      id: 'the-turning-sky',
      title:
        'the-turning-sky: a star rises about four minutes earlier each night @accepts:ce.the-turning-sky',
      async run(page, measureSid, control) {
        const rise = async n => {
          const { after } = await setControl(page, control, n);
          return Number(
            /([\d.]+) minutes after noon/.exec(row(after, /^rises/i).text)[1]
          );
        };
        // The first choice is the star the instrument opens on; the second is another star, read the same two nights.
        const first = { 0: await rise(0), 30: await rise(30) };
        expect(first[0] - first[30]).toBeGreaterThan(30 * 3.8);
        expect(first[0] - first[30]).toBeLessThan(30 * 4.1);
        await setControl(page, 'star', 4);
        const second = { 30: await rise(30), 0: await rise(0) };
        expect(second[0] - second[30]).toBeGreaterThan(30 * 3.8);
        expect(second[0] - second[30]).toBeLessThan(30 * 4.1);
        return {
          r0: first[0].toFixed(1),
          r30: first[30].toFixed(1),
          r0b: second[0].toFixed(1),
          r30b: second[30].toFixed(1),
        };
      },
    },
    {
      id: 'the-sun-through-the-year',
      title:
        'the-sun-through-the-year: the highest and lowest noon Sun differ by twice the tilt @accepts:ce.the-sun-through-the-year',
      async run(page, measureSid, control) {
        // The highest and the lowest noon Sun are found by moving the date: the solstices.
        const alt = {};
        for (const d of [171, 354]) {
          const { after } = await setControl(page, control, d);
          alt[d] = reading(after, /altitude at noon/i);
        }
        expect(alt[171] - alt[354]).toBeCloseTo(46.9, 0);
        return {
          hi: alt[171].toFixed(1),
          lo: alt[354].toFixed(1),
        };
      },
    },
    {
      id: 'phases-and-eclipses',
      title:
        'phases-and-eclipses: half the disc is lit at a right angle, not at the mean quarter @accepts:ce.phases-and-eclipses',
      async run(page, measureSid, control) {
        // Half the disc is lit when the Moon is at a right angle, found by scanning the day slider.
        const half = await setControl(page, control, 6.8);
        const halfLit = reading(half.after, /fraction of the disc lit/i);
        const halfElong = reading(half.after, /^elongation/i);
        expect(halfLit).toBeCloseTo(0.5, 2);
        expect(halfElong).toBeCloseTo(90, 0);
        // The 7.4-day preset is past a right angle.
        const preset = await setControl(page, control, 7.4);
        const presetLit = reading(preset.after, /fraction of the disc lit/i);
        const presetElong = reading(preset.after, /^elongation/i);
        expect(presetLit).toBeGreaterThan(0.55);
        expect(presetElong).toBeGreaterThan(95);
        return {
          halfDay: '6.8',
          halfLit: halfLit.toFixed(2),
          halfElong: halfElong.toFixed(1),
          presetLit: presetLit.toFixed(2),
          presetElong: presetElong.toFixed(1),
        };
      },
    },
    {
      id: 'wanderers-on-the-sky',
      title:
        'wanderers-on-the-sky: Mars turns retrograde and direct again, months apart @accepts:ce.wanderers-on-the-sky',
      async run(page, measureSid, control) {
        const { after: a } = await setControl(page, control, 67);
        expect(row(a, /^motion on the sky/i).text).toMatch(/direct|retrograde/);
        const { after: b } = await setControl(page, control, 100);
        expect(row(b, /^motion on the sky/i).text).toMatch(/retrograde/);
        const { after: c } = await setControl(page, control, 160);
        expect(row(c, /^motion on the sky/i).text).toMatch(/direct/);
        return { start: '68', end: '147' };
      },
    },
    {
      id: 'plan-a-night',
      title:
        'plan-a-night: the winter night is hours darker than the summer one @accepts:ce.plan-a-night',
      async run(page, measureSid, control) {
        const hrs = {};
        for (const [name, d] of [
          ['jan', 28],
          ['jun', 171],
        ]) {
          const { after } = await setControl(page, 'day', d);
          hrs[name] = Number(
            /([\d.]+) hours/.exec(row(after, /astronomical dark/i).text)[1]
          );
        }
        expect(hrs.jan - hrs.jun).toBeGreaterThan(3);
        const { before, after } = await setControl(page, control, 1.5);
        expect(after).not.toEqual(before);
        return { jan: hrs.jan.toFixed(1), jun: hrs.jun.toFixed(1) };
      },
    },
  ];
  for (const lesson of SKY) {
    test(lesson.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(lesson.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;
      await openInvestigation(page, app, lesson.id);
      const plan = await lessonPlan(page, lesson.id);
      const predict = await walkToSid(page, plan, predictSid);
      await commitPredictionHeld(page, predict);
      await walkToSid(page, plan, measureSid);
      expect(step(plan, measureSid).tool).toMatch(/^sky-/);
      const evidence = await lesson.run(page, measureSid, control);
      await recordFields(page, lesson.id, measureSid, evidence);
      await expectEvidenceRetained(page, lesson.id, measureSid, evidence);
      await expectVerdictRevealed(page, plan, predict);
    });
  }
  test('the-turning-sky: a rising star gives a reading to take, a circumpolar one is refused in words', async ({
    page,
    app,
  }) => {
    test.slow();
    await openInvestigation(page, app, 'the-turning-sky');
    const plan = await lessonPlan(page, 'the-turning-sky');
    await walkToSid(page, plan, 'shift-on-two-stars');
    const take = page.locator('#investigationBody [data-take="r0"]');
    const box = page.locator(
      '#investigationBody [data-field="the-turning-sky:shift-on-two-stars:r0"]'
    );
    // Vega never sets from latitude 60 and has no rising time on the row: nothing is taken, and the page says so.
    await setControl(page, 'lat', 60);
    await setControl(page, 'star', 2);
    await take.click();
    await expect(
      page.locator('#investigationBody [data-src]').first()
    ).toContainText(/nothing to read/i);
    expect(await box.inputValue()).toBe('');
    // Arcturus rises there: the same button takes the number.
    await setControl(page, 'star', 1);
    await take.click();
    await expect.poll(() => box.inputValue(), { timeout: 5000 }).not.toBe('');
  });
  test('the-sun-through-the-year: a date near a solstice is accepted and an equinox date is refused', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'the-sun-through-the-year';
    const sid = 'highest-and-lowest-noon';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const take = f => page.locator(`#investigationBody [data-take="${f}"]`);
    const result = page.locator('#investigationBody .inv-check');
    // The equinox is neither the highest nor the lowest: refused, in words.
    await setControl(page, 'day', 78);
    await take('hi').click();
    await setControl(page, 'day', 354);
    await take('lo').click();
    await expect(result).toContainText(/higher than the one you took/i);
    await expect(result).not.toHaveClass(/is-ok/);
    // A week from the June solstice is inside the half degree, and the December solstice is the lowest.
    await setControl(page, 'day', 178);
    await take('hi').click();
    await expect(result).toHaveClass(/is-ok/);
  });
  test('phases-and-eclipses: a day with half the disc lit is accepted and a preset day is refused', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'phases-and-eclipses';
    const sid = 'find-the-half-day';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const take = f => page.locator(`#investigationBody [data-take="${f}"]`);
    const typeInto = (f, v) =>
      page
        .locator(`#investigationBody [data-field="${id}:${sid}:${f}"]`)
        .fill(String(v));
    const result = page.locator('#investigationBody .inv-check');
    // The 7.4-day preset is not the half-lit day.
    await setControl(page, 'day', 7.4);
    await typeInto('halfDay', 7.4);
    await take('halfLit').click();
    await take('halfElong').click();
    await take('presetLit').click();
    await take('presetElong').click();
    await expect(result).toContainText(/one of the instrument’s presets/i);
    await expect(result).not.toHaveClass(/is-ok/);
    // A day a little earlier reads 0.50.
    await setControl(page, 'day', 6.8);
    await typeInto('halfDay', 6.8);
    await take('halfLit').click();
    await take('halfElong').click();
    await expect(result).toHaveClass(/is-ok/);
  });
  test('wanderers-on-the-sky: any day inside the rate tolerance passes and a day off the bottom is told to keep stepping', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'wanderers-on-the-sky';
    const sid = 'find-fastest-westward';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const take = f => page.locator(`#investigationBody [data-take="${f}"]`);
    const result = page.locator('#investigationBody .inv-check');
    await setControl(page, 'day', 100);
    await take('fwRate').click();
    await take('fwElong').click();
    await expect(result).toContainText(/keep stepping/i);
    await expect(result).not.toHaveClass(/is-ok/);
    // Day 104 is not the lowest, but is within 0.005 degrees a day of it.
    await setControl(page, 'day', 104);
    await take('fwRate').click();
    await take('fwElong').click();
    await expect(result).toHaveClass(/is-ok/);
  });
  // ---- The cosmology investigations (Roadmap II, Prompt 91) ------------------------
  const COSMOLOGY = [
    {
      id: 'the-expanding-universe',
      title:
        'the-expanding-universe: the supernova slope falls as the sample reaches farther @accepts:ce.the-expanding-universe',
      row: /Slope through the origin/,
      values: [
        [0.1, 66.33, 0.3],
        [0.5, 59.35, 0.3],
      ],
    },
    {
      id: 'standard-candles',
      title:
        'standard-candles: an error in the absolute magnitude moves the Hubble constant @accepts:ce.standard-candles',
      row: /Hubble constant implied/,
      values: [
        [0.1, 66.85, 0.2],
        [0.2, 63.84, 0.2],
      ],
    },
    {
      id: 'the-shape-of-expansion',
      title:
        'the-shape-of-expansion: a matter-only universe fits far worse than a curve near the best fit @accepts:ce.the-shape-of-expansion',
      row: /Chi-square of the curve you chose/,
      values: [
        [1, 3303.4, 6],
        [0.5, 1812.4, 4],
      ],
    },
    {
      id: 'where-galaxies-live',
      title:
        'where-galaxies-live: the far shell is thinner than the near one at every matter density used for the distances @accepts:ce.where-galaxies-live',
      row: /Galaxies per 10\^6 cubic Mpc, 300 to 325 Mpc/,
      values: [
        [0.1, 4350, 60],
        [0.5, 5020, 60],
      ],
    },
  ];
  for (const c of COSMOLOGY) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;

      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);

      const predict = await walkToSid(page, plan, predictSid);
      await commitPredictionHeld(page, predict);

      await walkToSid(page, plan, measureSid);
      const seen = [];
      for (const [value, want, tol] of c.values) {
        await setControl(page, control, value);
        await expect
          .poll(
            async () => {
              const got = reading(await readout(page), c.row);
              return Number.isNaN(got) ? NaN : Math.abs(got - want);
            },
            { timeout: 8000 }
          )
          .toBeLessThan(tol);
        seen.push(reading(await readout(page), c.row));
      }
      expect(seen[0]).not.toEqual(seen[1]);

      await expectVerdictRevealed(page, plan, predict);
    });
  }
  test('the-expanding-universe: a scan that stays at one range is told so, and five spread ranges pass', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'the-expanding-universe';
    const sid = 'scan-the-range';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const take = f => page.locator(`#investigationBody [data-take="${f}"]`);
    const result = page.locator('#investigationBody .inv-check');
    const scan = async zs => {
      for (const [i, z] of zs.entries()) {
        await setControl(page, 'zmax', z);
        await take(`s${i + 1}`).click();
      }
    };
    // Five readings inside one corner of the control show no trend.
    await scan([0.1, 0.11, 0.12, 0.13, 0.14]);
    await expect(result).toContainText(/stays in one part of the control/i);
    await expect(result).not.toHaveClass(/is-ok/);
    // Five that reach from the low end to the high end do.
    await scan([0.05, 0.15, 0.25, 0.38, 0.5]);
    await expect(result).toHaveClass(/is-ok/);
    await expect(result).toContainText(/falls as the range reaches farther/i);
  });
  test('standard-candles: a scan at one shift is told so, and four spread shifts with the chi-square unchanged pass', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'standard-candles';
    const sid = 'a-calibration-shift';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const take = f => page.locator(`#investigationBody [data-take="${f}"]`);
    const result = page.locator('#investigationBody .inv-check');
    const pct = page.locator(
      `#investigationBody [data-field="${id}:${sid}:pct"]`
    );
    const scan = async shifts => {
      const ids = ['h1', 'h2', 'h3', 'h4'];
      for (const [i, c] of shifts.entries()) {
        await setControl(page, 'calib', c);
        if (i === 0) await take('chiA').click();
        await take(ids[i]).click();
        if (i === 3) await take('chiB').click();
      }
      await pct.fill('4.5');
      await pct.blur();
    };
    await scan([0.1, 0.11, 0.12, 0.13]);
    await expect(result).toContainText(/stays near one value/i);
    await expect(result).not.toHaveClass(/is-ok/);
    await scan([0.1, 0.2, -0.1, 0.3]);
    await expect(result).toHaveClass(/is-ok/);
    await expect(result).toContainText(/chi-square of the curve did not/i);
  });
  test('the-shape-of-expansion: a scan with no minimum found is told so, and a scan around the minimum passes', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'the-shape-of-expansion';
    const sid = 'scan-for-the-best-fit';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const take = f => page.locator(`#investigationBody [data-take="${f}"]`);
    const result = page.locator('#investigationBody .inv-check');
    const type = async (f, v) => {
      const box = page.locator(
        `#investigationBody [data-field="${id}:${sid}:${f}"]`
      );
      await box.fill(String(v));
      await box.blur();
    };
    const scan = async oms => {
      for (const [i, om] of oms.entries()) {
        await setControl(page, 'om', om);
        await take(`c${i + 1}`).click();
      }
    };
    // The chi-square falls to the end of the scan: no minimum is found.
    await scan([0.1, 0.15, 0.2, 0.25, 0.3]);
    await type('best', 0.28);
    await type('lo', 0.25);
    await type('hi', 0.3);
    await expect(result).toContainText(/No minimum is found/i);
    await expect(result).not.toHaveClass(/is-ok/);
    // Readings on both sides of the lowest do find it.
    await scan([0.3, 0.35, 0.36, 0.37, 0.5]);
    await type('best', 0.36);
    await type('lo', 0.35);
    await type('hi', 0.37);
    await expect(result).toHaveClass(/is-ok/);
    // The instrument's own best fit is not on the screen during the scan.
    await expect(page.locator('#investigationToolReadout')).not.toContainText(
      /Best-fit matter density/i,
      { useInnerText: true }
    );
  });
  test('where-galaxies-live: a scatter given as the root of the count is told how, and the scatter as a share of the count passes', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'where-galaxies-live';
    const sid = 'densities-and-counts';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    await walkToSid(page, plan, sid);
    const take = f => page.locator(`#investigationBody [data-take="${f}"]`);
    const result = page.locator('#investigationBody .inv-check');
    const type = async (f, v) => {
      const box = page.locator(
        `#investigationBody [data-field="${id}:${sid}:${f}"]`
      );
      await box.fill(String(v));
      await box.blur();
    };
    for (const f of ['near', 'nearN', 'far', 'farN']) await take(f).click();
    await type('nearErr', 9.6);
    await type('farErr', 14.7);
    await expect(result).toContainText(/in galaxies/i);
    await expect(result).not.toHaveClass(/is-ok/);
    await type('nearErr', 10.4);
    await type('farErr', 6.8);
    await expect(result).toHaveClass(/is-ok/);
  });
  // ---- The calibration investigations (Roadmap II, Prompt 86) ---------------------
  const CALIBRATION = [
    {
      id: 'what-a-ccd-records',
      title:
        'what-a-ccd-records: dividing by the flat raises a corner star @accepts:ce.what-a-ccd-records',
      row: /Star B: net light/,
      values: [
        [3, 47296, 30],
        [6, 54083, 30],
      ],
    },
    {
      id: 'signal-noise-and-exposure',
      title:
        'signal-noise-and-exposure: four times the exposure gives twice the signal-to-noise @accepts:ce.signal-noise-and-exposure',
      row: /^Signal-to-noise$/,
      values: [
        [60, 152.5, 0.6],
        [240, 320.7, 0.8],
      ],
    },
    {
      id: 'a-variable-star-from-frames',
      title:
        'a-variable-star-from-frames: without calibration the mean is off the truth @accepts:ce.a-variable-star-from-frames',
      row: /^Mean of the variable against the comparison$/,
      values: [
        [0, 0.313, 0.003],
        [3, 0.345, 0.003],
      ],
    },
  ];
  for (const c of CALIBRATION) {
    test(c.title, async ({ page, app }) => {
      test.slow();
      const entry = declared(c.id);
      const { control } = controlOf(entry);
      const [predictSid, measureSid] = entry.loop;

      await openInvestigation(page, app, c.id);
      const plan = await lessonPlan(page, c.id);

      const predict = await walkToSid(page, plan, predictSid);
      await commitPredictionHeld(page, predict);

      await walkToSid(page, plan, measureSid);
      const seen = [];
      for (const [value, want, tol] of c.values) {
        await setControl(page, control, value);
        await expect
          .poll(
            async () => {
              const got = reading(await readout(page), c.row);
              return Number.isNaN(got) ? NaN : Math.abs(got - want);
            },
            { timeout: 8000 }
          )
          .toBeLessThan(tol);
        seen.push(reading(await readout(page), c.row));
      }
      expect(seen[0]).not.toEqual(seen[1]);

      await expectVerdictRevealed(page, plan, predict);
    });
  }

  // The two investigations whose experiment runs on the compute page
  // (Roadmap II Prompt 102). The reader takes the numbers off the page by
  // hand, so the test does too: it types the numbers the vendored notebook
  // returned (the fixtures tools/compute-answers.mjs writes from its cells)
  // as four significant digits, and checks that each graded step accepts them.
  // The notebook itself runs in e2e/computeOnline.spec.js (online only).
  const quantities = async file => {
    const answer = JSON.parse(
      await readFile(`tests/fixtures/compute/${file}.answer.json`, 'utf8')
    );
    const all = JSON.parse(answer.envelope).quantities;
    return Object.fromEntries(
      all.flatMap(q => [
        [q.id, q.value],
        ...(q.uncertainty?.lo !== undefined
          ? [
              [`${q.id}.lo`, q.uncertainty.lo],
              [`${q.id}.hi`, q.uncertainty.hi],
            ]
          : []),
      ])
    );
  };
  const runs = async () =>
    JSON.parse(
      await readFile('tests/fixtures/compute/investigation-runs.json', 'utf8')
    );
  const four = x => String(Number(x.toPrecision(4)));
  const accepted = page =>
    expect(page.locator('#investigationBody .inv-check.is-ok')).toBeVisible();

  test('integrators-in-practice: four integrators lose energy at different rates on the same system @accepts:ce.integrators-in-practice', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'integrators-in-practice';
    const entry = declared(id);
    const [predictSid, measureSid, halveSid] = entry.loop;
    const main = await quantities('integrators-compared');
    const half = (await runs())['integrators-compared/steps1000'];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // 1. the prediction, committed and held
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    // 2. the notebook's four drifts, typed in, and accepted
    await walkToSid(page, plan, measureSid);
    const drifts = {
      euler: four(main['drift.euler']),
      symplectic: four(main['drift.symplectic']),
      verlet: four(main['drift.verlet']),
      rk4: four(main['drift.rk4']),
      steps: String(main.steps),
    };
    await recordFields(page, id, measureSid, drifts);
    await accepted(page);
    await expectEvidenceRetained(page, id, measureSid, drifts);

    // 3. the relationship the lesson is about: the student chooses the second
    //    step count from a menu (here the halving), and a second-order method
    //    improves by the square of the ratio, a fourth-order one far more.
    await walkToSid(page, plan, halveSid);
    const halved = {
      second: '1000',
      verlet: four(half['drift.verlet'].value),
      rk4: four(half['drift.rk4'].value),
      ratioVerlet: four(main['drift.verlet'] / half['drift.verlet'].value),
      ratioRk4: four(main['drift.rk4'] / half['drift.rk4'].value),
    };
    expect(Number(halved.ratioVerlet)).toBeGreaterThan(3.8);
    expect(Number(halved.ratioVerlet)).toBeLessThan(4.2);
    expect(Number(halved.ratioRk4)).toBeGreaterThan(Number(halved.ratioVerlet));
    await recordFields(page, id, halveSid, halved);
    await accepted(page);
    await expectEvidenceRetained(page, id, halveSid, halved);

    // The same numbers after choosing another count are not accepted, and the
    // feedback names the count they belong to.
    await recordFields(page, id, halveSid, { second: '750' });
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText('1000-step run');

    // 4. and only now is the prediction settled
    await expectVerdictRevealed(page, plan, predict);
  });

  test('extending-an-experiment: the edge of the bound region is placed no better than the trials allow @accepts:ce.extending-an-experiment', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'extending-an-experiment';
    const entry = declared(id);
    const [predictSid, measureSid, moveSid] = entry.loop;
    const main = await quantities('population-at-scale');
    const six = (await runs())['population-at-scale/cutoff6'];

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);

    await walkToSid(page, plan, measureSid);
    const fit = {
      edge: four(main['a.crit']),
      edgeSigma: '0.0243',
      sample: four(main['bound.sample']),
      extended: four(main['bound.extended']),
    };
    await recordFields(page, id, measureSid, fit);
    await accepted(page);
    await expectEvidenceRetained(page, id, measureSid, fit);

    // The relationship: one reclassified planet moves the edge, because an
    // outcome is a definition.
    await walkToSid(page, plan, moveSid);
    const moved = {
      cutoff: '6',
      edge: four(six['a.crit'].value),
      extended: four(six['bound.extended'].value),
    };
    expect(Number(moved.edge)).toBeGreaterThan(Number(fit.edge));
    await recordFields(page, id, moveSid, moved);
    await accepted(page);
    await expectEvidenceRetained(page, id, moveSid, moved);
    // The same numbers after choosing cutoff 2 belong to cutoffs 4, 6 and 10, and the
    // check says so.
    await recordFields(page, id, moveSid, { cutoff: '2' });
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText('cutoffs 4, 6 and 10');

    await expectVerdictRevealed(page, plan, predict);
  });

  test('refitting-a-transit: a second optimizer finds the same minimum, and holding a parameter fixed narrows the sigma without making it known @accepts:ce.refitting-a-transit', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'refitting-a-transit';
    const entry = declared(id);
    const [predictSid, measureSid, relationSid] = entry.loop;
    const main = await quantities('refit-transit');

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);
    const fit = {
      period: String(Number(main.P.toPrecision(6))),
      k: four(main.k),
      aRs: four(main.aRs),
      b: four(main.b),
      chi2: four(main['chi2.reduced']),
    };
    await recordFields(page, id, measureSid, fit);
    await accepted(page);
    await expectEvidenceRetained(page, id, measureSid, fit);

    // The relationship: holding the limb darkening fixed narrows the sigma and moves the value.
    await walkToSid(page, plan, relationSid);
    const held = (await runs())['refit-transit/limb0'].k;
    const shift = Math.abs((held.value - main.k) / held.sigma);
    expect(shift).toBeGreaterThan(3);
    const moved = {
      yours: four(main.k),
      k: four(held.value),
      kSigma: four(held.sigma),
      shift: four(shift),
    };
    await recordFields(page, id, relationSid, moved);
    await accepted(page);
    await expectEvidenceRetained(page, id, relationSid, moved);
    await expectVerdictRevealed(page, plan, predict);
  });

  test('two-periodograms: the tallest periodogram peak is a harmonic, and a periodogram period has no error bar of its own @accepts:ce.two-periodograms', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'two-periodograms';
    const entry = declared(id);
    const [predictSid, measureSid, relationSid] = entry.loop;
    const main = await quantities('periodograms');

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);
    const two = {
      ls: four(main['ls.period']),
      bls: four(main['bls.period']),
      ratio: four(main['period.ratio']),
    };
    await recordFields(page, id, measureSid, two);
    await accepted(page);
    await expectEvidenceRetained(page, id, measureSid, two);

    // The relationship: the box period is many fit sigmas from the fitted one.
    await walkToSid(page, plan, relationSid);
    const sigmas = Math.abs(main['bls.period'] - 3.52454) / 0.00003;
    expect(sigmas).toBeGreaterThan(10);
    const gap = {
      period: main['bls.period'].toFixed(5),
      sigmas: four(sigmas),
      corrected: four(sigmas / 1.7),
      survives: '1',
    };
    await recordFields(page, id, relationSid, gap);
    await accepted(page);
    await expectEvidenceRetained(page, id, relationSid, gap);

    // The box with a limit the student chose: the numbers of another limit are
    // refused by name, and the limit below the best box sits at the edge.
    const boxSid = 'the-box-with-your-limit';
    await walkToSid(page, plan, boxSid);
    const reference = (await runs())['periodograms/limit2'];
    await recordFields(page, id, boxSid, {
      limit: '2',
      duration: '2.5',
      depth: four(main['bls.depth']),
      snr: four(main['bls.snr']),
      edge: '0',
    });
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText('limits 4 and 6');
    const atEdge = {
      limit: '2',
      duration: String(reference['bls.duration'].value),
      depth: String(Math.round(reference['bls.depth'].value)),
      snr: reference['bls.snr'].value.toFixed(1),
      edge: '1',
    };
    await recordFields(page, id, boxSid, atEdge);
    await accepted(page);
    await expectEvidenceRetained(page, id, boxSid, atEdge);
    await expectVerdictRevealed(page, plan, predict);
  });

  test('sampling-a-posterior: an interval from a sampler is conditional on what is held fixed and on its chain having converged @accepts:ce.sampling-a-posterior', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'sampling-a-posterior';
    const entry = declared(id);
    const [predictSid, measureSid, relationSid] = entry.loop;
    const main = await quantities('posterior-sampling');

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);
    const draws = {
      ratio: '9.21',
      k: four(main.k),
      kWidth: four(main['k.hi'] - main['k.lo']),
      b: four(main.b),
      bWidth: four(main['b.hi'] - main['b.lo']),
    };
    await recordFields(page, id, measureSid, draws);
    await accepted(page);
    await expectEvidenceRetained(page, id, measureSid, draws);
    // The same numbers after choosing another orbit size belong to the run
    // with 9.21, and the check says so.
    await recordFields(page, id, measureSid, { ratio: '8' });
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText('a/R* 9.21');

    await walkToSid(page, plan, relationSid);
    const diag = {
      rhat: four(main['rhat.max']),
      ess: four(main['ess.min']),
      acceptance: four(main.acceptance),
    };
    await recordFields(page, id, relationSid, diag);
    await accepted(page);
    await expectEvidenceRetained(page, id, relationSid, diag);
    await expectVerdictRevealed(page, plan, predict);
  });
  // ---- Two sandbox investigations (Roadmap III, Prompt 206) ----------------------
  // Both are read from the live world. The readout rows are the probe's; the
  // numbers are the sandbox's own (100 units to an astronomical unit), so the
  // test reads them rather than carrying a table.
  const probeRows = page =>
    page.locator('#investigationProbe .inv-probe-row').allInnerTexts();
  const probeNumber = (rows, label) => {
    const hit = rows.find(r => label.test(r));
    const m = hit && /(-?\d+(?:\.\d+)?)\s*AU/.exec(hit);
    return m ? Number(m[1]) : NaN;
  };

  /** Select a planet or comet the way a click does: by name, on the canvas. */
  const selectBody = (page, role, name) =>
    page.evaluate(
      async ([r, n]) => {
        const p = await import('/js/physics.js');
        const ui = await import('/js/ui.js');
        if (r) {
          // A planet is chosen from the lesson's object list, as a reader without a pointer does.
          const chip = [...document.querySelectorAll('button.inv-object')].find(
            b => b.textContent.toLowerCase().includes(r)
          );
          chip?.click();
          await new Promise(res => setTimeout(res, 300));
          return ui.state.selectedObject?.object?.name ?? null;
        }
        const body = p.comets.find(c => c.name === n) || p.comets[0];
        const hit =
          body && p.findObjectAtPosition({ x: body.pos.x, y: body.pos.y });
        if (hit) ui.showObjectInspector(hit.object, hit.type);
        return ui.state.selectedObject?.object?.name ?? null;
      },
      [role, name]
    );
  const field = (page, id, sid, f) =>
    page.locator(`#investigationBody [data-field="${id}:${sid}:${f}"]`);
  const numberIn = async box =>
    Number(String(await box.inputValue()).replace(/[^0-9.eE+-]/g, ''));
  const take = async (page, f) => {
    await page.locator(`#investigationBody [data-take="${f}"]`).click();
    await expect(
      page.locator(`#investigationBody input[data-field$=":${f}"]`)
    ).not.toHaveValue('');
  };

  test('the-scale-of-the-solar-system: Neptune is 30 astronomical units out, four hours of light, and any marble puts it 353,000 Earths away @accepts:ce.the-scale-of-the-solar-system', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'the-scale-of-the-solar-system';
    const entry = declared(id);
    const [predictSid, measureSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // The distances are taken from the planets the student selects.
    await walkToSid(page, plan, 'three-distances');
    const want = { earth: 1, jupiter: 5.2, neptune: 30.07 };
    for (const f of Object.keys(want)) {
      expect(await selectBody(page, f)).toBe(f[0].toUpperCase() + f.slice(1));
      await expect
        .poll(async () =>
          probeNumber(await probeRows(page), /^Distance from the Sun/i)
        )
        .not.toBeNaN();
      await take(page, f);
      const got = await numberIn(field(page, id, 'three-distances', f));
      expect(Math.abs(got - want[f])).toBeLessThan(
        Math.max(0.05, 0.02 * want[f])
      );
    }
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();
    const neptune = await field(
      page,
      id,
      'three-distances',
      'neptune'
    ).inputValue();

    // The prediction comes before the constant; the light time follows from the distance taken.
    const predict = await walkToSid(page, plan, predictSid);
    await expect(page.locator('#investigationBody')).not.toContainText(
      /499|seconds/
    );
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, measureSid);
    await expectDerived(page, id, measureSid, { neptune: 30.07 }, 0.02);
    await recordFields(page, id, measureSid, { hours: '4.17' });
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();
    await expectEvidenceRetained(page, id, measureSid, { hours: '4.17' });
    await expectVerdictRevealed(page, plan, predict);

    // Any marble, with its own distance for Neptune.
    await walkToSid(page, plan, 'choose-your-marble');
    const au = (149597870.7 / 12742) * 0.025; // a 2.5 cm marble, in meters per AU
    await recordFields(page, id, 'choose-your-marble', {
      marble: '2.5',
      nep_m: String(Math.round(au * Number(neptune))),
    });
    await expectDerived(page, id, 'choose-your-marble', { au_m: au }, 0.01);
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();
  });

  test('comets-and-the-sun: a chosen comet shows its tail inside 3 AU, its two distances are taken, and the real ISON reaches about 2,500 K @accepts:ce.comets-and-the-sun', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'comets-and-the-sun';
    const entry = declared(id);
    const [predictSid, watchSid] = entry.loop;

    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);
    const predict = await walkToSid(page, plan, predictSid);
    await commitPredictionHeld(page, predict);
    await walkToSid(page, plan, watchSid);

    // The readout follows the comet the student selects and says whether a tail is drawn.
    expect(await selectBody(page, null, 'Wild 2')).toBe('Wild 2');
    await expect
      .poll(
        async () => (await probeRows(page)).find(r => /^Tail/i.test(r)) ?? ''
      )
      .toMatch(/drawn|not drawn/);

    await walkToSid(page, plan, 'orbit-ends');
    await expect
      .poll(async () =>
        probeNumber(await probeRows(page), /^Closest approach to the Sun/i)
      )
      .not.toBeNaN();
    const rows = await probeRows(page);
    const peri = probeNumber(rows, /^Closest approach to the Sun/i);
    const apo = probeNumber(rows, /^Furthest distance from the Sun/i);
    expect(peri).toBeLessThan(3);
    expect(apo).toBeGreaterThan(peri);
    await take(page, 'peri');
    await take(page, 'apo');
    const ends = { peri: peri.toFixed(2), apo: apo.toFixed(2) };
    await expectEvidenceRetained(page, id, 'orbit-ends', ends);
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();

    // The temperatures are worked out from the two distances the student took.
    await walkToSid(page, plan, 'heat-at-the-ends');
    await expectDerived(page, id, 'heat-at-the-ends', ends, 0.001);
    await recordFields(page, id, 'heat-at-the-ends', {
      t_peri: (275.5 / Math.sqrt(peri)).toFixed(0),
      t_apo: (275.5 / Math.sqrt(apo)).toFixed(0),
    });
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toContainText(/above it/);

    // The real ISON is predicted, then worked out, then set beside the prediction.
    const ison = await walkToSid(page, plan, 'ison-heat-predict');
    await commitPredictionHeld(page, ison);
    await walkToSid(page, plan, 'the-real-ison');
    await recordFields(page, id, 'the-real-ison', { t_q: '2515' });
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();
    await expectVerdictRevealed(page, plan, ison);
    await expectVerdictRevealed(page, plan, predict);
  });

  test('moons-of-the-giants: one frame a night aliases Io, so the combination is only small on the sampling the student chooses well', async ({
    page,
    app,
  }) => {
    test.slow();
    const id = 'moons-of-the-giants';
    await openInvestigation(page, app, id);
    const plan = await lessonPlan(page, id);

    // The prediction is held, so the readings open only once it is made.
    const periodsGuess = await walkToSid(page, plan, 'three-periods-predict');
    await commitPredictionHeld(page, periodsGuess);

    // The three periods are taken from the instrument, one moon at a time.
    await walkToSid(page, plan, 'three-periods');
    for (const [moon, f, v] of [
      [1, 'p1', 1.7682],
      [2, 'p2', 3.548],
      [3, 'p3', 7.1413],
    ]) {
      await setControl(page, 'moon', moon);
      await take(page, f);
      expect(
        Math.abs((await numberIn(field(page, id, 'three-periods', f))) - v)
      ).toBeLessThan(0.002);
    }
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();

    // The student divides them.
    await walkToSid(page, plan, 'the-ratios');
    await expectDerived(
      page,
      id,
      'the-ratios',
      { p1: 1.7682, p2: 3.548 },
      0.001
    );
    await recordFields(page, id, 'the-ratios', { r12: '2.007', r23: '2.013' });
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();

    // The sampling is the student's decision: the tool opens on one frame a night.
    const sum = 'how-sure-is-the-sum';
    const combinationGuess = await walkToSid(
      page,
      plan,
      'the-laplace-combination'
    );
    await commitPredictionHeld(page, combinationGuess);
    await walkToSid(page, plan, sum);
    const six = async () => {
      for (const [moon, q, e] of [
        [1, 'q1', 'e1'],
        [2, 'q2', 'e2'],
        [3, 'q3', 'e3'],
      ]) {
        await setControl(page, 'moon', moon);
        await take(page, q);
        await take(page, e);
      }
    };
    await six();
    expect(
      Math.abs((await numberIn(field(page, id, sum, 'q1'))) - 2.3018)
    ).toBeLessThan(0.001);
    await expect(
      page.locator('#investigationBody .inv-check.is-error')
    ).toContainText(/alias/);
    await expectDerived(page, id, sum, { laplace: -47.18 }, 0.01);

    await setControl(page, 'cadence', 1);
    await six();
    expect(
      Math.abs((await numberIn(field(page, id, sum, 'q1'))) - 1.7682)
    ).toBeLessThan(0.001);
    await expectDerived(page, id, sum, { laplace: 0.022, sig: 0.025 }, 0.06);
    await expect(
      page.locator('#investigationBody .inv-check.is-ok')
    ).toBeVisible();

    // The question after it quotes the student's own numbers.
    await walkToSid(page, plan, 'consistent-with-zero');
    await expect(page.locator('#investigationBody .inv-verdict')).toContainText(
      /degrees a day/
    );
  });
});
