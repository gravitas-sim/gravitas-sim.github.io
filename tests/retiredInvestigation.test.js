import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import {
  RETIRED_INVESTIGATIONS,
  movedInto,
  retiredTo,
} from '../js/data/retiredInvestigations.js';
import { RETIRED_INVESTIGATION_WORDS } from '../js/data/retiredInvestigationWords.js';
import {
  MOVED_INTO,
  hasInvestigation,
  loadInvestigation,
  provideLessonLoaders,
} from '../js/data/investigations/loaders.js';
import { renderRegions } from '../tools/capability-registries.mjs';
import {
  carryOver,
  movedLine,
  rekeyRecord,
  rekeySubmission,
} from '../js/investigations/retiredFrom.js';
import {
  readProgress,
  writeProgress,
} from '../js/investigations/progressSchema.js';
import {
  buildBackup,
  restoreProgress,
  stepFingerprint,
} from '../js/investigations/progressBackup.js';
import { earlierAnswers, earlierLine } from '../js/investigations/stepView.js';
import { buildAssignment, stepBindings } from '../js/assignments/assignment.js';
import { assignmentLink } from '../js/assignments/assignmentLink.js';
import { readAssignmentLink } from '../js/assignments/assignmentLink.js';
import { movedSentence } from '../js/assignments/revisionText.js';
import { courseApi, courseFacts } from '../js/course/api.js';
import {
  reviewCoursePack,
  upgradeCoursePack,
  pinFor,
} from '../js/course/review.js';
import {
  buildSubmission,
  encodeSubmission,
  readSubmissionToken,
} from '../js/submission/submissionToken.js';
import { gradeSubmission } from '../js/submission/results.js';
import { retiredEntries } from '../tools/build-library.mjs';
import { movedPage } from '../tools/build-adoption-pages.mjs';

// =============================================================================
// The retired-investigation record: one test for each reader of a lesson id
// -----------------------------------------------------------------------------
// js/data/retiredInvestigations.js holds `{ old-id: { to, release } }`; this
// puts a made-up id in it, `retired-demo`, moved into a made-up lesson,
// `moved-demo`, whose `retired` map names the old lesson's steps. Each reader
// is then handed what a student, an instructor or a build would hold under the
// old id: the link (the loader, which the lesson route opens through), the saved
// progress, a backup, an assignment link, a course pin, a report, and the Library
// entry and teaching page that stay for the period.
// =============================================================================

const OLD = 'retired-demo';
const NEW = 'moved-demo';
const WAS = {
  'old-guess': {
    en: 'Which bulges?',
    es: '¿Cuál se abulta?',
  },
};

const survivor = () => ({
  id: NEW,
  title: 'Moved Demo',
  retired: {
    'old-guess': { to: 'guess', release: '3.1', was: WAS['old-guess'] },
    'old-size': {
      to: null,
      release: '3.1',
      was: { en: 'How big?', es: '¿Qué tamaño?' },
    },
  },
  steps: [
    { sid: 'intro', type: 'read' },
    {
      sid: 'guess',
      type: 'predict',
      prompt: 'Which is bigger?',
      options: ['a', 'b'],
      answer: 0,
    },
    {
      sid: 'ask',
      type: 'question',
      kind: 'choice',
      options: ['x', 'y', 'z'],
      answer: 2,
    },
  ],
});

const old = () => ({
  id: OLD,
  title: 'Retired Demo',
  steps: [
    { sid: 'old-intro', type: 'read' },
    {
      sid: 'old-guess',
      type: 'predict',
      prompt: 'Which bulges?',
      options: ['a', 'b'],
      answer: 0,
    },
    { sid: 'old-size', type: 'measure', fields: [{ id: 'd' }] },
  ],
});

const oldAnswers = {
  [`${OLD}:old-guess`]: 1,
  [`${OLD}:old-size:d`]: '4.2',
};

