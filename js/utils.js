// Utility functions for Gravitas simulation

// =============================================================================
// COLOR UTILITIES
// =============================================================================

/**
 * Convert hex color to RGB object
 * @param {string} hex - Hex color string (e.g., "#ff0000")
 * @returns {Object} RGB object with r, g, b properties
 */
export const hexToRgb = hex => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

/**
 * Interpolate between two colors
 * @param {Object} color1 - First RGB color
 * @param {Object} color2 - Second RGB color
 * @param {number} factor - Interpolation factor (0-1)
 * @returns {Object} Interpolated RGB color
 */
export const lerpColor = (color1, color2, factor) => {
  const f = Math.max(0, Math.min(1, factor));
  return {
    r: Math.round(color1.r + (color2.r - color1.r) * f),
    g: Math.round(color1.g + (color2.g - color1.g) * f),
    b: Math.round(color1.b + (color2.b - color1.b) * f),
  };
};

/**
 * The near-hole tint, stated once.
 *
 * **A drawing effect for emphasis. It is not a temperature and not a redshift:**
 * nothing is heated and no light is shifted. A body is blended toward a
 * warning color as it comes close to a black hole, so a close approach stands
 * out on a crowded screen. The rule is one function of one quantity:
 *
 *   the distance to the nearest hole, as a multiple of that hole's *model*
 *   radius (the radius the simulation runs on and draws, not 2GM/c^2),
 *
 *   tint = 0                            at TINT_REACH_RADII radii and beyond,
 *   tint = 1 - distance / (REACH * R)   inside, so it grows steadily to full
 *                                       strength at the hole's centre.
 *
 * It was three thresholds in world units (300 for planets, giants and neutron
 * stars, 200 for white dwarfs and debris), which put the edge of the tint a
 * fixed 3 AU out for a stellar hole and inside the horizon for a large one.
 * One reach for every kind of body, in the hole's own radii, keeps the same
 * picture at every mass; for the ten-solar-mass hole of black-hole-lab (model
 * radius 16) the reach is 320 world units, close to the 300 it replaced.
 *
 * What differs by kind of body is only the color it is blended toward, named
 * below, so that "what turned pink" is a statement about the kind of thing and
 * not a second rule.
 */
export const TINT_REACH_RADII = 20;

/** The colors a kind of body is blended toward near a hole. Illustration. */
export const TINT_TARGETS = Object.freeze({
  /** Planets and giants. */
  warning: Object.freeze({ r: 255, g: 0, b: 0 }),
  /** Neutron stars and white dwarfs. */
  remnant: Object.freeze({ r: 255, g: 255, b: 255 }),
  /** Debris. */
  debris: Object.freeze({ r: 255, g: 100, b: 0 }),
});

/**
 * How strong the tint is at one distance from one hole.
 *
 * Pure: a number in, a number out, the same for every kind of body.
 *
 * @param {number} distance - Distance from the hole's centre, world units
 * @param {number} holeRadius - The hole's model radius, world units
 * @returns {number} 0 to 1: 0 at TINT_REACH_RADII radii or more, never
 *   increasing with distance, 1 at the centre
 */
export const nearHoleTint = (distance, holeRadius) => {
  if (!(holeRadius > 0) || !(distance >= 0)) return 0;
  const reach = TINT_REACH_RADII * holeRadius;
  return Math.max(0, Math.min(1, 1 - distance / reach));
};

/**
 * Compute dynamic color based on proximity to black holes
 * @param {string} base_color_hex - Base color in hex format
 * @param {Object} pos - Position object with x, y properties
 * @param {Array} bh_list - Array of black hole objects (pos and radius)
 * @param {Object} target_color - Target RGB color to blend towards
 * @param {Object} settings - Settings object (optional, for compatibility)
 * @returns {string} RGB color string
 */
export const computeDynamicColor = (
  base_color_hex,
  pos,
  bh_list,
  target_color = TINT_TARGETS.warning,
  settings = null
) => {
  // Check if dynamic colors are enabled (original behavior)
  if (settings && !settings.dynamic_object_properties) return base_color_hex;
  if (!bh_list || bh_list.length === 0) return base_color_hex;

  // The strongest tint any hole gives: the nearest in its own radii, not in
  // world units, so a large hole's reach is larger.
  let f = 0;
  for (const bh of bh_list) {
    const dx = pos.x - bh.pos.x;
    const dy = pos.y - bh.pos.y;
    const here = nearHoleTint(Math.sqrt(dx * dx + dy * dy), bh.radius);
    if (here > f) f = here;
  }
  const base_color = hexToRgb(base_color_hex);
  if (!base_color) return base_color_hex;

  const final_color = lerpColor(base_color, target_color, f);
  return `rgb(${final_color.r}, ${final_color.g}, ${final_color.b})`;
};

