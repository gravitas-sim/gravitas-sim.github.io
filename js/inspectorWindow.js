// =============================================================================
// The inspector window: putting the card on screen, not what is on it
// -----------------------------------------------------------------------------
// Opening, closing, dragging and docking the object inspector, the pinned
// comparison cards and the header buttons (close, delete, maneuver, pin).
// Content is js/inspectorView.js, js/inspectorPanel.js and js/inspectorInfo.js.
//
// Fetched the first time a body is selected, by js/inspectorGate.js, which
// answers every call the rest of the application makes of the inspector until
// then and keeps what is not the card: the readout's minimize control, the
// reference-frame selector, the suppression flag and the maneuver planner's
// loader. Nothing may import this module statically but the gate's own
// dynamic import (tests/inspectorGate.test.js).
//
// Interface (CONTRIBUTING.md, Module boundaries): no context object, because
// nothing is needed from the coordinator. Exports: showObjectInspector,
// hideObjectInspector, wireInspectorControls (called once, by the gate, when
// this module arrives). This module never imports ui.js.
// Nothing here touches an element at import time (ui.js mounts the markup
// after the imports run), so every lookup is inside a function.
// =============================================================================

import {
  computeDockPosition,
  renderDetails,
  patchDetails,
  renderPinnedCard,
  setupEnergyTab,
  ensureChartReady,
  updateCurrentEnergyValues,
  updateEnergyChart,
  releaseEnergyChart,
} from './inspectorPanel.js';
import {
  clearObjectEnergyHistory,
  resetConservationBaseline,
  bumpWorldGeneration,
  world_to_screen,
} from './physics.js';
import { debugLog } from './utils.js';
import { starLookReady, loadStarLook } from './bodyDrawSky.js';
import {
  objectInfoFor,
  wireInspectorOverlayToggles,
  buildInspectorView,
  paintInspectorHeader,
  setupBodyEditListeners,
  isObjectStillInSimulation,
} from './inspectorView.js';
import { state, command } from './appState.js';
import { toast } from './notify.js';
import { t } from './i18n/index.js';
// A deletion goes on the sandbox's Undo stack where there is one.
import { recordDelete } from './history.js';
import { paintFollow } from './inspectorFollow.js';
import { keepNow, loadKit } from './sandboxKit.js';
import { EV_MANEUVER_REQUESTED, EV_ORBIT_HELPER_REQUESTED } from './names.js';

/**
 * What the gate (js/inspectorGate.js) holds that the card reads: the lesson's
 * suppression flag, the reference-frame selector's paint and the readout's
 * minimize control. Handed over by wireInspectorControls rather than imported,
 * so that the gate stays in the start-up chunk and this module is the only
 * thing in its own.
 */
let door = {
  isSuppressed: () => false,
  paintFrameControls: () => {},
  setupOverlayMinimize: () => {},
};

/**
 * Show the object inspector modal with detailed information about a physics object
 * @param {Object} object - Physics object to inspect
 * @param {string} type - Type of object (BlackHole, Star, Planet, etc.)
 */
const smallWordsReady = command('smallWordsReady');
const loadSmallWords = command('loadSmallWords');
const STAR_LOOK_TYPES = new Set(['Star', 'NeutronStar', 'WhiteDwarf']);
const SMALL_LOOK_TYPES = new Set(['Comet', 'Asteroid']);
let starLookSettled = false;