beforeAll(() => {
  RETIRED_INVESTIGATIONS[OLD] = { to: NEW, release: '3.1' };
  RETIRED_INVESTIGATION_WORDS[OLD] = {
    title: { en: 'Retired Demo', es: 'Demostración retirada' },
    summary: {
      en: 'Moved into Moved Demo.',
      es: 'Pasó a la demostración movida.',
    },
  };
  // What the generated loaders do for a retired id: it loads the lesson it moved into.
  for (const id of [NEW, OLD])
    provideLessonLoaders(id, {
      lesson: () => Promise.resolve({ default: survivor() }),
    });
});
afterAll(() => {
  delete RETIRED_INVESTIGATIONS[OLD];
  delete RETIRED_INVESTIGATION_WORDS[OLD];
});

describe('the record', () => {
  test('answers where an id went and which ids moved into a lesson', () => {
    expect(retiredTo(OLD)).toEqual({ to: NEW, release: '3.1' });
    expect(retiredTo('keplers-laws')).toBeNull();
    expect(movedInto(NEW)).toEqual([OLD]);
    expect(movedInto('keplers-laws')).toEqual([]);
  });
});

describe('the link and the lesson route (the loader)', () => {
  test('a retired id loads as the lesson it moved into, and an unknown id is not a lesson', async () => {
    expect(hasInvestigation(OLD)).toBe(true);
    const lesson = await loadInvestigation(OLD, 'en');
    expect(lesson.id).toBe(NEW);
    expect(lesson.steps.map(s => s.sid)).toEqual(['intro', 'guess', 'ask']);
    expect(hasInvestigation('no-such-lesson')).toBe(false);
    expect(await loadInvestigation('no-such-lesson')).toBeUndefined();
  });

  test('the notice names both lessons and the release, in each language', () => {
    expect(movedLine(OLD, 'Moved Demo', '3.1', 'en')).toBe(
      '“Retired Demo” moved into “Moved Demo” in version 3.1. Answers you gave to its steps are kept as an earlier version.'
    );
    expect(movedLine(OLD, 'Demostración movida', '3.1', 'es')).toContain(
      '«Demostración retirada» pasó a «Demostración movida» en la versión 3.1'
    );
  });
});

describe('saved progress', () => {
  const lessonKey = id => `gravitas_investigation_${id}`;
  const saved = () =>
    writeProgress({
      lesson: old(),
      responses: oldAnswers,
      attempts: { [`${OLD}:old-guess`]: 2 },
      visited: new Set(['old-intro', 'old-guess']),
      stepSid: 'old-guess',
      startedAt: '2026-10-01T00:00:00.000Z',
    });

  test('the answers come across as earlier ones and mark no step of the lesson', () => {
    globalThis.localStorage.clear();
    globalThis.localStorage.setItem(lessonKey(OLD), JSON.stringify(saved()));
    carryOver({ id: NEW });
    expect(globalThis.localStorage.getItem(lessonKey(OLD))).toBeNull();
    const here = JSON.parse(globalThis.localStorage.getItem(lessonKey(NEW)));
    const read = readProgress(here, survivor());
    expect(read.responses).toEqual({});
    expect(read.visited.size).toBe(0);
    expect(Object.keys(read.earlier.responses).sort()).toEqual([
      `${NEW}:old-guess`,
      `${NEW}:old-size:d`,
    ]);
    const lines = earlierAnswers(survivor(), read.earlier.responses);
    expect(lines.map(l => l.id).sort()).toEqual(['old-guess', 'old-size']);
    expect(
      earlierLine(
        lines.find(l => l.id === 'old-guess'),
        'es'
      )
    ).toBe('"¿Cuál se abulta?": 1 (3.1)');
    // Said once: a second open finds nothing left to move.
    carryOver({ id: NEW });
    expect(JSON.parse(globalThis.localStorage.getItem(lessonKey(NEW)))).toEqual(
      here
    );
  });

  test('answers the lesson already holds win, and the earlier ones sit beside them', () => {
    globalThis.localStorage.clear();
    globalThis.localStorage.setItem(lessonKey(OLD), JSON.stringify(saved()));
    globalThis.localStorage.setItem(
      lessonKey(NEW),
      JSON.stringify(
        writeProgress({
          lesson: survivor(),
          responses: { [`${NEW}:guess`]: 0, [`${NEW}:old-guess`]: 0 },
          attempts: {},
          visited: new Set(['intro']),
          stepSid: 'guess',
          startedAt: '2026-10-02T00:00:00.000Z',
        })
      )
    );
    carryOver({ id: NEW });
    const read = readProgress(
      JSON.parse(globalThis.localStorage.getItem(lessonKey(NEW))),
      survivor()
    );
    expect(read.responses[`${NEW}:guess`]).toBe(0);
    expect(read.visited.has('intro')).toBe(true);
    expect(read.earlier.responses[`${NEW}:old-guess`]).toBe(0);
    expect(read.earlier.responses[`${NEW}:old-size:d`]).toBe('4.2');
  });

  test('a backup made under the old id restores into the lesson as earlier answers', () => {
    const backup = buildBackup({
      lesson: old(),
      responses: oldAnswers,
      attempts: {},
      visited: ['old-intro', 'old-guess'],
      stepSid: 'old-guess',
      startedAt: '2026-10-01T00:00:00.000Z',
    });
    const r = restoreProgress(backup, survivor());
    expect(r.responses).toEqual({});
    expect(r.earlier.responses).toEqual({
      [`${NEW}:old-guess`]: 1,
      [`${NEW}:old-size:d`]: '4.2',
    });
  });
});

