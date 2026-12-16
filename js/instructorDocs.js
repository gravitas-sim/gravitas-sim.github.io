// =============================================================================
// Instructor documents
// -----------------------------------------------------------------------------
// Turns structured lesson data into printable PDFs. No DOM, no browser: this
// runs in Node at build time, from tools/build-instructor-materials.js.
//
// The split that keeps these documents honest:
//
//   answerKey.js   derives every question, answer and tolerance from the
//                  lessons themselves, and proves each one against the site's
//                  own grading function
//   instructorContent.js  holds only the prose a person has to write
//   this file      lays the two out
//
// Nothing is typed twice, so editing a lesson updates its guide and its key.
//
// Print design: black on white with one accent rule. These are documents a
// department prints thirty copies of, and a dark Gravitas-styled page would be
// a page of toner.
// =============================================================================

import { createDocument } from './pdf.js';
import { answerKeyDocument as renderKey } from './answerKeyDocument.js';
import {
  plainProse,
  plainContent,
  statusBlock,
  depthLabel,
} from './answerKeyDocument.js';
import { answerKeyFor, questionCounts, plainText } from './answerKey.js';
import { plural } from './format.js';
import { instructorContentFor } from './data/instructorContent.js';
import { labelsFor } from './data/instructorLabels.js';
import { guideSource } from './instructorSource.js';

const SITE = 'https://gravitas-sim.online';
const ACCESSIBILITY_URL =
  'https://github.com/gravitas-sim/gravitas-sim.github.io/blob/main/ACCESSIBILITY.md';

/** Numbered section heading, so a guide's sections can be referred to aloud. */
const section = (doc, n, title) =>
  doc.heading(`${n}. ${title}`, { size: 12.5, spaceBefore: 20, keepWith: 46 });

/**
 * The instructor guide for one investigation.
 * @param {Object} inv - Investigation definition, in the document's language
 * @param {Object} [opts]
 * @param {string} [opts.version] - The stamp printed in the footer
 * @param {string} [opts.locale] - 'en' or 'es'
 * @param {Object} [opts.source] - guideSource(inv, locale), by default
 * @param {Object} [opts.facts] - lessonFacts(): textbook, level, mathematics,
 *   prerequisite titles and the investigation's version
 * @param {Object} [opts.status] - How much of the document is in the language
 * @returns {Uint8Array} PDF bytes
 */
