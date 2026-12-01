// =============================================================================
// The sandbox and the lessons, both ways
// -----------------------------------------------------------------------------
// Going in. A lesson takes the canvas, so it keeps the reader's world first
// (one full capture, js/lessonScene.js) and says so in one line: what happens
// to it, or that there is nothing to keep. Closing the lesson gives it back.
//
// Going sideways. "Explore this scene freely" turns the lesson's scene into a
// copy the reader can play with. It takes the lesson's full state, closes the
// panel keeping the scene, releases the lesson's locks, and puts one line of
// chrome on the canvas: "Exploring a copy of <scene> from <lesson>", with
//   Back to the lesson   reopen at the step and put the captured state back,
//   Keep this world      the copy becomes the ordinary sandbox world.
// Nothing done in the copy writes the lesson's record: the lesson's panel is
// closed, so none of its code runs, and nothing here touches its storage.
// Everything captured is kept in memory only.
//
// What is and is not carried at each moment is the table in
// js/lesson/branchContract.js, printed in SANDBOX_INSTRUMENTS.md.
// =============================================================================

import { SETTINGS, command, state } from './appState.js';
import { toast, announce } from './notify.js';
import { registerMessages, t, onLocaleChange } from './i18n/index.js';
import { EN_BRANCH } from './i18n/en.branch.js';
import { ES_BRANCH } from './i18n/es.branch.js';
import { EV_SIMULATION_RESET } from './names.js';
import { resetTimeline } from './timeline.js';
import {
  allBodies,
  applySurfaceClasses,
  captureSandbox,
  selectBody,
  surfaceClasses,
} from './lessonScene.js';
import { fitWanted, requestFit } from './lessonFrame.js';
import { loadInvestigation } from './data/investigations/loaders.js';
import { getWorldGeneration } from './physics.js';
import { adoptStage, stageMemo } from './lesson/stageGate.js';
import { branchWithheld, worldNoticeKey } from './lesson/branchContract.js';

// Quietly: nothing on screen is waiting for these to be redrawn.
registerMessages('en', EN_BRANCH, true);
registerMessages('es', ES_BRANCH, true);

/** What the lesson engine hands over once (js/investigations.js). */
let host = null;
/** What the lesson borrowed, kept across the branch so closing still gives the reader's world back. */
let held = null;
/** The exploration in progress: {memo, id, opts, scene, lesson}. */
let copy = null;
/** True while the lesson closes to branch. */
let branching = false;
/** True while the lesson reopens on the way back. */
let returning = false;
/** True while this module rebuilds the world itself. */
let applying = false;
/** How the lesson in the panel was opened, for the way back. */
let lastOpen = null;
let bar = null;

const $ = id => document.getElementById(id);
const clone = x => JSON.parse(JSON.stringify(x));

/** The settings only a lesson sets; the copy keeps the values the reader had. */
const LESSON_OWNED = ['interactive_add', 'bh_explain_view'];

/** Whether the world on screen is an exploration copy. */
export const exploring = () => copy !== null;

/**
 * Wire the lesson engine to the bridge, once its markup is mounted.
 * @param {object} h - {lesson(), close(), open(id, opts), restored(onStage)}
 * @param {AbortSignal} [signal] - Aborted when the markup is unmounted
 */
export function initBranch(h, signal) {
  host = h;
  const opts = signal ? { signal } : undefined;
  $('investigationExplore')?.addEventListener('click', explore, opts);
  // A rebuild the reader makes (a scenario, a link) ends the exploration; the ones made here do not.
  window.addEventListener(
    EV_SIMULATION_RESET,
    () => !(applying || branching || returning) && end(),
    opts
  );
  onLocaleChange(() => (renamed(), paintExplore()));
}

// --- Going in -------------------------------------------------------------------

/**
 * What the lesson saves about the sandbox as it opens: the values handed to
 * enterLessonScope. On the way back from a copy these are the ones kept when
 * the lesson first opened, so closing it still gives the reader's own world
 * back, not the copy.
 * @param {string} id - The lesson
 * @param {object} opts - How it is being opened
 * @returns {object} The scope values
 */
