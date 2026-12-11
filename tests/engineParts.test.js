/**
 * @jest-environment jsdom
 */
// =============================================================================
// The lesson engine's answer modules, fetched at first use
// -----------------------------------------------------------------------------
// js/investigations/engineParts.js holds the marking, the assignment steps,
// the black-hole facts and the package resolver out of the lesson route until
// a press or a lesson needs them. What it promises:
//
//   - one fetch each, however many ask, and a failed one is not remembered;
//   - a press made before the part is in waits for it and is taken once, with
//     the normal failure toast and a retry that repeats it; a press made after
//     is as synchronous as it was with the static import;
//   - the engine's own functions, called before their door has run, say so;
//   - the lessons that call ctx.holeFacts are named in LESSON_PARTS, and the
//     list is held to the lesson files here (the engine does not read function
//     text to find out).
// =============================================================================
import {
  afterEach,
  beforeAll,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const loadFailed = jest.fn();
jest.unstable_mockModule('../js/notify.js', () => ({
  announce: jest.fn(),
  toast: jest.fn(),
  loadFailed,
  refuseLink: jest.fn(),
}));

let parts;
beforeAll(async () => {
  parts = await import('../js/investigations/engineParts.js');
});
afterEach(() => loadFailed.mockClear());

const tick = () => new Promise(r => setTimeout(r, 0));

describe('a part is fetched once', () => {
  test('the marking is not there before its door, and says which door', () => {
    expect(parts.have('answer')).toBe(false);
    expect(() => parts.checkAnswer({}, 0)).toThrow(
      /"answer" part is not loaded/
    );
    expect(() => parts.holeFacts(10)).toThrow(/"hole" part is not loaded/);
  });

  test('however many ask, one promise; afterwards the same functions as the module', async () => {
    const a = parts.part('answer');
    expect(parts.part('answer')).toBe(a);
    const real = await import('../js/answerCheck.js');
    await a;
    expect(parts.have('answer')).toBe(true);
    const step = { kind: 'choice', options: ['a', 'b'], answer: 1 };
    expect(parts.checkAnswer(step, 1)).toBe(real.checkAnswer(step, 1));
    expect(parts.checkAnswer(step, 0)).toBe(real.checkAnswer(step, 0));
    expect(parts.toleranceFor({ kind: 'numeric', answer: 10 })).toBe(
      real.toleranceFor({ kind: 'numeric', answer: 10 })
    );
  });

  test('the assignment part holds both modules, and the binding is given the fingerprint itself', async () => {
    await parts.ready(['assignment']);
    const lesson = {
      id: 'x',
      steps: [
        {
          sid: 'a',
          type: 'predict',
          kind: 'choice',
          options: ['p', 'q'],
          answer: 0,
        },
        {
          sid: 'b',
          type: 'predict',
          kind: 'choice',
          options: ['p', 'q'],
          answer: 1,
        },
      ],
    };
    const { assignment, backup } = await parts.part('assignment');
    const spec = { l: 'x', s: ['a'], t: 'T', i: 'id' };
    const bound = parts.stepBindings(spec, lesson);
    const direct = assignment.stepBindings(
      spec,
      lesson,
      backup.stepFingerprint
    );
    expect(bound).toEqual(direct);
    expect(parts.shortHash('abc')).toBe(assignment.shortHash('abc'));
  });
});

describe('a press before the part is in', () => {
  test('waits for it, once, and is synchronous afterwards', async () => {
    const run = jest.fn();
    const first = parts.whenReady(['hole'], run);
    // A second press while the first is on its way is the same press.
    parts.whenReady(['hole'], run);
    expect(run).not.toHaveBeenCalled();
    await first;
    expect(run).toHaveBeenCalledTimes(1);
    expect(loadFailed).not.toHaveBeenCalled();
    parts.whenReady(['hole'], run);
    expect(run).toHaveBeenCalledTimes(2); // no await: the part is in
  });

  test('a press whose control has left the page is not taken', async () => {
    await parts.ready(['hole']);
    const run = jest.fn();
    const gone = document.body.appendChild(document.createElement('button'));
    gone.remove();
    parts.whenReady(['hole'], run, gone);
    expect(run).not.toHaveBeenCalled();
    const here = document.body.appendChild(document.createElement('button'));
    parts.whenReady(['hole'], run, here);
    expect(run).toHaveBeenCalledTimes(1);
  });

  test('a packaged lesson fetches its resolver before the lesson, any other does not', async () => {
    const load = jest.fn(async id => ({ id }));
    await parts.fetchLesson('keplers-laws', load);
    expect(load).toHaveBeenCalledWith('keplers-laws');
    const seen = [];
    const packaged = jest.fn(async id => {
      seen.push(parts.have('platform'));
      return { id };
    });
    await parts.fetchLesson('power-law-gravity', packaged);
    expect(seen).toEqual([true]);
    expect(parts.migrateSavedProgress('power-law-gravity', { a: 1 })).toEqual({
      a: 1,
    });
    // A lesson that is not packaged is returned as it is, resolver or not.
    const own = { 'keplers-laws:q': 1 };
    expect(parts.migrateSavedProgress('keplers-laws', own)).toBe(own);
  });
});

describe('what a lesson needs when it opens', () => {
  const numeric = { sid: 'n', kind: 'numeric', answer: 3 };
  const choice = { sid: 'c', kind: 'choice', options: ['a', 'b'], answer: 0 };
  const when = {
    sid: 'w',
    kind: 'choice',
    options: ['a'],
    answer: 0,
    when: { sid: 'n', is: 'wrong' },
  };

  test('nothing for a lesson that has no saved answer and no condition', () => {
    expect(parts.neededBy({ id: 'x', steps: [numeric, choice] }, {})).toEqual(
      []
    );
  });

  test('the marking for a saved numeric answer, an assignment link or a step with a `when`', () => {
    expect(
      parts.neededBy({ id: 'x', steps: [numeric] }, { saved: { 'x:n': '3' } })
    ).toEqual(['answer']);
    expect(
      parts.neededBy({ id: 'x', steps: [numeric] }, { saved: {} })
    ).toEqual([]);
    // Choices are marked in the render without the module; only the press needs it.
    expect(
      parts.neededBy({ id: 'x', steps: [choice] }, { saved: { 'x:c': 0 } })
    ).toEqual([]);
    expect(parts.neededBy({ id: 'x', steps: [choice, when] }, {})).toEqual([
      'answer',
    ]);
    expect(
      parts
        .neededBy({ id: 'x', steps: [numeric] }, parts.held({ l: 'x' }, {}))
        .sort()
    ).toEqual(['answer', 'assignment']);
  });

  test('black-hole facts for the lessons named in data, and the list is the lessons that call them', () => {
    expect(parts.neededBy({ id: 'black-holes', steps: [] }, {})).toEqual([
      'hole',
    ]);
    const dir = path.resolve('js/data/investigations');
    const calling = readdirSync(dir)
      .filter(f => f.endsWith('.js'))
      .filter(f =>
        /\bholeFacts\b/.test(readFileSync(path.join(dir, f), 'utf8'))
      )
      .map(f => f.replace(/\.js$/, ''))
      .sort();
    expect(Object.keys(parts.LESSON_PARTS).sort()).toEqual(calling);
    for (const id of calling) expect(parts.LESSON_PARTS[id]).toContain('hole');
  });
});
