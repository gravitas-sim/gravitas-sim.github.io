// Lab report: a completed investigation as a PDF (or the accessible HTML twin) a student can hand in, written
// for an instructor who was not there: what was asked, what was answered, which checkable answers matched, how
// many attempts each took. The completion code is a checksum over the responses, not proof of authorship: it
// makes casual tampering visible and gives an instructor something to spot-check.

import { createDocument } from './pdf.js';
import { fnvBase36 } from './hash.js';
import { predictionState } from './lesson/held.js';
import { formatNumber } from './format.js';
import {
  earlierLine,
  earlierRows,
  pairLines,
  predictionRow,
  readingCells,
  readingColumns,
  readingRows,
  runCells,
  runRows,
} from './reportRows.js';
import { registerMessages } from './i18n/index.js';
// Depths, shallowest first (as in investigations/progressSchema.js).
const LEVELS = ['core', 'quantitative', 'advanced'];
const rank = d => Math.max(0, LEVELS.indexOf(d));
const inDepth = (s, d) => rank(s?.depth) <= rank(d);

/** The report's strings, both languages, fetched the first time one is built. */
let text = null;
export const reportMessages = () =>
  (text ??= Promise.all([
    import('./i18n/en.report.js'),
    import('./i18n/es.report.js'),
  ]).then(([en, es]) => {
    registerMessages('en', en.EN_REPORT);
    registerMessages('es', es.ES_REPORT);
  }));
/**
 * Short, stable checksum over the report's contents.
 *
 * FNV-1a over the answer text. Not cryptographic; see the note above.
 * @param {string} text - Canonical serialization of the responses
 * @returns {string} Checksum, grouped for reading aloud
 */
function completionCode(text) {
  const base = fnvBase36(text);
  return `${base.slice(0, 4)}-${base.slice(4)}`;
}

/**
 * Break a token into lines a person can copy without losing their place: groups of four, separated by
 * spaces, because whitespace is the only thing the reader may strip.
 * @param {string} token - The encoded submission
 * @returns {string[]} Lines, each short enough for the page
 */
function tokenLines(token) {
  const groups = String(token).match(/.{1,8}/g) || [];
  const lines = [];
  for (let i = 0; i < groups.length; i += 8) {
    lines.push(groups.slice(i, i + 8).join(' '));
  }
  return lines;
}

