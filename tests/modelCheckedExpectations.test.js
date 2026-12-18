// =============================================================================
// Model-checked expectations (Roadmap II, Prompt 66 step 7)
// -----------------------------------------------------------------------------
// Every literal numeric answer in a lesson is recomputed from the lesson's own
// model (the generated block below), carries a published source, or is on an
// allowlist that can only shrink. And the instructor expectations record is
// keyed by step sid, with a readVersioned migration from the number-keyed /1.
// See tools/authoring/modelChecked.mjs.
// =============================================================================
import { withAllDepths } from '../js/investigations/depthAll.js';
import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import {
  MODELS,
  SOURCED,
  UNCHECKED,
  UNCHECKED_CEILING,
  modelCheckFindings,
  numericLiterals,
  reproduces,
  significantDigits,
} from '../tools/authoring/modelChecked.mjs';
import {
  expectationsFor,
  readExpectations,
} from '../js/instructorExpectations.js';
import expectationsDoc from '../js/data/instructorExpectations.js';

/** What the allowlist holds; lower it when an entry is converted, never raise it. */
const UNCHECKED_COUNT = 6;

const literals = numericLiterals(INVESTIGATIONS);
const byKey = Object.fromEntries(literals.map(l => [l.key, l]));

describe('the digits a literal is written to', () => {
  test.each([
    [8.686, 4],
    [780, 2],
    [0.177, 3],
    [1000000, 1],
    [84, 2],
    [1, 1],
    [1.95, 3],
  ])('%s has %i', (x, n) => expect(significantDigits(x)).toBe(n));

  test('a value reproduces a literal by rounding to its digits, no looser', () => {
    expect(reproduces(8.6862, 8.686)).toBe(true);
    expect(reproduces(8.69, 8.686)).toBe(false);
    expect(reproduces(777.1, 780)).toBe(true);
  });
});

describe('the allowlist only shrinks', () => {
  test('there are 57 numeric literals, and each is in exactly one table', () => {
    // 52 after Plan an Exposure (Prompt 210): two literals, both model-checked.
    // 65 after the five observing closeout investigations (Prompt 216): 13 more, all model-checked.
    // 64 after Kepler's Laws was reworked: its period question is retired.
    // 63 after Missing Mass moved its MOND steps to the deeper path (the check on
    // the-prediction-mond-makes now lives in tests/missingMassFits.test.js).
    // 62 with Tides, whose crossing question became a hunt with no numeric answer.
    // 63 with the slope-rate step of What If Gravity Were Not Inverse Square?, model-checked.
    // 61 with Phases and Eclipses and Wanderers on the Sky, whose eclipse-year, fastest-westward and synodic-period questions became measure steps.
    // 60 with The Sky Background, whose two magnitude-arithmetic steps became one hand step and whose redder-sky check is now a read of the panel.
    // 57 with Coordinates and Time, A Night at the Telescope and From Photons to a Number, whose short-day, panel-gap and report steps became readings, measures or a held prediction.
    expect(literals).toHaveLength(57);
    for (const l of literals) {
      const homes = [MODELS, SOURCED, UNCHECKED].filter(t => t[l.key]);
      expect({ key: l.key, homes: homes.length }).toEqual({
        key: l.key,
        homes: 1,
      });
    }
  });

  test('its size is pinned, and never above where it started', () => {
    expect(Object.keys(UNCHECKED)).toHaveLength(UNCHECKED_COUNT);
    expect(UNCHECKED_COUNT).toBeLessThanOrEqual(UNCHECKED_CEILING);
    expect(UNCHECKED_CEILING).toBe(34);
    expect(
      Object.keys(MODELS).length + Object.keys(SOURCED).length + UNCHECKED_COUNT
    ).toBe(57);
  });

  test('every entry names a real literal and gives a reason', () => {
    expect(
      modelCheckFindings(INVESTIGATIONS, {
        models: MODELS,
        sourced: SOURCED,
        unchecked: UNCHECKED,
      })
    ).toEqual([]);
  });
});

