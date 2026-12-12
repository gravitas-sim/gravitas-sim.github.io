// =============================================================================
// The six built-in courses against the lessons as they are now
// -----------------------------------------------------------------------------
// The three introductory courses (intro-astronomy, astronomy-semester,
// solar-system-and-the-sun) and the three advanced ones (stellar-astrophysics,
// observing-lab, upper-level-modules):
//   - the pack is well formed and every item resolves to something a student
//     can open (a lesson at its depth, the steps an assignment names, a
//     scenario, a dataset);
//   - no item names a lesson that moved, and a pin made before the lessons were
//     revised, or one to a lesson that moved, still opens;
//   - every reading says it is one, serves an objective and says nothing about
//     the project's own status;
//   - every dataset item has a task and a question, in both languages;
//   - every course says its times are estimates;
//   - the advanced courses name no retired investigation (the reviewed upgrade
//     leaves a duplicate out and points the rest at the survivor), carry an
//     objective on every reading, name the investigation that teaches each
//     dataset in both languages, and the note on windows, budgets and
//     libration agrees with the investigations beside it.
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
import { upgradeCoursePack } from '../js/course/review.js';
import { EN_EXOPLANET } from '../js/i18n/en.exoplanet.js';
import { ES_EXOPLANET } from '../js/i18n/es.exoplanet.js';
import { EN_POPULATIONS } from '../js/i18n/en.populations.js';
import { ES_POPULATIONS } from '../js/i18n/es.populations.js';
import { loadInvestigation } from '../js/data/investigations/registry.js';

/** Each course and the version it is at. */
const VERSION = {
  'intro-astronomy': '1.1.0',
  'astronomy-semester': '1.1.0',
  'solar-system-and-the-sun': '1.1.0',
  // Consolidated investigations left the course, so the reviewed upgrade
  // moved these two a major version (COURSE_PACKS.md); observing-lab only
  // re-pinned.
  'stellar-astrophysics': '2.0.0',
  'observing-lab': '1.2.0',
  'upper-level-modules': '2.0.0',
};
const IDS = Object.keys(VERSION);
const ROOT = 'https://gravitas-sim.online/';
const GATE_WORDS =
  /\b(gate|gates|validation|validated|returned|not yet|aún no|puerta)\b/i;
