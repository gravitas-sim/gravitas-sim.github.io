import { describe, expect, test } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { loadInvestigation } from '../js/data/investigations/registry.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import { gradedSteps } from '../js/data/investigations/catalog.js';
import { gradeSubmission } from '../js/submission/results.js';
import {
  ASSESSES,
  MARKING,
  assessedKind,
  assessedLine,
  depthGuidance,
  ledgerFor,
  markingOf,
} from '../js/assignments/assessed.js';
import {
  revisedSteps,
  revisionSentence,
} from '../js/assignments/revisionText.js';
import { TEACH_LEDGER } from '../js/data/teachLedger.js';
import { repin } from '../js/assignments/adapt.js';
import { reuseCheck } from '../js/teach/activity.js';
import { stepFingerprint } from '../js/investigations/progressBackup.js';
import { readFileSync } from 'node:fs';

// What a step assesses and whether it is marked, as the assignment builder and
// the answer key say it (js/assignments/assessed.js), held against the report
// model they claim to restate (js/submission/results.js) for every lesson at
// every depth.

const lessons = await Promise.all(
  INVESTIGATIONS.map(inv => (inv.depths ? withAllDepths(inv, 'en') : inv))
);
const ledger = JSON.parse(readFileSync('docs/catalog-ledger.json', 'utf8'));

/** A submission that answers every graded step with "0", graded as results do. */
function verdicts(lesson) {
  const steps = lesson.steps;
  const responses = {};
  for (const s of gradedSteps({ steps }))
    responses[`${lesson.id}:${s.sid}`] = '0';
  const submission = {
    v: 2,
    l: lesson.id,
    dp: 'advanced',
    b: {
      lesson: { id: lesson.id },
      progress: { responses, attempts: {}, visited: [] },
      steps: [],
    },
  };
  try {
    const record = gradeSubmission(submission, lesson, { kind: 'token' });
    return new Map(record.questions.map(q => [q.sid, q.verdict]));
  } catch {
    return null;
  }
}

describe('the marking agrees with the report model', () => {
  let checked = 0;
  test.each(lessons.map(l => [l.id, l]))('%s', (_id, lesson) => {
    const graded = new Set(gradedSteps(lesson).map(s => s.sid));
    const seen = verdicts(lesson);
    for (const step of lesson.steps) {
      const m = markingOf(step);
      expect(MARKING).toContain(m);
      // In the report and results exactly when the report model keeps it.
      expect(m === 'neither').toBe(!graded.has(step.sid));
      // Marked exactly when the results give a verdict of their own.
      if (seen && seen.has(step.sid) && seen.get(step.sid) !== 'incomplete') {
        checked++;
        const verdict = seen.get(step.sid);
        expect([m, verdict]).toEqual([
          verdict === 'unmarked' ? 'reported' : 'marked',
          verdict,
        ]);
      }
    }
  });

  test('the results gave a verdict for nearly every graded step', () => {
    const graded = lessons.reduce((n, l) => n + gradedSteps(l).length, 0);
    expect(checked).toBeGreaterThan(graded * 0.9);
  });

  test('the results were readable for nearly every lesson', () => {
    expect(lessons.filter(l => verdicts(l)).length).toBeGreaterThan(
      lessons.length * 0.9
    );
  });
});

describe('what a step assesses', () => {
  test('every kind is one of the four, or not recorded', () => {
    for (const lesson of lessons)
      for (const step of lesson.steps) {
        const k = assessedKind(step, ledgerFor(lesson.id));
        if (k !== null) expect(ASSESSES).toContain(k);
      }
  });

  test('a decision is said only where the ledger records one in Q4', () => {
    for (const lesson of lessons) {
      const row = ledger.rows.find(r => r.id === `investigation:${lesson.id}`);
      const recorded = Boolean(row?.questions?.Q4?.trim());
      for (const step of lesson.steps)
        if (assessedKind(step, ledgerFor(lesson.id)) === 'decision')
          expect([lesson.id, recorded]).toEqual([lesson.id, true]);
    }
  });

  test('an exploring step is not called a decision without a record', () => {
    expect(assessedKind({ type: 'explore' }, {})).toBeNull();
    expect(assessedKind({ type: 'explore' }, { decision: true })).toBe(
      'decision'
    );
    expect(assessedKind({ type: 'measure' }, {})).toBe('reading');
    expect(assessedKind({ type: 'read' }, {})).toBe('reading-only');
    expect(assessedKind({ type: 'predict' }, {})).toBe('inference');
  });

  test('both languages say every combination, and differently', () => {
    const step = lessons[0].steps.find(s => s.type === 'question');
    const en = assessedLine(step, lessons[0].id, 'en').text;
    const es = assessedLine(step, lessons[0].id, 'es').text;
    expect(en).toMatch(/^Assesses/);
    expect(es).toMatch(/^Evalúa/);
    expect(assessedLine({ type: 'read' }, 'x', 'en').text).toBe(
      'Text only: nothing assessed.'
    );
    expect(assessedLine({ type: 'explore' }, 'x', 'es').text).toBe(
      'Aún no está registrado qué evalúa; ni se califica ni se informa.'
    );
  });
});