export function instructorGuide(
  inv,
  { version = '', locale = 'en', source, facts = {}, status } = {}
) {
  const L = labelsFor(locale);
  const src = source ?? guideSource(inv, locale);
  const c = plainContent(src.content);
  if (!c) throw new Error(`No instructor content for ${inv.id}`);
  const key = answerKeyFor(inv);
  const counts = questionCounts(inv);
  const title = plainText(inv.title);

  const doc = createDocument({
    title: L('guide.docTitle', { title }),
    subject: L('guide.subject', { title }),
    footer: `${L('guide.footer', { title })}${version ? `  |  ${version}` : ''}`,
    lang: locale === 'es' ? 'es' : 'en-US',
  });

  doc.titleBlock({
    kicker: L('guide.kicker'),
    title,
    subtitle: plainText(inv.subtitle),
  });

  const rows = [
    [L('guide.row.time'), plainText(inv.duration)],
    [L('guide.row.level'), plainText(inv.level)],
    [L('guide.row.topic'), c.topic],
    [L('guide.row.difficulty'), c.difficulty],
    [L('guide.row.length'), L.count(inv.steps.length, 'step')],
    [
      L('guide.row.input'),
      `${L.count(counts.graded, 'graded')}, ` +
        `${L.count(counts.predictions, 'prediction')}, ` +
        `${L.count(counts.measurements, 'measurement')}, ` +
        `${L.count(counts.written, 'written')}`,
    ],
    [L('guide.row.placement'), c.placement],
  ];
  if (facts.courseLevel)
    rows.push([
      L('guide.row.courseLevel'),
      L(`fact.courseLevel.${facts.courseLevel}`),
    ]);
  if (facts.textbook)
    rows.push([
      L('guide.row.textbook'),
      facts.textbook.section
        ? L('guide.textbook', facts.textbook)
        : L('guide.textbookChapter', facts.textbook),
    ]);
  if (facts.mathematics)
    rows.push([
      L('guide.row.mathematics'),
      L(`fact.math.${facts.mathematics}`),
    ]);
  if (facts.prerequisites)
    rows.push([
      L('guide.row.prerequisites'),
      facts.prerequisites.length
        ? facts.prerequisites.join('; ')
        : L('guide.none'),
    ]);
  if (facts.depths?.length > 1)
    rows.push([
      L('guide.row.depths'),
      L('guide.depthsValue', {
        depths: facts.depths.map(d => depthLabel(L, d)).join(', '),
      }),
    ]);
  if (facts.version) rows.push([L('guide.row.version'), facts.version]);
  doc.table({ columns: ['', ''], widths: [1, 2], rows, size: 9 });

  section(doc, 1, L('guide.s.overview'));
  doc.paragraph(c.overview);

  section(doc, 2, L('guide.s.objectives'));
  doc.paragraph(L('guide.objectivesIntro'), { gap: 6 });
  doc.bullets(key.objectives);

  section(doc, 3, L('guide.s.prior'));
  doc.bullets(c.priorKnowledge);

  section(doc, 4, L('guide.s.concepts'));
  for (const k of c.keyConcepts) {
    doc.heading(k.heading, { size: 10.5, spaceBefore: 8, keepWith: 34 });
    doc.paragraph(k.body, { size: 9.5 });
  }

  section(doc, 5, L('guide.s.flow'));
  doc.table({
    columns: [L('guide.flow.steps'), L('guide.flow.what')],
    widths: [1, 5.4],
    // Printed from the sids the block names, so the numbers follow the lesson.
    rows: src.flow.map(f => [f.steps, plainProse(f.text)]),
  });

  // Generated from the lesson rather than written per lesson, because it is a
  // fact about the step data and a hand-written copy would go stale the first
  // time a prediction moved. Instructors need it: a student who picks an
  // option and is told nothing has not hit a bug.
  const held = inv.steps
    .map((s, i) => ({ s, n: i + 1 }))
    .filter(({ s }) => s.reveal);
  if (held.length) {
    doc.paragraph(L('guide.held.note'), {
      size: 9.5,
      gap: 6,
      color: '0.35 0.35 0.42',
    });
    doc.table({
      columns: [L('guide.held.prediction'), L('guide.held.markedAt')],
      widths: [1, 1],
      rows: held.map(({ s, n }) => {
        const at = inv.steps.findIndex(x => x.sid === s.reveal);
        return [
          L('guide.held.step', { n, title: plainText(s.title) }),
          at < 0
            ? '—'
            : L('guide.held.step', {
                n: at + 1,
                title: plainText(inv.steps[at].title),
              }),
        ];
      }),
      size: 9,
    });
  }

  section(doc, 6, L('guide.s.features'));
  doc.table({
    columns: [L('guide.features.feature'), L('guide.features.notes')],
    widths: [1.5, 4.2],
    rows: c.features.map(f => [f.name, f.text]),
  });

  section(doc, 7, L('guide.s.misconceptions'));
  doc.table({
    columns: [L('guide.misc.think'), L('guide.misc.address')],
    widths: [1.8, 3.4],
    rows: c.misconceptions.map(m => [m.claim, m.response]),
  });

  section(doc, 8, L('guide.s.scoring'));
  doc.paragraph(L('guide.scoring.intro'), {
    size: 9.5,
    gap: 6,
    color: '0.35 0.35 0.42',
  });
  doc.table({
    columns: [
      L('guide.scoring.kind'),
      L('guide.scoring.count'),
      L('guide.scoring.who'),
    ],
    widths: [1.3, 0.7, 3.6],
    rows: scoringRows(key, L),
    size: 9,
  });

  section(doc, 9, L('guide.s.accessibility'));
  const tools = inv.steps.filter(s => s.tool).length;
  doc.bullets(
    [
      tools
        ? L('guide.access.instruments', { n: tools })
        : L('guide.access.noInstruments'),
      L('guide.access.simulation'),
      L('guide.access.report'),
    ],
    { size: 9.5 }
  );
  doc.paragraph(L('guide.access.statement'), { size: 9.5, gap: 3 });
  doc.link(L('guide.access.link'), ACCESSIBILITY_URL);

  section(doc, 10, L('guide.s.notes'));
  doc.bullets(c.teachingNotes);

  section(doc, 11, L('guide.s.discussion'));
  doc.paragraph(L('guide.discussion.hint'), {
    size: 9.5,
    gap: 6,
    color: '0.35 0.35 0.42',
  });
  doc.bullets(c.discussion);

  section(doc, 12, L('guide.s.extensions'));
  doc.paragraph(L('guide.extensions.hint'), {
    size: 9.5,
    gap: 6,
    color: '0.35 0.35 0.42',
  });
  doc.bullets(c.extensions);

  section(doc, 13, L('guide.s.model'));
  doc.paragraph(c.modelNotes);
  doc.link(L('guide.modelLink'), `${SITE}/model/`);

  doc.space(14);
  doc.rule({ gap: 6, shade: 0.85 });
  doc.paragraph(L('guide.closing'), { size: 8.5, color: '0.4 0.4 0.46' });
  statusBlock(doc, L, 'guide', status);

  return doc.build();
}

