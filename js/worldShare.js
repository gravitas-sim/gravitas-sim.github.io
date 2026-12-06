// =============================================================================
// What a link and a saved world carry, said in words; and the world as a file
// -----------------------------------------------------------------------------
// Loaded when the share dialog opens or a saved world is opened, so no visit
// pays for it. Three things live here:
//
//   the statement      what a link carries and what it leaves out, written from
//                      the payload itself, so it cannot say more or less than the
//                      link holds (carriedLines)
//   the dialog's parts the pinned kind, the time box, the statement and the file
//                      buttons, which index.html does not hold (addShareParts)
//   the world as a file Save to file and Open a saved file: the same record the
//                      browser's slot keeps (js/world.js savedRecord), written to
//                      and read from a download. Nothing leaves the browser
//                      except by the press that saves the file.
//
// The dialog's wording, in both languages, is js/i18n/{en,es}.worldShare.js.
// =============================================================================

import { command } from './appState.js';
import { registerMessages, t } from './i18n/index.js';
import { EN_WORLDSHARE } from './i18n/en.worldShare.js';
import { ES_WORLDSHARE } from './i18n/es.worldShare.js';
import { currentRevision, parseDocument, payloadSeed } from './shareState.js';
import { readExtras } from './experiments/canonicalState.js';
import { scenarioTitle } from './i18n/scenario.js';
import { formatSeed } from './rng.js';
import { formatTime } from './units.js';
import { announce, toast } from './notify.js';

/** The largest file Open a saved file will read: a saved world of a few hundred thousand bodies. */
export const MAX_FILE_BYTES = 40 * 1024 * 1024;

/** Put the words in the catalog, in both languages. Safe to call again. */
export const registerWords = () => {
  registerMessages('en', EN_WORLDSHARE, true);
  registerMessages('es', ES_WORLDSHARE, true);
};

/** A scenario as a reader says it. */
const said = s => (s && s !== 'None' ? scenarioTitle(s) : s);

/**
 * What a link made from this payload carries, as sentences, and what it leaves
 * out. Read from the payload: a sentence is here only when its key is.
 *
 * @param {Object} payload - From captureShareState
 * @returns {{lines: string[], not: string, earlier: boolean}} The statement:
 *   `earlier` is true for a world at an earlier revision of its scenario
 */
export function carriedLines(payload) {
  registerWords();
  const lines = [];
  const scenario = said(payload.s);
  const revision = payload.v >= 3 ? payload.r : 1;
  const now = currentRevision(payload.s);
  const earlier = revision < now;
  if (payload.s === 'None') lines.push(t('worldShare.scenario.none'));
  else if (earlier) {
    lines.push(t('worldShare.scenario.earlier', { scenario, revision, now }));
    lines.push(t('worldShare.scenario.pinnedOffer'));
  } else
    lines.push(
      revision >= 2
        ? t('worldShare.scenario.revision', { scenario, revision })
        : t('worldShare.scenario', { scenario })
    );
  const full = Array.isArray(payload.b);
  if (full)
    lines.push(
      payload.b.length
        ? t('worldShare.bodies', { n: payload.b.length })
        : t('worldShare.bodies.none')
    );
  else
    lines.push(
      t('worldShare.seed', { seed: formatSeed(payloadSeed(payload)) })
    );
  lines.push(t('worldShare.settings'));
  const changed = Object.keys(payload.a || {}).length;
  if (changed) lines.push(t('worldShare.settings.changed', { n: changed }));
  if (Array.isArray(payload.c)) lines.push(t('worldShare.view'));
  const extras = readExtras(payload);
  if (extras.clock)
    lines.push(t('worldShare.clock', { time: formatTime(extras.clock) }));
  if (payload.p === 1) lines.push(t('worldShare.paused'));
  lines.push(
    t('worldShare.frame', {
      frame: t(`worldShare.frame.${payload.x?.frame?.m ?? 'world'}`),
    })
  );
  if (
    payload.x &&
    (payload.x.pa !== undefined ||
      payload.x.inc !== undefined ||
      payload.x.star !== undefined ||
      payload.x.dpc !== undefined)
  )
    lines.push(t('worldShare.observer'));
  const tools = Boolean(payload.x?.tools?.length);
  if (tools) lines.push(t('worldShare.tools'));
  return {
    lines,
    not: t('worldShare.not', { tools: tools ? '' : t('worldShare.not.tools') }),
    earlier,
  };
}