export const showObjectInspector = (object, type) => {
  // Check if splash screen is still active using both the global flag and our state variable
  if (!window.splashScreenEnded || window.isSplashActive) {
    debugLog(
      'Splash screen still active, completely ignoring showObjectInspector call'
    );
    return;
  }

  // Check if inspector element exists
  const objectInspector = document.getElementById('objectInspector');
  if (!objectInspector) {
    console.error('objectInspector element not found!');
    return;
  }

  // Check if we're already showing the same object
  if (
    state.inspector_open &&
    state.selectedObject &&
    state.selectedObject.object &&
    state.selectedObject.object.id === object.id &&
    state.selectedObject.type === type
  ) {
    debugLog('Inspector already open for this object, skipping');
    return;
  }

  // Store the current object for auto-updating
  state.selectedObject = { object, type };

  // A star, white dwarf or neutron star has rows whose words are fetched on the
  // first such selection (js/bodyDrawSky.js loadStarLook), and a comet or an
  // asteroid likewise (js/canvasSummary.js loadSmallWords). The card opens
  // when they are here, so no row ever shows a raw key; if the fetch fails it
  // opens without them and they appear when a later try lands.
  const lookLoad =
    STAR_LOOK_TYPES.has(type) && !starLookReady()
      ? loadStarLook
      : SMALL_LOOK_TYPES.has(type) && !smallWordsReady()
        ? loadSmallWords
        : null;
  if (lookLoad && !starLookSettled) {
    const open = () => {
      starLookSettled = true;
      try {
        if (state.selectedObject?.object === object)
          showObjectInspector(object, type);
      } finally {
        starLookSettled = false;
      }
    };
    lookLoad().then(open, open);
    return;
  }

  // The orbit is drawn on request now, from live elements, by the Orbit
  // geometry toggle (js/orbitGeometryOverlay.js); the circle this built once
  // at selection and froze is gone.

  // A guided lesson does its own reporting in its own panel, and the inspector
  // is a large floating card that lands squarely over the orbit the student has
  // just been asked to watch. Selection and the orbit overlay above still
  // happen - only the panel is withheld.
  if (door.isSuppressed()) return;

  const updateInspector = () => {
    if (!state.inspector_open || !state.selectedObject) return;

    // The selected object can be absorbed or merged away while the
    // inspector is open. Without this the panel keeps polling a detached
    // object and shows a frozen ghost, and the mass slider still acts on it.
    if (!isObjectStillInSimulation(state.selectedObject.object)) {
      hideObjectInspector();
      return;
    }

    // Skip updates if slider is being dragged
    if (state.sliderDragging) {
      return;
    }

    const info = objectInfoFor(
      state.selectedObject.object,
      state.selectedObject.type
    );
    if (!info) {
      console.error('Unknown object type:', state.selectedObject.type);
      return;
    }

    const inspectorTitle = document.getElementById('inspectorTitle');
    const detailsTabContent = document.getElementById('detailsTab');

    if (detailsTabContent && !detailsTabContent.dataset.keepWired) {
      // One listener for every row's Keep button (js/sandboxKit.js): the text
      // kept is what the row shows when the button is pressed.
      detailsTabContent.dataset.keepWired = '1';
      detailsTabContent.addEventListener('click', e => {
        const btn = e.target.closest?.('[data-keep]');
        if (!btn) return;
        const key = btn.dataset.keep;
        const item = key
          ? detailsTabContent
              .querySelector(`.insp-sum-value[data-sum="${key}"]`)
              ?.closest('.insp-sum-item')
          : btn.closest('.insp-prop');
        const label = item?.querySelector(
          '.insp-sum-label, .insp-prop-label'
        )?.textContent;
        const value = item?.querySelector(
          '.insp-sum-value, .insp-prop-value'
        )?.textContent;
        const body = state.selectedObject?.object?.name || '';
        keepNow(k => k.rowSpec(label ?? '', value ?? '', body));
      });
    }
    if (!inspectorTitle || !detailsTabContent) {
      // Silently return instead of logging error - elements may not exist during initialization
      return;
    }

    // The icon is a fixed string the info functions own; the title can be a
    // name the student typed or a shared world carried in, so it is text.
    const iconEl = document.createElement('span');
    iconEl.className = 'object-icon';
    iconEl.textContent = info.icon;
    inspectorTitle.replaceChildren(iconEl, document.createTextNode(info.title));

    // Check if this is a new object selection or just a real-time update
    const existingMassSlider = document.getElementById('bodyEditToggle');
    const currentObjectId =
      state.selectedObject && state.selectedObject.object
        ? String(state.selectedObject.object.id ?? 'unknown')
        : 'unknown';
    const sliderObjectId = existingMassSlider?.dataset?.objectId ?? 'unknown';
    const isNewObject =
      !existingMassSlider || sliderObjectId !== currentObjectId;

    if (isNewObject) {
      // Reset energy log when switching to a new object
      state.energyLog = [];
      const view = buildInspectorView(
        state.selectedObject.object,
        state.selectedObject.type,
        info
      );
      if (!view) return;
      paintInspectorHeader(view);
      detailsTabContent.innerHTML = renderDetails(view);
      // Anything on the panel can be kept: have the code ready for the press.
      loadKit().catch(() => {});

      // The edit form's listeners
      setupBodyEditListeners();

      wireInspectorOverlayToggles();

      // Store object ID for future reference
      const newMassSlider = document.getElementById('bodyEditToggle');
      if (newMassSlider && state.selectedObject.object) {
        newMassSlider.dataset.objectId = currentObjectId;
      }
    } else {
      // Ten times a second. Nothing is rebuilt: patchDetails walks the value
      // cells and writes only the ones whose text actually changed, so an open
      // "About this object", a focused control and a slider mid-drag all
      // survive. The old path replaced every row's innerHTML on every tick.
      const view = buildInspectorView(
        state.selectedObject.object,
        state.selectedObject.type,
        info
      );
      if (view) {
        paintInspectorHeader(view);
        if (!patchDetails(detailsTabContent, view)) {
          // The property list changed shape, which means the object became
          // something else. Rebuild rather than mismatch labels to values.
          detailsTabContent.innerHTML = renderDetails(view);
          setupBodyEditListeners();
          wireInspectorOverlayToggles();
        }
      }
    }

    // Update energy chart if energy tab is active
    const energyTab = document.querySelector(
      '.inspector-tab[data-tab="energy"]'
    );
    if (energyTab && energyTab.classList.contains('active')) {
      updateEnergyChart();
      updateCurrentEnergyValues();
    }
  };

  // Clear any existing update interval
  if (state.inspectorUpdateInterval) {
    clearInterval(state.inspectorUpdateInterval);
    state.inspectorUpdateInterval = null;
  }

  // Initial update. The card counts as open from here, so the first fill runs
  // now, before the panel is made visible, rather than on the first tick: with
  // the flag still false it returned at once and the panel showed its empty
  // header and no maneuver or Follow row state for a tenth of a second.
  state.inspector_open = true;
  updateInspector();
  if (!state.inspector_open) return; // the body left the simulation

  // Update current energy values immediately (even if energy tab isn't active)
  updateCurrentEnergyValues();

  // Set up auto-update interval
  state.inspectorUpdateInterval = setInterval(updateInspector, 100); // Update 10 times per second

  // Remove inline hide styles so CSS takes over
  [
    'display',
    'opacity',
    'visibility',
    'pointerEvents',
    'position',
    'left',
    'top',
    'zIndex',
  ].forEach(prop => {
    objectInspector.style[prop] = '';
  });

  // Show the inspector
  objectInspector.classList.add('visible');

  // Ensure the showUI class is also present (added after splash screen ends)
  if (!objectInspector.classList.contains('showUI')) {
    objectInspector.classList.add('showUI');
  }

  state.inspector_open = true;

  // Clear anything a previous drag left behind, then dock. No transform is
  // applied at all - the old translate(-50%, -50%) centering is what the drag
  // code then had to undo on every mousedown.
  objectInspector.style.left = '';
  objectInspector.style.top = '';
  objectInspector.style.transform = '';
  dockInspector(objectInspector);
  keepSelectedClear(objectInspector);
  layoutPinnedCards();

  // Set up mobile-friendly backdrop click to close
  setupInspectorBackdropClick();

  // Set up dragging functionality with a small delay to ensure proper positioning
  setTimeout(() => {
    setupInspectorDragging();
  }, 50);

  // Set up energy tab functionality
  setupEnergyTab();

  // Initialize energy chart immediately for new object selection
  // This ensures the chart is ready even if the energy tab isn't active
  setTimeout(() => {
    ensureChartReady();
    updateEnergyChart();
    updateCurrentEnergyValues();
  }, 100); // Small delay to ensure DOM elements are ready

  // Set up overlay minimize functionality
  door.setupOverlayMinimize();

  // The rail's "Selected object" option names the current selection, so it
  // changes whenever the selection does; so does the follow toggle.
  door.paintFrameControls();
  paintFollow();
};