/** The rows of "what is scored automatically", counted from the key. */
function scoringRows(key, L) {
  const n = pick => key.entries.filter(pick).length;
  const choice = n(e => e.category === 'graded' && e.options);
  const numeric = n(
    e => e.category === 'graded' && e.answerValue !== undefined
  );
  const prediction = n(e => e.category === 'prediction');
  const measurement = n(e => e.category === 'measurement');
  const written = n(e => e.category === 'written' && !e.reflect);
  const reflect = n(e => e.reflect);
  return [
    [L('guide.scoring.choice'), String(choice), L('guide.scoring.site')],
    [L('guide.scoring.numeric'), String(numeric), L('guide.scoring.site')],
    [
      L('guide.scoring.prediction'),
      String(prediction),
      L('guide.scoring.recorded'),
    ],
    [
      L('guide.scoring.measurement'),
      String(measurement),
      L('guide.scoring.checked'),
    ],
    [L('guide.scoring.written'), String(written), L('guide.scoring.person')],
    [
      L('guide.scoring.reflect'),
      String(reflect),
      L('guide.scoring.reflection'),
    ],
  ].filter(r => r[1] !== '0');
}

/**
 * The adopter's guide: one document covering the whole library.
 * @param {Array} investigations - Every implemented investigation
 * @param {Object} [opts] - {version}
 * @returns {Uint8Array} PDF bytes
 */