describe('depth guidance comes from the ledger', () => {
  test('each sentence is the ledger row’s, for a depth the lesson has', () => {
    for (const [id, entry] of Object.entries(TEACH_LEDGER)) {
      const row = ledger.rows.find(r => r.id === `investigation:${id}`);
      for (const [depth, [en, es]] of Object.entries(entry.guidance || {})) {
        expect(row.depth_guidance[depth]).toEqual({ en, es });
        expect(row.depths[depth]).toBeGreaterThan(0);
        expect(row.questions.Q5.trim()).not.toBe('');
        expect(depthGuidance(id, depth, 'es')).toBe(es);
      }
    }
  });

  test('a lesson without a ledger answer shows none', () => {
    expect(depthGuidance('no-such-lesson', 'advanced')).toBeNull();
    expect(depthGuidance('keplers-laws', 'core')).toBeNull();
    expect(depthGuidance('keplers-laws', 'advanced')).toMatch(/TRAPPIST-1g/);
  });
});

describe('a step revised since the activity was made', () => {
  const OLD = 'measure-the-two-orbits';
  test('is said in words, with its successor offered', async () => {
    const lesson = await loadInvestigation('keplers-laws');
    const live = lesson.steps.slice(0, 2).map(s => s.sid);
    const activity = { l: lesson.id, s: [...live, OLD], t: 'Old pin' };
    const revised = revisedSteps(activity, lesson);
    expect(revised).toEqual([
      {
        sid: OLD,
        release: '3.1',
        to: 'find-the-foci',
        toTitle: lesson.steps.find(s => s.sid === 'find-the-foci').title,
      },
    ]);
    const en = revisionSentence(revised[0], 'en');
    expect(en).toBe(
      `This step was revised in version 3.1. Students who answered before see their answer as an earlier version. Use “${revised[0].toTitle}” instead?`
    );
    const es = await loadInvestigation('keplers-laws', 'es');
    expect(revisionSentence(revisedSteps(activity, es)[0], 'es')).toMatch(
      /^Este paso se revisó en la versión 3\.1\. .*¿Usar «.+» en su lugar\?$/
    );
  });

  test('accepting makes a new activity and never rewrites the issued one', async () => {
    const lesson = await loadInvestigation('keplers-laws');
    const issued = Object.freeze({
      v: 1,
      i: '261101abcdef',
      l: lesson.id,
      s: Object.freeze([lesson.steps[0].sid, OLD]),
      c: '2026-11-01',
      t: 'Old pin',
    });
    const fresh = repin(
      issued,
      lesson,
      stepFingerprint,
      null,
      new Date('2026-11-28')
    );
    expect(fresh.s).toEqual([lesson.steps[0].sid, 'find-the-foci']);
    expect(fresh.i).not.toBe(issued.i);
    expect(issued.s).toEqual([lesson.steps[0].sid, OLD]);
    const kit = reuseCheck(issued, lesson, stepFingerprint, null);
    expect(kit.reissued.s).toEqual(fresh.s);
    expect(kit.missing).toBe(1);
  });

  test('a step with no successor says it was retired', () => {
    const lesson = {
      steps: [{ sid: 'a', title: 'A' }],
      retired: {
        gone: { to: null, release: '3.2', was: { en: 'x', es: 'x' } },
      },
    };
    const [r] = revisedSteps({ s: ['a', 'gone'] }, lesson);
    expect(r.to).toBeNull();
    expect(revisionSentence(r, 'en')).toMatch(/retired in version 3\.2/);
  });
});
