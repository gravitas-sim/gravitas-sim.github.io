// =============================================================================
// Placement previews
// -----------------------------------------------------------------------------
// What the pointer is about to create, and whether a drawn area-sweep overlay
// still describes the orbit it was drawn for. Three pure functions over the
// view state and the body arrays - no DOM, no panels, no listeners.
//
// They lived in js/ui.js, and js/render.js imported them from there. That was
// the last thing the renderer wanted from the coordinator, and it closed a
// cycle: js/ui.js imports js/render.js for the starfield. The renderer now
// imports this module and does not import js/ui.js at all.
// =============================================================================

import { planets, asteroids, comets, gas_giants } from './physics.js';
import { orbitalElements } from './orbital.js';
import { state, SETTINGS } from './appState.js';

/**
 * The one launch rule: a drag, in world units, times LAUNCH_SCALE, for every
 * input (mouse, touch, keyboard, preview). 1.5 is the scale the typed launch is
 * recorded against ("a typed launch is the recorded drag").
 */
export const LAUNCH_SCALE = 1.5;

/**
 * @param {{x: number, y: number}} start - Where the press or aim began, world
 * @param {{x: number, y: number}} end - Where it ended or is aimed, world
 * @returns {{x: number, y: number}} The launch velocity
 */
export const launchVelocity = (start, end) => ({
  x: (end.x - start.x) * LAUNCH_SCALE,
  y: (end.y - start.y) * LAUNCH_SCALE,
});

// How far the orbit may drift before the drawn wedges stop describing it.
// Generous enough to survive ordinary integrator wobble, tight enough that a
// collision, a mass change or a slingshot retires the overlay immediately.
const SWEEP_STALE_FRACTION = 0.06;

/**
 * Retire the equal-area overlay once it no longer matches the real orbit.
 *
 * The overlay is a snapshot of one particular ellipse. If the body is absorbed,
 * flung onto a different orbit, or has its mass changed, the wedges become a
 * picture of an orbit nothing is on, which is worse than showing nothing.
 *
 * @returns {boolean} True if the overlay is still valid
 */
export const checkAreaSweepValidity = () => {
  const ov = state.areaSweepOverlay;
  if (!ov.active) return false;

  const body = [...planets, ...asteroids, ...comets, ...gas_giants].find(
    o => o.id === ov.objectId
  );
  const parent = ov.parent;
  if (!body || body.alive === false || !parent || parent.alive === false) {
    ov.active = false;
    return false;
  }
  if (ov.a === undefined) return true; // built before this data was recorded

  const el = orbitalElements(body, parent, SETTINGS.gravitational_constant);
  if (!el || !el.bound) {
    ov.active = false;
    return false;
  }
  const dA = Math.abs(el.a - ov.a) / Math.max(ov.a, 1e-9);
  const dE = Math.abs(el.e - ov.e);
  if (dA > SWEEP_STALE_FRACTION || dE > SWEEP_STALE_FRACTION) {
    ov.active = false;
    ov.wedges = [];
    ov.orbitPoints = [];
    return false;
  }
  return true;
};

// Expose drag preview for rendering: returns { position, velocity } or null.
// The velocity is the launch rule's (above), the one every input
// releases with.
export function getDragPreview() {
  if (!state.isDragging) return null;
  const position = { ...state.dragStart };
  const velocity = launchVelocity(state.dragStart, state.dragCurrent);
  return { position, velocity };
}

// The engine-side half of the preview (the world snapshot, the engine's step
// done on copies, the circular snap) is a lazy chunk, fetched on the first
// armed press; until it arrives nothing is drawn, which is a few frames.
let launchPreviewModule = null;
let launchPreviewLoading = null;

/**
 * Fetch the launch preview's code (a press of an armed placement calls it).
 * @returns {Promise<object>} The module (js/launchPreview.js)
 */
export function ensureLaunchPreview() {
  launchPreviewLoading ??= import('./launchPreview.js')
    .then(m => {
      launchPreviewModule = m;
      return m;
    })
    .catch(err => {
      // Offline before the idle install: no preview, placement still works.
      launchPreviewLoading = null;
      throw err;
    });
  launchPreviewLoading.catch(() => {});
  return launchPreviewLoading;
}

/** The loaded module, or null while it is still on its way. */
export const loadedLaunchPreview = () => launchPreviewModule;

// Compute the preview of what releasing now will do, from the hold state: the
// engine's law on copies of the sources it sums, the sources moving as the
// engine moves them, no boost, and a circular snap (the helper's rule) when the
// drag lies within the cone of the circular direction. The same for a mouse, a
// touch and the keyboard's aim: each sets the hold state.
export function getOrbitPreview() {
  // The Orbit helper's dialog is open: draw the orbit it would place.
  if (state.orbit_helper.request && !state.isHolding) {
    if (!launchPreviewModule) {
      ensureLaunchPreview();
      return null;
    }
    return launchPreviewModule.helperPreview(state.orbit_helper.request);
  }
  if (!state.isHolding || !state.holdStart || !state.holdCurrent) return null;
  if (!launchPreviewModule) {
    ensureLaunchPreview();
    return null;
  }
  const start = { x: state.holdStart.x, y: state.holdStart.y };
  const vel = launchVelocity(start, state.holdCurrent);
  const p = launchPreviewModule.launchPreview({
    start,
    vel,
    type: SETTINGS.input_object_type,
  });
  if (p?.snapped) {
    state.stickyOrbit.active = true;
    state.stickyOrbit.centralId = p.snap.primaryId ?? null;
    state.stickyOrbit.snappedVel = { ...p.snap.vel };
  } else {
    state.stickyOrbit.active = false;
    state.stickyOrbit.centralId = null;
    state.stickyOrbit.snappedVel = null;
  }
  return p;
}