// --- The dialog's parts --------------------------------------------------------

const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
};

/**
 * Add what the share dialog needs beyond index.html: the pinned kind, the time
 * box, the statement and the file buttons. Idempotent.
 *
 * @param {Object} els - The dialog's elements (js/share.js), which this adds to
 * @param {{pick: Function, refresh: Function, close: Function}} on - The dialog's
 *   own actions: choose a kind, repaint, close
 * @returns {void}
 */
export function addShareParts(els, on) {
  if (els.pinned || !els.full) return;
  registerWords();
  const radio = els.full.parentElement;
  radio.classList.add('share-kind--three');
  els.pinned = el(
    'button',
    {
      type: 'button',
      id: 'shareKindPinned',
      className: 'share-kind-option',
      title: t('worldShare.kind.pinned.hint'),
    },
    el('span', {
      className: 'share-kind-name',
      textContent: t('worldShare.kind.pinned'),
    }),
    el('span', {
      className: 'share-kind-note',
      textContent: t('worldShare.kind.pinned.note'),
    })
  );
  els.pinned.setAttribute('role', 'radio');
  els.pinned.setAttribute('aria-checked', 'false');
  els.pinned.addEventListener('click', () => on.pick('pinned'));
  els.full.after(els.pinned);

  els.time = el('input', { type: 'checkbox', id: 'shareTime' });
  els.timeText = el('span', { textContent: t('worldShare.time') });
  const timeLabel = el(
    'label',
    {
      className: 'share-check',
      htmlFor: 'shareTime',
      title: t('worldShare.time.hint'),
    },
    els.time,
    els.timeText
  );
  els.camera.closest('label').after(timeLabel);
  // What the reader chose, kept apart from what the box shows: Pinned shows it
  // ticked and fixed, and leaving Pinned must not leave it ticked.
  els.timeMine = false;
  els.time.addEventListener('change', () => {
    els.timeMine = els.time.checked;
    on.refresh();
  });

  els.carries = el('div', { id: 'shareCarries', className: 'share-note' });
  els.carries.setAttribute('role', 'group');
  els.carries.setAttribute('aria-labelledby', 'shareCarriesTitle');
  els.meta.after(els.carries);

  els.fileSave = el('button', {
    type: 'button',
    id: 'shareFileSave',
    className: 'ui-button secondary',
    textContent: t('worldShare.file.save'),
    title: t('worldShare.file.save.hint'),
  });
  els.fileOpen = el('button', {
    type: 'button',
    id: 'shareFileOpen',
    className: 'ui-button secondary',
    textContent: t('worldShare.file.open'),
    title: t('worldShare.file.open.hint'),
  });
  els.fileInput = el('input', {
    type: 'file',
    id: 'shareFileInput',
    accept: '.json,application/json',
    hidden: true,
  });
  els.fileInput.setAttribute('aria-label', t('worldShare.file.open'));
  els.fileRow = el(
    'div',
    { className: 'share-embed-row' },
    els.fileSave,
    els.fileOpen,
    els.fileInput
  );
  (els.mine?.parentElement ?? els.embed.parentElement).after(els.fileRow);
  els.fileSave.addEventListener('click', saveToFile);
  els.fileOpen.addEventListener('click', () => els.fileInput.click());
  els.fileInput.addEventListener('change', async () => {
    const file = els.fileInput.files?.[0];
    els.fileInput.value = '';
    if (file && (await openFromFile(file))) on.close();
  });
}

/**
 * Repaint the dialog's parts from the payload it shows.
 *
 * @param {Object} els - The dialog's elements
 * @param {Object} payload - What the link carries
 * @param {{pinned: boolean, tooLong: boolean, noLink?: boolean}} ctx - The
 *   chosen kind, whether the link is past what a link can comfortably be, and
 *   whether none could be made
 * @returns {void}
 */