describe('an assignment link', () => {
  test('a link made under the old id still reads as it was made, and its steps read as retired', async () => {
    const link = await assignmentLink(
      buildAssignment({
        lesson: old(),
        chosen: ['old-guess', 'old-size'],
        title: 'Week 3',
        fingerprint: stepFingerprint,
        provider: null,
      }),
      'https://example.test/'
    );
    const read = await readAssignmentLink(link.fragment);
    expect(read.ok).toBe(true);
    expect(read.assignment.l).toBe(OLD);
    expect(read.assignment.s).toEqual(['old-guess', 'old-size']);
    // The link opens the lesson it moved into (the loader), and its steps are
    // the retired ones the lesson names.
    const lesson = await loadInvestigation(read.assignment.l, 'en');
    const b = stepBindings(read.assignment, lesson, stepFingerprint);
    expect(b.bindings.map(x => `${x.sid}:${x.status}`)).toEqual([
      'old-guess:missing',
      'old-size:missing',
    ]);
    expect(b.bindings.map(x => x.retired?.to)).toEqual(['guess', null]);
  });

  test('the instructor is told in words that the lesson moved, in both languages', () => {
    const moved = retiredTo(OLD);
    expect(movedSentence(moved, 'Moved Demo', 'en')).toContain(
      'This investigation moved into “Moved Demo” in version 3.1'
    );
    expect(movedSentence(moved, 'Demostración movida', 'es')).toContain(
      'Esta investigación pasó a «Demostración movida» en la versión 3.1'
    );
  });

  test('the progress an assignment holds under the old link is re-keyed in place', () => {
    globalThis.localStorage.clear();
    const key = 'gravitas_assignment_000000demo';
    globalThis.localStorage.setItem(
      key,
      JSON.stringify(
        writeProgress({
          lesson: old(),
          responses: oldAnswers,
          attempts: {},
          visited: new Set(),
          stepSid: null,
          startedAt: null,
        })
      )
    );
    carryOver({ id: NEW }, key);
    const read = readProgress(
      JSON.parse(globalThis.localStorage.getItem(key)),
      survivor()
    );
    expect(Object.keys(read.earlier.responses).sort()).toEqual([
      `${NEW}:old-guess`,
      `${NEW}:old-size:d`,
    ]);
  });
});

describe('a course pin', () => {
  const pack = () => ({
    pinning: 'exact',
    units: [
      {
        items: [
          {
            id: 'lesson-1',
            kind: 'lesson',
            lesson: OLD,
            pin: { fp: 'old', n: 3 },
          },
        ],
      },
    ],
  });

  test('the course page accepts the old id, and its item reads as moved and needing review', async () => {
    expect(courseApi().lessons).toContain(OLD);
    const facts = await courseFacts(pack(), {
      load: id => loadInvestigation(id, 'en'),
    });
    const [item] = reviewCoursePack(pack(), facts);
    expect(item.detail.movedTo).toBe(NEW);
    expect(item.needsReview).toBe(true);
    expect(item.status).toBe('retired');
  });

  test('the reviewed upgrade names the lesson it moved into and pins it', async () => {
    const facts = await courseFacts(pack(), {
      load: id => loadInvestigation(id, 'en'),
    });
    const up = upgradeCoursePack(pack(), facts, ['lesson-1'], {
      today: '2026-12-04',
      newAssignmentId: () => 'x',
    });
    expect(up.upgraded).toEqual(['lesson-1']);
    const item = up.pack.units[0].items[0];
    expect(item.lesson).toBe(NEW);
    expect(item.pin).toEqual(pinFor(item, facts.lessons.get(OLD)));
    expect(up.bump).toBe('major');
  });
});