// One way to select a body, installed rather than imported.
//
// Registered with the lesson port (js/widgetRuntime.js) by js/inspectorGate.js,
// which is what a selection calls before this module has been fetched.

export const hideObjectInspector = () => {
  const objectInspector = document.getElementById('objectInspector');
  if (!objectInspector) {
    console.error('objectInspector element not found');
    return;
  }
  objectInspector.classList.remove('visible');
  objectInspector.classList.remove('dragging');
  state.inspector_open = false;
  // The equal-area overlay deliberately survives: it is a thing the user turned
  // on to look at, and closing the panel that switched it on is not a request
  // to stop looking. It clears itself instead when the orbit it describes stops
  // being the orbit the body is on. See checkAreaSweepValidity.

  // Re-apply hide styles to ensure inspector stays hidden
  objectInspector.style.display = 'none';
  objectInspector.style.opacity = '0';
  objectInspector.style.visibility = 'hidden';
  objectInspector.style.pointerEvents = 'none';
  objectInspector.style.position = 'absolute';
  objectInspector.style.left = '-9999px';
  objectInspector.style.top = '-9999px';
  objectInspector.style.zIndex = '-9999';

  // Clear auto-update interval
  if (state.inspectorUpdateInterval) {
    clearInterval(state.inspectorUpdateInterval);
    state.inspectorUpdateInterval = null;
  }

  // Stop auto-refresh, reset chart state
  releaseEnergyChart();

  state.selectedObject = null;
  // The follow outlasts the card: on a phone the card covers the menu, and a
  // reader closes it to reach the frame control with the follow still on.
  // Selecting the body again shows the toggle pressed, and a Follow Mode or a
  // new world ends it.
  door.paintFrameControls();
};

// Add mobile-friendly backdrop click to close functionality
const setupInspectorBackdropClick = () => {
  const objectInspector = document.getElementById('objectInspector');
  if (!objectInspector) return;

  // Remove existing event listeners to prevent duplicates
  objectInspector.removeEventListener('click', handleInspectorBackdropClick);

  // Add backdrop click handler
  objectInspector.addEventListener('click', handleInspectorBackdropClick);
};