// =============================================================================
// MATHEMATICAL UTILITIES
// =============================================================================

/**
 * Clamp a value between min and max
 * @param {number} value - Value to clamp
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Clamped value
 */
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Linear interpolation between two values
 * @param {number} a - First value
 * @param {number} b - Second value
 * @param {number} t - Interpolation factor (0-1)
 * @returns {number} Interpolated value
 */
export const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);

/**
 * Calculate distance between two points
 * @param {Object} p1 - First point with x, y properties
 * @param {Object} p2 - Second point with x, y properties
 * @returns {number} Distance
 */
export const distance = (p1, p2) => {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  return Math.sqrt(dx * dx + dy * dy);
};

// =============================================================================
// RANDOM UTILITIES
// =============================================================================

// =============================================================================
// COORDINATE TRANSFORMATION UTILITIES
// =============================================================================

/**
 * Convert world coordinates to screen coordinates
 * @param {Object} worldPos - World position with x, y properties
 * @param {Object} state - State object with zoom, pan properties
 * @param {Object} canvas - Canvas object with width, height properties
 * @returns {Object} Screen position with x, y properties
 */
export const worldToScreen = (worldPos, state, canvas) => {
  // The reference frame is subtracted here rather than folded into the pan, so
  // a user who has panned somewhere keeps that pan when they change frames.
  const off = state.frameOffset;
  let x = worldPos.x - (off ? off.x : 0);
  let y = worldPos.y - (off ? off.y : 0);
  // A rotating frame turns by minus its angle, the same turn the canvas
  // transform applies (js/render.js), so what is placed here and what is drawn
  // there agree.
  const r = state.frameRotation;
  if (r) [x, y] = [r.cos * x + r.sin * y, -r.sin * x + r.cos * y];
  return {
    x: x * state.zoom + state.pan.x + canvas.width / 2,
    y: -y * state.zoom + state.pan.y + canvas.height / 2,
  };
};

/**
 * Convert screen coordinates to world coordinates
 * @param {Object} screenPos - Screen position with x, y properties
 * @param {Object} state - State object with zoom, pan properties
 * @param {Object} canvas - Canvas object with width, height properties
 * @returns {Object} World position with x, y properties
 */
export const screenToWorld = (screenPos, state, canvas) => {
  const off = state.frameOffset;
  let x = (screenPos.x - state.pan.x - canvas.width / 2) / state.zoom;
  let y = -(screenPos.y - state.pan.y - canvas.height / 2) / state.zoom;
  const r = state.frameRotation;
  if (r) [x, y] = [r.cos * x - r.sin * y, r.sin * x + r.cos * y];
  return { x: x + (off ? off.x : 0), y: y + (off ? off.y : 0) };
};

// The bodies a "frame the scene" view fits, their centre of mass and reach:
// all but real outliers (beyond FRAME_OUTLIER median reaches from the median
// position, holding under a tenth of the mass), debris only when it is all
// there is. Why, and the scenes it was measured on: js/view3d.js focusScene.
export const FRAME_OUTLIER = 50;
const placed = b => b && Number.isFinite(b.pos?.x) && Number.isFinite(b.pos?.y);
const mid = v => v.sort((p, q) => p - q)[(v.length - 1) >> 1];
const centreOf = bs => {
  let m = 0;
  let x = 0;
  let y = 0;
  for (const b of bs) {
    const w = b.mass > 0 ? b.mass : 0;
    m += w;
    x += b.pos.x * w;
    y += b.pos.y * w;
  }
  if (m > 0) return { x: x / m, y: y / m, m };
  for (const b of bs) ((x += b.pos.x), (y += b.pos.y));
  return { x: x / bs.length, y: y / bs.length, m };
};
export const framedBodies = bodies => {
  const bs = bodies.filter(placed);
  if (bs.length < 10) return bs;
  const cx = mid(bs.map(b => b.pos.x));
  const cy = mid(bs.map(b => b.pos.y));
  const reach = b => Math.hypot(b.pos.x - cx, b.pos.y - cy);
  const reaches = bs.map(reach);
  // Over half the bodies at the median position would make the median reach
  // 0: the median of the others' reaches instead (a mean would be pulled out
  // by the very body it should catch).
  const typical = mid(reaches.slice()) || mid(reaches.filter(r => r > 0));
  const limit = typical * FRAME_OUTLIER;
  if (!(limit > 0)) return bs;
  const { m } = centreOf(bs);
  return bs.filter(b => reach(b) <= limit || (m > 0 && b.mass >= m / 10));
};
export const sceneFrame = bodies => {
  const solid = bodies.filter(b => b && b.kind !== 'Debris');
  const bs = framedBodies(solid.some(placed) ? solid : bodies);
  if (!bs.length) return null;
  const center = centreOf(bs);
  // How far the framed bodies reach from their centre of mass on each axis,
  // so a view centred on it can be sized to hold them all.
  const half = { x: 0, y: 0 };
  for (const b of bs) {
    half.x = Math.max(half.x, Math.abs(b.pos.x - center.x));
    half.y = Math.max(half.y, Math.abs(b.pos.y - center.y));
  }
  return { bodies: bs, center, half };
};

