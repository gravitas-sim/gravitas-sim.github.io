// What a wrong numeric answer is told besides "not yet". A number typed as one
// mark and three digits (1,155 or 1.155) reads two ways, and which is the
// locale's choice: when it is about a thousand times off the key, the student
// is told to check the mark, and never what the number is.

import { t, getLocale } from '../i18n/index.js';
import { answerClass, feedbackFor } from '../answerFeedback.js';

/** The slack of a near miss: the three tolerances answerClass calls close. */
const NEAR = 3;

/** 1,155 or 1.155: reads two ways. */
const MARK = /^\s*[+-]?[1-9]\d{0,2}[.,]\d{3}(?=\s|$)/;

/** Whether a wrong answer reads right with its mark read the other way. */
export const separatorSlip = (step, { value: v }, raw, tol) =>
  MARK.test(raw) &&
  [1e3, 1e-3].some(
    k =>
      Math.abs(v * k - step.answer) <= NEAR * Math.abs(tol) * (1 + 1e-9) + 1e-12
  );

/** How that was read. */
export const readNote = (raw, v) =>
  MARK.test(raw) && Number.isFinite(v)
    ? t('inv.answer.readAs', {
        value: v.toLocaleString(getLocale(), { useGrouping: false }),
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

/** What to add to a measurement error: how each such typed number was read. */
export const readings = (result, { fields = [] }, vals) =>
  result?.level === 'error'
    ? fields
        .map(f => readNote(vals[`${f.id}_text`], vals[f.id]))
        .filter(Boolean)
        .map(n => ` ${n}`)
        .join('')
    : '';