const handleInspectorBackdropClick = e => {
  // Only close if clicking on the inspector backdrop (not on content)
  if (e.target.id === 'objectInspector') {
    hideObjectInspector();
  }
};

// Dragging functionality for object inspector
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let initialLeft = 0;
let initialTop = 0;

const setupInspectorDragging = () => {
  const objectInspector = document.getElementById('objectInspector');
  const inspectorHeader = objectInspector?.querySelector('.inspector-header');

  if (!objectInspector || !inspectorHeader) return;

  // Remove existing listeners to prevent duplicates
  inspectorHeader.removeEventListener('mousedown', startDrag);
  document.removeEventListener('mousemove', drag);
  document.removeEventListener('mouseup', endDrag);

  // Add drag listeners
  inspectorHeader.addEventListener('mousedown', startDrag);
  document.addEventListener('mousemove', drag);
  document.addEventListener('mouseup', endDrag);

  // Touch support for mobile
  inspectorHeader.removeEventListener('touchstart', startDragTouch);
  document.removeEventListener('touchmove', dragTouch);
  document.removeEventListener('touchend', endDrag);

  inspectorHeader.addEventListener('touchstart', startDragTouch, {
    passive: false,
  }); // passive: false is required because startDragTouch calls preventDefault
  document.addEventListener('touchmove', dragTouch);
  document.addEventListener('touchend', endDrag);

  // The same move for one press at a time and for the keyboard (Prompt 278).
  import('./windowMove.js').then(m =>
    m.movable(
      objectInspector,
      objectInspector.querySelector('.inspector-controls'),
      { className: 'inspector-pin' }
    )
  );
};

// The inspector once had a minimize button. Nothing has referenced
// .inspector-minimize in the markup, the script or the stylesheet for some
// time, so the class checks that used to guard against dragging a collapsed
// panel guarded against a state that can no longer occur. The cursor is a
// stylesheet concern now.
//
// Note this is only the inspector's dead copy: setOverlayMinimized below still
// collapses the HUD readout, and that one is reachable.

const startDrag = e => {
  // The same guard startDragTouch has, and for a related reason. A press on
  // one of the header's own buttons is not a drag, and treating it as one
  // re-anchors the panel from its right/bottom edges to left/top on mousedown.
  // Where those anchors differ - a narrow window, where the stylesheet lays
  // the inspector out against the other edge - the panel moves a few pixels
  // out from under the pointer, mouseup lands somewhere else, and the browser
  // never synthesises a click at all. So Close, Pin and Delete did nothing on
  // a narrow window while working perfectly on a wide one, which is why this
  // outlived the touch fix.
  if (e.target?.closest?.('button, a, input, select, textarea')) return;

  e.preventDefault();

  const objectInspector = document.getElementById('objectInspector');

  isDragging = true;
  dragStartX = e.clientX;
  dragStartY = e.clientY;

  // Get the current visual position (after any transforms)
  const rect = objectInspector.getBoundingClientRect();

  // The inspector starts centered with transform: translate(-50%, -50%)
  // When we start dragging, we need to set the absolute position to match the current visual position
  // The rect.left and rect.top give us the actual visual position on screen
  initialLeft = rect.left;
  initialTop = rect.top;

  objectInspector.classList.add('dragging');

  // Pin the panel to where it already is before switching to left/top control.
  // There is no transform to cancel any more, but the right/bottom anchors from
  // the stylesheet have to give way or the panel fights the drag.
  objectInspector.style.left = initialLeft + 'px';
  objectInspector.style.top = initialTop + 'px';
  objectInspector.style.right = 'auto';
  objectInspector.style.bottom = 'auto';
};

const startDragTouch = e => {
  // A touch that landed on one of the header's own buttons is not a drag, and
  // treating it as one broke every control up there on a phone. Calling
  // preventDefault() on touchstart cancels the click the browser would have
  // synthesised, so the close, pin and delete buttons received the tap and did
  // nothing at all - on desktop the same handler is harmless, because
  // preventDefault() on mousedown does not cancel a click, which is why this
  // went unnoticed.
  if (e.target?.closest?.('button, a, input, select, textarea')) return;

  e.preventDefault();
  isDragging = true;
  const touch = e.touches[0];
  dragStartX = touch.clientX;
  dragStartY = touch.clientY;

  const objectInspector = document.getElementById('objectInspector');
  // Get the current visual position (after any transforms)
  const rect = objectInspector.getBoundingClientRect();

  // The inspector starts centered with transform: translate(-50%, -50%)
  // When we start dragging, we need to set the absolute position to match the current visual position
  // The rect.left and rect.top give us the actual visual position on screen
  initialLeft = rect.left;
  initialTop = rect.top;

  objectInspector.classList.add('dragging');

  // Pin the panel to where it already is before switching to left/top control.
  // There is no transform to cancel any more, but the right/bottom anchors from
  // the stylesheet have to give way or the panel fights the drag.
  objectInspector.style.left = initialLeft + 'px';
  objectInspector.style.top = initialTop + 'px';
  objectInspector.style.right = 'auto';
  objectInspector.style.bottom = 'auto';
};