/**
 * Calculate orbital velocity for circular orbit
 * @param {number} centralMass - Mass of central object
 * @param {number} distance - Orbital distance
 * @param {number} G - Gravitational constant
 * @returns {number} Orbital velocity
 */
export const orbitalVelocity = (centralMass, distance, G) => {
  return Math.sqrt((G * centralMass) / distance);
};

/**
 * Calculate escape velocity
 * @param {number} mass - Mass of object
 * @param {number} radius - Radius from center
 * @param {number} G - Gravitational constant
 * @returns {number} Escape velocity
 */
export const escapeVelocity = (mass, radius, G) => {
  return Math.sqrt((2 * G * mass) / radius);
};

/**
 * Calculate Schwarzschild radius (event horizon)
 * @param {number} mass - Mass of object
 * @param {number} G - Gravitational constant
 * @param {number} c - Speed of light
 * @returns {number} Schwarzschild radius
 */
export const schwarzschildRadius = (mass, G, c) => {
  return (2 * G * mass) / (c * c);
};

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Debounce function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Format number with appropriate units
 * @param {number} value - Value to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted string
 */
export const formatNumber = (value, decimals = 2) => {
  const absValue = Math.abs(value);
  if (absValue >= 1e9) return (value / 1e9).toFixed(decimals) + 'B';
  if (absValue >= 1e6) return (value / 1e6).toFixed(decimals) + 'M';
  if (absValue >= 1e3) return (value / 1e3).toFixed(decimals) + 'K';
  return value.toFixed(decimals);
};

/**
 * Deep clone an object
 * @param {*} obj - Object to clone
 * @returns {*} Cloned object
 */
export const deepClone = obj => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));
  if (typeof obj === 'object') {
    const cloned = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }
  return obj;
};

// =============================================================================
// ENERGY CALCULATIONS
// =============================================================================

/**
 * Calculate kinetic energy of a body
 * @param {Object} body - The body with mass and velocity properties
 * @returns {number} Kinetic energy
 */
export const kineticEnergy = body => {
  const velocity = Math.sqrt(body.vel.x * body.vel.x + body.vel.y * body.vel.y);
  return 0.5 * body.mass * velocity * velocity;
};

// =============================================================================
// CONSTANTS
// =============================================================================

export const CONSTANTS = {
  // Mathematical constants
  PI: Math.PI,
  TWO_PI: 2 * Math.PI,
  HALF_PI: Math.PI / 2,

  // Physics constants (simplified for simulation)
  GRAVITATIONAL_CONSTANT: 6.6743e-11, // m³/kg/s²
  SPEED_OF_LIGHT: 299792458, // m/s

  // Astronomical constants
  SOLAR_MASS: 1.989e30, // kg
  EARTH_MASS: 5.972e24, // kg
  JUPITER_MASS: 1.898e27, // kg

  // Conversion factors
  AU_TO_METERS: 1.496e11, // m
  PARSEC_TO_METERS: 3.086e16, // m
  LIGHT_YEAR_TO_METERS: 9.461e15, // m

  // Color constants
  COLORS: {
    BLACK: '#000000',
    WHITE: '#FFFFFF',
    RED: '#FF0000',
    GREEN: '#00FF00',
    BLUE: '#0000FF',
    YELLOW: '#FFFF00',
    CYAN: '#00FFFF',
    MAGENTA: '#FF00FF',
    ORANGE: '#FFA500',
    PURPLE: '#800080',
  },
};

/**
 * Whether verbose diagnostic logging is enabled.
 * Off by default; enable from the console with `localStorage.gravitasDebug = 1`
 * (or `window.GRAVITAS_DEBUG = true`) and reload.
 * @returns {boolean} True when debug logging should be emitted
 */
export const isDebugEnabled = () => {
  if (typeof window === 'undefined') return false;
  if (window.GRAVITAS_DEBUG === true) return true;
  try {
    return window.localStorage?.getItem('gravitasDebug') === '1';
  } catch {
    return false; // Storage can throw in private/sandboxed contexts
  }
};

/**
 * console.log that only emits when debug logging is enabled.
 * @param {...any} args - Values to log
 */