export function adoptersGuide(investigations, { version = '' } = {}) {
  const doc = createDocument({
    title: 'Teaching with Gravitas: Instructor Adopter’s Guide',
    subject:
      'How to adopt Gravitas in an introductory astronomy course: what it is, who it is for, how to assign it, and what is graded automatically.',
    footer: `Gravitas Adopter's Guide${version ? `  |  ${version}` : ''}`,
  });

  doc.titleBlock({
    kicker: 'Gravitas | Instructor Adopter\u2019s Guide',
    title: 'Teaching with Gravitas',
    subtitle:
      'What Gravitas is, how the investigations work, and how to assign them in an introductory astronomy course.',
  });

  doc.heading('What Gravitas is', { size: 12.5, keepWith: 46 });
  doc.paragraph(
    'Gravitas is a browser-based gravitational sandbox with a library of guided investigations ' +
      'built on top of it. Students place and watch objects, run scenarios drawn from real systems, ' +
      'and measure what they see. It runs entirely in a web browser with nothing to install and no ' +
      'account to create.'
  );
  doc.paragraph(
    'An investigation is a guided investigation that runs in a panel beside the live simulation. Students ' +
      'read a short screen, commit to a prediction, run an experiment, measure something, and answer ' +
      'a question that is checked immediately. At the end they can download a lab report containing ' +
      'their own answers, which is what an instructor collects.'
  );

  doc.heading('Who it is for', { size: 12.5, keepWith: 46 });
  doc.paragraph(
    'Undergraduate introductory astronomy, and particularly general-education courses for ' +
      'non-science majors. No calculus is required anywhere in the library, and the two most recent ' +
      'investigations are written specifically for students who are uncomfortable with algebra. ' +
      'The material also works for advanced high school astronomy and for physics students as a ' +
      'qualitative complement to a quantitative course.'
  );

  doc.heading('The investigation library', { size: 12.5, keepWith: 60 });
  doc.table({
    columns: ['Investigation', 'Topic', 'Time', 'Steps'],
    widths: [2.6, 1.9, 1.1, 0.7],
    rows: investigations.map(inv => [
      plainText(inv.title),
      plainProse(instructorContentFor(inv.id)?.topic),
      plainText(inv.duration),
      String(inv.steps.length),
    ]),
  });
  doc.paragraph(
    'A fuller version of this table, with prerequisites and objectives, is in the Curriculum Map.',
    { size: 9, color: '0.4 0.4 0.46' }
  );

  doc.heading('How to use it in a course', { size: 12.5, keepWith: 46 });
  doc.table({
    columns: ['Mode', 'How it works'],
    widths: [1.4, 4.4],
    rows: [
      [
        'Homework',
        'Assign one investigation before the matching lecture. Students submit the generated lab report.',
      ],
      [
        'Computer lab',
        'One investigation fills a typical lab period. The longer ones split cleanly in two.',
      ],
      [
        'In-class activity',
        'Project the simulation and work through the prediction steps as a class, then let students finish individually.',
      ],
      [
        'Small groups',
        'Two or three students per machine works well: the prediction steps generate real argument.',
      ],
      [
        'Lecture demonstration',
        'Any scenario can be opened directly and driven from the front without starting an investigation.',
      ],
      [
        'Pre-lab',
        'Assign the first half as preparation for a hands-on or observational lab.',
      ],
    ],
  });

  doc.heading('Assigning and collecting work', { size: 12.5, keepWith: 46 });
  doc.paragraph(
    'Progress is saved in the student’s own browser, so an investigation can be started, left, and ' +
      'resumed. When a student finishes, they enter their name and download a PDF lab report listing ' +
      'every question, their answer, and whether the automatically checked ones matched. The report ' +
      'also carries links that reopen the exact simulation state each step used, and a submission ' +
      'token, which the finish dialog also offers to copy or save for a learning management system ' +
      'that takes text rather than a file.'
  );
  doc.paragraph(
    'To read the class’s work back, drop the reports, progress files or pasted tokens on the ' +
      'submission review page. It needs no passphrase and returns one table of how often each question ' +
      'was answered wrongly, hardest first, which can be downloaded as a spreadsheet. It keeps nothing ' +
      'and sends nothing: close the tab and it is gone.'
  );
  doc.link('Submission review', `${SITE}/instructors/submissions/`);
  doc.bullets([
    'Progress lives in the browser. A student who switches machines can download a progress file on one and restore it on the other; without one they start again. Say so when assigning.',
    'The report is the deliverable. The review page reads it but is not a gradebook: there is no roster and no account system, and it checks answers, not identity.',
    'Multiple-choice and numeric answers are checked automatically. Written answers, predictions and measurements are not, and are where an instructor’s attention is best spent.',
    'A useful assignment pattern: "complete the investigation and submit the report, then answer these two discussion questions in a paragraph each."',
  ]);

  doc.heading('What is assessed automatically', { size: 12.5, keepWith: 46 });
  doc.table({
    columns: ['Screen type', 'Checked by the site?', 'Notes'],
    widths: [1.3, 1.3, 3.2],
    rows: [
      [
        'Multiple choice',
        'Yes',
        'Marked immediately, with an explanation shown once answered. A student can change the answer, and the report says how many tries it took.',
      ],
      [
        'Numeric',
        'Yes',
        'Marked against a stated tolerance. A unit typed with the answer is read: an equivalent one is converted, and one of the wrong kind is reported rather than marked wrong.',
      ],
      [
        'Prediction',
        'Recorded only',
        'Never marked wrong. The point is the commitment before experimenting.',
      ],
      [
        'Measurement',
        'Sanity-checked',
        'Values are checked for consistency and the student is told what does not hang together, but there is no single right number.',
      ],
      [
        'Written answer',
        'No',
        'Collected in the report for the instructor to read. Rubrics are in each answer key.',
      ],
      ['Explore / read', 'No', 'Checklists are for the student’s own use.'],
    ],
  });

  doc.heading('Technical requirements', { size: 12.5, keepWith: 46 });
  doc.bullets([
    'A current version of Chrome, Firefox, Safari or Edge. No plugins, no installation, no account.',
    'An internet connection to load the site. Once loaded, an investigation runs locally.',
    'A laptop or desktop is strongly recommended. The investigations work on a tablet and are usable on a phone, but the instrument panels share the screen with the investigation text on small displays.',
    'A screen of at least 1000 pixels wide gives the intended side-by-side layout of investigation and instrument.',
    'Sound is optional and off by default.',
    'Downloading the lab report requires the browser to be allowed to save files.',
  ]);

  doc.heading('Accessibility', { size: 12.5, keepWith: 46 });
  doc.bullets([
    'Keyboard shortcuts cover the main controls; a full list is available from the Shortcuts button and with the ? key.',
    'Four visual themes, including a light theme for bright rooms and projectors, and a red-chrome theme that preserves night vision in an observatory.',
    'A physical/simulation units toggle, so quantities can be read in AU, solar masses, km/s and years.',
    'Simulation speed is adjustable, and the timeline can be paused and scrubbed backward, which matters for students who need longer to read a changing value.',
    'The generated lab report is real text, not an image, so it can be read by a screen reader.',
    'The simulation is a canvas animation. Students who are sensitive to motion can pause it at any point without losing progress.',
  ]);

  doc.heading('What the model does and does not do', {
    size: 12.5,
    keepWith: 46,
  });
  doc.paragraph(
    'Gravitas simulates Newtonian gravity between point masses in two dimensions, integrated ' +
      'numerically. Collisions merge objects. A number of features are analytic models evaluated for ' +
      'display rather than dynamical simulations, and a few are illustrative visuals. All of this is ' +
      'documented publicly and in detail, with a per-investigation note about which parts each investigation ' +
      'relies on.'
  );
  doc.link('How Gravitas Models the Universe', `${SITE}/model/`);

  doc.heading('Project links', { size: 12.5, keepWith: 40 });
  doc.link('Gravitas', SITE);
  doc.link('Instructor resources', `${SITE}/instructors/`);
  doc.link(
    'Source code and issue tracker',
    'https://github.com/gravitas-sim/gravitas-sim.github.io'
  );

  return doc.build();
}