const drag = e => {
  if (!isDragging) return;
  e.preventDefault();

  const objectInspector = document.getElementById('objectInspector');
  const deltaX = e.clientX - dragStartX;
  const deltaY = e.clientY - dragStartY;

  // Small threshold to prevent accidental drags
  if (Math.abs(deltaX) < 3 && Math.abs(deltaY) < 3) return;

  const newLeft = initialLeft + deltaX;
  const newTop = initialTop + deltaY;

  // Keep inspector within viewport bounds
  const rect = objectInspector.getBoundingClientRect();
  const maxLeft = window.innerWidth - rect.width;
  const maxTop = window.innerHeight - rect.height;

  const clampedLeft = Math.max(0, Math.min(newLeft, maxLeft));
  const clampedTop = Math.max(0, Math.min(newTop, maxTop));

  // Set position and remove transform immediately to prevent jumping
  objectInspector.style.left = clampedLeft + 'px';
  objectInspector.style.top = clampedTop + 'px';
  objectInspector.style.transform = 'none';
};

const dragTouch = e => {
  if (!isDragging) return;
  e.preventDefault();

  const touch = e.touches[0];
  const objectInspector = document.getElementById('objectInspector');
  const deltaX = touch.clientX - dragStartX;
  const deltaY = touch.clientY - dragStartY;

  // Small threshold to prevent accidental drags
  if (Math.abs(deltaX) < 3 && Math.abs(deltaY) < 3) return;

  const newLeft = initialLeft + deltaX;
  const newTop = initialTop + deltaY;

  // Keep inspector within viewport bounds
  const rect = objectInspector.getBoundingClientRect();
  const maxLeft = window.innerWidth - rect.width;
  const maxTop = window.innerHeight - rect.height;

  const clampedLeft = Math.max(0, Math.min(newLeft, maxLeft));
  const clampedTop = Math.max(0, Math.min(newTop, maxTop));

  // Set position and remove transform immediately to prevent jumping
  objectInspector.style.left = clampedLeft + 'px';
  objectInspector.style.top = clampedTop + 'px';
  objectInspector.style.transform = 'none';
};

const endDrag = () => {
  isDragging = false;
  const objectInspector = document.getElementById('objectInspector');
  if (objectInspector) {
    objectInspector.classList.remove('dragging');
  }
};

/**
 * Create a mass adjustment slider for the object inspector
 * @param {Object} object - The physics object
 * @param {string} type - The type of object
 * @returns {string} HTML string for the mass slider
 */
/**
 * Measure what is on screen and move the inspector out of its way.
 *
 * The decision itself lives in computeDockPosition; this half only gathers the
 * rectangles. The bottom-sheet layout on a phone (767px and under) is left alone: there the
 * panel is meant to cover things.
 *
 * @param {HTMLElement} panel - The inspector element
 */
const dockInspector = panel => {
  if (window.innerWidth <= 767) return;

  const visible = sel => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return null;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 ? r : null;
  };

  // The rail is revealed a fifth of a second after the splash ends, and
  // docking against a screen it has not reached yet is worse than not docking:
  // the fallback in computeDockPosition puts the panel at the viewport edge,
  // which is exactly where the rail then appears, and nothing moves it again
  // until a resize. One run in eight of the layering test, and any reader
  // quick enough to click a star on load. The stylesheet's own position
  // already clears the rail, so a measurement that cannot be taken is left
  // untaken.
  const rail = visible('#mainControls');
  if (!rail && document.getElementById('mainControls')) return;

  const { left, top, maxHeight } = computeDockPosition({
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    panelWidth: panel.offsetWidth,
    panelHeight: panel.offsetHeight,
    hud: visible('#overlay'),
    rail,
  });

  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
  panel.style.right = 'auto';
  panel.style.bottom = 'auto';
  // Never taller than the stylesheet allows; only shorter, when the position
  // it was given leaves less room than that.
  panel.style.maxHeight = `min(72vh, 640px, ${maxHeight}px)`;
};

/**
 * Keep the selected body out from under the card.
 *
 * The card never lies over the body it describes, at either width. If the body
 * sits under the card (or, on a phone, under the sheet that rises from the
 * bottom edge), the view is moved by the least that frees it: the pan, which is
 * the reader's own offset, is the only thing written. A body already clear is
 * left where it is, and the view is not touched again until the card changes
 * size or the selection changes.
 *
 * @param {HTMLElement} panel - The inspector element
 */