export const debugLog = (...args) => {
  if (isDebugEnabled()) console.log(...args);
};

// =============================================================================
// Solar-unit notation
// -----------------------------------------------------------------------------
// Astronomical convention writes the Sun symbol as a subscript: M⊙, R⊙, L⊙.
// The DOM can express that with <sub>; canvas text cannot, so the glyph is
// drawn separately at a reduced size and dropped below the baseline.
// =============================================================================

/** Astronomical body symbols used as unit subscripts. */
export const SUN_SYMBOL = '\u2609'; // ☉
export const EARTH_SYMBOL = '\u2295'; // ⊕
export const JUPITER_SYMBOL = '\u2643'; // ♃

/**
 * Solar-unit label as HTML, with the Sun symbol correctly subscripted.
 * @param {number|string} value - The numeric part, already formatted
 * @param {string} [base] - Quantity letter: 'M' mass, 'R' radius, 'L' luminosity
 * @returns {string} HTML string, e.g. "1.40 M<sub>⊙</sub>"
 */
export const solarHTML = (value, base = 'M', symbol = SUN_SYMBOL) =>
  `${value} ${base}<sub class="solar-sub">${symbol}</sub>`;

/**
 * Earth-unit label as HTML, subscripted the same way.
 * @param {number|string} value - The numeric part, already formatted
 * @param {string} [base] - Quantity letter
 * @returns {string} HTML string, e.g. "5.97 M<sub>⊕</sub>"
 */
export const earthHTML = (value, base = 'M') =>
  solarHTML(value, base, EARTH_SYMBOL);

/**
 * Jupiter-unit label as HTML, subscripted the same way.
 * @param {number|string} value - The numeric part, already formatted
 * @param {string} [base] - Quantity letter
 * @returns {string} HTML string, e.g. "1.00 M<sub>♃</sub>"
 */
export const jupiterHTML = (value, base = 'M') =>
  solarHTML(value, base, JUPITER_SYMBOL);

/**
 * Draw a solar-unit label on a canvas with a true subscript.
 *
 * Canvas has no rich text, so the run is measured and drawn in three parts —
 * number, base letter, then the Sun glyph at 68% size and pushed below the
 * baseline — and centered as a whole so it stays aligned under its object.
 *
 * @param {CanvasRenderingContext2D} ctx - Target context
 * @param {string} value - Formatted numeric part
 * @param {number} x - Center x
 * @param {number} y - Baseline y
 * @param {Object} [opts]
 * @param {string} [opts.base] - Quantity letter
 * @param {string} [opts.suffix] - Text appended after the unit, e.g. ' NS'
 */
export const drawSolarLabel = (ctx, value, x, y, opts = {}) => {
  const { base = 'M', suffix = '', symbol = SUN_SYMBOL } = opts;
  const mainFont = ctx.font;
  const size = parseFloat(mainFont) || 14;
  const subFont = mainFont.replace(
    /^\s*[\d.]+px/,
    `${(size * 0.68).toFixed(1)}px`
  );

  const head = `${value} ${base}`;
  const headW = ctx.measureText(head).width;
  ctx.font = subFont;
  const subW = ctx.measureText(symbol).width;
  ctx.font = mainFont;
  const tailW = suffix ? ctx.measureText(suffix).width : 0;

  const total = headW + subW + tailW;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  let cursor = x - total / 2;

  ctx.fillText(head, cursor, y);
  cursor += headW;

  ctx.font = subFont;
  ctx.fillText(symbol, cursor, y + size * 0.22);
  cursor += subW;

  ctx.font = mainFont;
  if (suffix) ctx.fillText(suffix, cursor, y);

  ctx.textAlign = prevAlign;
};

// =============================================================================
// CLIP RECORDING SUPPORT
// =============================================================================

/** @returns {boolean} Whether this browser can record the canvas at all (js/capture.js) */
export function canRecordClips() {
  return (
    typeof window !== 'undefined' &&
    typeof window.MediaRecorder === 'function' &&
    typeof HTMLCanvasElement !== 'undefined' &&
    typeof HTMLCanvasElement.prototype.captureStream === 'function' &&
    Boolean(clipMimeType())
  );
}

/**
 * The best container the browser will record, in the order the clip's
 * destinations accept. Why this order: js/capture.js, at its re-export.
 * @returns {string} A MIME type, or '' when nothing is supported
 */
export function clipMimeType() {
  if (
    typeof window === 'undefined' ||
    typeof window.MediaRecorder !== 'function'
  )
    return '';
  const candidates = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4;codecs=avc1',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
    'video/mp4',
  ];
  for (const type of candidates) {
    if (window.MediaRecorder.isTypeSupported?.(type)) return type;
  }
  return '';
}
