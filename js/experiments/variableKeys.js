// =============================================================================
// Which settings count as an independent variable
// -----------------------------------------------------------------------------
// Split out of js/experiments/canonicalState.js so that a page which only needs
// the rule (the world link, js/shareState.js) does not fetch the whole of that
// module with it. canonicalState.js re-exports all three names.
// =============================================================================

/**
 * Settings that are not experimental variables.
 *
 * The rule this list encodes: a key belongs here only if changing it cannot
 * change a number the bench measures. Everything else counts as a variable,
 * because the failure that matters is the silent one - a student who changed
 * two things and was told they changed one.
 *
 * Note what is deliberately *absent*. `sim_speed` looks cosmetic and is not:
 * the render loop computes its timestep as `dt * sim_speed * 50 * DT`, so
 * halving the speed halves the integration step and changes the drift a run
 * reports. It is a numerical variable and the bench says so.
 */
export const COSMETIC_SETTINGS = new Set([
  'trail_length',
  'trail_style',
  'trail_color_mode',
  'drawing_style',
  'planet_base_color',
  'star_base_color',
  'star_density',
  'lensing_quality',
  'disk_doppler',
  'record_simulation',
  'input_object_type',
  'interactive_add',
  'dynamic_object_properties',
]);

/**
 * State that is emphatically not an experimental variable.
 *
 * Elapsed time, the timeline's recording buffers and anything about window
 * layout describe how long someone watched and how big their browser is. A
 * bench that counted those would warn about a second variable on every single
 * comparison, and a warning that always fires is a warning nobody reads.
 */
export const NON_VARIABLES = new Set([
  'elapsed',
  'sim_clock',
  'frame_count',
  'timeline_frames',
  'timeline_seconds',
  'paused',
  'camera',
  'zoom',
  'pan',
  'panel_layout',
  'rail_sections',
  'theme',
  'locale',
  'units',
]);

/** True for a settings key that counts as an independent variable. */
export const isVariableKey = key =>
  !key.startsWith('show_') &&
  !COSMETIC_SETTINGS.has(key) &&
  !NON_VARIABLES.has(key);
