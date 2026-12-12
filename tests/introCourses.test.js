// =============================================================================
// The three introductory courses against the lessons as they are now
// -----------------------------------------------------------------------------
// intro-astronomy, astronomy-semester and solar-system-and-the-sun:
//   - the pack is well formed and every item resolves to something a student
//     can open (a lesson at its depth, the steps an assignment names, a
//     scenario, a dataset);
//   - no item names a lesson that moved, and a pin made before the lessons were
//     revised, or one to a lesson that moved, still opens;
//   - every reading says it is one, serves an objective and says nothing about
//     the project's own status;
//   - every dataset item has a task and a question, in both languages;
//   - every course says its times are estimates.
// =============================================================================

import './galacticFetch.js';
import { beforeAll, describe, expect, test } from '@jest/globals';
import { BUILTIN_COURSES } from '../js/data/courses/index.js';
import { courseApi, courseFacts } from '../js/course/api.js';
import { itemLink } from '../js/course/links.js';
import { LEVEL_DEPTH, itemsOf, validateCoursePack } from '../js/course/pack.js';
import {
  auditCourse,
  reviewCoursePack,
  textsOf,
  translationState,
} from '../js/course/review.js';
import { RETIRED_INVESTIGATIONS } from '../js/data/retiredInvestigations.js';
import { loadInvestigation } from '../js/data/investigations/registry.js';

const IDS = [
  'intro-astronomy',
  'astronomy-semester',
  'solar-system-and-the-sun',
];
const ROOT = 'https://gravitas-sim.online/';
const GATE_WORDS =
  /\b(gate|gates|validation|validated|returned|not yet|aún no|puerta)\b/i;
const clone = v => JSON.parse(JSON.stringify(v));
const load = id => loadInvestigation(id, 'en');

const courses = {};
beforeAll(async () => {
  for (const id of IDS) {
    const pack = await BUILTIN_COURSES[id]();
    courses[id] = { pack, facts: await courseFacts(pack, { load }) };
  }
}, 120_000);

