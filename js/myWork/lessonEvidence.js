// =============================================================================
// A student's lesson readings and earlier-version answers, as rows in My work
// -----------------------------------------------------------------------------
// (MY_WORK.md, "Readings and earlier answers"). No new record and no new store:
// the rows are read from the progress records the lessons already keep, by the
// same functions the lab report reads them with (js/reportRows.js), so the page
// and the report cannot disagree about what a reading or an earlier answer is.
//
// Two row kinds, each with a provenance:
//   reading  {kind: 'reading', origin: 'lesson', ...}   from a measure step's field
//   earlier  {kind: 'earlier', origin: 'lesson', ...}   under a step id the
//            lesson has since retired (Prompt 306): shown, never compared with
//            the new key, never counted with the live answers.
// A lesson reading says "From a lesson". It is never "marked" or "composed":
// those words belong to the evidence notebook's entries, which only the
// student's own mark changes.
//
// Pure up to `load`, the one lazy read of a lesson (its steps and `retired`
// map). The page imports this module only when a progress record holds a
// reading or an answer to a step the lesson no longer has.
// =============================================================================

import { earlierRows, readingRows } from '../reportRows.js';

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const plain = s => String(s ?? '').replace(/<[^>]*>/g, '');

/** The keys of a record's responses that say how a reading was taken: `<lesson>:<step>:<field>:src`. */
const hasSource = (responses, id) =>
  Object.keys(responses ?? {}).some(
    k => k.startsWith(`${id}:`) && k.endsWith(':src')
  );

/**
 * Whether a record could yield a row, without loading the lesson: it holds a
 * reading with its source, or an answer under a step id (which the lesson may
 * or may not still have; that is decided once the lesson is read).
 * @param {object} record - A progress record
 * @param {string} id - The lesson's id
 * @returns {boolean}
 */
export const mayHaveRows = (record, id) =>
  isObj(record?.responses) &&
  (hasSource(record.responses, id) ||
    Object.keys(record.responses).some(k => k.startsWith(`${id}:`)));

/**
 * The rows of one progress record.
 * @param {object} p
 * @param {object} p.lesson - The lesson ({id, steps, retired})
 * @param {object} p.record - Its progress record ({responses})
 * @returns {{readings: object[], earlier: object[], answers: number}}
 */
export function rowsOf({ lesson, record }) {
  const responses = isObj(record?.responses) ? record.responses : {};
  const keyOf = sid => `${lesson.id}:${sid}`;
  const readings = readingRows(lesson.steps ?? [], responses, keyOf).map(r => ({
    ...r,
    origin: 'lesson',
    label: plain(r.label),
    title: plain(r.title),
  }));
  const earlier = earlierRows(lesson, responses).map(r => ({
    ...r,
    origin: 'lesson',
    was: typeof r.was === 'string' ? plain(r.was) : r.was,
  }));
  // Answers to steps the lesson still has: a step is answered when its own key holds something.
  const answers = (lesson.steps ?? []).filter(
    st => String(responses[keyOf(st.sid)] ?? '').trim() !== ''
  ).length;
  return { readings, earlier, answers };
}

/**
 * The summary counts, with readings and the two kinds of answer kept apart.
 * `answers` are answers to steps the lesson still has; `earlier` are those it
 * has retired; neither is added to the other.
 * @param {Array<{readings: object[], earlier: object[], answers: number}>} groups
 * @returns {{readings: number, answers: number, earlier: number}}
 */
export function summarize(groups) {
  let readings = 0;
  let answers = 0;
  let earlier = 0;
  for (const g of groups) {
    readings += g.readings.length;
    earlier += g.earlier.length;
    answers += g.answers;
  }
  return { readings, answers, earlier };
}

/**
 * Read each lesson once and make its rows.
 * @param {object} p
 * @param {Array<object>} p.items - Lessons and assignments of the My work model
 *   ({key, id, lessonId, title, href, answered}) with their `record`
 * @param {(id: string) => Promise<object>} p.load - Reads a lesson
 * @returns {Promise<Array<object>>} One group per lesson that could be read
 */
export async function groupsOf({ items, load }) {
  const out = [];
  for (const it of items) {
    if (!mayHaveRows(it.record, it.lessonId)) continue;
    let lesson;
    try {
      lesson = await load(it.lessonId);
    } catch {
      continue;
    }
    if (!lesson) continue;
    // Every lesson read is kept, so the summary counts all current answers; the page
    // draws only the groups that have a reading or an earlier answer.
    out.push({ ...it, ...rowsOf({ lesson, record: it.record }) });
  }
  return out;
}

// --- Drawing -------------------------------------------------------------------

const esc = s =>
  String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/**
 * Draw the section. `page` is what myWorkPage.js hands over: {L, pick, num,
 * state} (the language helpers and its state). The delete button is the page's
 * own (`data-act="delete"`), so its dialog, with the backup first, is the only
 * way a record is removed.
 * @param {object} page
 */
