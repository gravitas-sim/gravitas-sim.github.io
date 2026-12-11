// =============================================================================
// The share dialog, and opening a link someone sent you
// -----------------------------------------------------------------------------
// This is the UI layer over shareState.js. It reaches ui.js through the
// command bus and imports timeline.js, which is what lets captureShareState()
// stay free of a timeline import: the elapsed clock is read here and passed
// down, rather than ui.js reaching for a module that already imports it.
// =============================================================================

import { command } from './appState.js';
import { getSimClock } from './timeline.js';
import {
  encodePayload,
  decodePayload,
  shareUrl,
  COMFORTABLE_URL_LENGTH,
} from './shareState.js';
import { getWorldSeed, formatSeed, parseSeed } from './rng.js';
import { toast, announce } from './notify.js';
import {
  activityInHash,
  assignmentInHash,
  lessonInHash,
  packInHash,
} from './investigationsLoader.js';
import { t } from './i18n/index.js';
import { frameMode, LINKED_MODES } from './referenceFrame.js';
import { scenarioTitle } from './i18n/scenario.js';
import { EV_ESCAPE, EV_SIMULATION_RESET } from './names.js';

const captureShareState = command('captureShareState');
const applyShareState = command('applyShareState');
const initialize_simulation = command('initialize_simulation');
const show_enhanced_scenario_info = command('show_enhanced_scenario_info');
const sceneWords = command('sceneWords');

/** A scenario as a reader says it: its title, or 'None' for a hand-built world. */
const said = s => (s && s !== 'None' ? scenarioTitle(s) : s);

/**
 * js/dialog.js, fetched on the first open: this module is on the start-up
 * path, the dialog machinery is not. Primed when a reader points at or focuses
 * the Share button, so the press finds it here.
 */
let dialogs = null;
const loadDialogs = async () => (dialogs ??= await import('./dialog.js'));
const primeDialogs = () => {
  loadDialogs().catch(() => {});
  loadWorldShare();
};
/** js/worldShare.js, the dialog's statement and file buttons; null if it will not load. */
const loadWorldShare = async () =>
  (worldShare ??= await import('./worldShare.js').catch(() => null));

let els = {};
// 'auto', 'seeded', 'full' or 'pinned' (js/worldShare.js: the dialog's other parts).
let kind = 'auto';
let worldShare = null;
let lastUrl = '';
// The scenario the current link describes, for the embed snippet's title. Read
// from the payload rather than from the live simulation so the title always
// names what the iframe will actually show.
let lastScenario = '';
// What the dialog shows, as My work keeps it (js/myWork/made.js).
let lastPayload = null;
let lastFragment = '';

// True only while a link is being applied. The rebuild a link performs fires
// the same reset event as a user changing scenario, and the two have to be
// told apart: one *is* the link, the other invalidates it.
let applyingLink = false;

// --- Reading a link ----------------------------------------------------------

/**
 * Is there a Gravitas link in the address bar?
 *
 * Checked synchronously at boot so the default scenario is never built just to
 * be thrown away: decoding itself is async, because the payload is deflated.
 *
 * @returns {boolean} True if the fragment looks like a payload
 */
export function hasSharedLink() {
  return /^#\d+[zr]./.test(location.hash || '');
}

/**
 * Build the simulation described by the link in the address bar.
 * @returns {Promise<boolean>} True if a link was found and applied
 */
