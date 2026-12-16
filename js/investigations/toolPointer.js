// =============================================================================
// Pointing at an instrument's canvas (INTERACTION.md, `lesson.instrument`)
// -----------------------------------------------------------------------------
// Fetched by js/widgets.js's wireToolPointer when a step's instrument declares
// `pick` (the stellar lab and the stellar comparison), so a lesson with no such
// instrument never loads it. One press moves the controls the instrument names;
// the arrow keys step the same two controls; the canvas is a Tab stop. Its
// name, which says it can be pointed at, is js/widgets.js's labelToolCanvas.
// =============================================================================

/** The controls the arrow keys step on a pointable canvas: `pickAxes`, or `focus` for a column picked by a press. */
export const pickAxesOf = widget =>
  widget.pickAxes ||
  (widget.controls.some(c => c.id === 'focus') ? { x: 'focus' } : {});

/**
 * Let a widget be driven by pointing at its canvas, if it declares `pick`: the
 * hook gets a position in CSS pixels, writes into the values and goes through
 * paintTool like a slider. It names the two controls the arrow keys step, and
 * the canvas becomes focusable.
 * @param {Object} els - The panel's elements
 * @param {Object} widget - The widget being shown
 * @param {Object} spec - The step's tool spec
 * @param {Object} values - The control values, written in place
 * @param {Function} applied - The runner's own "a control moved" path
 * @param {AbortSignal} signal - Aborted when the step or the panel goes
 */
export function wireToolPointer(els, widget, spec, values, applied, signal) {
  const canvas = els.toolCanvas;
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');

  const at = event => {
    const box = canvas.getBoundingClientRect();
    return {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      width: box.width,
      height: box.height,
    };
  };
  const send = event => {
    if (widget.pick(values, at(event), spec)) {
      els.toolPresetNote.textContent = '';
      applied();
    }
  };

  let dragging = false;
  canvas.addEventListener(
    'pointerdown',
    event => {
      dragging = true;
      canvas.setPointerCapture?.(event.pointerId);
      canvas.focus({ preventScroll: true });
      send(event);
      event.preventDefault();
    },
    { signal }
  );
  canvas.addEventListener(
    'pointermove',
    event => {
      if (dragging) send(event);
    },
    { signal }
  );
  for (const end of ['pointerup', 'pointercancel']) {
    canvas.addEventListener(end, () => (dragging = false), { signal });
  }

  // An axis can run backwards on the canvas - the H-R diagram's temperature
  // increases to the LEFT - and the arrow keys have to follow the picture
  // rather than the slider, or pressing left makes the star cooler on a
  // diagram whose left-hand side is the hot one.
  const axes = pickAxesOf(widget);
  const xWay = axes.flipX ? -1 : 1;
  const yWay = axes.flipY ? -1 : 1;
  const STEPS = {
    ArrowLeft: [axes.x, -xWay],
    ArrowRight: [axes.x, xWay],
    ArrowDown: [axes.y, -yWay],
    ArrowUp: [axes.y, yWay],
  };
  canvas.addEventListener(
    'keydown',
    event => {
      const move = STEPS[event.key];
      if (!move || !move[0]) return;
      const control = widget.controls.find(c => c.id === move[0]);
      if (!control) return;
      // Shift is the coarse move, the way it is on a slider.
      const by = control.step * move[1] * (event.shiftKey ? 10 : 1);
      const next = Math.min(
        control.max,
        Math.max(control.min, Number(values[control.id]) + by)
      );
      if (next === values[control.id]) return;
      values[control.id] = next;
      els.toolPresetNote.textContent = '';
      applied();
      event.preventDefault();
    },
    { signal }
  );
}