export function paintShareParts(els, payload, ctx) {
  if (!els.carries) return;
  const full = Array.isArray(payload.b);
  els.pinned.setAttribute('aria-checked', String(ctx.pinned));
  els.pinned.classList.toggle('is-active', ctx.pinned);
  // The clock is the time of the bodies: a starting setup has none to say.
  els.time.disabled = !full || ctx.pinned;
  els.time.checked = full && (ctx.pinned || els.timeMine);
  els.timeText.textContent = full
    ? t('worldShare.time')
    : `${t('worldShare.time')}. ${t('worldShare.time.seeded')}`;
  // No link was made (too large for any): there is nothing for it to carry.
  els.carries.hidden = Boolean(ctx.noLink);
  const { lines, not } = carriedLines(payload);
  const heading = el('strong', {
    id: 'shareCarriesTitle',
    textContent: t('worldShare.carries'),
  });
  els.carries.replaceChildren(
    heading,
    el('ul', {}, ...lines.map(text => el('li', { textContent: text }))),
    el('span', { textContent: not })
  );
  // Past what a link comfortably is: the file has no such limit.
  els.fileRow.title = ctx.tooLong ? t('worldShare.long') : '';
  els.fileSave.classList.toggle('primary', ctx.tooLong);
  els.fileSave.classList.toggle('secondary', !ctx.tooLong);
  if (ctx.tooLong && els.longNote === undefined) {
    els.longNote = el('p', { className: 'share-note' });
    els.fileRow.after(els.longNote);
  }
  if (els.longNote) {
    els.longNote.hidden = !ctx.tooLong;
    els.longNote.textContent = ctx.tooLong ? t('worldShare.long') : '';
  }
}

// --- The world as a file -------------------------------------------------------

/** The file's name: scenario and seed, so two saves of two worlds are two files. */
const fileName = record => {
  const id = String(record.world?.s ?? 'world').replace(/[^\w-]+/g, '-');
  const seed = record.world?.seed ?? '';
  return `gravitas-${id}${seed ? `-${seed}` : ''}.json`;
};

/** Download the world as a file: the record the browser's slot keeps. */
export function saveToFile() {
  registerWords();
  try {
    const record = command('savedRecord')();
    const name = fileName(record);
    const blob = new Blob([JSON.stringify(record)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = el('a', { href: url, download: name });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    const message = t('worldShare.file.saved', { name });
    toast(message);
    announce(message);
  } catch (err) {
    console.error('Could not save the world to a file:', err);
    toast(t('worldShare.file.failed'));
  }
}

/**
 * Read a saved file and open it as the world. A file that is not a saved world
 * is refused in words, and a newer one in the words js/world.js says.
 *
 * @param {File} file - From the file input
 * @returns {Promise<boolean>} True when the world was opened
 */
export async function openFromFile(file) {
  registerWords();
  if (file.size > MAX_FILE_BYTES) {
    toast(t('worldShare.file.big'));
    return false;
  }
  let record;
  try {
    record = parseDocument(await file.text());
  } catch {
    record = null;
  }
  if (!record || typeof record !== 'object' || !Array.isArray(record.objects)) {
    toast(t('worldShare.file.bad'));
    return false;
  }
  return Boolean(command('openSavedFile')(record));
}

// --- What an opened world carries ------------------------------------------------

/**
 * The sentence for a saved world that was opened or refused.
 *
 * @param {'opened'|'newer'} what - The outcome
 * @param {Object} record - The saved record
 * @returns {string} The words, in the reader's language
 */
export function savedWords(what, record) {
  registerWords();
  if (what === 'newer') return t('worldShare.saved.newer');
  const n = Array.isArray(record.objects) ? record.objects.length : 0;
  const world = record.world;
  if (!world?.s)
    return `${t('worldShare.saved.old', { n })}${t('worldShare.saved.not')}`;
  const revision = world.v >= 3 ? world.r : 1;
  const name =
    world.s === 'None' ? t('worldShare.saved.noScenario') : said(world.s);
  const scenario =
    revision >= 2
      ? t('worldShare.saved.revision', { scenario: name, revision })
      : name;
  const time = readExtras(world).clock;
  return (
    t('worldShare.saved.opened', {
      scenario,
      seed: formatSeed(payloadSeed(world)),
      n,
      time: formatTime(time),
    }) + t('worldShare.saved.not')
  );
}
