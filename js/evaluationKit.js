// =============================================================================
// The classroom evidence kit, as a page
// -----------------------------------------------------------------------------
// Progressive enhancement over evaluation/index.html, which is a complete set
// of printable paper forms on its own. Nothing here is required to read, print
// or administer any instrument; what it adds is filling them in on screen,
// exporting de-identified CSV and JSON, and suggesting a participant code.
//
// The tools panel starts `hidden` in the markup and is revealed here, so a
// reader with JavaScript blocked sees the forms and not a row of dead buttons.
//
// There is no network code in this file and there is not going to be any.
// tests/evaluationKit.test.js greps the built bundle for fetch, XMLHttpRequest,
// sendBeacon and WebSocket, because an assurance that responses are never
// transmitted is worth exactly as much as the check behind it.
// =============================================================================

import { put, drop } from './storage/local.js';
import {
  AGREE_POINTS,
  CONCEPT_COLUMNS,
  CONCEPT_IDS,
  CONCEPT_V2_COLUMNS,
  CONCEPT_V2_IDS,
  CONCEPT_V2_INSTRUMENT,
  EVALUATION_KIND,
  EVALUATION_SCHEMA,
  FIDELITY_CHOICES,
  FIDELITY_IDS,
  USABILITY_IDS,
  USABILITY_RATED,
} from './data/evaluationShape.js';
import { csvField } from './csv.js';
import { KEY_EVALUATION_DRAFT_V1 } from './names.js';

const STORE_KEY = KEY_EVALUATION_DRAFT_V1;
const $ = id => document.getElementById(id);

/** Words a code is built from. Nothing here derives from a person. */
const WORDS = [
  'amber',
  'brisk',
  'calm',
  'dusk',
  'ember',
  'fleet',
  'given',
  'humble',
  'inner',
  'jade',
  'keen',
  'linen',
  'mellow',
  'noble',
  'opal',
  'plain',
  'quiet',
  'rust',
  'slate',
  'tidal',
  'umber',
  'vivid',
  'warm',
  'zephyr',
  'comet',
  'nebula',
  'pulsar',
  'quasar',
  'ridge',
  'saturn',
  'tundra',
  'vector',
];

/**
 * A code the student writes down and keeps.
 *
 * Drawn from a word list and a number, not from anything about the person.
 * Recipes built from initials and birth dates are common and are
 * quasi-identifiers: in a class of twenty they often run backwards to a name,
 * which defeats the purpose of having a code.
 *
 * @returns {string} Something like "brisk-comet-41"
 */
function suggestCode() {
  const pick = () => WORDS[Math.floor(Math.random() * WORDS.length)];
  let a = pick();
  let b = pick();
  while (b === a) b = pick();
  return `${a}-${b}-${10 + Math.floor(Math.random() * 90)}`;
}

const readDraft = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
  } catch {
    return {};
  }
};
const writeDraft = draft => {
  try {
    put(STORE_KEY, JSON.stringify(draft), 'drafts');
  } catch {
    /* a browser with storage disabled still gets working forms and export */
  }
};

/** A bilingual pair, the way the markup writes one: the page's language picks. */
const pair = (en, es) => {
  const out = document.createDocumentFragment();
  const a = document.createElement('span');
  a.className = 'gs-en';
  a.textContent = en;
  const b = document.createElement('span');
  b.className = 'gs-es';
  b.lang = 'es';
  b.textContent = es;
  out.append(a, b);
  return out;
};

const say = (en, es) => {
  const el = $('ekSaid');
  if (el) el.replaceChildren(pair(en, es));
};

/** The id of an item's question text, given one if it has none. */
function questionId(host) {
  const q = host?.querySelector('.ek-q');
  if (!q) return '';
  if (!q.id) q.id = `${host.id || `ek-item-${++questionCount}`}-q`;
  return q.id;
}
let questionCount = 0;

/** The printed options of an item, per language, without the tick-box glyph. */
function printedOptions(host, lang) {
  return [...(host?.querySelectorAll(`.ek-opts .gs-${lang} > span`) || [])].map(
    el => el.textContent.replace(/^[\s\u2610]+/, '').trim()
  );
}