export async function applySharedLinkFromUrl() {
  if (!hasSharedLink()) return false;
  try {
    const payload = await decodePayload(location.hash);
    // A world whose kits had to be fetched first arrives a moment later (world/kits.js).
    const result = await applySharePayload(payload);
    if (!result) return false;

    // The scenario card explains what the student is looking at, and someone
    // arriving from a link has had none of the context of choosing it.
    try {
      show_enhanced_scenario_info(result.scenario);
    } catch {
      /* the card is optional; the simulation is not */
    }

    // A link that carries an A/B setup opens the bench on it. Lazily, and
    // failure here is not failure of the link: the world is already built and
    // correct, and the experiment is an extra.
    if (payload.xp) {
      try {
        const { adoptExperimentFromLink } =
          await import('./experimentsBridge.js');
        await adoptExperimentFromLink(payload);
      } catch (err) {
        console.warn('Could not open the experiment in this link:', err);
      }
    }

    // The instruments a scenario pack starts with (js/startingPanels.js).
    if (payload.x?.open || payload.x?.tools) {
      import('./startingPanels.js')
        .then(m => m.openStartingPanels(payload.x))
        .catch(() => {});
    }

    announce(
      t('share.link.opened', {
        scenario: said(result.scenario),
        n: result.bodies,
      })
    );
    return true;
  } catch (err) {
    console.warn('Could not open shared link:', err);
    toast(
      err.code === 'notPlainData'
        ? t('share.link.notPlainData')
        : err.message || t('share.link.failed')
    );
    return false;
  }
}

/**
 * Build the world a decoded payload describes, as arriving on its link does.
 *
 * Also what an embed's Reset and its page's `load` message use
 * (js/embedBridge.js): the rebuild is a link being applied, not the world
 * moving away from one, so the fragment in the frame's address stays and a
 * reload still opens the figure its author made.
 *
 * @param {Object} payload - From decodePayload
 * @param {string} [origin] - Where the payload came from; a link by default
 * @returns {{scenario: string, bodies: number}} What was built
 */
export function applySharePayload(payload, origin) {
  applyingLink = true;
  const done = () => (applyingLink = false);
  try {
    // Where the scenario's kits had to be fetched first the build comes later (world/kits.js), still the link's.
    const built = applyShareState(payload, origin);
    return built?.then ? built.finally(done) : (done(), built);
  } catch (err) {
    done();
    throw err;
  }
}

/**
 * Drop the fragment once the world stops being the one the link describes.
 *
 * Without this, changing scenario would leave an address bar still advertising
 * the old simulation, so a student who reloaded, or copied the URL from the
 * bar rather than the dialog, would silently get the wrong system.
 */
function watchForDivergence() {
  window.addEventListener(EV_SIMULATION_RESET, () => {
    // The rebuild a link performs is the link arriving, not the world moving
    // away from it. Stripping the fragment here would leave a student who
    // opened an assignment unable to reload, bookmark or re-copy it.
    if (applyingLink) return;
    // A lesson link names a lesson, not a world. Every step of a lesson sets up
    // its own scenario and so fires this event, and stripping the fragment on
    // the first of them would leave a student who opened an assignment link
    // unable to reload or bookmark their way back to it - and, when start-up
    // loses the race, on the sandbox instead of on the lesson.
    if (lessonInHash()) return;
    // An assignment fragment is not a lesson fragment, so the test above does
    // not see one, and the first scenario a step sets up would strip it -
    // leaving a student unable to reload or bookmark the work they were set,
    // which is exactly the failure the test above exists to prevent.
    if (assignmentInHash()) return;
    // And an activity fragment is neither of the two above. `#activity=id/format`
    // is resolved into an assignment a moment later, and until it is, this was
    // stripping it about three hundred milliseconds in - before the bridge had
    // read it. Every Start button on /teaching/ therefore loaded the sandbox
    // and opened nothing, which looks exactly like a link that worked. Third
    // time this list has been one entry short; the predicates all live in
    // js/investigationsLoader.js so that a fourth kind has somewhere obvious
    // to be added.
    if (activityInHash()) return;
    if (packInHash()) return;
    if (location.hash) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  });
}

/**
 * The experiment block for the link, if the bench is loaded and has one.
 *
 * Reaches into the bench only when it has already been imported. Opening the
 * share dialog must not pull in the experiment chunk for the great majority of
 * users who have never opened the bench.
 *
 * @returns {Promise<Object|null>} The `xp` block, or null
 */