/**
 * The curriculum map: every investigation, side by side.
 * @param {Array} investigations - Every implemented investigation
 * @param {Object} [opts] - {version}
 * @returns {Uint8Array} PDF bytes
 */
export function curriculumMap(investigations, { version = '' } = {}) {
  const doc = createDocument({
    title: 'Gravitas Investigation Curriculum Map',
    subject:
      'Every Gravitas investigation side by side: topic, timing, difficulty, prerequisites and objectives.',
    footer: `Gravitas Curriculum Map${version ? `  |  ${version}` : ''}`,
  });

  doc.titleBlock({
    kicker: 'Gravitas | Curriculum Map',
    title: 'Investigation Curriculum Map',
    subtitle:
      'Every implemented investigation, with the topic it covers, where it fits in a course, and what students should already know.',
  });

  doc.table({
    columns: ['Investigation', 'Topic', 'Time', 'Steps', 'Difficulty'],
    widths: [2.4, 1.7, 0.95, 0.6, 1.5],
    rows: investigations.map(inv => {
      const c = plainContent(instructorContentFor(inv.id));
      return [
        plainText(inv.title),
        c.topic,
        plainText(inv.duration),
        String(inv.steps.length),
        c.difficulty,
      ];
    }),
    size: 8.5,
  });

  for (const inv of investigations) {
    const c = plainContent(instructorContentFor(inv.id));
    const key = answerKeyFor(inv);
    doc.heading(plainText(inv.title), {
      size: 12,
      spaceBefore: 20,
      keepWith: 90,
    });
    doc.paragraph(plainText(inv.subtitle), {
      size: 9.5,
      gap: 8,
      color: '0.35 0.35 0.42',
    });
    doc.row('Topic', c.topic);
    doc.row('Time', plainText(inv.duration));
    doc.row('Length', plural(inv.steps.length, 'step'));
    doc.row('Difficulty', c.difficulty);
    doc.space(6);
    doc.paragraph('Recommended course point', {
      size: 9,
      gap: 3,
      color: '0.35 0.35 0.42',
    });
    doc.paragraph(c.placement, { size: 9.5 });
    doc.paragraph('Prerequisite concepts', {
      size: 9,
      gap: 3,
      color: '0.35 0.35 0.42',
    });
    doc.bullets(c.priorKnowledge, { size: 9.5, gap: 1 });
    doc.paragraph('Learning objectives', {
      size: 9,
      gap: 3,
      color: '0.35 0.35 0.42',
    });
    doc.bullets(key.objectives, { size: 9.5, gap: 1 });
  }

  return doc.build();
}

