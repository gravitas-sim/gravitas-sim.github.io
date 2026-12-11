// =============================================================================
// The lesson engine's answer modules, fetched at first use
// -----------------------------------------------------------------------------
// Four groups the engine (investigations.js, stepView.js, the widget registry)
// used to import statically and none of which runs before a first answer:
//
//   answer      the marking (answerCheck.js): a numeric Check, a saved numeric
//               answer on screen, a lesson with a `when` step, the report, and
//               what a choice press announces
//   assignment  an assignment link's steps and key (assignments/assignment.js,
//               investigations/progressBackup.js)
//   hole        black-hole facts in SI (blackHolePhysics.js), for the lessons
//               LESSON_PARTS names
//   platform    the package resolver (platform/resolver.js and what it
//               imports), for a packaged lesson
//
// One cached fetch each. The functions below keep the names and arguments of
// the modules they stand for and are synchronous: the part is awaited at the
// door (a press, a lesson opening, a depth change, the finish dialog) and the
// engine reads it afterwards. Reaching one before its door has run is a bug in
// the door, so it throws and says which. Still static, because they run in the
// render of every step: answerParse.js, answerFeedback.js, catalog.generated.js.
// =============================================================================

import { loadFailed } from '../notify.js';
import { LESSONS } from '../platform/catalog.generated.js';

/**
 * Literal import()s, so a bundler can give each group a chunk of its own. A
 * browser keeps a failed module URL for the life of the page, so the second
 * ask goes to a new one (js/lesson/stageGate.js says why).
 */
const from = (n, load, path) =>
  n ? import(new URL(`${path}?retry=${n}`, import.meta.url).href) : load();
const LOADERS = {
  answer: n => from(n, () => import('../answerCheck.js'), '../answerCheck.js'),
  assignment: n =>
    Promise.all([
      from(
        n,
        () => import('../assignments/assignment.js'),
        '../assignments/assignment.js'
      ),
      from(n, () => import('./progressBackup.js'), './progressBackup.js'),
    ]).then(([assignment, backup]) => ({ assignment, backup })),
  hole: n =>
    from(n, () => import('../blackHolePhysics.js'), '../blackHolePhysics.js'),
  platform: n =>
    from(n, () => import('../platform/resolver.js'), '../platform/resolver.js'),
};

/**
 * The lessons whose own code calls `ctx.holeFacts`, by id; tests/
 * engineParts.test.js reads the lesson files and holds this list to them.
 */
export const LESSON_PARTS = Object.freeze({ 'black-holes': ['hole'] });

const loads = new Map();
const got = {};
const asked = {};

/**
 * One part, fetched once however many ask, and forgotten on failure so the
 * next ask fetches again rather than replaying it.
 * @param {'answer'|'assignment'|'hole'|'platform'} name
 * @returns {Promise<object>}
 */
export function part(name) {
  if (!loads.has(name))
    loads.set(
      name,
      LOADERS[name](asked[name] ?? 0).then(
        m => (got[name] = m),
        err => {
          asked[name] = (asked[name] ?? 0) + 1;
          loads.delete(name);
          throw err;
        }
      )
    );
  return loads.get(name);
}

/** Whether every named part has arrived. */
export const have = (...names) => names.every(n => n in got);

const use = name => {
  if (!(name in got))
    throw new Error(`The lesson engine's "${name}" part is not loaded yet`);
  return got[name];
};

/** Fetch what a lesson that is about to open will call on before its first press. */
export const ready = (names = []) => Promise.all(names.map(part));

/** The finish flow and a restore mark answers: run `load` once the marking is in. */
export const afterAnswer = load => ready(['answer']).then(load);

/**
 * Do `run` once the parts are in: at once if they are, else after the fetch,
 * with the normal failure toast and a retry that repeats the press. A press
 * made while one is on its way is the same press, and is not taken twice; one
 * whose control has left the page by then (the reader moved on) is not taken
 * at all, because it would be recorded against a step no longer on screen.
 * @param {string[]} names
 * @param {Function} run
 * @param {Element} [control] - What was pressed
 */
let waiting = false;
export function whenReady(names, run, control) {
  const go = () => (control?.isConnected === false ? undefined : run());
  if (have(...names)) return go();
  if (waiting) return undefined;
  waiting = true;
  return ready(names).then(
    () => ((waiting = false), go()),
    err => {
      waiting = false;
      loadFailed(() => whenReady(names, run, control), err);
    }
  );
}

/**
 * Fetch a lesson. A packaged one has its resolver first: importing it installs
 * the package's loaders in the lesson registry, which does not import it.
 * @param {string} id
 * @param {(id: string) => Promise<object|undefined>} load - loadInvestigation
 */
export const fetchLesson = async (id, load) => {
  if (LESSONS[id]) await part('platform');
  return load(id);
};

/** What a lesson opens on: an assignment's saved answers cannot be seen yet, so they are taken as there. */
export const held = (assigned, record) => ({
  saved: assigned ? true : record.responses,
  assigned,
});

/**
 * @param {{id: string, steps: object[]}} lesson
 * @param {{saved?: object|boolean, assigned?: unknown}} [held] - The saved
 *   answers the lesson opens on (or true, where they cannot be seen yet), and
 *   whether it opens as an assignment
 * @returns {string[]} The parts to have before its first step draws
 */
export function neededBy(lesson, { saved, assigned } = {}) {
  const names = new Set(LESSON_PARTS[lesson.id]);
  if (assigned) names.add('assignment');
  // Its saved answers are carried across the package's renames (fetchLesson has it for the id asked for; this, for the id it resolved to).
  if (LESSONS[lesson.id]) names.add('platform');
  const answered = saved === true || Object.keys(saved ?? {}).length > 0;
  if (lesson.steps.some(s => s.when || (answered && s.kind === 'numeric')))
    names.add('answer');
  return [...names];
}

// What the engine calls, by the names it knew them under.
export const checkAnswer = (...a) => use('answer').checkAnswer(...a);
export const gradeAnswer = (...a) => use('answer').gradeAnswer(...a);
export const toleranceFor = (...a) => use('answer').toleranceFor(...a);
/** The assignment's steps in this lesson, matched by the step fingerprint. */
export const stepBindings = (assignment, lesson) =>
  use('assignment').assignment.stepBindings(
    assignment,
    lesson,
    use('assignment').backup.stepFingerprint
  );
export const filterResponses = (...a) =>
  use('assignment').assignment.filterResponses(...a);
export const assignmentStorageKey = (...a) =>
  use('assignment').assignment.assignmentStorageKey(...a);
export const shortHash = (...a) => use('assignment').assignment.shortHash(...a);
export const holeFacts = (...a) => use('hole').blackHoleFacts(...a);
/** A packaged lesson's saved answers carried across its renames; any other's as they are. */
export const migrateSavedProgress = (id, responses, ...rest) =>
  LESSONS[id] && responses
    ? use('platform').migrateSavedProgress(id, responses, ...rest)
    : responses;
