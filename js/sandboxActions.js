// =============================================================================
// The sandbox's actions: each with a key and a control a single press works
// -----------------------------------------------------------------------------
// The action list a reader without a pointer, or without a keyboard, needs in
// one place: run, pause, step, speed, select, next, previous, follow, frame,
// overlay view, add, orbit this body, edit, undo, redo, restart, share and
// keep reading. For each there is
//
//   - a key, registered in the shortcut list (js/shortcuts.js; the seven the
//     sandbox had no key for are in js/actionKeys.js, the rest in
//     js/controls.js and js/placement.js), and
//   - a control: the element a press operates, named by its id.
//
// Nothing here is a new behaviour. A key that had none runs the same control a
// pointer presses (runAction), so the key, the button and the table's own copy
// of the button cannot disagree. tests/sandboxActions.test.js holds the list to
// the source: an action without a registered key, or without a control that
// exists, fails. -, = and Shift+Arrow are not here and are not touched (K1, K3
// stay declared in tools/interaction-contract.json).
// =============================================================================

import { state } from './appState.js';
import { announce } from './notify.js';
import { bodyWords } from './bodiesWords.js';
import { getLocale, registerMessages, t } from './i18n/index.js';

/**
 * The list. `keys` is the cheatsheet's spelling; `match` and `shift` are the
 * registry's. `control` is the id of the element a press operates, `needs` is
 * what has to be true for the press to do anything (a selected body, a tool
 * switched on, a paused world).
 *
 * @type {ReadonlyArray<Readonly<{id: string, keys: string, match: string,
 *   shift?: boolean, surface?: string, control: string, needs?: string}>>}
 */
export const ACTIONS = Object.freeze(
  [
    { id: 'run', keys: 'Space', match: ' ', control: 'timelinePlay' },
    { id: 'pause', keys: 'Space', match: ' ', control: 'timelinePlay' },
    {
      id: 'step',
      keys: '.',
      match: '.',
      control: 'timelineStepFwd',
      needs: 'paused',
    },
    { id: 'speed', keys: ']', match: ']', control: 'speedUpBtn' },
    {
      id: 'select',
      keys: 'Enter',
      match: 'enter',
      // A key of the Bodies list, not of the page: registered as one of the
      // surface sandbox.bodies in tools/interaction-contract.json.
      surface: 'sandbox.bodies',
      control: 'railBodies',
    },
    { id: 'next', keys: 'O', match: 'o', control: 'bodiesNext' },
    {
      id: 'previous',
      keys: 'Shift + O',
      match: 'o',
      shift: true,
      control: 'bodiesPrev',
    },
    {
      id: 'follow',
      keys: 'F',
      match: 'f',
      control: 'inspectorFollow',
      needs: 'body',
    },
    { id: 'frame', keys: 'C', match: 'c', control: 'referenceFrameSelect' },
    {
      id: 'view',
      keys: 'Shift + B',
      match: 'b',
      shift: true,
      control: 'overlayMore',
    },
    { id: 'add', keys: 'A', match: 'a', control: 'objectTypeBtn' },
    {
      id: 'orbit',
      keys: 'J',
      match: 'j',
      control: 'inspectorOrbitHelper',
      needs: 'body',
    },
    {
      id: 'edit',
      keys: 'Shift + E',
      match: 'e',
      shift: true,
      control: 'bodyEditToggle',
      needs: 'body',
    },
    { id: 'undo', keys: 'Z', match: 'z', control: 'undoBtn' },
    {
      id: 'redo',
      keys: 'Shift + Z',
      match: 'z',
      shift: true,
      control: 'redoBtn',
    },
    {
      id: 'restart',
      keys: 'Shift + R',
      match: 'r',
      shift: true,
      control: 'refreshScenarioBtn',
    },
    { id: 'share', keys: 'K', match: 'k', control: 'shareBtn' },
    {
      id: 'keep',
      keys: 'Shift + K',
      match: 'k',
      shift: true,
      control: 'keepTools',
      needs: 'tool',
    },
  ].map(a => Object.freeze(a))
);