describe('the rule refuses what it should', () => {
  const tables = { models: {}, sourced: {}, unchecked: {} };
  const lesson = answer => ({
    id: 'fresh-lesson',
    steps: [
      {
        sid: 'a-sum',
        type: 'question',
        kind: 'numeric',
        answer,
      },
      { sid: 'a-choice', type: 'question', kind: 'choice', answer: 2 },
    ],
  });

  test('a new literal numeric answer', () => {
    const f = modelCheckFindings([lesson(42)], tables);
    expect(f).toHaveLength(1);
    expect(f[0].message).toMatch(/literal that nothing checks/);
    expect(f[0].step).toBe(0);
  });

  test('a multiple-choice index is not a numeric literal', () => {
    expect(numericLiterals([lesson(42)]).map(l => l.key)).toEqual([
      'fresh-lesson/a-sum',
    ]);
  });

  test('a sourced value is accepted only with a real source', () => {
    const key = 'fresh-lesson/a-sum';
    const ok = {
      ...tables,
      sourced: { [key]: { sources: [{ text: 'A table', doi: '10.1/x' }] } },
    };
    expect(modelCheckFindings([lesson(42)], ok)).toEqual([]);
    const bare = {
      ...tables,
      sourced: { [key]: { sources: [{ text: 'x' }] } },
    };
    expect(modelCheckFindings([lesson(42)], bare)[0].message).toMatch(
      /needs sources/
    );
  });

  test('a stale or unjustified allowlist entry', () => {
    const key = 'fresh-lesson/a-sum';
    const stale = {
      ...tables,
      unchecked: { 'fresh-lesson/gone': 'Long enough to be a reason.' },
      models: { [key]: {} },
    };
    const f = modelCheckFindings([lesson(42)], stale);
    expect(f.map(x => x.message).join('\n')).toMatch(/not a numeric literal/);
    const checked = {
      ...tables,
      models: { [key]: {} },
      unchecked: { [key]: 'Long enough to be a reason.' },
    };
    expect(modelCheckFindings([lesson(42)], checked)[0].message).toMatch(
      /checked now/
    );
    const bare = { ...tables, unchecked: { [key]: 'todo' } };
    expect(modelCheckFindings([lesson(42)], bare)[0].message).toMatch(
      /without a justification/
    );
  });
});