async function benchLinkBlock() {
  try {
    const bridge = await import('./experimentsBridge.js');
    if (!bridge.benchIsLoaded?.()) return null;
    const { bench } = await bridge.ensureBench();
    return bench.linkBlock();
  } catch {
    return null;
  }
}

// --- The dialog --------------------------------------------------------------

/** Recompute the link and repaint everything that depends on it. */
async function refresh() {
  if (!els.modal) return;

  // If the bench has an experiment open, the link carries its setup - what was
  // measured and which one variable differed between the runs - so the
  // recipient can repeat it. The recorded samples stay out: see
  // js/experiments/shareExperiment.js.
  const experiment = await benchLinkBlock();

  const payload = captureShareState({
    kind: kind === 'pinned' ? 'full' : kind,
    pinned: kind === 'pinned',
    includeClock: Boolean(els.timeMine),
    includeCamera: els.camera.checked,
    elapsed: getSimClock(),
    forExperiment: Boolean(experiment),
    experiment,
  });

  let fragment;
  try {
    fragment = await encodePayload(payload);
  } catch (err) {
    if (err?.code !== 'tooLarge') throw err;
    // Too big for a link: say so, and offer no link rather than one that will
    // not open.
    lastUrl = '';
    els.url.value = '';
    toast(t('share.link.tooLarge'));
    worldShare?.paintShareParts(els, payload, {
      pinned: kind === 'pinned',
      tooLong: true,
      noLink: true,
    });
    return;
  }
  lastPayload = payload;
  lastFragment = fragment;
  lastUrl = shareUrl(fragment);
  lastScenario = said(payload.s) || '';
  // The figure builder opens on the state the dialog is showing.
  if (els.figure)
    els.figure.href = new URL(`figure/#${fragment}`, location.href).href;
  els.url.value = lastUrl;
  // Show the front of the link. Setting .value leaves the caret at the end, so
  // the field opens on a meaningless tail of base64 rather than the domain: // which makes a correct link look like a corrupted one.
  els.url.scrollLeft = 0;
  els.url.setSelectionRange(0, 0);

  const isFull = Boolean(payload.b);
  const isPinned = kind === 'pinned';
  els.seeded.setAttribute('aria-checked', String(!isFull));
  els.full.setAttribute('aria-checked', String(isFull && !isPinned));
  els.seeded.classList.toggle('is-active', !isFull);
  els.full.classList.toggle('is-active', isFull && !isPinned);

  // The seed only determines the world for a seeded link; in a full link the
  // bodies are written out and the seed is along for the ride.
  els.seedRow.hidden = isFull;
  els.seed.value = formatSeed(getWorldSeed());

  // A seeded link rebuilds the starting system, so once the simulation has
  // been running for a while it will not show what the author is looking at.
  // That is a reasonable thing to share, but not a reasonable thing to
  // discover afterwards.
  els.stale.hidden = isFull || getSimClock() < 5;

  // A pair or rotating frame is not carried (js/world.js): say so.
  if (els.frameNote) {
    const dropped = !LINKED_MODES.includes(frameMode());
    els.frameNote.hidden = !dropped;
    if (dropped) {
      const name = sceneWords()?.frameName() || '';
      els.frameNote.textContent = t('share.frameNotCarried', { name });
    }
  }

  const n = lastUrl.length;
  const bodies = payload.b ? `${payload.b.length} objects · ` : '';
  els.meta.textContent = `${bodies}${n.toLocaleString()} characters`;
  const tooLong = n > COMFORTABLE_URL_LENGTH;
  els.meta.classList.toggle('is-warning', tooLong);
  els.warning.hidden = !tooLong;
  worldShare?.paintShareParts(els, payload, { pinned: isPinned, tooLong });
}

function setKind(next) {
  kind = next;
  refresh();
}

