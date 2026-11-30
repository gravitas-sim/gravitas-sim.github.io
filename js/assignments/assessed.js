// =============================================================================
// What a step assesses, and whether it is marked
// -----------------------------------------------------------------------------
// Before an instructor sets work they need two facts about every step, in the
// builder and in the answer key, in the same words:
//
//   assesses  a decision, a reading, an inference, or nothing (text only)
//   marking   marked, reported but not marked, or neither
//
// Both are computed, never written per step:
//
// - Marking is the report model's own answer (js/submission/results.js). A
//   step is in the report and results when gradedSteps() keeps it; the results
//   mark it when checkAnswer() can judge an answer to it, and leave it to the
//   instructor (unmarked) when checkAnswer() returns null. So "marked" is a
//   graded step checkAnswer() judges, "reported" a graded step it does not,
//   and "neither" any other step.
// - Assesses follows the step's type and the lesson's Q4 answer in the catalog
//   ledger (js/data/teachLedger.js, generated from docs/catalog-ledger.json):
//     read                        nothing (text only)
//     measure                     a decision where the ledger records what the
//                                 student decides in its measuring and
//                                 exploring steps (Q4), otherwise a reading
//     explore                     a decision where the ledger records it;
//                                 otherwise not recorded
//     predict, question           an inference
//     anything else               not recorded
//   "Not recorded" is said, never guessed: a lesson the ledger has not reviewed
//   has no Q4 answer, and an exploring step there is not called a decision.
//
// The words for both languages live here, so the builder (through the page's
// locale) and the key (through the document's) print the same sentence.
// =============================================================================

import { TEACH_LEDGER } from '../data/teachLedger.js';

/** What a step can assess. null is "not recorded". */
export const ASSESSES = Object.freeze([
  'decision',
  'reading',
  'inference',
  'reading-only',
]);

/** Whether a step's answer is marked, reported or neither. */
export const MARKING = Object.freeze(['marked', 'reported', 'neither']);

// The two tests of the report model, restated without importing it: the
// builder is its own lazy family, and importing js/answerCheck.js or the
// catalog from here splits the lesson route's start-up chunks (two more
// requests on every lesson). tests/assessedKind.test.js grades a submission
// for every lesson at every depth and holds each step to the verdict the
// results give it, so the restatement cannot drift unseen.
/** gradedSteps() in js/data/investigations/catalog.js. */
const GRADED = ['predict', 'measure', 'question'];
/** Where checkAnswer() in js/answerCheck.js gives a verdict rather than null. */
const judged = step =>
  step.kind === 'choice' || step.type === 'predict'
    ? typeof step.answer === 'number'
    : step.kind === 'numeric'
      ? !(step.formula && !Number.isFinite(step.answer))
      : false;

/** A lesson's ledger facts, or an empty entry. */
export const ledgerFor = lessonId =>
  (lessonId && Object.hasOwn(TEACH_LEDGER, lessonId)
    ? TEACH_LEDGER[lessonId]
    : null) || {};

/**
 * What a step assesses.
 *
 * @param {object} step - A lesson step
 * @param {{decision?: boolean}} [entry] - ledgerFor(lesson id)
 * @returns {?string} One of ASSESSES, or null where nothing records it
 */
export function assessedKind(step, entry = {}) {
  switch (step?.type) {
    case 'read':
      return 'reading-only';
    case 'measure':
      return entry.decision ? 'decision' : 'reading';
    case 'explore':
      return entry.decision ? 'decision' : null;
    case 'predict':
    case 'question':
      return 'inference';
    default:
      return null;
  }
}

/**
 * Whether the report and results mark a step, report it unmarked, or carry it
 * not at all: the same two tests js/submission/results.js applies.
 *
 * @param {object} step - A lesson step
 * @returns {string} One of MARKING
 */
export function markingOf(step) {
  if (!GRADED.includes(step?.type)) return 'neither';
  return judged(step) ? 'marked' : 'reported';
}

const WORDS = {
  en: {
    decision: 'Assesses a decision',
    reading: 'Assesses a reading',
    inference: 'Assesses an inference',
    'reading-only': 'Text only: nothing assessed',
    unknown: 'What it assesses is not yet recorded',
    marked: 'marked',
    reported: 'reported, not marked',
    neither: 'neither marked nor reported',
    guidance: 'What this version adds',
  },
  es: {
    decision: 'Evalúa una decisión',
    reading: 'Evalúa una lectura',
    inference: 'Evalúa una inferencia',
    'reading-only': 'Solo texto: no evalúa nada',
    unknown: 'Aún no está registrado qué evalúa',
    marked: 'se califica',
    reported: 'se informa, sin calificar',
    neither: 'ni se califica ni se informa',
    guidance: 'Lo que añade esta versión',
  },
};

const words = locale => (locale === 'es' ? WORDS.es : WORDS.en);

/**
 * The one line the builder and the key print for a step.
 *
 * @param {object} step - A lesson step
 * @param {string} lessonId - The lesson it belongs to
 * @param {string} [locale] - 'en' or 'es'
 * @returns {{assesses: ?string, marking: string, text: string}} The facts and
 *   the sentence
 */
export function assessedLine(step, lessonId, locale = 'en') {
  const W = words(locale);
  const assesses = assessedKind(step, ledgerFor(lessonId));
  const marking = markingOf(step);
  // "Text only" already says it is neither; a second clause would repeat it.
  const text =
    assesses === 'reading-only' && marking === 'neither'
      ? `${W['reading-only']}.`
      : `${W[assesses ?? 'unknown']}; ${W[marking]}.`;
  return { assesses, marking, text };
}

/**
 * The ledger's one-sentence guidance for a deeper depth, or null where the
 * ledger has none (the core, or a lesson it has not answered).
 *
 * @param {string} lessonId - The lesson
 * @param {string} depth - 'quantitative' or 'advanced'
 * @param {string} [locale] - 'en' or 'es'
 * @returns {?string} The sentence
 */
export function depthGuidance(lessonId, depth, locale = 'en') {
  const pair = ledgerFor(lessonId).guidance?.[depth];
  return pair ? pair[locale === 'es' ? 1 : 0] : null;
}

/** The label the guidance line carries. */
export const guidanceLabel = locale => words(locale).guidance;