/**
 * The answer key for one investigation, or for one cut of it
 * (js/answerKeyDocument.js), with the shipped instructor prose by default.
 *
 * @param {Object} inv - Investigation definition, every depth laid in
 * @param {Object} [opts] - As js/answerKeyDocument.js takes them
 * @returns {Uint8Array} PDF bytes
 */
export const answerKeyDocument = (inv, opts = {}) =>
  renderKey(inv, {
    ...opts,
    source: opts.source ?? guideSource(inv, opts.locale ?? 'en'),
  });

// =============================================================================
// The instructor's change guide
// -----------------------------------------------------------------------------
// What changed in each investigation since 3.0, and what to do about an
// assignment made before the change. Rendered from docs/revision-record.json
// (tools/build-revision-record.mjs) and nothing else: every sentence is written
// from a field of that record, so a new revision regenerates its row and
// nothing is typed per investigation. The words follow the instructor
// documents' rule: say what the student does now; no claim about learning,
// engagement or measured time; a time band is an estimate. English only, like
// the other general instructor documents.
// =============================================================================

const CHANGE_ESTIMATE = 'estimate, not timed with a class';

const CHANGE_KIND = {
  measure: 'a measurement',
  prediction: 'a prediction',
  question: 'a question',
  read: 'reading',
  choose: 'a choice',
  answer: 'a reading to enter',
  do: 'a task in the scene',
  explain: 'a written explanation',
};

const kindWords = kind => CHANGE_KIND[kind] ?? 'a step';

/** A time band as the record holds it: a string, or minutes by path. */
export function changeBandText(band) {
  if (band == null) return 'not recorded';
  if (typeof band === 'string') return band;
  const parts = [];
  if (band.intro != null) parts.push(`${band.intro} min introductory`);
  if (band.advanced != null) parts.push(`${band.advanced} min advanced`);
  return parts.length ? parts.join(', ') : 'not recorded';
}

const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** Whether a row records any change at all since the baseline. */
export function rowChanged(row) {
  return Boolean(
    row.revised.length ||
    row.retired.length ||
    row.added.length ||
    row.removed.length ||
    row.reworded.length ||
    row.setupChanged.length ||
    row.movedInto?.length ||
    row.status === 'new' ||
    !sameJson(row.time.before, row.time.after) ||
    !sameJson(row.depths.before, row.depths.after)
  );
}

/** The investigations an instructor should check an assignment against. */
export const rowNeedsCheck = row =>
  row.revised.length + row.retired.length + row.removed.length > 0;

/** The lines that tell an instructor what to do, by what the row records. */
export function changeDoLines(row) {
  const out = [];
  if (row.revised.length)
    out.push(
      'An assignment, course pin or submission made before a revised step still names the earlier step. ' +
        'The answer stays readable and shows as answered in an earlier version; it is not marked again against the new step. ' +
        'The assignment tells you in words that the step was revised and offers the new step.'
    );
  if (row.removed.length)
    out.push(
      'A removed step has no record of a successor. An assignment that named it drops the step; ' +
        'a saved answer to it stays readable as answered in an earlier version.'
    );
  if (row.retired.length)
    out.push(
      'A step with no successor is no longer asked. An assignment that named it drops the step; ' +
        'a saved answer to it stays readable as answered in an earlier version.'
    );
  if (row.movedInto?.length)
    out.push(
      `A link, course item or assignment that names ${row.movedInto.length === 1 ? 'the investigation' : 'an investigation'} listed above opens this one; ` +
        'answers saved under its steps show as answered in an earlier version.'
    );
  return out;
}