/** A register id, a prompt number or a file name in a sentence a student or an instructor reads. */
const INTERNAL = /\bD-R\d+-|\bPrompt \d|\.(js|json|md)\b/;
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
      for (const loc of ['en', 'es']) {
        expect([path, GATE_WORDS.test(v[loc] ?? '')]).toEqual([path, false]);
        expect([path, INTERNAL.test(v[loc] ?? '')]).toEqual([path, false]);
      }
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

  test(`is at its version and every lesson pin matches the lessons as they are`, () => {
    const { pack, facts } = courses[id];
    expect(pack.version).toBe(VERSION[id]);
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

// =============================================================================
// The three advanced courses
// =============================================================================

const ADVANCED = [
  'stellar-astrophysics',
  'observing-lab',
  'upper-level-modules',
];

describe.each(ADVANCED)('%s, the advanced course', id => {
  test.each(Object.entries(RETIRED_INVESTIGATIONS))(
    'a copy that still names %s: the review says it moved, and the reviewed upgrade leaves it out or points it at the survivor',
    async (oldId, { to }) => {
      const { pack } = courses[id];
      const copy = clone(pack);
      const unit = copy.units[0];
      unit.items.push({
        id: 'old-item',
        kind: 'lesson',
        lesson: oldId,
        pin: { fp: 'old', n: 9 },
      });
      const facts = await courseFacts(copy, { load });
      const r = reviewCoursePack(copy, facts).find(x => x.id === 'old-item');
      expect(r.status).toBe('retired');
      expect(r.detail.movedTo).toBe(to);
      expect(r.needsReview).toBe(true);
      const { pack: upgraded } = upgradeCoursePack(copy, facts, ['old-item'], {
        today: '2026-12-12',
        newAssignmentId: () => 'x',
      });
      const left = itemsOf(upgraded).find(x => x.item.id === 'old-item');
      const has = itemsOf(pack).some(x => x.item.lesson === to);
      // The course already has the survivor: the item is left out. Otherwise it
      // names the survivor.
      if (has) expect(left).toBeUndefined();
      else expect(left.item.lesson).toBe(to);
      expect(upgraded.version.split('.')[0]).toBe(
        String(Number(pack.version.split('.')[0]) + 1)
      );
    }
  );

  test('every reading has an objective of this course and names its chapter or page', () => {
    const { pack } = courses[id];
    for (const { item } of itemsOf(pack).filter(
      x => x.item.kind === 'reading'
    )) {
      expect([item.id, item.objectives?.length]).toEqual([item.id, 1]);
      expect(pack.objectives.map(o => o.id)).toContain(item.objectives[0]);
      expect(item.studentNote.en).toMatch(
        /\b(chapter|chapters|page|reading)\b/
      );
    }
  });
});

describe('what each dataset item points at', () => {
  /** The Observatory's guided investigations and the in-course investigation that teach each dataset. */
  const GUIDED = {
    'data-sdss-a': ['pop-spectra'],
    'data-sdss-k': ['pop-spectra'],
    'data-tess-light-curve': ['exo-find', 'exo-star', 'exo-fit'],
    'data-ngc2420-photometry': ['pop-cmd'],
    'data-ngc2420-segue': ['pop-members'],
    'data-mist-isochrones': ['pop-age'],
  };
  const INVESTIGATION = {
    'data-gaia-ngc2420': 'cluster-membership',
    'data-milky-way-rotation-curve': 'the-rotating-disk',
    'data-gaia-solar-neighbourhood': 'the-suns-motion',
  };
  const TITLES = {
    en: { ...EN_EXOPLANET, ...EN_POPULATIONS },
    es: { ...ES_EXOPLANET, ...ES_POPULATIONS },
  };

  test('the nine data items of the advanced courses are the ones this table holds', () => {
    const named = ADVANCED.flatMap(id =>
      itemsOf(courses[id].pack)
        .filter(x => x.item.kind === 'dataset')
        .map(x => x.item.id)
    );
    expect(named.sort()).toEqual(
      [...Object.keys(GUIDED), ...Object.keys(INVESTIGATION)].sort()
    );
  });

  test.each(Object.entries(GUIDED))(
    '%s names the Observatory investigation that teaches it, by its title, in both languages',
    (itemId, guides) => {
      const item = ADVANCED.flatMap(id => itemsOf(courses[id].pack))
        .map(x => x.item)
        .find(i => i.id === itemId);
      for (const loc of ['en', 'es'])
        for (const g of guides) {
          const title = TITLES[loc][`gd.${g}.title`];
          expect([itemId, loc, g, !!title]).toEqual([itemId, loc, g, true]);
          expect([
            itemId,
            loc,
            item.studentNote[loc].includes(`“${title}”`),
          ]).toEqual([itemId, loc, true]);
        }
    }
  );

  test.each(Object.entries(INVESTIGATION))(
    '%s names the investigation of the course that teaches it, by its title, in both languages',
    async (itemId, lessonId) => {
      const item = ADVANCED.flatMap(id => itemsOf(courses[id].pack))
        .map(x => x.item)
        .find(i => i.id === itemId);
      for (const loc of ['en', 'es']) {
        const lesson = await loadInvestigation(lessonId, loc);
        expect([
          itemId,
          loc,
          item.studentNote[loc].includes(lesson.title),
        ]).toEqual([itemId, loc, true]);
      }
    }
  );

  test('a note names no address: the text of a note is plain words and the retired word for a guide stays out', () => {
    for (const id of ADVANCED)
      for (const { item } of itemsOf(courses[id].pack).filter(
        x => x.item.kind === 'dataset'
      ))
        for (const loc of ['en', 'es'])
          expect(item.studentNote[loc]).not.toMatch(
            /https?:|\/observatory|\?guide=/
          );
  });
});

describe('the note on windows, budgets and libration', () => {
  const unitItem = id => {
    const { pack } = courses['upper-level-modules'];
    return itemsOf(pack).find(x => x.item.id === id).item;
  };
  const note = () => unitItem('not-yet-windows-budgets-and-libration');

  test('names what the unit’s investigations cover and the method that stopped short, and no longer says there is none', () => {
    for (const loc of ['en', 'es']) {
      const text = note().studentNote[loc];
      for (const guide of ['ml-window', 'ml-orbit', 'l3-resonant', 'l3-kozai'])
        expect([loc, guide, text.includes(unitItem(guide).title[loc])]).toEqual(
          [loc, guide, true]
        );
    }
    expect(note().studentNote.en).toMatch(
      /window and budget on the real ephemeris, but it stops short of a full investigation/
    );
    expect(note().studentNote.es).toMatch(
      /ventana y presupuesto de una misión sobre las efemérides reales, pero se queda corto de una investigación completa/
    );
    // The old note said there was no investigation of a window, a resonant angle or a Kozai cycle.
    expect(note().studentNote.en).not.toMatch(/no investigation yet|aún no/i);
    expect(note().studentNote.en).not.toMatch(
      /did not pass|methods that would carry/i
    );
  });

  test('sits beside investigations that all exist at the depth the unit opens them', () => {
    const { pack } = courses['upper-level-modules'];
    const unit = pack.units.find(u => u.id === 'celestial-mechanics');
    const guides = unit.items.filter(i => i.kind === 'guide').map(i => i.guide);
    expect(guides).toEqual(
      expect.arrayContaining([
        'ml-window',
        'ml-orbit',
        'l3-resonant',
        'l3-kozai',
      ])
    );
    // The last item is this reading, so the note comes after what it names.
    expect(unit.items.at(-1).id).toBe('not-yet-windows-budgets-and-libration');
  });
});
