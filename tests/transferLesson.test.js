import { describe, test, expect } from '@jest/globals';
import HOHMANN from '../js/data/investigations/hohmann-transfer.js';
import GRAVITY_ASSIST from '../js/data/investigations/gravity-assist.js';
import { gradeAnswer } from '../js/answerCheck.js';
import { answerClass, feedbackFor } from '../js/answerFeedback.js';
import { resolveSelection } from '../js/assignments/assignment.js';

// =============================================================================
// Getting There From Here: every burn comes from a reading the student took
// -----------------------------------------------------------------------------
// The two burns are worked from the student's own numbers and a burn that is
// made in the wrong unit, with the wrong sign or at the wrong moment is
// refused or told so, in the lesson's own words.
// =============================================================================

const step = sid => HOHMANN.steps.find(s => s.sid === sid);
const order = HOHMANN.steps.map(s => s.sid);

/** What a student typed, graded, with the lesson's own feedback for it. */
function told(sid, typed) {
  const s = step(sid);
  const graded = gradeAnswer(s, typed);
  const cls = answerClass(s, graded, s.tolerance);
  return { graded, cls, say: feedbackFor(s, cls) };
}

describe.each([
  ['first-burn-size', 5.815],
  ['second-burn-from-readings', 4.598],
])('%s refuses a burn that is the wrong size, unit or sign', (sid, burn) => {
  test('the answer from the readings is accepted', () => {
    expect(told(sid, `${burn} km/s`).graded.correct).toBe(true);
  });

  test('the wrong sign is refused with the lesson’s own words', () => {
    const r = told(sid, String(-burn));
    expect(r.graded.correct).toBe(false);
    expect(r.cls).toBe('wrong-sign');
    expect(r.say).toBe(step(sid).feedback['wrong-sign']);
  });

  test('a thousand times out is refused with the lesson’s own words', () => {
    const r = told(sid, String(burn * 1000));
    expect(r.graded.correct).toBe(false);
    expect(r.cls).toBe('wrong-order-of-magnitude');
    expect(r.say).toBe(step(sid).feedback['wrong-order-of-magnitude']);
  });

  test('a unit that is not a speed is refused', () => {
    const r = told(sid, `${burn} AU`);
    expect(r.graded.correct).toBe(false);
    expect(r.graded.status).toBe('unreadable');
  });

  test('a burn typed in the planner’s simulation units is refused, not accepted', () => {
    const r = told(sid, String(burn / 6.661));
    expect(r.graded.correct).toBe(false);
    expect(r.say).toBe(step(sid).feedback[r.cls]);
  });
});

describe('the second burn and the cost are worked from the student’s own readings', () => {
  test('the second burn prints no speed and requires the two readings it uses', () => {
    const s = step('second-burn-from-readings');
    expect(s.body).not.toMatch(/\d+\.\d+\s*km/);
    expect(s.requires).toEqual(
      expect.arrayContaining(['measure-the-orbits', 'read-the-arc'])
    );
    // The speed at the top of the arc is a field the student fills in.
    expect(step('read-the-arc').fields.map(f => f.id)).toContain('vStop');
    expect(step('measure-the-orbits').fields.map(f => f.id)).toEqual([
      'v1',
      'v2',
    ]);
  });

  test('the cost says to add nothing and its hints only say where to look', () => {
    const s = step('what-the-transfer-cost');
    expect(s.body).not.toMatch(/\badd\b/i);
    const hints = s.hints.join(' ');
    expect(hints).not.toMatch(/\d+\.\d+/);
    expect(hints).not.toMatch(/\badd\b/i);
  });

  test('the burn steps print neither the converted burn nor the apoapsis', () => {
    for (const sid of ['apply-the-first-burn', 'apply-the-second-burn']) {
      const body = step(sid).body;
      expect(body).not.toMatch(/0\.873|0\.690|\b250\b/);
    }
  });

  test('the earlier steps no longer print the arrival or the station speed', () => {
    for (const sid of ['predict-do-nothing', 'watch-the-coast']) {
      const s = step(sid);
      const words = [s.body, ...(s.options || [])].join(' ');
      expect(words).not.toMatch(/14\.2|18\.8/);
    }
  });

  test('the revised steps are retired with their successors, in both languages', () => {
    expect(HOHMANN.retired['second-burn-size'].to).toBe(
      'second-burn-from-readings'
    );
    expect(HOHMANN.retired['total-cost'].to).toBe('what-the-transfer-cost');
    for (const [old, r] of Object.entries(HOHMANN.retired)) {
      expect(order).not.toContain(old);
      expect(order).toContain(r.to);
      expect(r.was.en.length).toBeGreaterThan(10);
      expect(r.was.es.length).toBeGreaterThan(10);
    }
  });
});