describe('a report', () => {
  test('a token made under the old id is graded against the lesson it moved into, its old answers earlier ones', async () => {
    const backup = buildBackup({
      lesson: old(),
      responses: oldAnswers,
      attempts: {},
      visited: ['old-intro'],
      stepSid: 'old-guess',
      startedAt: '2026-10-01T00:00:00.000Z',
    });
    backup.savedAt = '2026-10-01T00:30:00.000Z';
    const { token } = await encodeSubmission(buildSubmission({ backup }));
    const read = await readSubmissionToken(token);
    expect(read.submission.b.lesson.id).toBe(OLD);
    const submission = rekeySubmission(read.submission, retiredTo(OLD).to);
    expect(submission.b.lesson.id).toBe(NEW);
    const graded = gradeSubmission(submission, survivor(), {
      kind: 'token',
      label: 't',
    });
    // The step's own answer is recognized as an earlier one; a measure field's
    // sub-key is not (nothing in the lesson says which sub-keys were fields), as
    // for any retired step.
    const earlier = graded.questions.filter(q => q.earlier);
    expect(earlier.map(q => q.sid)).toEqual(['old-guess']);
    expect(earlier.map(q => q.version)).toEqual(['earlier']);
    // Nothing is marked against a step the lesson has.
    expect(
      graded.questions.filter(q => q.stepNumber && q.response !== null)
    ).toEqual([]);
    // A report made under the lesson's own id is returned as it is.
    expect(rekeySubmission(submission, NEW)).toBe(submission);
  });
});