/** The lines that say what changed in one row, as plain sentences. */
export function changeLines(row, titleOf = id => id) {
  const out = [];
  if (row.status === 'new') out.push('New since 3.0.');
  if (!rowChanged(row)) return ['No change since 3.0.'];
  const timeSame = sameJson(row.time.before, row.time.after);
  out.push(
    timeSame
      ? `Time band: ${changeBandText(row.time.after)} (${CHANGE_ESTIMATE}); unchanged.`
      : `Time band: ${changeBandText(row.time.before)} before, ${changeBandText(row.time.after)} now (${CHANGE_ESTIMATE}).`
  );
  if (!sameJson(row.depths.before, row.depths.after))
    out.push(
      `Depths: ${(row.depths.before ?? []).join(', ') || 'not recorded'} before, ${(row.depths.after ?? []).join(', ') || 'not recorded'} now.`
    );
  for (const r of row.revised)
    out.push(
      `Revised step ${r.from} is now step ${r.to} (version ${r.release}). Before: ${r.was} Now the student does: ${r.nowTitle}, ${kindWords(r.nowKind)}.`
    );
  for (const r of row.retired)
    out.push(
      `Retired step ${r.from}, no successor (version ${r.release}). It asked: ${r.was}`
    );
  for (const a of row.added)
    out.push(`Added step ${a.id}: ${a.title}, ${kindWords(a.kind)}.`);
  for (const r of row.removed)
    out.push(
      `Removed step ${r.id}, with no record of its successor or its task.`
    );
  if (row.reworded.length)
    out.push(
      `Reworded in place, same task and same answer: ${row.reworded.join(', ')}.`
    );
  for (const s of row.setupChanged)
    out.push(
      `Instrument or scene setup changed at step ${s.id}. The student now does: ${s.title}, ${kindWords(s.kind)}.`
    );
  for (const old of row.movedInto ?? [])
    out.push(
      `Absorbed the investigation ${titleOf(old)} (${old}); its old link opens this one.`
    );
  return out;
}

/**
 * The change guide.
 * @param {Object} record - docs/revision-record.json, parsed
 * @param {Object} [opts] - {version}
 * @returns {Uint8Array} PDF bytes
 */