/** Build one radio group and attach it under a static item. */
function radios(name, labels, draft, onChange, host = null) {
  const wrap = document.createElement('div');
  wrap.className = 'ek-answer ek-noprint';
  wrap.setAttribute('role', 'radiogroup');
  const qid = questionId(host);
  if (qid) wrap.setAttribute('aria-labelledby', qid);
  // The printed options carry the words in both languages; the controls take
  // them, so a choice reads as its text and not as a bare letter.
  const en = printedOptions(host, 'en');
  const es = printedOptions(host, 'es');
  const worded = en.length === labels.length && es.length === labels.length;
  const choices = host?.querySelectorAll('.ek-choices > li') || [];
  labels.forEach((label, index) => {
    const id = `${name}-${index}`;
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = name;
    input.id = id;
    input.value = String(index);
    if (String(draft[name] ?? '') === String(index)) input.checked = true;
    input.addEventListener('change', () => onChange(name, String(index)));
    const lab = document.createElement('label');
    lab.htmlFor = id;
    lab.id = `${id}-l`;
    if (worded) lab.append(' ', pair(en[index], es[index]), ' ');
    else lab.textContent = ` ${label} `;
    const option = choices.length === labels.length ? choices[index] : null;
    if (option) {
      if (!option.id) option.id = `${id}-opt`;
      input.setAttribute('aria-labelledby', `${lab.id} ${option.id}`);
    }
    wrap.append(input, lab);
  });
  return wrap;
}

/** Build one free-text field and attach it under a static item. */
function textField(name, draft, onChange, host = null) {
  const wrap = document.createElement('div');
  wrap.className = 'ek-answer ek-noprint';
  const input = document.createElement('textarea');
  input.id = `ek-${name}`;
  input.rows = 2;
  input.className = 'ek-text';
  input.value = draft[name] ?? '';
  const qid = questionId(host);
  if (qid) input.setAttribute('aria-labelledby', qid);
  input.addEventListener('input', () => onChange(name, input.value));
  wrap.append(input);
  return wrap;
}

/** Enhance the printed forms with controls. */
function enhance() {
  const draft = readDraft();
  const onChange = (key, value) => {
    draft[key] = value;
    writeDraft(draft);
  };

  // Concept items: the static markup gives each an id, so the control lands
  // under the question it belongs to rather than in a parallel form.
  for (const id of CONCEPT_IDS) {
    const host = document.getElementById(id);
    if (!host) continue;
    host.append(radios(id, ['a', 'b', 'c', 'd'], draft, onChange, host));
  }
  // The draft concept/2 items, by their own ids.
  for (const id of CONCEPT_V2_IDS) {
    const host = document.getElementById(id);
    if (!host) continue;
    host.append(radios(id, ['a', 'b', 'c', 'd'], draft, onChange, host));
  }

  // Fidelity and usability are appended to their lists in order, because their
  // items carry no per-item id in the printed form.
  const lists = document.querySelectorAll('ol.ek-list');
  const fidelityList = lists[0];
  const usabilityList = lists[lists.length - 1];
  if (fidelityList) {
    [...fidelityList.children].forEach((li, i) => {
      const id = FIDELITY_IDS[i];
      if (!id) return;
      li.append(
        FIDELITY_CHOICES[id]
          ? radios(id, FIDELITY_CHOICES[id], draft, onChange, li)
          : textField(id, draft, onChange, li)
      );
    });
  }
  if (usabilityList && usabilityList !== fidelityList) {
    [...usabilityList.children].forEach((li, i) => {
      const id = USABILITY_IDS[i];
      if (!id) return;
      li.append(
        i < USABILITY_RATED
          ? radios(
              id,
              Array.from({ length: AGREE_POINTS }, (_, k) => `${k + 1}`),
              draft,
              onChange,
              li
            )
          : textField(id, draft, onChange, li)
      );
    });
  }
  return draft;
}

// The shared field writer, not a local one. This had its own quoting and no
// defence at all against a cell a spreadsheet would run, and the participant
// field is typed by a person.
const csvCell = csvField;

/**
 * Which concept version an export is of: the `instrument` value, `concept`
 * for the pilot or `concept/2` for the draft. Only that version's columns are
 * written, so one export never carries both versions' answers.
 */
const versionChosen = () =>
  $('ekVersion')?.value === CONCEPT_V2_INSTRUMENT
    ? CONCEPT_V2_INSTRUMENT
    : 'concept';