describe('the Library entry and the teaching page', () => {
  // The made-up id alone: the record also holds the real retired lessons.
  const ONLY = { [OLD]: { to: NEW, release: '3.1' } };
  const entries = new Map([
    [
      `investigation:${NEW}`,
      {
        id: `investigation:${NEW}`,
        level: 'intro',
        courseLevel: 'majors',
        subjects: ['stars'],
        textbook: { chapter: 21, section: null },
        thumbnail: null,
        title: { en: 'Moved Demo', es: 'Demostración movida' },
      },
    ],
  ]);

  test('an entry stays, marked as moved, with the old route and words in both languages', () => {
    const [e] = retiredEntries(ONLY, RETIRED_INVESTIGATION_WORDS, entries);
    expect(e.id).toBe(`investigation:${OLD}`);
    expect(e.movedTo).toBe(`investigation:${NEW}`);
    expect(e.route).toBe(`/#investigation=${OLD}`);
    expect(e.title).toEqual({
      en: 'Retired Demo',
      es: 'Demostración retirada',
    });
    expect(e.steps).toBeNull();
  });

  test('an entry for an id with no words, or with no lesson to move into, is refused', () => {
    expect(() => retiredEntries({ [OLD]: { to: NEW } }, {}, entries)).toThrow(
      /no words/
    );
    expect(() =>
      retiredEntries(ONLY, RETIRED_INVESTIGATION_WORDS, new Map())
    ).toThrow(/no entry/);
  });

  test('the teaching page stays at its address, says where the lesson went, and is a row of the sitemap list', () => {
    const [e] = retiredEntries(ONLY, RETIRED_INVESTIGATION_WORDS, entries);
    const library = { entries: [...entries.values(), e] };
    const page = movedPage({ library }, e);
    expect(page.file).toBe(`teaching/investigation/${OLD}/index.html`);
    expect(page.row.url).toBe(`/teaching/investigation/${OLD}/`);
    expect(page.row.movedTo).toBe(`investigation:${NEW}`);
    expect(page.html).toContain(`href="/#investigation=${OLD}"`);
    expect(page.html).toContain('Where it went');
    expect(page.html).toContain('Adónde fue');
    expect(page.html).toContain(`/teaching/investigation/${NEW}/`);
  });

  test('the link checker follows the page link to a retired id and still refuses an unknown one', () => {
    const root = mkdtempSync(join(tmpdir(), 'retired-links-'));
    const check = id => {
      writeFileSync(
        join(root, 'index.html'),
        `<!doctype html><html lang="en"><head><title>t</title></head><body><a href="/#investigation=${id}">x</a></body></html>`
      );
      try {
        execFileSync('node', ['tools/check-links.mjs', '--root', root], {
          stdio: 'pipe',
        });
        return '';
      } catch (error) {
        return `${error.stdout}${error.stderr}`;
      }
    };
    try {
      expect(check('populations-i-and-ii')).toBe('');
      expect(check('no-such-lesson-at-all')).toContain(
        'no investigation with id'
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe('the lesson retired for real: Populations I and II', () => {
  test('its id opens Two Clusters, Two Ages, and each of its steps is named there', async () => {
    expect(retiredTo('populations-i-and-ii')).toEqual({
      to: 'two-clusters-two-ages',
      release: '3.1',
    });
    // The loaders are generated from the record (tools/capability-registries.mjs).
    expect(hasInvestigation('populations-i-and-ii')).toBe(true);
    expect(MOVED_INTO.has('two-clusters-two-ages')).toBe(true);
    // (Without the made-up id of the tests above, which no lesson of the catalog backs.)
    const made = RETIRED_INVESTIGATIONS[OLD];
    delete RETIRED_INVESTIGATIONS[OLD];
    const regions = (await renderRegions())[
      'js/data/investigations/loaders.js'
    ];
    RETIRED_INVESTIGATIONS[OLD] = made;
    expect(regions.loaders).toContain(
      "'populations-i-and-ii': () => import('./two-clusters-two-ages.js')"
    );
    expect(regions.translations).toContain(
      "'populations-i-and-ii': () => import('./es/two-clusters-two-ages.js')"
    );
    const lesson = await loadInvestigation('populations-i-and-ii', 'en');
    expect(lesson.id).toBe('two-clusters-two-ages');
    const live = new Set(lesson.steps.map(x => x.sid));
    for (const sid of [
      'two-kinds-of-star',
      'what-minus-half-means',
      'the-same-stars-three-ways',
      'why-older-when-poor',
      'who-is-left',
      'what-this-does-not-show',
    ])
      expect(live.has(sid)).toBe(false);
    expect(RETIRED_INVESTIGATION_WORDS['populations-i-and-ii'].title.es).toBe(
      'Poblaciones I y II'
    );
    expect(
      movedLine('populations-i-and-ii', 'Dos cúmulos, dos edades', '3.1', 'es')
    ).toBe(
      '«Poblaciones I y II» pasó a «Dos cúmulos, dos edades» en la versión 3.1. Las respuestas que diste a sus pasos se conservan como de una versión anterior.'
    );
  });
});

// The three lessons the consolidation gate settled with Reading the HR Diagram,
// A Star’s Life in Numbers and Spectra Tell Temperature and Gravity: the steps
// each had, and the step of the survivor that took its place (null: none did).
const SETTLED = {
  'reading-the-hr-diagram': {
    to: 'two-clusters-two-ages',
    title: { en: 'Reading the HR Diagram', es: 'Leer el diagrama HR' },
    steps: {
      'two-numbers-one-picture': null,
      'which-region': null,
      'distance-puts-it-there': 'which-way-the-stars-move',
      'a-band-not-a-line': 'add-binaries',
      'what-the-diagram-gives': 'what-a-fit-gives',
      'the-size-of-a-white-dwarf': null,
      'the-distance-in-parsecs': 'fit-a',
      'what-binaries-do-to-the-fit': 'add-binaries',
    },
  },
  'a-stars-life-in-numbers': {
    to: 'lives-of-stars',
    title: {
      en: 'A Star’s Life in Numbers',
      es: 'La vida de una estrella en números',
    },
    steps: {
      'fuel-and-rate': 'predict-massive-lifetime',
      'which-lives-longer': 'predict-massive-lifetime',
      'a-sun-like-life': 'massive-versus-sun',
      'a-heavy-life': 'massive-versus-sun',
      'why-the-heavy-one-is-short': 'massive-versus-sun',
      'what-the-lifetimes-say': 'massive-versus-sun',
      'the-ratio': 'massive-versus-sun',
    },
  },
  'spectra-tell-temperature-and-gravity': {
    to: 'a-universe-of-stars',
    title: {
      en: 'Spectra Tell Temperature and Gravity',
      es: 'Los espectros dicen temperatura y gravedad',
    },
    steps: {
      'a-thermometer-and-a-scale': 'spectra-the-light-itself',
      'the-deepest-balmer': 'spectra-two-features',
      'read-the-depths': 'spectra-two-features',
      'the-opposite-orderings': 'spectra-name-the-star',
      'what-gravity-does': null,
      'the-pack-has-no-giant': 'spectra-four-is-four',
      'the-peak-of-the-a-star': 'spectra-color-is-enough-here',
      'samples-across-the-doublet': null,
      'gravity-in-numbers': null,
      'resolved-or-not': null,
    },
  },
};

describe('the lessons retired into the lessons that teach the idea', () => {
  for (const [old, want] of Object.entries(SETTLED)) {
    test(`${old} opens ${want.to}, and every step it had is named there`, async () => {
      expect(retiredTo(old)).toEqual({ to: want.to, release: '3.1' });
      expect(hasInvestigation(old)).toBe(true);
      expect(MOVED_INTO.has(want.to)).toBe(true);
      const lesson = await loadInvestigation(old, 'en');
      expect(lesson.id).toBe(want.to);
      const live = new Set(lesson.steps.map(x => x.sid));
      const { default: deeper } = await import(
        `../js/data/investigations/depth/${want.to}.js`
      ).catch(() => ({ default: null }));
      for (const s of deeper?.steps ?? []) live.add(s.sid);
      for (const [sid, to] of Object.entries(want.steps)) {
        // The old step is no longer a step of the survivor (a retired id is never reused)...
        expect(live.has(sid)).toBe(false);
        // ...it is named in the survivor's `retired` map, with what it asked in both languages.
        const entry = lesson.retired[sid];
        expect(entry).toBeTruthy();
        expect(entry.to).toBe(to);
        expect(entry.release).toBe('3.1');
        expect(entry.was.en.length).toBeGreaterThan(10);
        expect(entry.was.es.length).toBeGreaterThan(10);
        if (to) expect(live.has(to)).toBe(true);
      }
      expect(RETIRED_INVESTIGATION_WORDS[old].title).toEqual(want.title);
      expect(
        RETIRED_INVESTIGATION_WORDS[old].summary.es.length
      ).toBeGreaterThan(40);
      const es = await loadInvestigation(old, 'es');
      expect(es.id).toBe(want.to);
      expect(movedLine(old, 'X', '3.1', 'es')).toContain(want.title.es);
      expect(movedLine(old, 'X', '3.1', 'en')).toContain(want.title.en);
    });
    test(`${old} is read through the record by a saved lesson, an assignment, a course pin and a report`, async () => {
      const lesson = await loadInvestigation(old, 'en');
      const step = Object.keys(want.steps)[0];
      const key = `${old}:${step}`;
      const moved = rekeyRecord({ responses: { [key]: 1 } }, old, want.to);
      expect(moved.responses[`${want.to}:${step}`]).toBe(1);
      expect(moved.responses[key]).toBeUndefined();
      // A report made under the old id is re-keyed to the survivor, which names the step as retired.
      const made = {
        b: { lesson: { id: old }, progress: { responses: { [key]: 1 } } },
      };
      const kept = rekeySubmission(made, want.to);
      expect(kept.b.lesson.id).toBe(want.to);
      expect(Object.keys(kept.b.progress.responses)).toEqual([
        `${want.to}:${step}`,
      ]);
      expect(lesson.retired[step]).toBeTruthy();
      expect(retiredTo(old).to).toBe(want.to);
    });
  }
});
