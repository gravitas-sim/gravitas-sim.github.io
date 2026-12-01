// =============================================================================
// The sandbox and the lessons, both ways: the contract, the comparison and the
// steps where the copy is withheld (js/lesson/branchContract.js)
// -----------------------------------------------------------------------------
// The browser half (a real lesson opened over a real world, branched from and
// returned to, compared field by field) is e2e/lessonBranch.spec.js. This half
// holds what needs no browser: the table in SANDBOX_INSTRUMENTS.md is the
// table in the code, the comparison reports what differs and nothing else, the
// opening line is the one for the capture, and the withheld rule is the
// lesson's own held answer.
// =============================================================================

import { readFileSync } from 'node:fs';
import { jest } from '@jest/globals';
import {
  CELL,
  CONTRACT,
  NOT_COMPARED,
  branchWithheld,
  cellWords,
  compareWorlds,
  withheldSteps,
  worldNoticeKey,
} from '../js/lesson/branchContract.js';
import { holdsAnswer } from '../js/lesson/held.js';

const doc = readFileSync(
  new URL('../SANDBOX_INSTRUMENTS.md', import.meta.url),
  'utf8'
);

const NAMES = {
  bodies: 'Bodies',
  settings: 'Settings',
  clock: 'Clock',
  camera: 'Camera',
  selection: 'Selection',
  pause: 'Pause',
  frame: 'Reference frame and view angles',
  surface: 'Planet surface class',
  trails: 'Trails',
  timeline: 'Timeline recording',
  undo: 'Undo stack',
  tools: 'Tool handles and open panels',
  watch: 'Armed event watch',
  progress: 'Lesson progress and answers',
};

describe('the contract table', () => {
  test('names every piece of state the brief lists, once', () => {
    expect(CONTRACT.map(r => r.id).sort()).toEqual(Object.keys(NAMES).sort());
  });

  test('every cell is one of the words the table uses', () => {
    const words = new Set(Object.values(CELL));
    for (const r of CONTRACT)
      for (const k of ['open', 'close', 'explore', 'back'])
        expect(words.has(r[k])).toBe(true);
  });

  test('every row says what it is, and why a no is a no', () => {
    for (const r of CONTRACT) expect(r.why.length).toBeGreaterThan(10);
  });

  test('progress is never written, in any of the four moments', () => {
    const p = CONTRACT.find(r => r.id === 'progress');
    expect([p.open, p.close, p.explore, p.back]).toEqual(
      Array(4).fill('never')
    );
  });

  test('SANDBOX_INSTRUMENTS.md prints each row as the code states it', () => {
    for (const r of CONTRACT) {
      const line =
        `| ${NAMES[r.id]} | ${cellWords(r.open)} | ${cellWords(r.close)} | ` +
        `${cellWords(r.explore)} | ${cellWords(r.back)} | ${r.why} |`;
      expect(doc).toContain(line);
    }
  });

  test('the two things left out of a comparison are named with a reason', () => {
    expect(Object.keys(NOT_COMPARED).sort()).toEqual(['timeline', 'trails']);
    for (const why of Object.values(NOT_COMPARED))
      expect(why.length).toBeGreaterThan(10);
  });
});

describe('comparing two worlds field by field', () => {
  const world = () => ({
    v: 1,
    b: [
      { id: 0, pos: { x: 1, y: 2 }, vel: { x: 0, y: 1 }, mass: 2 },
      { id: 1, pos: { x: 5, y: 0 }, vel: { x: 0, y: 0.5 }, mass: 1 },
    ],
    c: [1.5, 10, -4],
    p: 1,
    x: { clock: 12.5 },
  });

  test('equal worlds have no differences', () => {
    expect(compareWorlds(world(), world())).toEqual([]);
  });

  test('a difference is reported by path, and only that one', () => {
    const moved = world();
    moved.b[1].vel.y = 0.75;
    expect(compareWorlds(world(), moved)).toEqual(['b.1.vel.y: 0.5 != 0.75']);
  });

  test('a changed clock, camera, pause and mass each show up', () => {
    const w = world();
    w.x.clock = 13;
    w.c[0] = 2;
    w.p = 0;
    w.b[0].mass = 3;
    const paths = compareWorlds(world(), w).map(l => l.split(':')[0]);
    expect(paths.sort()).toEqual(['b.0.mass', 'c.0', 'p', 'x.clock']);
  });

  test('a body that is gone is a difference', () => {
    const w = world();
    w.b.pop();
    expect(compareWorlds(world(), w)).not.toEqual([]);
  });

  test('named keys can be left out, and only those', () => {
    const w = world();
    w.x.clock = 99;
    w.c[1] = 11;
    expect(compareWorlds(world(), w, { ignore: ['x'] })).toEqual([
      'c.1: 10 != 11',
    ]);
  });
});

describe('the line a lesson says when it opens over a world', () => {
  test('a world with bodies is kept', () => {
    expect(worldNoticeKey({ b: [{ id: 0 }] })).toBe('inv.world.kept');
  });
  test('an empty world, with the list or without it, says so instead', () => {
    expect(worldNoticeKey({ b: [] })).toBe('inv.world.empty');
    expect(worldNoticeKey({})).toBe('inv.world.empty');
  });
  test('a failed capture says that', () => {
    expect(worldNoticeKey(null)).toBe('inv.world.failed');
  });
});

describe('where the copy is withheld', () => {
  const steps = [
    { sid: 'a' },
    { sid: 'predict', reveal: 'result' },
    { sid: 'b' },
    { sid: 'result' },
    { sid: 'c' },
  ];

  test('it is the lesson’s own held answer, not a second rule', () => {
    const seen = new Set(['a', 'predict', 'b']);
    for (const s of steps)
      expect(branchWithheld(steps, s, seen)).toBe(holdsAnswer(steps, s, seen));
  });

  test('withheld from the prediction to the step before the result', () => {
    expect(withheldSteps(steps)).toEqual(['predict', 'b']);
  });

  test('steps with no scene have nothing to withhold', () => {
    expect(withheldSteps(steps, s => s.sid !== 'b')).toEqual(['predict']);
  });

  test('the result itself and what follows are free', () => {
    expect(withheldSteps(steps)).not.toContain('result');
    expect(withheldSteps(steps)).not.toContain('c');
  });
});

describe('docs/lesson-branch-withheld.md', () => {
  test('is the table the rule gives today', async () => {
    jest.resetModules();
    const { render } = await import('../tools/lesson-branch-withheld.mjs');
    const have = readFileSync(
      new URL('../docs/lesson-branch-withheld.md', import.meta.url),
      'utf8'
    );
    expect(have).toBe(render());
  });
});