export function changeGuide(record, { version = '' } = {}) {
  const doc = createDocument({
    title: 'What Changed in Each Investigation Since 3.0',
    subject:
      'For each investigation, the steps revised, retired, added or removed, the time band and depth before and after, and what to do about an assignment made before.',
    footer: `Gravitas Change Guide${version ? `  |  ${version}` : ''}`,
  });
  const titleOf = id => {
    const row = record.rows.find(r => r.id === id);
    if (row) return row.title;
    const gone = record.retiredInvestigations.find(r => r.id === id);
    return gone?.title || id;
  };
  const investigations = record.rows.filter(r => r.kind === 'investigation');
  const guides = record.rows.filter(r => r.kind === 'guide');
  const check = record.rows.filter(rowNeedsCheck);
  const lineCount = check.reduce(
    (n, r) => n + r.revised.length + r.retired.length + r.removed.length,
    0
  );

  doc.titleBlock({
    kicker: 'Gravitas | Instructor Change Guide',
    title: 'What Changed in Each Investigation Since 3.0',
    subtitle:
      'For each investigation: the steps revised, retired, added or removed, the time band and depths before and after, and what to do about an assignment made before the change.',
  });

  doc.heading('How to read this guide', { size: 12.5, keepWith: 40 });
  doc.paragraph(
    `${plural(record.rows.length, 'investigation')} are listed, in the order of the Library's sequences, followed by the guided investigations of the labs and the Observatory. ` +
      `${plural(record.rows.filter(rowChanged).length, 'row')} record a change; the rest say so. ` +
      'Every row is written from the record of revisions, so a new revision changes its row and nothing else.'
  );
  doc.paragraph(
    'A step is named by its step id, the same id the answer key and the instructor notes print, so you can find its key. ' +
      'A step revised in place keeps its id and its task: only the wording moved, and nothing about an assignment needs checking. ' +
      'A step revised in task, evidence or expected answer has a new id, and the earlier id is listed as retired with its successor.'
  );
  doc.paragraph(
    `Every time band is an estimate, not timed with a class. This guide makes no claim about what students learn. ` +
      'Where the record does not hold a fact, the row says not recorded.'
  );

  doc.heading('Assignments to check', {
    size: 12.5,
    spaceBefore: 16,
    keepWith: 60,
  });
  doc.paragraph(
    `${plural(check.length, 'investigation')} have a revised or retired step, ${plural(lineCount, 'line')} in all. ` +
      'If you made an assignment, course pin or submission token for one of these before the change, check it against the line. ' +
      'Saved answers are never lost: an answer to an earlier step stays readable and shows as answered in an earlier version.'
  );
  doc.table({
    columns: ['Investigation', 'Earlier step', 'Now', 'Version'],
    widths: [2.4, 1.8, 1.8, 0.7],
    rows: check.flatMap(r => [
      ...r.revised.map(s => [r.title, s.from, s.to, s.release]),
      ...r.retired.map(s => [
        r.title,
        s.from,
        'no successor; no longer asked',
        s.release,
      ]),
      ...r.removed.map(s => [
        r.title,
        s.id,
        'removed; no successor recorded',
        'not recorded',
      ]),
    ]),
    size: 8,
  });

  const sequenceTitle = id =>
    record.sequences.find(q => q.id === id)?.title ??
    id ??
    'Other investigations';
  const ofSequence = id =>
    investigations.filter(r => (r.sequence ?? null) === id);
  const sequences = [];
  for (const r of investigations)
    if (!sequences.includes(r.sequence)) sequences.push(r.sequence);

  const rowBlock = r => {
    doc.heading(r.title, { size: 11, spaceBefore: 14, keepWith: 60 });
    if (r.suite) doc.paragraph(`In ${r.suite}.`, { size: 9, gap: 4 });
    if (r.activities?.length)
      doc.paragraph(
        `Classroom activities that use it: ${r.activities.join(', ')}.`,
        { size: 9, gap: 4 }
      );
    doc.bullets(changeLines(r, titleOf), { size: 9.5, gap: 2 });
    const todo = changeDoLines(r);
    if (todo.length) {
      doc.paragraph('What to do about an earlier assignment', {
        size: 9,
        gap: 3,
        color: '0.35 0.35 0.42',
      });
      doc.bullets(todo, { size: 9.5, gap: 2 });
    }
  };

  doc.heading('Investigations, by Library sequence', {
    size: 12.5,
    spaceBefore: 20,
    keepWith: 60,
  });
  for (const seq of sequences) {
    const rows = ofSequence(seq);
    if (!rows.length) continue;
    doc.heading(sequenceTitle(seq), {
      size: 11.5,
      spaceBefore: 18,
      keepWith: 60,
    });
    for (const r of rows) rowBlock(r);
  }

  doc.heading('Guided investigations in the labs and the Observatory', {
    size: 12.5,
    spaceBefore: 22,
    keepWith: 60,
  });
  for (const r of guides) rowBlock(r);

  doc.heading('Investigations that moved into another', {
    size: 12.5,
    spaceBefore: 22,
    keepWith: 60,
  });
  doc.paragraph(
    'The old link and a course item that names it open the investigation it moved into. ' +
      'Answers saved under the old investigation show as answered in an earlier version.'
  );
  doc.table({
    columns: ['Earlier investigation', 'Now', 'Version'],
    widths: [2.8, 2.8, 0.9],
    rows: record.retiredInvestigations.map(r => [
      r.title || r.id,
      titleOf(r.to),
      r.release,
    ]),
    size: 8.5,
  });

  doc.heading('Sequences that were renamed', {
    size: 12.5,
    spaceBefore: 22,
    keepWith: 60,
  });
  doc.paragraph(
    'A student whose browser holds the old sequence name keeps the offer of a next investigation under the new one.'
  );
  doc.table({
    columns: ['Earlier sequence', 'Now'],
    widths: [3.2, 3.2],
    rows: record.sequenceRenames.map(r => [r.from, sequenceTitle(r.to)]),
    size: 8.5,
  });

  return doc.build();
}