let latest = 0;
export async function show(page) {
  const mine = ++latest;
  const { L, pick, num, state: s } = page;
  const box = document.getElementById('mwReadings');
  if (!box) return;
  const items = [
    ...s.model.lessons
      .filter(x => x.kind === 'lesson')
      .map(x => ({ ...x, lessonId: x.id })),
    ...s.model.assignments.map(x => ({
      ...x,
      lessonId: s.records.find(r => r.id === x.key)?.value?.lesson,
    })),
  ]
    .map(x => ({
      ...x,
      record: s.records.find(r => r.id === x.key)?.value,
    }))
    .filter(x => x.lessonId);
  let groups = [];
  try {
    const { loadInvestigation, setLoaderLocale } =
      await import('../data/investigations/loaders.js');
    // The lesson's own words (step titles, field labels) come in the page's language.
    setLoaderLocale(L('en', 'es'));
    groups = await groupsOf({ items, load: loadInvestigation });
  } catch {
    groups = [];
  }
  // A later call (a language change, a refresh) has started: this one's answer is out of date.
  if (mine !== latest) return;
  const sum = summarize(groups);
  groups = groups.filter(g => g.readings.length || g.earlier.length);
  if (!groups.length) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  // 1 reading, 2 readings; 1 lectura, 2 lecturas.
  const nReadings = n =>
    L(
      `${num(n)} ${n === 1 ? 'reading' : 'readings'}`,
      `${num(n)} ${n === 1 ? 'lectura' : 'lecturas'}`
    );
  box.querySelector('.mw-summary').textContent = L(
    `From lessons: ${nReadings(sum.readings)}. Answers to the current steps: ${num(sum.answers)}. Answered in an earlier version: ${num(sum.earlier)} (counted apart, and never compared with the current key).`,
    `De lecciones: ${nReadings(sum.readings)}. Respuestas a los pasos actuales: ${num(sum.answers)}. Respondidas en una versión anterior: ${num(sum.earlier)} (se cuentan aparte y nunca se comparan con la clave actual).`
  );
  const how = r =>
    r.how === 'typed'
      ? L('Typed by you', 'Escrita por ti')
      : r.how === 'span'
        ? L(
            `Interval of ${r.span.n} points, ${r.span.a} to ${r.span.b}`,
            `Intervalo de ${r.span.n} puntos, de ${r.span.a} a ${r.span.b}`
          )
        : r.from
          ? L(`Taken from ${r.from}`, `Tomada de ${r.from}`)
          : L('Taken from an instrument', 'Tomada de un instrumento');
  const group = g => {
    const title = pick(g.title);
    // A semantic list, not a table: seven columns do not fit a phone, and each reading reads as one sentence of facts.
    const table = g.readings.length
      ? `<h4>${esc(L(`Readings from ${title}`, `Lecturas de ${title}`))}</h4><ul class="mw-readings">${g.readings
          .map(
            r =>
              `<li><span class="mw-title">${esc(r.label)}: ${esc(r.value + (r.unit ? ` ${r.unit}` : ''))}</span><span class="mw-facts"><span>${esc(`${L('Step', 'Paso')} ${r.n}: ${r.title}`)}</span><span>${esc(how(r))}</span>${r.body ? `<span>${esc(L('Object', 'Objeto'))}: ${esc(r.body)}</span>` : ''}${r.time === null ? '' : `<span>${esc(L('Simulation clock', 'Reloj de simulación'))}: ${esc(num(r.time))}</span>`}<span>${esc(L('From a lesson', 'De una lección'))}</span></span></li>`
          )
          .join('')}</ul>`
      : '';
    const earlier = g.earlier.length
      ? `<h4>${esc(L('Answered in an earlier version', 'Respondido en una versión anterior'))}</h4><ul class="mw-units">${g.earlier
          .map(e => {
            const was = pick(e.was) || e.id;
            return `<li><span class="mw-title">${esc(was)}</span>${e.release ? ` (${esc(e.release)})` : ''}: ${esc(e.text)}</li>`;
          })
          .join('')}</ul>`
      : '';
    const ids = JSON.stringify([g.key]);
    return `<li class="mw-item"><div class="mw-what"><div class="mw-title">${esc(title)}</div><div class="mw-facts"><span>${esc(
      nReadings(g.readings.length)
    )}</span>${
      g.earlier.length
        ? `<span>${esc(L(`${g.earlier.length} answered in an earlier version`, `${g.earlier.length} ${g.earlier.length === 1 ? 'respondida' : 'respondidas'} en una versión anterior`))}</span>`
        : ''
    }</div>${table}${earlier}</div><div class="mw-actions">${
      g.href
        ? `<a class="ui-button is-small" href="${esc(g.href)}" aria-label="${esc(`${L('Open', 'Abrir')}: ${title}`)}">${esc(L('Open', 'Abrir'))}</a>`
        : ''
    }<button type="button" class="ui-button is-small" data-act="delete" data-ids="${esc(ids)}" data-sub="" aria-label="${esc(`${L('Delete from this device', 'Borrar de este dispositivo')}: ${title}`)}">${esc(L('Delete from this device', 'Borrar de este dispositivo'))}</button></div></li>`;
  };
  box.querySelector('.mw-body').innerHTML =
    `<ul class="mw-list">${groups.map(group).join('')}</ul>`;
}