export function entering(id, opts) {
  if (returning && held) return held;
  end();
  lastOpen = { id, opts };
  return {
    selection: state.selectedObject
      ? { id: state.selectedObject.object?.id ?? null, generation: null }
      : null,
    paused: state.paused,
    zoom: state.zoom,
    pan: state.pan ? { ...state.pan } : null,
    sandbox: captureSandbox(),
    density: surfaceClasses(),
    // What the sandbox was, so a restore can tell whether it is putting back
    // the world it saved or trampling one the reader has since chosen.
    sandboxGeneration: getWorldGeneration(),
  };
}

/**
 * The lesson has taken the canvas: say what became of the reader's world.
 * Said once, on the call that actually entered; not on a return from a copy.
 * @param {?object} sandbox - The capture taken on the way in
 */
export function opened(sandbox) {
  if (!returning) toast(t(worldNoticeKey(sandbox)));
}

// --- Going sideways -------------------------------------------------------------

/**
 * Called as the lesson closes with what it had borrowed: while branching it is
 * kept for the way back, and the reader's world is not put back (the copy is
 * the world now).
 * @param {object} saved - What leaveLessonScope() handed back
 * @returns {boolean} True when the branch took it
 */
export function take(saved) {
  if (!branching) return false;
  held = saved;
  return true;
}

/** Everything a return has to put back, taken before anything changes. */
function remember() {
  const payload = captureSandbox();
  if (!payload) return null;
  payload.b ??= [];
  return {
    payload,
    stage: stageMemo(),
    selected: state.selectedObject?.object?.id ?? null,
    density: surfaceClasses(),
    // A camera the lesson fitted is not the reader's; one they moved is.
    fit: fitWanted(),
    touched: state.cameraTouchedAt,
  };
}

/** Put a remembered world on the canvas: the full-state path, then what it leaves out. */
function apply(memo) {
  applying = true;
  try {
    command('applyShareState')(clone(memo.payload));
  } finally {
    applying = false;
  }
  applySurfaceClasses(memo.density);
  const body = allBodies().find(b => b.id === memo.selected);
  if (body) selectBody(body);
  // The recording holds the bodies of the world that was on screen.
  resetTimeline();
  // The camera in the payload is the one to keep: no fit may take it back.
  requestFit(false);
  state.cameraTouchedAt = Date.now();
}

/** Whether the lesson on screen can be branched from, and why not. */
export function exploreState(kit) {
  const lesson = host?.lesson();
  if (!lesson || !kit?.scene || ['portrait', 'quiet'].includes(kit.kind))
    return { shown: false };
  if (copy) return { shown: false };
  return {
    shown: true,
    withheld: branchWithheld(lesson.steps, lesson.step, lesson.visited),
  };
}

let lastKit = null;

/** Draw the Explore control for the step in force (called when a step is drawn). */
export function syncExplore(kit) {
  lastKit = kit;
  paintExplore();
}

function paintExplore() {
  const row = $('investigationExploreRow');
  const button = $('investigationExplore');
  const why = $('investigationExploreWhy');
  if (!row || !button) return;
  const s = exploreState(lastKit);
  row.hidden = !s.shown;
  if (!s.shown) return;
  button.textContent = t('inv.explore.button');
  button.title = t('inv.explore.hint');
  // Dimmed, not disabled: a disabled button cannot be reached, and its reason is read from it.
  if (s.withheld) button.setAttribute('aria-disabled', 'true');
  else button.removeAttribute('aria-disabled');
  if (s.withheld)
    button.setAttribute('aria-describedby', 'investigationExploreWhy');
  else button.removeAttribute('aria-describedby');
  if (why) {
    why.textContent = s.withheld ? t('inv.explore.withheld') : '';
    why.hidden = !s.withheld;
  }
}

/**
 * "Explore this scene freely": one press. Captures the lesson's full state,
 * closes the panel keeping the scene, and marks the world a copy.
 * @returns {Promise<boolean>} Whether the copy was made
 */
export async function explore() {
  const lesson = host?.lesson();
  if (!lesson || copy || branching || returning) return false;
  if (!exploreState(lastKit).shown || exploreState(lastKit).withheld)
    return false;
  const memo = remember();
  if (!memo) {
    toast(t('inv.explore.failed'));
    return false;
  }
  const was = lastOpen;
  branching = true;
  try {
    host.close();
  } finally {
    branching = false;
  }
  // The lesson's locks are released with its panel: remember what the reader
  // had, because the full state carries the values the lesson set.
  const released = Object.fromEntries(LESSON_OWNED.map(k => [k, SETTINGS[k]]));
  apply(memo);
  Object.assign(SETTINGS, released);
  command('syncPlacementAvailability')();
  copy = {
    memo,
    id: lesson.id,
    opts: was?.opts ?? {},
    sid: lesson.step.sid,
    scene: lesson.step.title,
    lesson: lesson.title,
  };
  paintBar();
  bar.querySelector('button')?.focus();
  return true;
}