describe('the late burn', () => {
  test('follows the second burn, in the order predict, fly, read, explain', () => {
    const at = sid => order.indexOf(sid);
    const run = [
      'apply-the-second-burn',
      'predict-the-late-burn',
      'back-to-the-top',
      'fly-the-late-burn',
      'read-the-late-burn',
      'explain-the-late-burn',
      'what-the-transfer-cost',
    ];
    expect(run.map(at)).toEqual([...run.map(at)].sort((a, b) => a - b));
    expect(run.map(at).every(i => i >= 0)).toBe(true);
    expect(at('explain-the-late-burn')).toBe(at('apply-the-second-burn') + 5);
  });

  test('the prediction is marked by the reading of the run', () => {
    expect(step('predict-the-late-burn').reveal).toBe('read-the-late-burn');
    expect(step('predict-the-late-burn').type).toBe('predict');
  });

  test('a late burn is counted only with its prediction, its reading and the explanation', () => {
    const out = resolveSelection(HOHMANN, ['explain-the-late-burn']);
    expect(out.sids).toEqual(
      expect.arrayContaining([
        'predict-the-late-burn',
        'back-to-the-top',
        'fly-the-late-burn',
        'read-the-late-burn',
        'explain-the-late-burn',
      ])
    );
    const asked = resolveSelection(HOHMANN, ['fly-the-late-burn']);
    expect(asked.sids).toContain('predict-the-late-burn');
  });

  test('the explanation is a written answer with a rubric', () => {
    const s = step('explain-the-late-burn');
    expect(s.kind).toBe('short');
    expect(s.rubric.length).toBeGreaterThan(80);
  });

  test('a reading made at the top of the arc is told the burn was not late', () => {
    const { validate } = step('read-the-late-burn');
    expect(validate({ lateTop: 2.5, lateBottom: 2.5 }).level).toBe('warn');
    expect(validate({ lateTop: 2.49, lateBottom: 2.49 }).message).toMatch(
      /not|Undo/i
    );
    expect(validate({ lateTop: 3.83, lateBottom: 1.62 }).level).toBe('ok');
    expect(validate({ lateTop: Number.NaN, lateBottom: 1 }).level).toBe('warn');
  });

  test('the three misconceptions on the earlier steps name an option and a slip', () => {
    for (const sid of [
      'predict-point-at-it',
      'where-the-change-appeared',
      'both-burns-forward',
      'predict-the-late-burn',
    ]) {
      const s = step(sid);
      expect(s.misconceptions.length).toBeGreaterThan(0);
      for (const m of s.misconceptions) {
        expect(m.option).not.toBe(s.answer);
        expect(m.option).toBeLessThan(s.options.length);
        expect(m.say).not.toMatch(/\d/);
      }
    }
  });
});

describe('the lever step no longer answers the step after the burn', () => {
  test('it does not say where the change appears', () => {
    const body = step('transverse-is-the-lever').body;
    expect(body).not.toMatch(/far side|half an orbit later|over there/i);
  });
});

describe('Where Does a Gravity Assist Get Its Speed?', () => {
  const ga = sid => GRAVITY_ASSIST.steps.find(s => s.sid === sid);

  test('keeps its 22 steps in their order', () => {
    expect(GRAVITY_ASSIST.steps).toHaveLength(22);
    expect(GRAVITY_ASSIST.steps.slice(0, 7).map(s => s.sid)).toEqual([
      'voyager-left-faster',
      'the-simplest-possible-flyby',
      'which-side-gains',
      'fly-the-gaining-pass',
      'write-down-both-columns',
      'how-can-both-be-true',
      'the-vector-addition',
    ]);
    expect(GRAVITY_ASSIST.retired).toBeUndefined();
  });

  test('the ceiling is worked from the student’s own column', () => {
    const s = ga('the-ceiling');
    expect(s.body).not.toMatch(/twice|4\.343/i);
    expect(s.requires).toContain('write-down-both-columns');
    expect(s.answer).toBe(8.686);
  });

  test('two steps point to the student’s readings and do not reprint them', () => {
    expect(ga('how-can-both-be-true').body).not.toMatch(/\d\.\d/);
    expect(ga('why-not-mirror-image').body).not.toMatch(
      /\d\.\d\d km\/s|\b5\.89\b/
    );
  });

  test('the Voyager statements and the tip about the real Jupiter are as they were', () => {
    expect(ga('voyager-left-faster').body).toMatch(/Voyager/);
    expect(JSON.stringify(GRAVITY_ASSIST)).toContain(
      'The real Jupiter slows by about 4 × 10⁻²¹ meters per second per Voyager'
    );
  });
});