const columnsOf = version =>
  version === CONCEPT_V2_INSTRUMENT ? CONCEPT_V2_COLUMNS : CONCEPT_COLUMNS;
const idsOf = version =>
  version === CONCEPT_V2_INSTRUMENT ? CONCEPT_V2_IDS : CONCEPT_IDS;

/** One concept row, in the chosen version's column order. */
function conceptRow(draft) {
  const version = versionChosen();
  const occasion = $('ekOccasion')?.value || 'pre';
  const participant = ($('ekParticipant')?.value || '').trim();
  return columnsOf(version).map(col => {
    if (col === 'schema') return EVALUATION_SCHEMA;
    if (col === 'instrument') return version;
    if (col === 'occasion') return occasion;
    if (col === 'participant') return participant;
    return draft[col] ?? '';
  });
}

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  say(
    `Saved ${name} to your downloads. Nothing was sent anywhere.`,
    `Se guardó ${name} en tus descargas. No se envió nada a ningún sitio.`
  );
}

const stamp = () => new Date().toISOString().slice(0, 10);

function wire(draft) {
  const tools = $('ekTools');
  if (tools) tools.hidden = false;

  $('ekSuggest')?.addEventListener('click', () => {
    const code = suggestCode();
    const field = $('ekParticipant');
    if (field) field.value = code;
    const shown = $('ekCode');
    if (shown) shown.textContent = code;
    say(
      'Write this on a slip the student keeps. Nobody here records it.',
      'Escribe esto en un papel que se quede el estudiante. Nadie aquí lo registra.'
    );
  });

  $('ekCsv')?.addEventListener('click', () => {
    const header = columnsOf(versionChosen()).join(',');
    const row = conceptRow(draft).map(csvCell).join(',');
    download(
      `gravitas-evaluation-${$('ekOccasion')?.value || 'pre'}-${stamp()}.csv`,
      `${header}\n${row}\n`,
      'text/csv'
    );
  });

  $('ekJson')?.addEventListener('click', () => {
    const occasion = $('ekOccasion')?.value || 'pre';
    const participant = ($('ekParticipant')?.value || '').trim();
    const pick = ids =>
      Object.fromEntries(
        ids.filter(id => draft[id] !== undefined).map(id => [id, draft[id]])
      );
    const doc = {
      kind: EVALUATION_KIND,
      schema: EVALUATION_SCHEMA,
      exported: stamp(),
      records: [
        {
          schema: EVALUATION_SCHEMA,
          instrument: versionChosen(),
          occasion,
          participant,
          ...pick(idsOf(versionChosen())),
        },
        {
          schema: EVALUATION_SCHEMA,
          instrument: 'fidelity',
          occasion,
          participant: '',
          ...pick(FIDELITY_IDS),
        },
        {
          schema: EVALUATION_SCHEMA,
          instrument: 'usability',
          occasion,
          participant,
          ...pick(USABILITY_IDS),
        },
      ],
    };
    download(
      `gravitas-evaluation-${occasion}-${stamp()}.json`,
      JSON.stringify(doc, null, 2),
      'application/json'
    );
  });

  $('ekTemplate')?.addEventListener('click', () => {
    const version = versionChosen();
    download(
      `gravitas-evaluation-template-v${EVALUATION_SCHEMA}${version === CONCEPT_V2_INSTRUMENT ? '-concept2-draft' : ''}.csv`,
      `${columnsOf(version).join(',')}\n`,
      'text/csv'
    );
  });

  $('ekClear')?.addEventListener('click', () => {
    try {
      drop(STORE_KEY);
    } catch {
      /* nothing stored, nothing to remove */
    }
    for (const input of document.querySelectorAll(
      '.ek-answer input, .ek-answer textarea'
    )) {
      if (input.type === 'radio') input.checked = false;
      else input.value = '';
    }
    for (const key of Object.keys(draft)) delete draft[key];
    say('Cleared from this browser.', 'Borrado de este navegador.');
  });

  const columns = $('ekColumns');
  if (columns) columns.textContent = CONCEPT_COLUMNS.join(', ');
  const columnsV2 = $('ekColumnsV2');
  if (columnsV2) columnsV2.textContent = CONCEPT_V2_COLUMNS.join(', ');
}

function start() {
  wire(enhance());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