// --- The chrome -----------------------------------------------------------------

/** The titles in the bar follow the language: resolved again from the ids, then drawn. */
async function renamed() {
  const c = copy;
  if (c) {
    try {
      const inv = await loadInvestigation(c.id);
      const n = {
        lesson: inv?.title,
        scene: inv?.steps.find(s => s.sid === c.sid)?.title,
      };
      if (copy === c)
        Object.assign(c, {
          scene: n.scene ?? c.scene,
          lesson: n.lesson ?? c.lesson,
        });
    } catch (err) {
      console.warn(err);
    }
  }
  paintBar();
}

function paintBar() {
  if (!copy) {
    bar?.setAttribute('hidden', '');
    document.body.classList.remove('exploring-copy');
    return;
  }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'explorationBar';
    bar.className = 'exploration-bar';
    bar.setAttribute('role', 'region');
    bar.innerHTML =
      '<p id="explorationText" role="status"></p>' +
      '<button type="button" class="ui-button" id="explorationBack"></button>' +
      '<button type="button" class="ui-button" id="explorationKeep"></button>';
    bar.querySelector('#explorationBack').onclick = back;
    bar.querySelector('#explorationKeep').onclick = keep;
    document.body.append(bar);
  }
  const text = bar.querySelector('#explorationText');
  const said = t('inv.explore.bar', { scene: copy.scene, lesson: copy.lesson });
  // Written once per copy, so a live region announces it once.
  if (text.textContent !== said) text.textContent = said;
  bar.setAttribute('aria-label', t('inv.explore.label'));
  const [again, stay] = bar.querySelectorAll('button');
  again.textContent = t('inv.explore.back');
  again.title = t('inv.explore.backHint');
  stay.textContent = t('inv.explore.keep');
  stay.title = t('inv.explore.keepHint');
  bar.hidden = false;
  document.body.classList.add('exploring-copy');
}

/** Leave the exploration: the chrome goes and what was kept for the way back is let go. */
function end() {
  copy = null;
  held = null;
  paintBar();
  paintExplore();
}

// --- Coming back ----------------------------------------------------------------

/**
 * "Back to the lesson": reopen at the step the lesson was left on, then put the
 * captured state back over the step's own scene.
 * @returns {Promise<boolean>} Whether the lesson is back
 */
export async function back() {
  const c = copy;
  if (!c || returning) return false;
  returning = true;
  let opened = false;
  try {
    const r = await host.open(c.id, c.opts);
    opened = Boolean(host.lesson());
    if (r?.ok === false || !opened) {
      toast(t('inv.explore.backFailed'));
      return false;
    }
    apply(c.memo);
    // The step's roles follow the bodies just restored: a stage by id, a bound step by its matchers.
    const onStage = (c.memo.stage?.entries.length ?? 0) > 0;
    if (onStage) adoptStage(c.memo.stage, allBodies());
    else requestFit(c.memo.fit);
    host.restored(onStage);
    // The settings came back with the payload, locks included: the panel only has to say so.
    command('syncPlacementAvailability')();
    state.cameraTouchedAt = c.memo.touched;
    returning = false;
    end();
    announce(t('inv.explore.returned'));
    // The button that was pressed is gone with the bar: focus goes to the lesson.
    $('investigationTitle')?.focus?.();
    return true;
  } catch (err) {
    console.warn(err);
    // A lesson half reopened and a copy cannot both be live: close the lesson,
    // keeping what it borrowed, and stand the copy up again.
    if (opened && host.lesson()) {
      branching = true;
      try {
        host.close();
      } catch (e) {
        console.warn(e);
      } finally {
        branching = false;
      }
      try {
        apply(c.memo);
      } catch (e) {
        console.warn(e);
      }
    }
    toast(t('inv.explore.backFailed'));
    bar?.querySelector('button')?.focus();
    return false;
  } finally {
    returning = false;
  }
}

/** "Keep this world": the copy becomes the ordinary sandbox world; the lesson stays where it was. */
export function keep() {
  if (!copy) return;
  end();
  toast(t('inv.explore.kept'));
  $('simulationCanvas')?.focus?.();
}