const $ = id => document.getElementById(id);
/** A control that is on the page and can be pressed (it may sit in a shut section). */
const present = el => Boolean(el) && !el.disabled;
const usable = el => present(el) && !el.hidden && !el.closest('[hidden]');

/**
 * The control, once the inspector that holds it has been built: it is fetched
 * on the first selection, so a key pressed in the same breath waits for it, for
 * about a second, and then gives up and says so.
 */
async function control(id) {
  for (let i = 0; i < 20 && !present($(id)); i++)
    await new Promise(r => requestAnimationFrame(() => setTimeout(r, 25)));
  return $(id);
}

/** @returns {boolean} Whether a lesson is open, which owns what is selected */
export const inLesson = () =>
  document.body.classList.contains('investigation-open');

/**
 * Why an action does nothing now, in words, or '' when it can be done.
 *
 * @param {string} needs - 'body', 'paused' or 'tool'
 * @returns {boolean} Whether the need is met
 */
function met(needs) {
  if (needs === 'body') return Boolean(state.selectedObject?.object);
  if (needs === 'paused') return Boolean(state.paused);
  if (needs === 'tool')
    return [...document.querySelectorAll('#keepTools [data-keep-key]')].some(
      usable
    );
  return true;
}

/**
 * Press the control an action names, as a pointer would. A key whose control
 * cannot be pressed says why, once, through the live region: a key that did
 * nothing and said nothing would be a silent failure.
 *
 * @param {string} id - An action id (the seven in js/actionKeys.js, or any)
 * @returns {Promise<boolean>} Whether a control was pressed
 */
export async function runAction(id) {
  if (inLesson()) return false;
  const action = ACTIONS.find(a => a.id === id);
  if (!action) return false;
  const say = await bodyWords();
  if (action.needs && !met(action.needs)) {
    announce(say(`actions.need.${action.needs}`));
    return false;
  }
  switch (id) {
    // The list's own buttons exist only while the list is open: the step is
    // the same function they call (js/bodiesPanel.js).
    case 'next':
    case 'previous':
      return (await import('./bodiesPanel.js')).stepBody(
        id === 'next' ? 1 : -1
      );
    case 'frame':
      return nextFrame();
    case 'view':
      return nextView();
    case 'edit': {
      const button = await control(action.control);
      if (!present(button)) return false;
      if (button.getAttribute('aria-expanded') !== 'true') button.click();
      // The form is built on the press: its first field takes focus.
      requestAnimationFrame(() =>
        $('bodyEditPanel')?.querySelector('input, select, button')?.focus()
      );
      return true;
    }
    case 'keep': {
      const button = [
        ...document.querySelectorAll('#keepTools [data-keep-key]'),
      ].find(usable);
      button?.click();
      return Boolean(button);
    }
    default: {
      const button = await control(action.control);
      if (!present(button)) {
        announce(say('actions.unavailable'));
        return false;
      }
      button.click();
      return true;
    }
  }
}

/** The next frame the rail's selector offers, as a choice from it would be. */
function nextFrame() {
  const select = $('referenceFrameSelect');
  if (!select) return false;
  const options = [...select.options].filter(o => !o.disabled);
  if (options.length < 2) return false;
  const at = options.findIndex(o => o.value === select.value);
  select.value = options[(at + 1) % options.length].value;
  // The selector's own handler sets the frame and says it (js/inspectorGate.js).
  select.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

let viewWords = '';

/** The next of the named views, as its chip in the Overlays list chooses it. */
async function nextView() {
  const m = await import('./overlayRegistry.js');
  const locale = getLocale() === 'es' ? 'es' : 'en';
  if (viewWords !== locale) {
    const w =
      locale === 'es'
        ? (await import('./i18n/es.overlayViews.js')).ES_OVERLAYVIEWS
        : (await import('./i18n/en.overlayViews.js')).EN_OVERLAYVIEWS;
    registerMessages(locale, w, true);
    viewWords = locale;
  }
  const ids = m.VIEW_IDS;
  const at = ids.indexOf(m.currentView());
  const now = await m.chooseView(ids[(at + 1) % ids.length]);
  announce(t('overlay.view.said', { name: t(`overlay.view.${now}`) }));
  return true;
}