async function copyLink() {
  if (!lastUrl) return;
  try {
    await navigator.clipboard.writeText(lastUrl);
    toast(t('share.link.copied'));
  } catch {
    // Clipboard access is refused outside a secure context and in some
    // embedded browsers. Selecting the text at least leaves one keystroke.
    els.url.focus();
    els.url.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    toast(copied ? t('share.link.copied') : t('share.link.copyFailed'));
  }
}

/** Keep the world the dialog shows in My work, under the name typed. */
async function saveMine() {
  if (!lastFragment) return;
  const name = els.mineName.value.trim() || lastScenario;
  const [payload, fragment] = [lastPayload, lastFragment]; // as pressed
  const made = await import('./myWork/made.js');
  const done = made.saveMade(
    made.scenarioRecord({ name, from: 'sandbox', payload, fragment })
  ).ok;
  const message = t(done ? 'share.mine.saved' : 'share.mine.failed');
  toast(message);
  announce(message);
}

/**
 * The embed markup module, fetched when the dialog opens: by the time Copy
 * embed code is pressed it has arrived, so the copy still happens inside the
 * press, which the clipboard fallback below needs.
 */
let markupModule = null;
const markup = () => (markupModule ||= import('./embedMarkup.js'));

/**
 * Put an iframe for the current state on the clipboard.
 *
 * The snippet is built from `lastUrl` - the very link the dialog is showing -
 * with `embed=1` added to its query string. That is the whole of the
 * composition: the payload stays in the fragment untouched, so what an
 * instructor pastes into a course page restores exactly the state they were
 * looking at, and the same URL without the parameter is the ordinary share
 * link. There is no second encoding.
 */
async function copyEmbed() {
  if (!lastUrl) return;
  const { embedSnippet } = await markup();
  const snippet = embedSnippet({ url: lastUrl, scenario: lastScenario });
  try {
    await navigator.clipboard.writeText(snippet);
    toast(t('share.embed.copied'));
    announce(t('share.embed.copied'));
  } catch {
    // Same fallback as the link: put the text somewhere a keystroke can reach.
    // A textarea rather than the URL field, because the snippet is multi-line
    // and an <input> would collapse it to one.
    const holder = document.createElement('textarea');
    holder.value = snippet;
    holder.setAttribute('readonly', '');
    holder.style.position = 'fixed';
    holder.style.opacity = '0';
    document.body.appendChild(holder);
    holder.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    holder.remove();
    toast(copied ? t('share.embed.copied') : t('share.embed.copyFailed'));
  }
}

/**
 * Rebuild the world under a given seed.
 *
 * Rebuilding from a chosen seed is the point of showing it at all: an
 * instructor can say "everyone use seed kepler3" and the whole room ends up
 * looking at one system.
 *
 * @param {string|number} [seed] - Seed to use; omit for a fresh random one
 */
function rebuildWithSeed(seed) {
  initialize_simulation(seed === undefined ? {} : { seed });
  window.dispatchEvent(new CustomEvent(EV_SIMULATION_RESET));
}

/** Rebuild from whatever seed is typed in the seed field. */
function applyTypedSeed() {
  const typed = els.seed.value.trim();
  if (!typed) return;
  const seed = parseSeed(typed);
  if (seed === getWorldSeed()) return;
  rebuildWithSeed(seed);
}

/** Show the dialog, with the link already computed. */
export async function openShareDialog() {
  if (!els.modal || isShareDialogOpen()) return;
  const { openDialog } = await loadDialogs();
  if (isShareDialogOpen()) return;
  kind = 'auto';
  // What says what the link carries, and the file buttons: loaded with the
  // dialog, not with the page. A failure leaves the dialog as it was.
  await loadWorldShare();
  if (isShareDialogOpen()) return;
  worldShare?.addShareParts(els, {
    pick: setKind,
    refresh,
    close: closeShareDialog,
  });
  if (els.time) els.time.checked = els.timeMine = false;
  // Modal, with the rest of the page inert so a screen reader cannot browse
  // the rail behind it, Tab kept inside, Escape and the backdrop closing it,
  // and focus back on the Share button however it was opened: js/dialog.js.
  openDialog(document.getElementById('shareContent'), {
    backdrop: els.modal,
    isolate: true,
    trigger: document.getElementById('shareBtn'),
    initialFocus: els.url,
  });
  // Not if the student is already typing in another field.
  refresh().then(() => {
    if (!document.activeElement?.matches('input:not([readonly])'))
      els.url?.focus();
  });
  markup().catch(() => {
    markupModule = null; // fetched again on the press, which says if it fails
  });
}

