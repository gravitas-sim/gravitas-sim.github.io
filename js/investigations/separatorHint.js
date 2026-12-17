// =============================================================================
// What a wrong numeric answer is told besides "not yet"
// -----------------------------------------------------------------------------
// A number typed as one mark and three digits (1,155 or 1.155) is a thousands
// mark in one reading and a decimal mark in the other, and which one is the
// locale's choice. When it is about a thousand times off the key, the student
// is told to check the mark, and never what the number is. Otherwise the words
// are the author's for the kind of miss, as before.
// =============================================================================

import { t } from '../i18n/index.js';
import { answerClass, feedbackFor } from '../answerFeedback.js';

/** The slack of a near miss: the three tolerances answerClass calls close. */
const NEAR = 3;

/**
 * Whether a wrong answer reads right with its mark read the other way.
 * @param {Object} step - A numeric step
 * @param {{value: number}} graded - From gradeAnswer
 * @param {string} raw - What was typed
 * @param {number} tol - From toleranceFor
 * @returns {boolean}
 */
export const separatorSlip = (step, { value: v }, raw, tol) =>
  /^\s*[1-9]\d{0,2}[.,]\d{3}(?=\s|$)/.test(raw) &&
  [1e3, 1e-3].some(
    k =>
      Math.abs(v * k - step.answer) <= NEAR * Math.abs(tol) * (1 + 1e-9) + 1e-12
  );

/**
 * The words for a wrong answer, if there are any.
 * @param {Object} step - A numeric step
 * @param {Object} graded - From gradeAnswer
 * @param {string} raw - What was typed
 * @param {number} tol - From toleranceFor
 * @returns {?string}
 */
export const wrongWords = (step, graded, raw, tol) =>
  separatorSlip(step, graded, raw, tol)
    ? t('inv.answer.separator')
    : feedbackFor(step, answerClass(step, graded, tol));