export const keepSelectedClear = panel => {
  const body = state.selectedObject?.object;
  const canvas = document.getElementById('simulationCanvas');
  if (!panel || !body?.pos || !canvas || !state.pan) return;
  const p = panel.getBoundingClientRect();
  if (p.width < 1 || p.height < 1) return;
  const c = canvas.getBoundingClientRect();
  if (!c.width || !c.height) return;
  const s = world_to_screen(body.pos);
  const x = c.left + (s.x * c.width) / canvas.width;
  const y = c.top + (s.y * c.height) / canvas.height;
  const margin = 28;
  const under =
    x >= p.left - margin &&
    x <= p.right + margin &&
    y >= p.top - margin &&
    y <= p.bottom + margin;
  if (!under) return;
  const phone = window.innerWidth <= 767;
  let tx = x;
  let ty = y;
  if (phone) {
    // Above the sheet, below the readout's row.
    const top = c.top + 72;
    ty = Math.max(top, Math.min(y, p.top - margin - 8));
    if (p.top - margin - 8 < top) ty = (top + p.top) / 2;
  } else {
    // Left of the card, clear of the readout column when there is room.
    tx = Math.max(c.left + 24, p.left - margin - 40);
  }
  state.pan.x += ((tx - x) * canvas.width) / c.width;
  state.pan.y += ((ty - y) * canvas.height) / c.height;
};

// --- Pinned comparison cards ------------------------------------------------
// One inspector answers "what is this?". Two answer "how do these differ?",
// which is the question a student actually has when they are looking at two
// planets. Pinning takes a copy of the current object's numbers and leaves it
// on screen while the main inspector moves on to whatever is selected next.
//
// The cards are read-only by design: see renderPinnedCard for why a second mass
// slider would collide with the first.
const pinnedInspectors = [];
let pinnedUpdateInterval = null;

// The Compare table (js/pinCompare.js) that stands with two or more pinned
// cards: one table of the same numbers, a column for each body. It is laid
// out with the cards, and is not one: nothing in it is draggable.
let compareEl = null;
let compareModule = null;
let comparing = false;

/**
 * Bring the Compare table up to date for the pinned bodies.
 *
 * @param {Array<{view: object}>} pins - Each pinned body's current view
 */
const syncCompareCard = pins => {
  if (comparing || (pins.length < 2 && !compareEl)) return;
  comparing = true;
  (compareModule
    ? Promise.resolve(compareModule)
    : import('./pinCompare.js').then(m => (compareModule = m))
  )
    .then(m =>
      m.syncCompare(
        document.getElementById('pinnedInspectors'),
        compareEl,
        pins
      )
    )
    .then(el => {
      const changed = el !== compareEl;
      compareEl = el;
      if (changed) layoutPinnedCards();
    })
    .catch(() => {})
    .finally(() => {
      comparing = false;
    });
};

/** The views of every pinned body as they stand. @returns {Array<{view: object}>} */
const pinnedViews = () =>
  pinnedInspectors
    .map(pin => ({
      view: buildInspectorView(
        pin.object,
        pin.type,
        objectInfoFor(pin.object, pin.type)
      ),
    }))
    .filter(pin => pin.view);

/**
 * Lay the pinned cards out beside the inspector.
 *
 * Beside rather than below, because that is the arrangement the comparison
 * needs: two sets of numbers at the same height, read across. Stacking them
 * under the panel put the first card's bottom edge 200px past the bottom of
 * the window.
 *
 * Cards fill a column downward from the panel's top edge and start a new column
 * further left when the next one would not fit, so pinning a fourth card never
 * pushes anything off screen.
 */