const dateText = (iso, locale) => {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/** Strip the inline markup of lesson prose for plain text; sub and sup become _ and ^ (Rp is not R_p). */
const plain = text =>
  String(text ?? '')
    .replace(/<sub>([\s\S]*?)<\/sub>/g, '_$1')
    .replace(/<sup>([\s\S]*?)<\/sup>/g, '^$1')
    .replace(/<\/?(strong|em)>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Build a lab report PDF.
 *
 * @param {Object} opts
 * @param {Object} opts.investigation - The lesson
 * @param {string} opts.name - Student's name
 * @param {Object} opts.responses - Answers, keyed by step id
 * @param {Object} opts.attempts - Attempt counts, keyed by step id
 * @param {Set<string>} opts.visited - Sids of the steps reached, as the engine
 *   keeps them. It held indices before steps had sids, and a Set of sids never
 *   contains a number, so a check by index was silently false for every step.
 * @param {string} opts.startedAt - ISO timestamp
 * @param {Array} opts.links - [{step, title, url}] states used by the lesson
 * @param {Object} [opts.plot] - {points, xLabel, yLabel, slope} to draw
 * @param {Function} opts.stepIdFor - index -> response key
 * @param {?object} [opts.assignment] - The assignment payload, when this is one
 * @param {?object} [opts.binding] - How its steps resolved against the lesson
 * @param {Function} opts.checkAnswer - (step, value, key) -> boolean|null.
 *   The key is passed so the caller can grade under the locale the answer was
 *   written in rather than under whatever is current.
 * @param {Function} opts.decodeEntities - decodeEntities() from
 *   js/lessonMarkup.js. Passed in, like checkAnswer, so this file does not pull
 *   it into the notebook's chunk and cost every lesson a request.
 * @param {Function} opts.t - The translator, passed in like checkAnswer: the
 *   report is written in the language the student worked in
 * @param {string} [opts.locale] - That language, for the dates
 * @param {Array<[string, string]>} [opts.meta] - More rows for the title block:
 *   the application and format versions, the engine fingerprint, the depth
 * @param {(id: string) => ?{hints: number, revealed: boolean, stages: string[]}} [opts.helpFor] -
 *   How much help a step was given (helpTaken() of js/answerFeedback.js),
 *   passed in so this file does not pull the grader into the report's chunk
 * @param {?object} [opts.ev] - js/investigations/evidence.js, passed in by a caller whose lesson has estimates or
 *   evidence, so no other report fetches it
 * @param {?{responses: object}} [opts.earlier] - Answers kept under steps the lesson no longer has
 *   (stepView.js earlierFor()); listed in their own section, never marked against the current key
 * @param {(t: number) => string} [opts.formatTime] - The simulation clock as the page prints it, passed in like
 *   checkAnswer so this file does not reach the units module
 * @param {Function} [opts.createDoc] - The document builder: js/pdf.js
 *   createDocument (the default) or js/htmlReport.js createHtmlDocument, which
 *   has the same interface and makes the accessible HTML report
 * @param {(doc: object) => void} [opts.evidence] - Prints the evidence ledger's
 *   sections (js/notebook/report.js evidenceSections()) after the summary
 * @returns {Uint8Array|string} PDF bytes, or the HTML document as a string
 */
export function buildLabReport({
  investigation,
  name,
  responses,
  attempts,
  visited,
  startedAt,
  links = [],
  plot = null,
  stepIdFor,
  checkAnswer,
  assignment = null,
  binding = null,
  submissionToken = '',
  depth = null,
  decodeEntities,
  t,
  locale = 'en',
  meta = [],
  evidence = null,
  helpFor = () => null,
  createDoc = createDocument,
  ev = null,
  earlier = null,
  formatTime = x => String(x),
}) {
  // At a depth, the steps are those a student reads there, numbered as they
  // see them (DEPTH.md); `stepIdFor` still takes the index in the whole lesson.
  const home = new Map(investigation.steps.map((s, i) => [s, i]));
  const inv = depth
    ? {
        ...investigation,
        steps: investigation.steps.filter(s => inDepth(s, depth)),
      }
    : investigation;
  const stepsDone = t('rp.nOf', {
    n: inv.steps.filter(s => visited.has(s.sid)).length,
    total: inv.steps.length,
  });
  // For what the lesson says. What a student wrote goes through plain() as
  // typed: the completion code is computed over it.
  const lessonPlain = text => plain(decodeEntities(text));
  const doc = createDoc({
    title: `${lessonPlain(inv.title)}: ${name}`,
    footer: `Gravitas - ${lessonPlain(inv.title)}`,
    // The machine-readable copy. See the note beside /Keywords in js/pdf.js
    // for why the instructor page prefers this to the printed block.
    keywords: submissionToken || '',
    tagged: true,
    lang: locale === 'es' ? 'es-ES' : 'en-US',
  });

  // --- Header ----------------------------------------------------------------
  doc
    .heading(lessonPlain(inv.title), { size: 19, spaceBefore: 0 })
    .paragraph(lessonPlain(inv.subtitle), {
      size: 11,
      color: '0.35 0.35 0.42',
      gap: 4,
    })
    .rule({ gap: 8 })
    .row(t('rp.by'), name)
    .row(t('rp.inv'), inv.id)
    .row(t('rp.start'), dateText(startedAt, locale))
    .row(t('rp.made'), dateText(new Date().toISOString(), locale))
    .row(t('rp.steps'), stepsDone);
  if (depth) doc.row(t('rp.depth'), t(`inv.depth.${depth}`));
  for (const [label, value] of meta) doc.row(label, value);

  // --- Which activity this is ------------------------------------------------
  // An assignment is a subset of a lesson, so "12 of 12 steps" on its own is
  // ambiguous between a short activity finished and a long one misreported.
  // The identification says which assignment, which of the lesson's steps were
  // in it, and - when the lesson has moved on since - which of them no longer
  // resolve. An instructor marking a stack of these needs to be able to tell
  // two assignments cut from one lesson apart at a glance.
  if (assignment) {
    doc
      .row(
        t('rp.asg'),
        `${plain(assignment.t || assignment.i)} (${assignment.i})`
      )
      .row(
        t('rp.asgV'),
        t('rp.asgIssued', { v: assignment.v, date: assignment.c })
      )
      .row(t('rp.asgSteps'), assignment.s.join(', '));
    if (binding && (binding.changed || binding.missing)) {
      doc.row(
        t('rp.since'),
        t('rp.sinceV', {
          changed: binding.changed,
          missing: binding.missing,
        })
      );
    }
  }
  doc.rule({ gap: 8 });

  // --- Objectives ------------------------------------------------------------
  if (inv.objectives?.length) {
    doc.heading(t('rp.obj'), { size: 12, spaceBefore: 8 });
    for (const o of inv.objectives) {
      doc.paragraph(`- ${lessonPlain(o)}`, { size: 10, indent: 8, gap: 3 });
    }
  }

  // --- Responses -------------------------------------------------------------
  doc.heading(t('rp.resp'), { size: 14 });

  // The rows of what the student gathered (js/reportRows.js): one model, so the PDF, the web page and a token read
  // back agree. `words` is what turns a row into text.
  const keyOf = sid =>
    stepIdFor(investigation.steps.findIndex(s => s.sid === sid));
  const words = {
    t,
    clean: lessonPlain,
    locale,
    ev,
    formatTime,
    // As the run table in the lesson prints it: three figures, in the page's convention.
    formatNumber: v => formatNumber(v, { locale }),
  };
  const print = lines => {
    for (const [kind, a, b] of lines) {
      if (kind === 'field') doc.field(a, b);
      else if (kind === 'row') doc.row(a, b);
      else doc.paragraph(a, { size: 9.5, indent: 10, gap: 4 });
    }
  };

  // How much help a step was given: a fact beside the answer, never a mark.
  const helpRow = id => {
    const taken = helpFor(id);
    if (taken?.stages.length)
      doc.row(
        t('rp.help'),
        t('rp.helpV', { n: taken.hints }) +
          (taken.revealed ? `; ${t('rp.helpWorked')}` : '')
      );
  };

  let autoTotal = 0;
  let autoRight = 0;
  const canonical = [`${inv.id}|${name}`];

  inv.steps.forEach((step, index) => {
    const id = stepIdFor(home.get(step));
    const reached = visited.has(step.sid);

    // Reading steps ask for nothing, so listing them here leaves a heading with
    // no content under it. That they were worked through is already carried by
    // the completed-steps count.
    if (step.type === 'read') return;

    if (step.type === 'measure' && step.fields) {
      const any = step.fields.some(f =>
        String(responses[`${id}:${f.id}`] ?? '').trim()
      );
      if (!any && !reached) return;
      doc.heading(`${index + 1}. ${lessonPlain(step.title)}`, {
        size: 11,
        spaceBefore: 12,
      });
      for (const f of step.fields) {
        const v = String(responses[`${id}:${f.id}`] ?? '').trim();
        doc.row(
          lessonPlain(f.label) + (f.unit ? ` (${f.unit})` : ''),
          v || '-'
        );
        canonical.push(`${id}:${f.id}=${v}`);
      }
      // How many tries, and the slips named: facts beside the readings, never a mark. A held
      // prediction's steps keep them back until its reveal.
      if (
        !/^(un)?committed$/.test(
          predictionState(inv.steps, step, visited, responses)
        )
      ) {
        const tries = attempts[id] || 0;
        if (tries > 1) doc.row(t('rp.try'), t('rp.tryV', { n: tries }));
        const named = String(responses[`${id}:slip`] ?? '')
          .split(',')
          .flatMap(sid =>
            step.fields
              .flatMap(f => f.misconceptions || [])
              .filter(m => m.id === sid)
              .map(m => lessonPlain(m.say))
          );
        if (named.length) doc.row(t('rp.slip'), named.join(' '));
      }
      return;
    }

    if (step.type === 'explore' && step.checklist) {
      const done = step.checklist.filter(
        (_, i) => responses[`${id}:check:${i}`]
      ).length;
      if (!reached) return;
      doc.heading(`${index + 1}. ${lessonPlain(step.title)}`, {
        size: 11,
        spaceBefore: 12,
      });
      doc.row(
        t('rp.check'),
        t('rp.checkV', { done, total: step.checklist.length })
      );
      canonical.push(`${id}:explore=${done}`);
      return;
    }

    // The same goes for every other step that asks for nothing - an explore
    // step without a checklist, the ellipse, the wedges. What they keep is
    // where a slider was left, which is not an answer.
    if (
      step.type !== 'predict' &&
      !/^(choice|numeric|short)$/.test(step.kind)
    ) {
      return;
    }

    const value = responses[id];
    const answered = value !== undefined && String(value).trim() !== '';
    if (!answered && !reached) return;

    doc.heading(`${index + 1}. ${lessonPlain(step.title)}`, {
      size: 11,
      spaceBefore: 12,
    });

    if (step.type === 'predict') {
      // Predictions are reported, never marked. Their value is that the student committed before seeing the answer;
      // what they then found, and how it compared, is said once the outcome is reached (js/reportRows.js).
      print(
        pairLines(
          predictionRow({
            steps: inv.steps,
            all: investigation.steps,
            step,
            responses,
            visited,
            keyOf,
            ev,
          }),
          words
        )
      );
      canonical.push(`${id}=${value}`);
      return;
    }

    if (step.kind === 'choice') {
      const chosen =
        typeof value === 'number' ? step.options[value] : t('rp.noAns');
      const right = checkAnswer(step, value, id);
      if (right !== null && answered) {
        autoTotal++;
        if (right) autoRight++;
      }
      doc.field(lessonPlain(step.prompt), lessonPlain(chosen));
      // The verdict class, and how many tries it took. Never the key: a report
      // is handed round, and the answer is the instructor's.
      const tries = attempts[id] || 0;
      doc.row(
        t('rp.result'),
        (!answered
          ? t('rp.none')
          : right === null
            ? '-'
            : right
              ? t('rp.right')
              : t('rp.wrong')) + (tries > 1 ? t('rp.tries', { n: tries }) : '')
      );
      helpRow(id);
      canonical.push(`${id}=${value}`);
      return;
    }

    if (step.kind === 'numeric') {
      const right = checkAnswer(step, value, id);
      if (answered) {
        autoTotal++;
        if (right) autoRight++;
      }
      doc.field(
        lessonPlain(step.prompt),
        answered ? `${value}${step.unit ? ` ${step.unit}` : ''}` : ''
      );
      const tries = attempts[id] || 0;
      doc.row(
        t('rp.result'),
        (!answered ? t('rp.none') : right ? t('rp.right') : t('rp.wrong')) +
          (tries > 1 ? t('rp.tries', { n: tries }) : '')
      );
      helpRow(id);
      canonical.push(`${id}=${value}`);
      return;
    }

    if (step.kind === 'short') {
      // A reflection is printed as written and marked by no one.
      doc.field(
        step.reflect
          ? `${t('rp.reflect')} ${lessonPlain(step.prompt)}`
          : lessonPlain(step.prompt),
        plain(value)
      );
      // The marking note is the instructor's, so the report prints it only
      // when the activity asked (`m` on the assignment, js/assignments/
      // assignment.js); the answer key prints it always (F-8).
      if (assignment?.m === 1 && step.rubric && !step.reflect) {
        doc.paragraph(t('rp.rubric', { note: lessonPlain(step.rubric) }), {
          size: 8.5,
          indent: 10,
          color: '0.45 0.45 0.52',
          gap: 6,
        });
      }
      canonical.push(`${id}=${plain(value)}`);
    }
  });

  // --- Where the readings came from -------------------------------------------
  const readings = readingRows(inv.steps, responses, keyOf);
  if (readings.length) {
    doc.heading(t('rp.rdg.head'), { size: 12 });
    doc.paragraph(t('rp.rdg.note'), { size: 9, color: '0.35 0.35 0.42' });
    doc.table({
      columns: readingColumns(t),
      widths: [0.07, 0.2, 0.14, 0.24, 0.13, 0.12, 0.1],
      rows: readings.map(r => readingCells(r, words)),
    });
  }

  // --- Controlled runs ---------------------------------------------------------
  for (const run of inv.steps.flatMap(
    s => runRows(inv.steps, s, responses, keyOf) ?? []
  )) {
    const cells = runCells(run, words);
    doc.heading(cells.caption, { size: 12 });
    doc.table({ columns: cells.columns, rows: cells.rows });
  }

  // --- Answers that belong to an earlier version --------------------------------
  const before = earlierRows(investigation, {
    ...earlier?.responses,
    ...responses,
  });
  if (before.length) {
    doc.heading(t('rp.earlier.head'), { size: 12 });
    doc.paragraph(t('rp.earlier.note'), { size: 9, color: '0.35 0.35 0.42' });
    for (const e of before) {
      const [asked, said] = earlierLine(e, words);
      doc.field(asked, plain(said));
    }
  }

  // --- The student's own plot ------------------------------------------------
  if (plot?.points?.length) {
    doc.heading(t('rp.plot'), { size: 12 });
    doc.paragraph(t('rp.plotNote'), { size: 9, color: '0.35 0.35 0.42' });
    doc.chart({
      points: plot.points,
      xLabel: plot.xLabel,
      yLabel: plot.yLabel,
      slope: plot.slope,
    });
  }

  // --- Summary ---------------------------------------------------------------
  doc.heading(t('rp.sum'), { size: 14 });
  doc.row(t('rp.steps'), stepsDone);
  if (autoTotal) {
    doc.row(
      t('rp.auto'),
      t('rp.autoV', { right: autoRight, total: autoTotal })
    );
  }
  doc.row(t('rp.written'), t('rp.writtenV'));

  const code = completionCode(canonical.join('\n'));
  doc.row(t('rp.code'), code);
  doc.space(4);
  doc.paragraph(t('rp.codeNote'), { size: 8.5, color: '0.45 0.45 0.52' });

  if (evidence) evidence(doc);

  // --- Submission token ------------------------------------------------------
  // Last, on its own page: the one part not written for a human. It says what the answers were, so an
  // instructor can find the question a class got wrong. Printed as well as embedded in /Keywords, because the
  // printed copy survives a photograph or a paste; the reader strips whitespace and nothing else.
  if (submissionToken) {
    doc.pageBreak();
    doc.heading(t('rp.token'), { size: 14, spaceBefore: 0 });
    doc.paragraph(t('rp.tokenNote'), {
      size: 9.5,
      color: '0.35 0.35 0.42',
    });
    doc.space(4);
    for (const line of tokenLines(submissionToken)) {
      // gap 1 so the lines stack as a block rather than as paragraphs, and a
      // size chosen in tokenLines() so none of them re-wraps - a wrapped line
      // would put a break where there is no space, and the reader strips only
      // whitespace.
      doc.paragraph(line, { size: 8.5, gap: 1, token: true });
    }
  }

  // --- Links -----------------------------------------------------------------
  if (links.length) {
    doc.heading(t('rp.links'), { size: 12 });
    doc.paragraph(t('rp.linksNote'), {
      size: 9.5,
      color: '0.35 0.35 0.42',
    });
    for (const l of links) {
      doc.link(t('rp.link', { n: l.step, title: lessonPlain(l.title) }), l.url);
    }
  }

  return doc.build();
}

/**
 * Hand the finished PDF to the browser as a download.
 * @param {Uint8Array} bytes - PDF contents
 * @param {string} filename - Suggested filename
 */
export function downloadPdf(bytes, filename) {
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Revoking immediately can cancel the download in some browsers; a short
  // delay costs nothing and avoids a failure that only shows up on other people's
  // machines.
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