// -- The generated block: one proof per recomputed entry ----------------------
describe("recomputed from the lesson's own model", () => {
  const entries = Object.entries(MODELS);
  test.each(entries.length ? entries : [['none yet', null]])(
    '%s',
    async (key, entry) => {
      if (!entry) return;
      const l = byKey[key];
      expect(l).toBeTruthy();
      const value = await entry.value();
      // The same value, not a looser one: rounded to the digits the literal is
      // written to it is the literal, and it is inside the step's tolerance.
      expect({ key, value: Number(value.toPrecision(6)) }).toEqual({
        key,
        value: expect.any(Number),
      });
      expect(reproduces(value, l.step.answer)).toBe(true);
      expect(Math.abs(value - l.step.answer)).toBeLessThanOrEqual(
        l.step.tolerance
      );
      expect(entry.via).toMatch(/^js\//);
    }
  );
});

describe('the instructor expectations record', () => {
  test('a sid that exists nowhere in the lesson, deeper tiers included, is not known', () => {
    const inv = INVESTIGATIONS.find(i => i.id === 'the-rotating-disk');
    const laid = new Set(withAllDepths(inv).steps.map(s => s.sid));
    expect(laid.has('mass-at-two-radii')).toBe(true);
    expect(laid.has('no-such-step-anywhere')).toBe(false);
  });

  test('is gravitas.instructor-expectations/2, keyed by sid', () => {
    expect(expectationsDoc.format).toBe('gravitas.instructor-expectations');
    expect(expectationsDoc.formatVersion).toBe(2);
    let total = 0;
    for (const inv of INVESTIGATIONS) {
      const e = expectationsFor(inv);
      // A deeper step's expectation is held against the laid lesson.
      const sids = new Set(withAllDepths(inv).steps.map(s => s.sid));
      for (const [sid, text] of Object.entries(e)) {
        total++;
        expect({ id: inv.id, sid, known: sids.has(sid) }).toEqual({
          id: inv.id,
          sid,
          known: true,
        });
        expect(text.length).toBeGreaterThan(20);
      }
    }
    // 316 after the three stellar-interior investigations (Prompt 95): 16 more.
    // 333 after the four variable-star investigations (Prompt 96): 17 more;
    // 346 after the four cosmology investigations (Prompt 91): 13 more.
    // 359 after the three calibration investigations (Prompt 86): 13 more.
    // 365 after the two computational investigations (Prompt 102): 6 more.
    // 373 after the three compute-package investigations (Prompt 102 follow-up): 8 more.
    // 389 after the three measurement and claim investigations (Prompt 190): 16 more.
    // 397 after the three image investigations (Prompt 191): 8 more.
    // 400 after Weighing Jupiter From Its Moons (Prompt 193): 3 more.
    // 408 after Why Venus Is Hot and Two Greenhouse Models (Prompt 200): 8 more.
    // 428 after Why Rings?, Tides That Move the Moon and Io’s Fire (Prompt 204 part 2): 9 more.
    // 433 after What Is in This Field? (Prompt 191 part 3): 5 more.
    // 439 after the two Sun investigations (Prompt 194 part 2): 6 more.
    // 452 after the two small-body investigations (Prompt 198 part 3): 5 more.
    // 447 after How Hot Is the Day Side? and Phases and Albedo (Prompt 202): 8 more.
    // 462 after the three planetary investigations (Prompt 206): 10 more.
    // 464 after What a Telescope Resolves (Prompt 208): 2 more.
    // 467 after Plan an Exposure (Prompt 210): 3 more.
    // 470 after The Saturated Star (Prompt 211): 3 more.
    // 472 after Why the Period Is Wrong and the Design the Schedule depth (Prompt 214): 2 more.
    // 473 after Counts to Magnitudes (Prompt 212): 1 more.
    // 476 after Why Two Lines Become One (Prompt 213): 3 more.
    // 480 after the three survey-design investigations (Prompt 215): 4 more.
    // 481 after Two Stars Eclipsing (Prompt 217): 1 more.
    // 510 after Weighing the Stars, for Real (Prompt 218): 2 more; 508 after the five observing closeout investigations (Prompt 216): 27 more.
    // 518 after Two Clusters, Two Ages (Prompt 219): 3 more over 515.
    // 521 after How Old Is This White Dwarf? and From Star to Remnant (Prompt 222): 3 more over 518.
    // 523 after Planet or Not? (Prompt 228): 2 more over 521.
    // 524 after The Metallicity Term (Prompt 223): 1 more over 523.
    // 526 after The Clock That Drifts (Prompt 226): 2 more over 524.
    // 533 after the five stellar investigations (Prompt 224): 7 more over 526.
    // 535 after What Is It Made Of? (Prompt 227): 2 more over 533.
    // 539 after Why We Cannot See Earth From Here and Architectures (Prompt 230): 4 more over 535.
    // 551 after the two Gaia investigations (Prompt 233 Part B): 4 more over 547.
    // 556 over v4's 552: the new steps of Weighing the Stars, Transit Photometry and Kepler's Laws, net of the ones they retire.
    // 557 over that: the new steps of Integrators in Practice and Extending an Experiment, net of the ones they retire.
    // 555 over that: Lives of Stars replaces three read-a-number steps with one comparison step (3 retired, 1 new).
    // 558: 560 at v4 (Missing Mass's compare-your-two-fits expectation, Tides' three and the
    // half-range step of Radial Velocity), less one each for Why Mars Goes Backwards
    // (Prompt 346) and the Goldilocks Question's distance steps (three-distances-yours).
    // 559: one more for the Lagrange investigation's nudge test (nudge-l1-and-l4).
    // 560: the slope-rate step of What If Gravity Were Not Inverse Square?, net of the
    // dividing-speed step's rewording, over v4's 559.
    // 561: the two-runs-one-orbit step of the Goldilocks Question (Prompt 356), over v4's 560.
    // 562: the four-factor readings step of Black Holes by the Numbers (its scaling step replaces three-measurements one for one), over v4's 561.
    // 565: the late-burn run of Getting There From Here adds three, the undo, the run and the reading, over v4's 562.
    // 571: the Saturn prediction and loop add two and the three retired steps change none, net of one question made a measure step: one over v4's 570.
    // 572: one more for the crater lessons, over v4's 571.
    // 573: the period of the student's own choosing in Leavitt's Law (a-period-of-your-own), over v4's 572; the other variable-star entries are renamed one for one.
    // 574: Two Stars Eclipsing's two runs of J and of k replace the one reading step (two for one), over v4's 573 (574 in all).
    // 571: The Shape of Expansion's scan, its compare step, the matter-only reading and the shifted scan replace three (one more), and Where Galaxies Live's distance step is one more, over 569.
    // 569: five fewer with Reading the HR Diagram, A Star's Life in Numbers and Spectra Tell Temperature and Gravity retired into other lessons (their expectations leave with them; the new choice in Two Clusters, Two Ages holds none), over v4's 574.
    // 568: one fewer with The Sky Background's five retired steps (sky-in-the-aperture, sky-over-the-star, a-sky-limited-plan, the-moon-and-a-bright-star, a-redder-sky) replaced by four (sky-against-the-star, the-best-aperture, the-moon-on-two-stars, sky-in-g-and-i).
    // 570: the distance read before and after a cut in What Gaia does not see, over v4's 569.
    // 570: Why We Cannot See Earth From Here gains an expectation for its new reading step (read-the-separation), over 569 (its two revised steps keep one each).
    // 568: The Saturated Star's retyped-value steps (clipped-star, magnitude-error) give way to one decision step, refusal-exposure (Prompt 405), one fewer.
    // 569: two more with the survey lessons (flattened-class, what-the-plan-reaches), over 567.
    // 572 with the expansion and composition revisions merged over the detector lessons.
    // 570 with the three observing night-chain lessons’ retired and new steps, two fewer than 572.
    // 572 on the lesson train: the four observing and survey revisions over the expansion and composition lessons, measured.
    // 574: the image lessons gain an expectation for each of their two new measure steps (fewest-epochs, a-circle-tried), over v4's 572; the other revised steps keep one each.
    // 603: 29 own-value, hunt and prepared-state measuring steps gain the rule a marker applies (most of them deeper steps).
    // 604: the weighing lesson's reworked step which-reading-limits-the-mass reads two values from the step before and gains the rule a marker applies.
    expect(total).toBe(604);
    // 542 after How Many Earths? (Prompt 229): 3 more over 539.
    // 547 after the four exoplanet closeout investigations (Prompt 231): 5 more over 542.
  });

  test('a /1 record keyed by step number migrates to the same text', () => {
    const inv = INVESTIGATIONS.find(i => i.id === 'hohmann-transfer');
    const sid = Object.keys(expectationsFor(inv))[0];
    const n = inv.steps.findIndex(s => s.sid === sid) + 1;
    const v1 = {
      format: 'gravitas.instructor-expectations',
      formatVersion: 1,
      lessons: { [inv.id]: { [n]: 'seen at the old number', 999: 'gone' } },
    };
    const r = readExpectations(v1, id => (id === inv.id ? inv.steps : []));
    expect(r.ok).toBe(true);
    expect(r.migrated).toBe(true);
    expect(r.doc.formatVersion).toBe(2);
    expect(r.doc.lessons[inv.id]).toEqual({ [sid]: 'seen at the old number' });
    expect(r.notes.join()).toMatch(/step 999 does not exist/);
    expect(expectationsFor(inv, v1)).toEqual({
      [sid]: 'seen at the old number',
    });
  });

  test('a newer or foreign record is refused with a reason', () => {
    const none = () => [];
    expect(
      readExpectations({ ...expectationsDoc, formatVersion: 3 }, none).reason
    ).toBe('newer');
    expect(
      readExpectations({ format: 'x', formatVersion: 2 }, none).reason
    ).toBe('format');
  });
});