const layoutPinnedCards = () => {
  // The Compare table first, when there is one, then the cards in the order
  // they were pinned.
  const cards = () =>
    compareEl
      ? [{ el: compareEl, compare: true }, ...pinnedInspectors]
      : pinnedInspectors;
  const host = document.getElementById('pinnedInspectors');
  const main = document.getElementById('objectInspector');
  if (!host) return;

  const GAP = 10;
  const CARD_W = 300;
  const open = main && getComputedStyle(main).display !== 'none';

  // On a phone (767px and under) the inspector is a bottom sheet, so there is no "beside" to
  // work with: the cards take the top of the screen and the sheet keeps the
  // bottom. Anchoring to the sheet would stack them straight onto it.
  if (window.innerWidth <= 767) {
    // Below the Menu button and the readout, which a card at the very top of
    // the screen lay over (the Menu could not be pressed with a card pinned).
    let y = GAP;
    for (const sel of ['#mobileMenuToggle', '#overlay']) {
      const r = document.querySelector(sel)?.getBoundingClientRect();
      if (r && r.height > 0) y = Math.max(y, r.bottom + GAP);
    }
    for (const pin of cards()) {
      if (pin.placed) continue;
      pin.el.style.left = `${GAP}px`;
      pin.el.style.top = `${Math.round(y)}px`;
      y += pin.el.offsetHeight + GAP;
    }
    return;
  }

  const anchor = open ? main.getBoundingClientRect() : null;

  // With the panel open the cards start to its left; with it closed they take
  // the space the panel would have occupied.
  let right = anchor ? anchor.left - GAP : window.innerWidth - GAP;
  const topStart = anchor ? anchor.top : 96;
  let top = topStart;

  for (const pin of cards()) {
    if (pin.placed) continue;
    const h = pin.el.offsetHeight;
    const w = pin.compare ? pin.el.offsetWidth : CARD_W;
    if (top !== topStart && top + h > window.innerHeight - GAP) {
      // This column is full: start another one to the left.
      right -= w + GAP;
      top = topStart;
    }
    pin.el.style.left = `${Math.round(Math.max(GAP, right - w))}px`;
    pin.el.style.top = `${Math.round(
      Math.max(GAP, Math.min(top, window.innerHeight - h - GAP))
    )}px`;
    top += h + GAP;
  }
};

/** Remove a pinned card. @param {object} pin - The pin record */
const unpinInspector = pin => {
  const i = pinnedInspectors.indexOf(pin);
  if (i >= 0) pinnedInspectors.splice(i, 1);
  pin.el.remove();
  if (!pinnedInspectors.length && pinnedUpdateInterval) {
    clearInterval(pinnedUpdateInterval);
    pinnedUpdateInterval = null;
  }
  syncCompareCard(pinnedViews());
  layoutPinnedCards();
};

/** Pin the object the inspector is currently showing. */
const pinCurrentObject = () => {
  const sel = state.selectedObject;
  if (!sel?.object) return;
  // Pinning the same body twice would just stack two identical cards.
  if (pinnedInspectors.some(p => p.object === sel.object)) return;

  const info = objectInfoFor(sel.object, sel.type);
  const view = buildInspectorView(sel.object, sel.type, info);
  if (!view) return;

  const el = document.createElement('div');
  el.className = 'insp-pin';
  el.innerHTML = renderPinnedCard(view);
  document.getElementById('pinnedInspectors')?.appendChild(el);

  const pin = { el, object: sel.object, type: sel.type };
  pinnedInspectors.push(pin);
  el.querySelector('[data-pin-close]')?.addEventListener('click', () =>
    unpinInspector(pin)
  );
  makePinDraggable(pin);
  import('./windowMove.js').then(m =>
    m.movable(el, el.querySelector('.insp-pin-header'), {
      className: 'inspector-close',
      onMove() {
        // As a drag does: the card leaves the automatic column.
        pin.placed = true;
      },
    })
  );
  // The main inspector's ticker stops when it closes. A pinned card has to
  // outlive that, so the cards run their own.
  if (!pinnedUpdateInterval) {
    pinnedUpdateInterval = setInterval(updatePinnedInspectors, 100);
  }
  syncCompareCard(pinnedViews());
  layoutPinnedCards();
};

/**
 * Let a pinned card be dragged by its header.
 *
 * Once dragged it stops taking part in the automatic column layout: the user
 * has said where they want it, and having it jump back the next time another
 * card is pinned would undo that.
 *
 * @param {object} pin - The pin record
 */
const makePinDraggable = pin => {
  const header = pin.el.querySelector('.insp-pin-header');
  if (!header) return;
  header.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    const rect = pin.el.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    pin.placed = true;
    const move = ev => {
      pin.el.style.left = `${Math.round(
        Math.min(
          Math.max(4, ev.clientX - offsetX),
          window.innerWidth - rect.width - 4
        )
      )}px`;
      pin.el.style.top = `${Math.round(
        Math.min(Math.max(4, ev.clientY - offsetY), window.innerHeight - 40)
      )}px`;
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    e.preventDefault();
  });
};

/**
 * Refresh every pinned card, and drop any whose object has left the world.
 *
 * Called from the same tick as the main inspector, so a pinned card is as live
 * as the panel it was copied from.
 */
const updatePinnedInspectors = () => {
  if (!pinnedInspectors.length) return;
  const views = [];
  for (const pin of [...pinnedInspectors]) {
    if (!isObjectStillInSimulation(pin.object)) {
      unpinInspector(pin);
      continue;
    }
    const info = objectInfoFor(pin.object, pin.type);
    const view = buildInspectorView(pin.object, pin.type, info);
    if (!view) continue;
    views.push({ view });
    if (!patchDetails(pin.el, view)) {
      pin.el.innerHTML = renderPinnedCard(view);
      pin.el
        .querySelector('[data-pin-close]')
        ?.addEventListener('click', () => unpinInspector(pin));
    }
  }
  syncCompareCard(views);
};

