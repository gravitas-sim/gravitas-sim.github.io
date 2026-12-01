// A class whose lesson was revised after some of them answered: the fixture the
// instructor's version counts are checked against. A small lesson of two
// checked choice steps. `guess-2` replaced `guess` (release 3.1); `hold` was
// never revised. Four students, each handed in as a token and read back:
//
//   Ada   answered `guess` (the earlier version) with option 0, 4 tries
//   Ben   answered `guess` with option 2, 2 tries, and `hold` right
//   Cleo  answered `guess-2` (the current one) right, 1 try, and `hold` wrong
//   Dev   a 3.0 token (schema 1, written before versions existed): `guess-2`
//         wrong, 6 tries, `hold` right. It carries no version mark and reads as
//         current.
//
// Hand count for `guess-2`: 2 answered the earlier version (Ada, Ben), 2 the
// current one (Cleo, Dev); right of the current version's checked answers: 1 of
// 2. For `hold`: 3 answered, 2 right of 3.
import { annotate, gradeSubmission } from '../js/submission/results.js';
import {
  buildSubmission,
  encodeSubmission,
  readSubmissionToken,
} from '../js/submission/submissionToken.js';
import { buildBackup } from '../js/investigations/progressBackup.js';

export const tides = {
  id: 'tides',
  title: 'Tides',
  retired: {
    guess: {
      to: 'guess-2',
      release: '3.1',
      was: {
        en: 'Which way does the water bulge?',
        es: '¿Hacia dónde se abulta el agua?',
      },
    },
  },
  steps: [
    { sid: 'intro', type: 'info', title: 'Intro' },
    {
      sid: 'guess-2',
      type: 'predict',
      title: 'Where is the bulge?',
      options: ['Toward the Moon only', 'Toward and away', 'Neither'],
      answer: 1,
    },
    {
      sid: 'hold',
      type: 'predict',
      title: 'Does it hold?',
      options: ['Yes', 'No'],
      answer: 0,
    },
  ],
};

export const make = ({ name, responses, attempts, schema }) => {
  const backup = buildBackup({
    lesson: tides,
    responses,
    attempts,
    visited: ['intro', 'guess-2', 'hold'],
    stepSid: 'hold',
    startedAt: '2026-09-01T10:00:00.000Z',
    studentName: name,
  });
  backup.savedAt = '2026-09-01T11:00:00.000Z';
  const sub = buildSubmission({ backup, assignmentId: null, rosterId: null });
  return schema ? { ...sub, v: schema } : sub;
};

export const submissions = () => [
  make({
    name: 'Ada',
    responses: { 'tides:guess': '0' },
    attempts: { 'tides:guess': 4 },
  }),
  make({
    name: 'Ben',
    responses: { 'tides:guess': '2', 'tides:hold': '0' },
    attempts: { 'tides:guess': 2, 'tides:hold': 1 },
  }),
  make({
    name: 'Cleo',
    responses: { 'tides:guess-2': '1', 'tides:hold': '1' },
    attempts: { 'tides:guess-2': 1, 'tides:hold': 1 },
  }),
  make({
    name: 'Dev',
    schema: 1,
    responses: { 'tides:guess-2': '0', 'tides:hold': '0' },
    attempts: { 'tides:guess-2': 6, 'tides:hold': 1 },
  }),
];

/** The four handed in as tokens and read back, then graded and annotated. */
export async function classRecords() {
  const out = [];
  for (const [i, sub] of submissions().entries()) {
    const { token } = await encodeSubmission(sub);
    const read = await readSubmissionToken(token);
    if (!read.ok) throw new Error(`token ${i} unreadable: ${read.reason}`);
    out.push(
      gradeSubmission(read.submission, tides, {
        kind: 'token',
        label: `report-${i + 1}`,
      })
    );
  }
  return annotate(out);
}