/** Hide the dialog. */
export function closeShareDialog() {
  // Loaded by definition: the dialog cannot be open without it.
  dialogs?.closeDialog(document.getElementById('shareContent'));
}

/** @returns {boolean} True while the dialog is showing */
export const isShareDialogOpen = () =>
  Boolean(els.modal) && !els.modal.classList.contains('hidden');

/** Wire up the dialog. Safe to call once, from init. */
export function initShare() {
  els = {
    modal: document.getElementById('shareModal'),
    url: document.getElementById('shareUrl'),
    copy: document.getElementById('shareCopyBtn'),
    seeded: document.getElementById('shareKindSeeded'),
    full: document.getElementById('shareKindFull'),
    camera: document.getElementById('shareCamera'),
    meta: document.getElementById('shareMeta'),
    warning: document.getElementById('shareWarning'),
    stale: document.getElementById('shareStale'),
    seed: document.getElementById('shareSeed'),
    seedRow: document.getElementById('shareSeedRow'),
    reroll: document.getElementById('shareRerollBtn'),
    embed: document.getElementById('shareEmbedBtn'),
    mine: document.getElementById('shareMineBtn'),
    mineName: document.getElementById('shareMineName'),
    figure: document.getElementById('shareFigureLink'),
    close: document.getElementById('shareCloseBtn'),
    chip: document.getElementById('shareCloseChip'),
  };
  // Not in index.html, which is at its size ceiling.
  els.stale?.after(
    (els.frameNote = Object.assign(document.createElement('p'), {
      className: 'share-note',
      hidden: true,
    }))
  );
  if (!els.modal || !els.url) return;

  const button = document.getElementById('shareBtn');
  button?.addEventListener('click', () => {
    isShareDialogOpen() ? closeShareDialog() : openShareDialog();
  });
  button?.addEventListener('pointerenter', primeDialogs, { once: true });
  button?.addEventListener('focus', primeDialogs, { once: true });
  els.copy?.addEventListener('click', copyLink);
  els.embed?.addEventListener('click', copyEmbed);
  els.mine?.addEventListener('click', saveMine);
  els.close?.addEventListener('click', closeShareDialog);
  els.chip?.addEventListener('click', closeShareDialog);
  els.seeded?.addEventListener('click', () => setKind('seeded'));
  els.full?.addEventListener('click', () => setKind('full'));
  els.camera?.addEventListener('change', refresh);

  els.seed?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyTypedSeed();
    }
  });
  els.seed?.addEventListener('blur', applyTypedSeed);
  els.reroll?.addEventListener('click', () => rebuildWithSeed());

  // js/dialog.js takes an Escape pressed inside the dialog; this is one
  // pressed with focus on <body>.
  window.addEventListener(EV_ESCAPE, () => {
    if (isShareDialogOpen()) closeShareDialog();
  });

  // A rebuild changes the seed and possibly the body count, so a dialog left
  // open would be showing a link to a simulation that no longer exists.
  window.addEventListener(EV_SIMULATION_RESET, () => {
    if (isShareDialogOpen()) refresh();
  });

  // Pasting a link into the address bar of an already-open tab changes only
  // the fragment, which is a same-document navigation: nothing reloads and,
  // without this, nothing at all appears to happen. That is a realistic way to
  // arrive: a student with the sandbox already open pasting an assignment.
  window.addEventListener('hashchange', () => {
    if (hasSharedLink()) applySharedLinkFromUrl();
  });

  watchForDivergence();
}
