// =============================================================================
// The one launch rule: how far a gesture was dragged becomes a speed
// -----------------------------------------------------------------------------
// A body placed by dragging (mouse), by a long press and drag (touch), by the
// keyboard's aim or by the preview that shows what release will do gets its
// launch velocity from the same expression: the drag, in world units, times
// LAUNCH_SCALE. Before this file the mouse release and the keyboard used 1.5,
// the touch release 3 and the preview 3, so a mouse launch ran at half the
// speed its preview showed. 1.5 is the scale the typed launch is recorded
// against (e2e/interactionContract.spec.js: "a typed launch is the recorded
// drag"), so it is the one kept.
//
// The precise dialog takes the launch vector itself (it has no drag to scale),
// so a typed velocity is the speed a drag of |v| / LAUNCH_SCALE would give.
// Pure, no imports: the start-up path and the tests both read it.
// =============================================================================

/** World-unit speed per world unit of drag, for every input. */
export const LAUNCH_SCALE = 1.5;

/**
 * The launch velocity of a drag.
 * @param {{x: number, y: number}} start - Where the press or aim began, world
 * @param {{x: number, y: number}} end - Where it was released or is aimed, world
 * @returns {{x: number, y: number}} The initial velocity, world units
 */
export const launchVelocity = (start, end) => ({
  x: (end.x - start.x) * LAUNCH_SCALE,
  y: (end.y - start.y) * LAUNCH_SCALE,
});

/**
 * The drag that would give a speed: the inverse of launchVelocity's length.
 * @param {number} speed - A launch speed, world units
 * @returns {number} The drag length, world units
 */
export const dragForSpeed = speed => speed / LAUNCH_SCALE;