describe.each(IDS)('%s', id => {
  test('is a well-formed /2 course and passes the audit', () => {
    const { pack, facts } = courses[id];
    expect(pack.formatVersion).toBe(2);
    expect(validateCoursePack(clone(pack), courseApi()).errors ?? []).toEqual(
      []
    );
    const problems = auditCourse(pack, facts).filter(a => a.level === 'error');
    expect(problems).toEqual([]);
    for (const loc of ['en', 'es'])
      for (const { v, path } of textsOf(pack))
        expect([path, translationState(v, loc)]).toEqual([path, 'done']);
  });

  test('every item resolves to a route, and no item names a lesson that moved', async () => {
    const { pack, facts } = courses[id];
    const level = pack.courseLevel;
    for (const { item } of itemsOf(pack)) {
      if (item.kind === 'lesson' || item.kind === 'assignment') {
        expect(Object.hasOwn(RETIRED_INVESTIGATIONS, item.lesson)).toBe(false);
        const lesson = facts.lessons.get(item.lesson);
        expect([item.id, !!lesson]).toEqual([item.id, true]);
        expect(lesson.movedTo ?? null).toBeNull();
        expect(lesson.n).toBeGreaterThan(0);
      }
      if (item.kind === 'assignment')
        for (const sid of item.steps)
          expect([
            item.id,
            sid,
            facts.lessons.get(item.lesson).sids.includes(sid),
          ]).toEqual([item.id, sid, true]);
      if (item.kind === 'scenario')
        expect(
          facts.scenarios.has(facts.scenarioId(item.scenario) ?? item.scenario)
        ).toBe(true);
      if (item.kind === 'dataset')
        expect(facts.datasets.has(item.dataset)).toBe(true);
      for (const locale of ['en', 'es']) {
        const link = await itemLink(item, { root: ROOT, locale, level });
        expect([item.id, !!link?.href]).toEqual([item.id, true]);
        // A lesson opens at the depth its course level states: core for a survey course.
        if (item.kind === 'lesson' && !item.depth)
          expect(link.href).toBe(
            `${ROOT}#investigation=${item.lesson}${level && LEVEL_DEPTH[level] !== 'core' ? `/${LEVEL_DEPTH[level]}` : ''}`
          );
      }
    }
    for (const r of reviewCoursePack(pack, facts)) {
      expect([r.id, r.status === 'missing']).toEqual([r.id, false]);
      expect([r.id, r.status === 'retired']).toEqual([r.id, false]);
    }
  });

  test('every reading says it is one, serves an objective and does not describe project status', () => {
    const { pack } = courses[id];
    const readings = itemsOf(pack).filter(x => x.item.kind === 'reading');
    expect(readings.length).toBeGreaterThan(0);
    for (const { item } of readings) {
      expect(item.title.en).toMatch(/^Reading: /);
      expect(item.title.es).toMatch(/^Lectura: /);
      expect([item.id, item.objectives?.length]).toEqual([item.id, 1]);
      expect(pack.objectives.map(o => o.id)).toContain(item.objectives[0]);
    }
    // Nothing a student reads in the course talks about gates or validation.
    for (const { v, path } of textsOf(pack))
      for (const loc of ['en', 'es'])
        expect([path, GATE_WORDS.test(v[loc] ?? '')]).toEqual([path, false]);
  });

  test('every dataset item has a task and a question, in both languages', () => {
    const { pack } = courses[id];
    for (const { item } of itemsOf(pack).filter(
      x => x.item.kind === 'dataset'
    )) {
      expect(item.studentNote.en).toMatch(/Task: .+\. Question: .+\?$/);
      expect(item.studentNote.es).toMatch(/Qué hacer: .+\. Pregunta: ¿.+\?$/);
    }
  });

  test('says its times are estimates and does not say they were measured', () => {
    const { pack } = courses[id];
    expect(pack.summary.en).toMatch(
      /Times are estimates, not timed with a class/
    );
    expect(pack.summary.es).toMatch(
      /Los tiempos son estimaciones, no medidos con una clase/
    );
    for (const { v, path } of textsOf(pack))
      expect([path, /\bmeasured (time|duration)s?\b/i.test(v.en)]).toEqual([
        path,
        false,
      ]);
  });

  test('is at 1.1.0 and every lesson pin matches the lessons as they are', () => {
    const { pack, facts } = courses[id];
    expect(pack.version).toBe('1.1.0');
    for (const r of reviewCoursePack(pack, facts)) {
      if (['lesson', 'assignment'].includes(r.kind))
        expect([r.id, r.status]).toEqual([r.id, 'same']);
    }
  });

  test('a copy made at 1.0.0 still opens: its old pins read as changed, and a compatible course waits for nothing', () => {
    const { pack, facts } = courses[id];
    const old = clone(pack);
    old.version = '1.0.0';
    const items = itemsOf(old).filter(x => x.item.kind === 'lesson');
    for (const { item } of items)
      item.pin = { fp: '00000000', n: item.pin.n - 1 };
    expect(validateCoursePack(clone(old), courseApi()).errors ?? []).toEqual(
      []
    );
    for (const r of reviewCoursePack(old, facts).filter(
      x => x.kind === 'lesson'
    )) {
      expect([r.id, r.status]).toEqual([r.id, 'changed']);
      expect([r.id, r.needsReview]).toEqual([r.id, false]);
    }
  });
});

describe('an old pin on a lesson that was replaced', () => {
  test.each(Object.entries(RETIRED_INVESTIGATIONS))(
    '%s opens as the lesson it moved into and waits for review',
    async (oldId, { to }) => {
      const pack = {
        pinning: 'compatible',
        units: [
          {
            items: [
              {
                id: 'x',
                kind: 'lesson',
                lesson: oldId,
                pin: { fp: 'old', n: 9 },
              },
            ],
          },
        ],
      };
      const facts = await courseFacts(pack, { load });
      const [r] = reviewCoursePack(pack, facts);
      expect(r.status).toBe('retired');
      expect(r.detail.movedTo).toBe(to);
      expect(r.needsReview).toBe(true);
    }
  );
});