/**
 * Delete a body as one Undo entry, with no confirmation (Undo brings it back).
 *
 * The world is marked hand-edited, so a seeded link made afterwards does not
 * rebuild the deleted body; the conservation baseline is taken again, so the
 * drift readout counts from the world without it.
 *
 * @param {Object} object - The body
 * @param {string} type - Its type name, for the notice
 */
export function deleteBody(object, type) {
  // Clear energy history for the object being deleted
  if (object.id) {
    clearObjectEnergyHistory(object.id);
    debugLog(`Cleared energy history for deleted ${type}: ${object.id}`);
  }
  recordDelete(object);
  // Mark the object as dead so it gets removed in the next physics update
  object.alive = false;
  command('markWorldTouched')();
  resetConservationBaseline();
  bumpWorldGeneration();
  toast(t('edit.deleted', { name: object.name || type }));
  debugLog(`Deleted ${type}: ${object.id}`);
}

/**
 * Wire the header buttons and the resize handler, and take what the gate holds.
 * Called once, by js/inspectorGate.js, when this module arrives.
 *
 * @param {{isSuppressed: Function, paintFrameControls: Function,
 *   setupOverlayMinimize: Function}} services - See `door`
 */
export function wireInspectorControls(services) {
  door = services;
  // Button event handlers
  document.getElementById('inspectorClose').onclick = hideObjectInspector;
  const inspectorCloseChip = document.getElementById('inspectorCloseChip');
  if (inspectorCloseChip) inspectorCloseChip.onclick = hideObjectInspector;

  // Delete object functionality
  const deleteSelectedObject = () => {
    if (state.selectedObject && state.selectedObject.object) {
      deleteBody(state.selectedObject.object, state.selectedObject.type);
      // Close the inspector
      hideObjectInspector();
    }
  };

  document.getElementById('inspectorDelete').onclick = deleteSelectedObject;

  // The maneuver planner, opened from the body it is about. Deliberately not a
  // rail chip: the Tools group already fills the height it has, and a burn is a
  // thing you do to a particular object rather than a tool you reach for in the
  // abstract. Lazy - most visitors never plan one.
  const inspectorManeuverBtn = document.getElementById('inspectorManeuver');
  if (inspectorManeuverBtn) {
    // An event rather than a call: watchForManeuver (below) answers it, like
    // the bench's rail button, so a button here need not know how the planner
    // is loaded.
    inspectorManeuverBtn.onclick = () => {
      const target = state.selectedObject?.object;
      if (!target) return;
      window.dispatchEvent(
        new CustomEvent(EV_MANEUVER_REQUESTED, {
          detail: { bodyId: target.id },
        })
      );
    };
  }
  // The Orbit helper, opened about this body as the primary. An event, as the
  // planner's is: js/placement.js answers it and loads the panel on first use.
  const inspectorOrbitBtn = document.getElementById('inspectorOrbitHelper');
  if (inspectorOrbitBtn) {
    inspectorOrbitBtn.onclick = () => {
      const target = state.selectedObject?.object;
      if (!target) return;
      window.dispatchEvent(
        new CustomEvent(EV_ORBIT_HELPER_REQUESTED, {
          detail: { bodyId: target.id, trigger: inspectorOrbitBtn },
        })
      );
    };
  }
  const inspectorPinBtn = document.getElementById('inspectorPin');
  if (inspectorPinBtn) inspectorPinBtn.onclick = pinCurrentObject;
  // Cards are positioned in viewport coordinates against the inspector's edge,
  // so a resize has to re-run the layout or they end up off screen.
  window.addEventListener('resize', () => {
    const panel = document.getElementById('objectInspector');
    // A window that narrows can push a docked panel over the readout it was
    // measured to clear, so the measurement has to be redone.
    if (panel && state.inspector_open) {
      dockInspector(panel);
      keepSelectedClear(panel);
    }
    layoutPinnedCards();
  });
  // "All properties" opening or shutting changes the card's height: the
  // choice is kept for the next body, and the view is moved again if the card
  // now lies over the body. A toggle event does not bubble, so it is caught on
  // the way down.
  document.getElementById('detailsTab')?.addEventListener(
    'toggle',
    event => {
      if (event.target?.id !== 'inspectorMore') return;
      // A card drawn already open fires this event too, with nothing changed:
      // only a change from what the card was drawn with is the reader's, and
      // only that moves the view.
      const was = state.inspectorMoreOpen ?? window.innerWidth > 767;
      state.inspectorMoreOpen = event.target.open;
      if (event.target.open === was) return;
      const panel = document.getElementById('objectInspector');
      if (panel && state.inspector_open) keepSelectedClear(panel);
    },
    true
  );
}
