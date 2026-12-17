// What a wrong numeric answer is told besides "not yet". A number typed as one
// mark and three digits (1,155 or 1.155) reads two ways, and which is the
// locale's choice: when it is about a thousand times off the key, the student
// is told to check the mark, and never what the number is.

import { t, getLocale } from '../i18n/index.js';
import { answerClass, feedbackFor } from '../answerFeedback.js';

/** The slack of a near miss: the three tolerances answerClass calls close. */
const NEAR = 3;

/** Whether a wrong answer reads right with its mark read the other way. */
export const separatorSlip = (step, { value: v }, raw, tol) =>
  /^\s*[1-9]\d{0,2}[.,]\d{3}(?=\s|$)/.test(raw) &&
  [1e3, 1e-3].some(
    k =>
      Math.abs(v * k - step.answer) <= NEAR * Math.abs(tol) * (1 + 1e-9) + 1e-12
  );

/** How a number typed as one mark and three digits was read, said in full. */
export const readNote = (raw, value) =>
  /^\s*[+-]?[1-9]\d{0,2}[.,]\d{3}(?=\s|$)/.test(raw) && Number.isFinite(value)
    ? t('inv.answer.readAs', {
        value: String(value).replace('.', getLocale() === 'es' ? ',' : '.'),
      })
    : '';

/** The words for a wrong answer, if there are any (graded: from gradeAnswer). */
export const wrongWords = (step, graded, raw, tol) =>
  [
    separatorSlip(step, graded, raw, tol)
      ? t('inv.answer.separator')
      : feedbackFor(step, answerClass(step, graded, tol)),
    readNote(raw, graded.value),
  ]
    .filter(Boolean)
    .join(' ');
