// =============================================================================
// How the bodies are painted
// Planets, gas giants and rings, asteroids, debris, comets and black holes: the
// table of drawers the engine holds (registerBodyDrawers) is filled here, so the
// engine imports nothing that paints. Stars, remnants, galaxies, particles and
// the shared helpers are in js/bodyDrawSky.js.
// =============================================================================

import { EARTH_MASSES_PER_JUPITER_MASS, SOLAR_MASS_UNIT } from './constants.js';
import { simToAu } from './units.js';
import { formatNumber, withUnit } from './format.js';
import { t, registerMessages } from './i18n/index.js';
import { EN_GIANTS } from './i18n/en.giants.js';
import { ES_GIANTS } from './i18n/es.giants.js';
import { EARTH_SYMBOL, hexToRgb } from './utils.js';
import { bodyLabel, pixelScale } from './bodyLabels.js';
import { currentTier, smallBodyMarks } from './quality.js';
import { ENVIRONMENT } from './blackHole/appearance.js';
import {
  LOD,
  lodAtLeast,
  visualSeed,
  hash01,
  silhouetteFor,
  lightDirection,
  nightPath,
  LOD_SHADED_MAX_PX,
  scaleRgb,
  tailActivity,
  tailLengthWorld,
  tailShown,
  debrisScale,
  ionTailDirection,
  dustTailDirection,
  giantPalette,
  presentedKind,
  ringShadowCentre,
  ringShadowHalfAngle,
} from './bodyVisuals.js';
import { relativeInsolation } from './habitability.js';
import {
  state,
  bh_list,
  neutron_stars,
  white_dwarfs,
  world_to_screen,
  physicsSettings,
  defaultAppearance,
  registerBodyDrawers,
  JUPITER_MASS_UNIT,
} from './physics.js';
import {
  compute_dynamic_color,
  drawRadius,
  lodOf,
  drawingTier,
  dominantStarFor,
  lightingFor,
  primaryFor,
  rgba,
  bloomLayer,
  visualClockSeconds,
  addSceneNotes,
} from './bodyDrawSky.js';

registerMessages('en', EN_GIANTS);
registerMessages('es', ES_GIANTS);

// Fetched the first time a black hole is drawn, not at start-up. A scenario
// with no black holes in it never asks for the renderer at all, and the four
// kilobytes it costs stay out of everyone else's initial download. Until it
// arrives the object is drawn as the simple mark the far level of detail uses,
// which is a frame or two on a cold load and nothing on a warm one.
let blackHoleRenderer = null;
// What each part of the picture is (js/blackHole/conventions.js): the words of
// the "Explain this view" labels and of the inspector's list, and the choice
// of disc. It is fetched only when one of those is wanted (a hole selected,
// the labels switched on), not with the renderer: the compressed disc needs
// none of it, so a scene that merely has a hole in it does not pay for it.
let blackHoleConventions = null;
let conventionsPending = false;
const ensureConventions = () => {
  if (blackHoleConventions || conventionsPending) return blackHoleConventions;
  conventionsPending = true;
  Promise.all([
    import('./blackHole/conventions.js'),
    import('./blackHole/render.js'),
  ])
    .then(([m, renderer]) => {
      m.useRenderer(renderer);
      blackHoleConventions = m;
    })
    .catch(() => (conventionsPending = false));
  return null;
};
// Said beside the notes on a thinned crowd while a hole, neutron star or white
// dwarf is in the scene (its words are in the start-up catalog).
addSceneNotes(() =>
  currentTier() === 'low' &&
  bh_list.length + neutron_stars.length + white_dwarfs.length > 0
    ? [t('bhConv.lowTier')]
    : []
);
let blackHoleRendererPending = false;
const ensureBlackHoleRenderer = () => {
  if (blackHoleRenderer || blackHoleRendererPending) return blackHoleRenderer;
  blackHoleRendererPending = true;
  import('./blackHole/render.js')
    .then(m => {
      blackHoleRenderer = m;
    })
    .catch(() => {
      // Leave it null: the simple mark is a complete, honest drawing of a
      // black hole and the sandbox keeps working without the rest.
      blackHoleRendererPending = false;
    });
  return null;
};

// --- A world seen close ------------------------------------------------------
//
// From a drawn radius of LOD_SHADED_MAX_PX (10 px), at either tier, a planet,
// moon or giant lit by a star shows its night side, and a moon of a planet or
// giant its phase as that primary sees it (lightingFor, js/bodyDrawSky.js).
// The light and the phase are modelled; markings, bands and flattening are
// illustration, at the full tier's detailed level only. Below 10 px nothing
// here runs, so the small picture is the one it was.

/**
 * Which look a close world takes: 'markings' (shipped), or for a comparison
 * capture 'terminator' (no markings), 'land' (the Earth's land but no clouds,
 * the Moon's maria but no craters) or 'limb' (markings and limb darkening).
 */
let closeLook = 'markings';
export const setCloseLook = look => void (closeLook = look);

/**
 * What a giant's rings show that is modeled and what is illustration: the
 * extent where a scenario authored it, the side the shadow falls on, and the
 * tilt, flattening and bands, which are decoration (no spin axis exists).
 */
function ringNotes(o, lit) {
  const authored =
    Number.isFinite(o.ringInnerRadius) || Number.isFinite(o.ringOuterRadius);
  const g = authored ? o.ringGeometry() : null;
  return [
    ...(g
      ? [
          t('inspector.light.ringExtent', {
            inner: formatNumber(g.inner),
            outer: formatNumber(g.outer),
          }),
        ]
      : []),
    ...(lit ? [t('inspector.light.ringShadow')] : []),
    t('inspector.light.ringTilt'),
  ];
}

/**
 * What the drawing of this body claims, sentence by sentence: what lights it
 * and from where its phase is seen (modeled), and what is illustration. The
 * inspector's Appearance disclosure and the canvas description read it.
 *
 * @param {object} o - A planet, moon or giant
 * @returns {string[]} Sentences in the current language
 */
export function lightingNotes(o) {
  const { source, observer } = lightingFor(o);
  const giant = presentedKind(o) === 'GasGiant';
  const primary = o.faceLocked && !giant ? primaryFor(o) : null;
  return [
    source
      ? t('inspector.light.litBy', {
          star: source.star?.name || t('summary.unnamedBody'),
        })
      : t('inspector.light.none'),
    ...(source
      ? [
          observer
            ? t('inspector.light.phase', { observer: observer.name })
            : t('inspector.light.above'),
        ]
      : []),
    ...(primary
      ? [
          t('inspector.light.locked', {
            primary: primary.name || t('summary.unnamedBody'),
          }),
        ]
      : []),
    t(
      giant
        ? 'inspector.light.bands'
        : o.isEarth
          ? 'inspector.light.earth'
          : o.isMoon
            ? 'inspector.light.moon'
            : 'inspector.light.markings'
    ),
    ...(giant || o.isEarth || o.isMoon || o.baseColor
      ? []
      : [t('inspector.light.defaultColor')]),
    ...(giant && source ? [t('inspector.light.nightSide')] : []),
    ...(giant && !o.baseColor ? [t('inspector.light.classColor')] : []),
    ...(giant && o.drawAs && o.drawAs !== o.kind
      ? [t('inspector.light.drawnAsGiant')]
      : []),
    ...(giant && o.hasRings ? ringNotes(o, !!source) : []),
    ...(giant || primary ? [] : [t('inspector.light.noSpin')]),
  ];
}

/**
 * What each part of a black hole picture is, for the inspector's "Explain this
 * view" block: the list of conventions, each modeled, to a stated scale, or
 * illustration, and what is not shown. Null until the words have loaded, which
 * they do with the renderer, the first time a hole is drawn.
 *
 * @param {object} hole - The selected black hole
 * @returns {?{title: string, intro: string, rows: object[]}}
 */
export function blackHoleConventionList(hole) {
  const words = ensureConventions();
  if (!words) return null;
  return {
    title: t('bhConv.title'),
    intro: t('bhConv.intro'),
    rows: words.conventionRows(
      words.discFor(hole.radius * ((state && state.zoom) || 1))
    ),
  };
}

/**
 * The black-hole sentences of the canvas description: the whole list for a
 * selected hole, one pointing at it for a scene that has holes and none
 * selected, nothing for a scene without.
 *
 * @param {?object} hole - The selected black hole, if one is selected
 * @returns {string[]} Sentences
 */
export function blackHoleNotes(hole) {
  if (!hole) return bh_list.length ? [`${t('bhConv.summary.short')}.`] : [];
  const words = ensureConventions();
  if (!words) return [];
  return words
    .conventionSentences(
      words.discFor(hole.radius * ((state && state.zoom) || 1))
    )
    .map(sentence => `${sentence}.`.replace(/\.\.$/, '.'));
}

/** Markings, when the level allows them and the look has them. */
const marked = level =>
  lodAtLeast(level, LOD.DETAILED) && closeLook !== 'terminator';

/** At least 10 px across its radius on screen. */
const close = r => r * ((state && state.zoom) || 1) >= LOD_SHADED_MAX_PX;

/** A giant's flattening as drawn: Jupiter's, as illustration. */
const GIANT_FLATTENING = 0.065;

// What a planet with no colour of its own is drawn: a rock tone, an ice tone,
// and for a gas planet the sky blue every planet once was. The Earth and the
// Moon are the same in every scenario, so their tones are not the scenario's.
const ROCK_TONE = '#9a9088';
const ICE_TONE = '#d4e4ee';
const GAS_TONE = '#87CEEB';
const EARTH_OCEAN = '#4B7BE5';
const MOON_ROCK = '#8B8B8B';

/** The colour a planet is drawn: its own, else its kind's default. */
const planetColor = o =>
  o.isEarth
    ? EARTH_OCEAN
    : o.isMoon
      ? MOON_ROCK
      : o.baseColor ||
        (o.density === 'gaseous'
          ? GAS_TONE
          : o.density === 'icy'
            ? ICE_TONE
            : ROCK_TONE);

// The Earth's illustration, the same on every Earth: land and cloud streaks as
// ellipses [x, y, rx, ry, tilt] in fractions of the drawn radius (y down).
// prettier-ignore
const EARTH_LAND = [
  [-0.4, -0.3, 0.26, 0.17, -0.5], [-0.3, 0.33, 0.11, 0.24, 0.45],
  [0.14, -0.36, 0.32, 0.13, 0.1], [0.14, 0.08, 0.15, 0.27, 0.15],
  [0.52, 0.4, 0.14, 0.09, 0],
];
// prettier-ignore
const EARTH_CLOUDS = [
  [-0.1, -0.05, 0.55, 0.05, 0.25], [0.2, 0.5, 0.4, 0.045, -0.2],
  [-0.2, -0.6, 0.35, 0.04, 0.1], [0.3, -0.15, 0.3, 0.04, -0.35],
];

/**
 * The night side over a disc, from the star that lights it. Nothing without a
 * star: an invented light would claim a direction the scene does not have.
 *
 * @param {object} o - The body
 * @param {CanvasRenderingContext2D} ctx - World-transformed context
 * @param {{x: number, y: number}} at - Centre
 * @param {number} r - Drawn radius
 * @param {number} [ry] - Drawn polar radius, for a flattened giant
 */
function shadeNight(o, ctx, at, r, ry = r) {
  if (!close(r)) return;
  const { source, light, cosA } = lightingFor(o);
  if (!source) return;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(at.x, at.y, r, ry, 0, 0, 2 * Math.PI);
  ctx.clip();
  if (closeLook === 'limb') {
    const limb = ctx.createRadialGradient(at.x, at.y, r * 0.55, at.x, at.y, r);
    limb.addColorStop(0, 'rgba(0,0,0,0)');
    limb.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = limb;
    ctx.fillRect(at.x - r, at.y - r, 2 * r, 2 * r);
  }
  ctx.fillStyle = 'rgba(2,4,12,0.82)';
  nightPath(ctx, at, r, light, cosA);
  ctx.fill();
  ctx.restore();
}

/** Ellipses [x, y, rx, ry, tilt] in fractions of r, filled in the current style. */
function fixedMarks(ctx, at, r, list) {
  for (const [x, y, rx, ry, tilt] of list) {
    ctx.beginPath();
    ctx.ellipse(
      at.x + x * r,
      at.y + y * r,
      rx * r,
      ry * r,
      tilt,
      0,
      2 * Math.PI
    );
    ctx.fill();
  }
}

/**
 * Markings in fixed places on this body, from its visual seed: the same world
 * rebuilt, reloaded or opened from a share link has the same face.
 *
 * @param {CanvasRenderingContext2D} ctx - Clipped to the disc
 * @param {{x: number, y: number}} at - Centre
 * @param {number} r - Drawn radius
 * @param {number} seed - visualSeed of the body
 * @param {number} n - How many
 * @param {number} salt - Separates one family of marks from another
 * @param {number} min - Smallest radius, as a fraction of r
 * @param {number} span - Added to min at most
 */
function seededMarks(ctx, at, r, seed, n, salt, min, span) {
  for (let i = 0; i < n; i++) {
    const a = hash01(seed, salt + i) * Math.PI * 2;
    const d = Math.sqrt(hash01(seed, salt + 40 + i)) * 0.8 * r;
    const rad = (min + hash01(seed, salt + 80 + i) * span) * r;
    ctx.beginPath();
    ctx.ellipse(
      at.x + Math.cos(a) * d,
      at.y + Math.sin(a) * d,
      rad,
      rad * (0.55 + hash01(seed, salt + 120 + i) * 0.45),
      a,
      0,
      2 * Math.PI
    );
    ctx.fill();
  }
}

function drawPlanet(o, ctx) {
  const world_pos = o.pos; // Use direct world coordinates since canvas is already transformed

  // The Earth and the Moon below 10 px keep their small schematic; from 10 px
  // they take the one lit-disc path below, with markings of their own.
  const identity = o.isEarth || o.isMoon;
  if (identity && !close(drawRadius(o, 'Planet'))) {
    if (o.isEarth) drawEarth(o, ctx, world_pos);
    else drawMoon(o, ctx, world_pos);
    return;
  }

  // A scenario that names a color means it: the Solar System sets Mercury
  // gray, Venus cream, Mars red, and the Kepler lesson distinguishes its two
  // orbiters by color in the text. A planet with none is drawn in the tone of
  // its kind (planetColor), not one sky blue for all of them.
  const baseColor = planetColor(o);

  const r = drawRadius(o, 'Planet');
  const z = (state && state.zoom) || 1;
  const level = lodOf(o, 'Planet');
  const litColor = compute_dynamic_color(baseColor, o.pos, bh_list);

  ctx.fillStyle = litColor;
  ctx.beginPath();
  ctx.arc(world_pos.x, world_pos.y, r, 0, 2 * Math.PI);
  ctx.fill();

  // Everything from here to the label is inside the limb. Bands and polar caps
  // are full-width rectangles that would poke out of the circle top and bottom;
  // clipping to the disc, once for the group, makes them markings on a sphere.
  if (lodAtLeast(level, LOD.SHADED)) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(world_pos.x, world_pos.y, r, 0, 2 * Math.PI);
    ctx.clip();
    drawPlanetSurface(o, ctx, world_pos, r, z, level, baseColor);
    ctx.restore();
  }
  shadeNight(o, ctx, world_pos, r);
  if (o.isEarth) {
    ctx.strokeStyle = 'rgba(135, 206, 235, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(world_pos.x, world_pos.y, r + 1, 0, 2 * Math.PI);
    ctx.stroke();
  }

  // Soft bloom, into the offscreen layer js/render.js composites additively.
  // One pass, in the planet's own color. Two blocks used to paint the same
  // gradient, the second in a fixed pale blue at more than twice the alpha,
  // so every planet wore the same bluish halo and paid for two gradients. The
  // alphas below are the two sets summed: the brightness is what it was.
  try {
    if (drawingTier() !== 'low' && !identity) {
      // The halo follows the drawn body, not the model radius.
      const screenR = r * state.zoom;
      const bloom = screenR > 1 && bloomLayer();
      if (bloom) {
        const { x: screenX, y: screenY } = world_to_screen(world_pos);
        const rgbPlanet = hexToRgb(baseColor) || { r: 200, g: 220, b: 255 };
        const { r, g, b } = rgbPlanet;
        const grad = bloom.createRadialGradient(
          screenX,
          screenY,
          0,
          screenX,
          screenY,
          screenR * 2.5
        );
        grad.addColorStop(0, `rgba(${r},${g},${b},0.5)`);
        grad.addColorStop(0.6, `rgba(${r},${g},${b},0.21)`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        bloom.fillStyle = grad;
        bloom.beginPath();
        bloom.arc(screenX, screenY, screenR * 2.5, 0, 2 * Math.PI);
        bloom.fill();
      }
    }
  } catch {
    // no-op
  }

  // The offset follows the drawn disc; naming follows the model radius, so a
  // compressed planet keeps its name.
  bodyLabel(o, world_to_screen(world_pos), r * state.zoom, {
    px: 11,
    gate: o.radius * state.zoom > 4,
    value: formatNumber(o.massInEarths),
    symbol: EARTH_SYMBOL,
    known: o.name,
    ...(o.isSolarSystemPlanet && { name: o.name }),
  });
}

/**
 * What is drawn on the planet's face, inside the limb.
 *
 * The caller has already clipped to the disc, so a band is a rectangle and the
 * clip makes it a band on a sphere. Ordered cheapest first, so the level of
 * detail can stop partway.
 *
 * @param {CanvasRenderingContext2D} ctx - Clipped, world-transformed context
 * @param {{x: number, y: number}} at - Center, world units
 * @param {number} r - Drawn radius, world units
 * @param {number} z - Zoom
 * @param {string} level - From lodOf
 * @param {string} baseColor - The planet's own color
 */
function drawPlanetSurface(o, ctx, at, r, z, level, baseColor) {
  // --- one shading pass: which side the light is on ---------------------
  //
  // From the star that actually lights this planet, so the terminator turns as
  // it orbits. A scene with no luminous body gets the fixed fallback from
  // js/bodyVisuals.js rather than an invented sun.
  const sun = dominantStarFor(at, o);
  const light = lightDirection(at, sun ? sun.pos : null);
  const shade = ctx.createRadialGradient(
    at.x + light.x * r * 0.55,
    at.y + light.y * r * 0.55,
    r * 0.1,
    at.x,
    at.y,
    r * 1.05
  );
  shade.addColorStop(0, 'rgba(255,255,255,0.22)');
  shade.addColorStop(0.45, 'rgba(255,255,255,0)');
  shade.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.arc(at.x, at.y, r, 0, 2 * Math.PI);
  ctx.fill();

  if (!marked(level)) return;

  // A world that keeps one face toward its primary has its markings turn with
  // the line to that primary, so the same face looks at it all orbit long. The
  // Earth's spin is not drawn: a day is shorter than a frame at every speed.
  const primary = o.faceLocked ? primaryFor(o) : null;
  if (primary) {
    ctx.save();
    ctx.translate(at.x, at.y);
    ctx.rotate(Math.atan2(primary.pos.y - at.y, primary.pos.x - at.x));
    ctx.translate(-at.x, -at.y);
  }
  paintMarkings(o, ctx, at, r, z, baseColor);
  if (primary) ctx.restore();
}

/** The markings of this body's kind, in the disc's own frame. */
function paintMarkings(o, ctx, at, r, z, baseColor) {
  if (o.isEarth) {
    ctx.fillStyle = '#3c6b3a';
    fixedMarks(ctx, at, r, EARTH_LAND);
    ctx.fillStyle = 'rgba(245,248,255,0.85)';
    for (const sign of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(at.x, at.y + sign * r, r * 0.6, r * 0.16, 0, 0, 2 * Math.PI);
      ctx.fill();
    }
    if (closeLook !== 'land') {
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      fixedMarks(ctx, at, r, EARTH_CLOUDS);
    }
  } else if (o.isMoon) {
    const seed = visualSeed(o);
    ctx.fillStyle = 'rgba(70,70,74,0.55)';
    seededMarks(ctx, at, r, seed, 3, 400, 0.18, 0.16);
    if (closeLook !== 'land') {
      ctx.fillStyle = '#5c5c5c';
      seededMarks(ctx, at, r, seed, 9, 500, 0.035, 0.07);
    }
  } else if (o.density === 'gaseous') {
    ctx.fillStyle = 'rgba(135, 206, 235, 0.45)';
    const band = Math.max(1 / z, r * 0.18);
    ctx.fillRect(at.x - r, at.y - r * 0.5 - band / 2, r * 2, band);
    ctx.fillRect(at.x - r, at.y + r * 0.5 - band / 2, r * 2, band);
  } else if (o.density === 'icy') {
    // Polar caps. Drawn as squat ellipses rather than rectangles so the clip
    // has something cap-shaped to trim, which reads as a pole rather than as
    // a flat lid.
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    const cap = r * 0.42;
    for (const sign of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(
        at.x,
        at.y + sign * r * 0.92,
        r * 0.95,
        cap,
        0,
        0,
        2 * Math.PI
      );
      ctx.fill();
    }
  } else {
    // Rocky: a few maria, in fixed places on this planet forever. The
    // positions come from the object's own id through js/bodyVisuals.js, so
    // the same world rebuilt from the same seed - or reopened from a share
    // link - has the same planet with the same markings, and no draw path
    // has to call Math.random.
    const seed = visualSeed(o);
    const dark = hexToRgb(baseColor) || { r: 140, g: 140, b: 150 };
    const spot = scaleRgb(dark, 0.72);
    ctx.fillStyle = rgba(spot, 0.5);
    const marks = 3;
    for (let i = 0; i < marks; i++) {
      const a = hash01(seed, 10 + i) * Math.PI * 2;
      const d = (0.15 + hash01(seed, 20 + i) * 0.55) * r;
      const rad = (0.16 + hash01(seed, 30 + i) * 0.2) * r;
      ctx.beginPath();
      ctx.ellipse(
        at.x + Math.cos(a) * d,
        at.y + Math.sin(a) * d,
        rad,
        rad * (0.6 + hash01(seed, 40 + i) * 0.5),
        a,
        0,
        2 * Math.PI
      );
      ctx.fill();
    }
  }
}

function drawEarth(o, ctx, world_pos) {
  // Everything here is proportioned to the drawn disc rather than to the
  // model radius: a continent sized to a radius the body is no longer drawn
  // at is a continent that covers the planet.
  const r = drawRadius(o, 'Planet');
  // Draw Earth with realistic appearance - blue oceans with green continents
  const gradient = ctx.createRadialGradient(
    world_pos.x,
    world_pos.y,
    0,
    world_pos.x,
    world_pos.y,
    r
  );

  // Base ocean color
  gradient.addColorStop(0, '#4B7BE5'); // Deep blue center
  gradient.addColorStop(0.7, '#5B8BF5'); // Lighter blue
  gradient.addColorStop(1, '#6B9BF5'); // Light blue edge

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(world_pos.x, world_pos.y, drawRadius(o, 'Planet'), 0, 2 * Math.PI);
  ctx.fill();

  // From 10 px the Earth is drawn by drawPlanet; this is the small schematic.
  if (r * state.zoom > 8) {
    // Draw some green "continents" as simple shapes
    ctx.fillStyle = '#2D5A2D'; // Dark green for continents

    // North America-like shape
    ctx.beginPath();
    ctx.arc(
      world_pos.x - r * 0.3,
      world_pos.y - r * 0.4,
      r * 0.25,
      0,
      2 * Math.PI
    );
    ctx.fill();

    // Europe/Asia-like shape
    ctx.beginPath();
    ctx.arc(
      world_pos.x + r * 0.2,
      world_pos.y - r * 0.3,
      r * 0.3,
      0,
      2 * Math.PI
    );
    ctx.fill();

    // Africa-like shape
    ctx.beginPath();
    ctx.arc(
      world_pos.x + r * 0.1,
      world_pos.y + r * 0.2,
      r * 0.2,
      0,
      2 * Math.PI
    );
    ctx.fill();

    // South America-like shape
    ctx.beginPath();
    ctx.arc(
      world_pos.x - r * 0.4,
      world_pos.y + r * 0.3,
      r * 0.15,
      0,
      2 * Math.PI
    );
    ctx.fill();
  }

  // Add atmospheric glow
  ctx.strokeStyle = 'rgba(135, 206, 235, 0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(
    world_pos.x,
    world_pos.y,
    drawRadius(o, 'Planet') + 1,
    0,
    2 * Math.PI
  );
  ctx.stroke();
}

function drawMoon(o, ctx, world_pos) {
  const r = drawRadius(o, 'Planet');
  // Draw Moon with realistic gray appearance and mock craters
  const gradient = ctx.createRadialGradient(
    world_pos.x,
    world_pos.y,
    0,
    world_pos.x,
    world_pos.y,
    r
  );

  // Moon surface gradient
  gradient.addColorStop(0, '#6B6B6B'); // Dark gray center
  gradient.addColorStop(0.5, '#8B8B8B'); // Medium gray
  gradient.addColorStop(1, '#A0A0A0'); // Light gray edge

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(world_pos.x, world_pos.y, drawRadius(o, 'Planet'), 0, 2 * Math.PI);
  ctx.fill();

  // From 10 px the Moon is drawn by drawPlanet; this is the small schematic.
  if (r * state.zoom > 6) {
    ctx.fillStyle = '#5A5A5A'; // Darker gray for craters

    // Draw several craters of different sizes
    const craters = [
      { x: -0.3, y: -0.2, r: 0.15 },
      { x: 0.2, y: 0.3, r: 0.12 },
      { x: 0.4, y: -0.1, r: 0.08 },
      { x: -0.1, y: 0.4, r: 0.1 },
      { x: 0.1, y: -0.4, r: 0.06 },
      { x: -0.4, y: 0.1, r: 0.09 },
    ];

    craters.forEach(crater => {
      ctx.beginPath();
      ctx.arc(
        world_pos.x + crater.x * r,
        world_pos.y + crater.y * r,
        crater.r * r,
        0,
        2 * Math.PI
      );
      ctx.fill();
    });
  }

  // Add subtle surface texture
  if (r * state.zoom > 4) {
    ctx.strokeStyle = 'rgba(100, 100, 100, 0.2)';
    ctx.lineWidth = 0.5;

    // Draw some subtle lines to simulate lunar surface features
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI) / 3;
      const x1 = world_pos.x + Math.cos(angle) * r * 0.8;
      const y1 = world_pos.y + Math.sin(angle) * r * 0.8;
      const x2 = world_pos.x + Math.cos(angle) * r;
      const y2 = world_pos.y + Math.sin(angle) * r;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }
}

/**
 * One half of the ring system, as concentric projected ellipses.
 *
 * Drawn in two passes with the planet between them, which is what makes it
 * read as a disk rather than a hoop: the far half first, the opaque planet
 * covers the part crossing the disc, then the near half. Bands, gaps and an
 * optional Cassini-like division come from the cached geometry: no gradients,
 * no allocation beyond the paths, nothing random.
 *
 * @param {CanvasRenderingContext2D} ctx - Target
 * @param {{x: number, y: number}} at - Planet center, world coordinates
 * @param {number} pr - The planet's displayed radius, world units
 * @param {boolean} near - The half in front of the planet
 * @param {boolean} detailed - Bands and a division, rather than one annulus
 */
function drawRingHalf(o, ctx, at, pr, near, detailed) {
  const g = o.ringGeometry();
  // Which half of the parameterised ellipse faces the viewer depends on
  // which side of the ring plane the viewer is on, which is what tiltSign
  // records. Flipping it swaps front and back, and is the difference between
  // a ring that passes in front of the planet and one that does not.
  const front = g.tiltSign > 0;
  const t0 = near === front ? 0 : Math.PI;

  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.rotate(g.angle);
  ctx.globalAlpha = g.opacity;

  const arcs = detailed ? g.bands : [{ r0: g.inner, r1: g.outer, alpha: 0.8 }];

  for (const band of arcs) {
    const r1 = band.r1 * pr;
    const r0 = band.r0 * pr;
    // A band narrower than a fraction of a pixel is not a band.
    if (r1 - r0 <= 0) continue;
    ctx.beginPath();
    ctx.ellipse(0, 0, r1, r1 * g.flatten, 0, t0, t0 + Math.PI, false);
    ctx.ellipse(0, 0, r0, r0 * g.flatten, 0, t0 + Math.PI, t0, true);
    ctx.closePath();
    ctx.fillStyle = `rgba(${g.tint.r},${g.tint.g},${g.tint.b},${band.alpha.toFixed(3)})`;
    ctx.fill('evenodd');
  }

  // The division, drawn as a hole rather than as a line: it is a gap in the
  // rings, and a dark stroke over them would read as a wire.
  if (detailed && g.cassini) {
    const r1 = g.cassini.r1 * pr;
    const r0 = g.cassini.r0 * pr;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.ellipse(0, 0, r1, r1 * g.flatten, 0, t0, t0 + Math.PI, false);
    ctx.ellipse(0, 0, r0, r0 * g.flatten, 0, t0 + Math.PI, t0, true);
    ctx.closePath();
    ctx.fill('evenodd');
    ctx.globalCompositeOperation = 'source-over';
  }

  ctx.globalAlpha = 1;
  ctx.restore();
}

/**
 * The planet's shadow, falling across the rings away from the light.
 *
 * A wedge, not radiative transfer: the rings are darker on the side where the
 * planet is between them and the light. It is centred on the point of the ring
 * ellipse opposite the light (ringShadowCentre) and its half-width is the
 * half-angle of a sphere's shadow at the ring's outer edge, asin(r_planet /
 * r_ring), from drawn radii (ringShadowHalfAngle): a drawing of a shadow, not a
 * calculation of one. Drawn only with a light to be away from, and only where
 * legible.
 *
 * @param {CanvasRenderingContext2D} ctx - Target
 * @param {{x: number, y: number}} at - Planet center, world coordinates
 * @param {number} pr - Displayed planetary radius
 * @param {{x: number, y: number}} light - Unit vector toward the light
 */
function drawRingShadow(o, ctx, at, pr, light) {
  const g = o.ringGeometry();
  const away = ringShadowCentre(light, g.angle, g.flatten);
  const half = ringShadowHalfAngle(pr, g.outer * pr);

  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.rotate(g.angle);
  ctx.globalAlpha = 0.55 * g.opacity;
  ctx.globalCompositeOperation = 'destination-out';
  const r1 = g.outer * pr;
  const r0 = g.inner * pr;
  ctx.beginPath();
  ctx.ellipse(0, 0, r1, r1 * g.flatten, 0, away - half, away + half, false);
  ctx.ellipse(0, 0, r0, r0 * g.flatten, 0, away + half, away - half, true);
  ctx.closePath();
  ctx.fill('evenodd');
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.restore();
}

function drawGasGiant(o, ctx) {
  const world_pos = o.pos; // Use direct world coordinates since canvas is already transformed

  // The drawn radius, and how much of the system is worth showing at it.
  // Everything below is proportioned to this rather than to the model
  // radius, rings included.
  const gr = drawRadius(o, 'GasGiant');
  const gz = (state && state.zoom) || 1;
  const glevel = lodOf(o, 'GasGiant');
  const grPx = gr * gz;

  // Rings, when there is room for them to be rings. On a body a few pixels
  // across they are noise, so below the shaded threshold they are not drawn,
  // and in a crowded field not at all. Between: one annulus each side; above
  // the threshold, the bands and the division.
  const ringsVisible =
    o.hasRings && lodAtLeast(glevel, LOD.SHADED) && grPx >= 5;
  const ringsDetailed =
    ringsVisible && lodAtLeast(glevel, LOD.DETAILED) && grPx >= 9;

  // The far half first, so the planet can cover the part of it that crosses
  // the disc.
  if (ringsVisible) drawRingHalf(o, ctx, world_pos, gr, false, ringsDetailed);

  // Draw the gas giant sphere (this will occlude the back portion of the ring).
  // The scenario's own colour wins, as a planet's does; a giant with none keeps
  // its class colours. Tints for the bands derive from whichever it is.
  const palette = giantPalette(o.baseColor, o.giantType);
  const baseColor = palette.base;
  // A body the model holds as a star but draws as a giant has no giant mass.
  const massJ = o.massInJupiters ?? o.mass / JUPITER_MASS_UNIT;

  // Flattened at the detailed level only, as illustration; round below it.
  const banded = marked(glevel) && gr * gz > 4;
  const gry = banded ? gr * (1 - GIANT_FLATTENING) : gr;
  const disc = () =>
    banded
      ? ctx.ellipse(world_pos.x, world_pos.y, gr, gry, 0, 0, 2 * Math.PI)
      : ctx.arc(world_pos.x, world_pos.y, gr, 0, 2 * Math.PI);
  ctx.fillStyle = compute_dynamic_color(baseColor, o.pos, bh_list);
  ctx.beginPath();
  disc();
  ctx.fill();

  // Spherical shading, and the clip that makes the bands below belong to the
  // sphere rather than lie across it. One clip for the whole face: the bands
  // were ellipses wider than the body, so their ends were cut by nothing and
  // a gas giant had two lozenges floating over its silhouette.
  if (lodAtLeast(glevel, LOD.SHADED)) {
    ctx.save();
    ctx.beginPath();
    disc();
    ctx.clip();

    const gsun = dominantStarFor(world_pos, o);
    const glight = lightDirection(world_pos, gsun ? gsun.pos : null);
    const gshade = ctx.createRadialGradient(
      world_pos.x + glight.x * gr * 0.5,
      world_pos.y + glight.y * gr * 0.5,
      gr * 0.08,
      world_pos.x,
      world_pos.y,
      gr * 1.05
    );
    gshade.addColorStop(0, 'rgba(255,255,255,0.18)');
    gshade.addColorStop(0.4, 'rgba(255,255,255,0)');
    gshade.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = gshade;
    ctx.beginPath();
    disc();
    ctx.fill();
    ctx.restore();
  }

  if (banded) {
    // Clipped to the disc, for the reason above: the band ellipses are wider
    // and taller than the sphere at the latitudes they sit at, so without
    // this the outer ones hang off the limb.
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(world_pos.x, world_pos.y, gr, gry, 0, 0, 2 * Math.PI);
    ctx.clip();

    const bandColor = palette.band;
    const highlightColor = palette.highlight;

    // Belts at latitudes from this giant's seed, each as wide as a band of
    // that latitude looks on a sphere seen side on: its edges at gry sin(lat),
    // so a band near a pole is narrow and one at the equator wide. The
    // ellipses overspan the limb and the clip trims them to it.
    const seed = visualSeed(o);
    const numBands = massJ > 3 ? 6 : 4;
    for (let i = 0; i < numBands; i++) {
      const lat =
        ((i + 0.5) / numBands - 0.5) * 2.4 +
        (hash01(seed, 600 + i) - 0.5) * 0.2;
      const half = 0.07 + hash01(seed, 640 + i) * 0.06;
      const y0 = gry * Math.sin(Math.max(-1.5, lat - half));
      const y1 = gry * Math.sin(Math.min(1.5, lat + half));
      ctx.fillStyle = i % 2 ? highlightColor : bandColor;
      ctx.beginPath();
      ctx.ellipse(
        world_pos.x,
        world_pos.y + (y0 + y1) / 2,
        gr * 1.15,
        Math.max((y1 - y0) / 2, 0.5 / gz),
        0,
        0,
        2 * Math.PI
      );
      ctx.fill();
    }

    // Polar caps, likewise trimmed to the limb rather than sitting inside it.
    if (massJ > 2) {
      ctx.fillStyle = bandColor;
      ctx.beginPath();
      ctx.ellipse(
        world_pos.x,
        world_pos.y - gry * 0.8,
        gr * 0.7,
        gry * 0.28,
        0,
        0,
        2 * Math.PI
      );
      ctx.ellipse(
        world_pos.x,
        world_pos.y + gry * 0.8,
        gr * 0.7,
        gry * 0.28,
        0,
        0,
        2 * Math.PI
      );
      ctx.fill();
    }

    ctx.restore();
  }
  shadeNight(o, ctx, world_pos, gr, gry);

  bodyLabel(o, world_to_screen(world_pos), gr * state.zoom, {
    px: 11,
    gap: 12,
    gate: o.radius * state.zoom > 6,
    value: String(Math.round(massJ * EARTH_MASSES_PER_JUPITER_MASS)),
    symbol: EARTH_SYMBOL,
    known: o.name,
    ...(o.isSolarSystemPlanet && { name: o.name }),
  });

  // ...and the near half over the top, which is what makes the disk read as
  // a disk passing behind and in front rather than as a hoop drawn on the
  // sky. Then the planet's own shadow across it, where there is a star to
  // cast one.
  if (ringsVisible) {
    drawRingHalf(o, ctx, world_pos, gr, true, ringsDetailed);
    if (ringsDetailed) {
      const rsun = dominantStarFor(world_pos, o);
      if (rsun) {
        drawRingShadow(
          o,
          ctx,
          world_pos,
          gr,
          lightDirection(world_pos, rsun.pos)
        );
      }
    }
  }
}

// The marks small bodies keep at the marker floor and in a crowd (drawing only;
// the hit radius is not touched). An asteroid is five straight edges, a piece
// of debris four specks, a comet a round nucleus with a stroke away from the
// star when it is active and its tail is too short to draw.
const MARK_STEP = (2 * Math.PI) / 5;
const ASTEROID_MARK = [1.4, 0.9, 1.25, 0.8, 1.15];
// x, y and radius of each speck, in drawn radii.
const DEBRIS_MARK = [
  -0.55, -0.3, 0.4, 0.2, -0.62, 0.32, 0.62, 0.18, 0.38, -0.12, 0.58, 0.34,
];
/** The most grains a piece of debris shows at full detail. */
const DEBRIS_GRAINS = 24;
/** How far past the nucleus the short comet stroke reaches, in screen pixels. */
const COMET_STROKE_PX = 4;

/**
 * A rock.
 *
 * A circle until it is big enough on screen for a shape to read, then a
 * deterministic irregular outline (at twenty pixels a perfect disc is the one
 * thing an asteroid is not). The outline comes from the body's visual seed, so
 * the same rock has the same shape in every session and share link, and the
 * vertices are cached.
 *
 * In a crowded field it stays a dot: js/bodyVisuals.js caps the level of
 * detail there, and two hundred stroked nine-vertex paths a frame would draw
 * a haze.
 *
 * @param {CanvasRenderingContext2D} ctx - World-transformed context
 */
function drawAsteroid(o, ctx) {
  const world_pos = o.pos; // Use direct world coordinates since canvas is already transformed
  const r = drawRadius(o, 'Asteroid');
  const level = lodOf(o, 'Asteroid');

  ctx.fillStyle = '#8B4513';

  if (!lodAtLeast(level, LOD.DETAILED)) {
    if (!smallBodyMarks()) {
      // The low tier: the disc the asteroid was before it had a mark.
      ctx.beginPath();
      ctx.arc(world_pos.x, world_pos.y, r, 0, 2 * Math.PI);
      ctx.fill();
      return;
    }
    // The mark, in a crowd and at the marker floor as well: five straight
    // edges turned by the body's seed, so a belt reads as rock, not as dots.
    // Drawing only: the hit radius is the one it was.
    const rot = hash01(visualSeed(o), 11) * Math.PI * 2;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = rot + i * MARK_STEP;
      const rr = r * ASTEROID_MARK[i];
      const x = world_pos.x + Math.cos(a) * rr;
      const y = world_pos.y + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    return;
  }

  const shape = silhouetteFor(visualSeed(o));
  ctx.beginPath();
  for (let i = 0; i < shape.length; i++) {
    const a = (i / shape.length) * Math.PI * 2;
    const rr = r * shape[i];
    const x = world_pos.x + Math.cos(a) * rr;
    const y = world_pos.y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  // One shading pass, from the same light every other body uses.
  const sun = dominantStarFor(world_pos);
  const light = lightDirection(world_pos, sun ? sun.pos : null);
  ctx.save();
  ctx.clip();
  const shade = ctx.createRadialGradient(
    world_pos.x + light.x * r * 0.6,
    world_pos.y + light.y * r * 0.6,
    r * 0.1,
    world_pos.x,
    world_pos.y,
    r * 1.2
  );
  shade.addColorStop(0, 'rgba(255,235,205,0.35)');
  shade.addColorStop(0.5, 'rgba(255,255,255,0)');
  shade.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = shade;
  ctx.fillRect(world_pos.x - r * 1.3, world_pos.y - r * 1.3, r * 2.6, r * 2.6);
  ctx.restore();
}

/**
 * Debris: a cloud of fragments.
 *
 * Drawn radius follows the cube root of the fragment count, a cluster of equal
 * fragments (debrisScale); the model and collision radius stay one fragment's.
 * A speck cluster is the mark at any size short of full detail, so it is
 * never mistaken for an asteroid or a comet; at full detail each fragment is a
 * grain, no more than DEBRIS_GRAINS of them (the crowd's grant of detail
 * still decides who gets it, js/bodyDrawSky.js). Near a black hole the tint
 * is the one it was.
 *
 * @param {CanvasRenderingContext2D} ctx - World-transformed context
 */
function drawDebris(o, ctx) {
  const world_pos = o.pos; // Use direct world coordinates since canvas is already transformed
  if (!smallBodyMarks()) {
    // The low tier: one fragment's disc, as it was before the marks. The
    // cluster's scale, its seed and its specks are not computed.
    ctx.fillStyle = compute_dynamic_color('#c8c8c8', o.pos, bh_list, 200.0, {
      r: 255,
      g: 100,
      b: 0,
    });
    ctx.beginPath();
    ctx.arc(world_pos.x, world_pos.y, drawRadius(o, 'Debris'), 0, 2 * Math.PI);
    ctx.fill();
    return;
  }
  const r = drawRadius(o, 'Debris', debrisScale(o.massInFragments));
  ctx.fillStyle = compute_dynamic_color('#c8c8c8', o.pos, bh_list, 200.0, {
    r: 255,
    g: 100,
    b: 0,
  });
  const seed = visualSeed(o);
  ctx.beginPath();
  if (lodAtLeast(lodOf(o, 'Debris'), LOD.DETAILED)) {
    const n = Math.min(
      Math.max(1, Math.round(o.massInFragments)),
      DEBRIS_GRAINS
    );
    for (let i = 0; i < n; i++) {
      const a = hash01(seed, 2 * i) * Math.PI * 2;
      const d = Math.sqrt(hash01(seed, 2 * i + 1)) * r * 0.85;
      const x = world_pos.x + Math.cos(a) * d;
      const y = world_pos.y + Math.sin(a) * d;
      ctx.moveTo(x + r * 0.2, y);
      ctx.arc(x, y, r * 0.2, 0, 2 * Math.PI);
    }
  } else {
    const rot = hash01(seed, 3) * Math.PI * 2;
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    for (let i = 0; i < 4; i++) {
      const k = 3 * i;
      const x = world_pos.x + (DEBRIS_MARK[k] * c - DEBRIS_MARK[k + 1] * s) * r;
      const y = world_pos.y + (DEBRIS_MARK[k] * s + DEBRIS_MARK[k + 1] * c) * r;
      const sr = r * DEBRIS_MARK[k + 2];
      ctx.moveTo(x + sr, y);
      ctx.arc(x, y, sr, 0, 2 * Math.PI);
    }
  }
  ctx.fill();
}

function drawBlackHole(o, ctx) {
  const world_pos = o.pos; // Use direct world coordinates since canvas is already transformed
  const world_radius = o.radius;

  // Everything visual lives in js/blackHole/render.js, which is handed a
  // position, a drawn radius, this object's appearance and a clock. It reads
  // no settings and no state of its own, so what is drawn here is entirely
  // determined by those four things - which is what makes the picture
  // reproducible and what keeps a rendering choice from reaching the
  // integrator.
  const bhLevel = lodOf(o, 'BlackHole');
  const wanted = o.appearance || defaultAppearance(o.id);
  const shown = {
    ...wanted,
    environment: physicsSettings.show_accretion_disk
      ? wanted.environment
      : ENVIRONMENT.QUIESCENT,
    jetStrength: physicsSettings.show_bh_jets ? wanted.jetStrength : 0,
  };

  const renderer = ensureBlackHoleRenderer();
  // Which disc: today's compressed one unless a to-scale disc was asked for and
  // this hole's horizon is drawn large enough to carry it.
  const disc = blackHoleConventions
    ? blackHoleConventions.discFor(world_radius * state.zoom)
    : null;
  if (renderer && lodAtLeast(bhLevel, LOD.SHADED)) {
    renderer.drawBlackHole(ctx, {
      at: world_pos,
      unit: world_radius,
      appearance: shown,
      // The simulation's own clock, so pausing freezes the flow and two runs
      // of the same scenario draw the same frame. Never Date.now().
      time: visualClockSeconds(),
      tier: lodAtLeast(bhLevel, LOD.DETAILED) ? 'full' : 'low',
      alpha: 1,
      edges: disc?.edges ?? undefined,
    });
  } else {
    // Far away or on the low tier: the silhouette and nothing else. It used
    // to carry a pale ring here too, and it is gone for the same reason it
    // is gone from the renderer - a horizon does not glow at its edge. What
    // finds a dark object is the hover and selection ring, which is drawn in
    // js/render.js as UI, and the mass label below.
    ctx.save();
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(world_pos.x, world_pos.y, world_radius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }

  // "Explain this view": labels on the parts of the picture. Off unless
  // asked for, because a diagram covered in captions is not a sandbox. Each
  // part says what it is: to a stated scale, modeled, or illustration.
  if (renderer && physicsSettings.bh_explain_view) ensureConventions();
  if (
    renderer &&
    blackHoleConventions &&
    physicsSettings.bh_explain_view &&
    lodAtLeast(bhLevel, LOD.SHADED)
  ) {
    blackHoleConventions.drawOverlay(ctx, {
      at: world_pos,
      unit: world_radius,
      zoom: state.zoom || 1,
      scale: pixelScale(),
      screen: world_to_screen(world_pos),
      width: ctx.canvas?.width ?? Infinity,
      height: ctx.canvas?.height ?? Infinity,
      appearance: shown,
      disc,
    });
  }

  const sr = world_radius * state.zoom;
  // Clear of the disk and the jets, which reach several radii out. Significant
  // figures: 9.80, and 1.00 x 10^6 for a supermassive hole.
  const reach = physicsSettings.show_bh_jets
    ? sr * 7
    : physicsSettings.show_accretion_disk
      ? sr * 2.5
      : physicsSettings.show_bh_glow
        ? sr * 1.8
        : sr;
  bodyLabel(o, world_to_screen(world_pos), reach, {
    px: 14,
    gate: true,
    value: formatNumber(o.mass / SOLAR_MASS_UNIT),
    known: o.name,
  });
}

/**
 * A comet's activity at a place: from the flux received at the dominant star
 * (onset at one ninth of Earth's, full at Earth's), none without a star.
 */
const cometActivityAt = (pos, sun) =>
  sun
    ? tailActivity(
        relativeInsolation(
          sun.luminosity,
          simToAu(Math.hypot(pos.x - sun.pos.x, pos.y - sun.pos.y))
        )
      )
    : 0;

/**
 * What a comet's tail is doing now, as the drawing sees it: the star, the
 * distance, the flux, the activity, and the length on screen the tail would be
 * drawn at and whether it is drawn. For the label and the capture tools; the
 * drawing itself calls the same functions. At the full tier a tail is drawn
 * when that length is long enough (and a short stroke when it is not); at the
 * low tier, where the marks are not drawn, when the comet is warm and its
 * nucleus reaches the shaded level, as before the marks. `marks` says which
 * rule `shown` follows, so the words can say what the picture does.
 *
 * @param {object} o - A comet
 * @returns {{star: ?object, au: number, flux: number, activity: number, px: number, shown: boolean, marks: boolean}}
 */
export function cometState(o) {
  const z = (state && state.zoom) || 1;
  const marks = smallBodyMarks();
  const sun = dominantStarFor(o.pos);
  if (!sun)
    return {
      star: null,
      au: 0,
      flux: 0,
      activity: 0,
      px: 0,
      shown: false,
      marks,
    };
  const au = simToAu(Math.hypot(o.pos.x - sun.pos.x, o.pos.y - sun.pos.y));
  const flux = relativeInsolation(sun.luminosity, au);
  const activity = tailActivity(flux);
  const len =
    activity > 0
      ? tailLengthWorld(o.tailLength, z, drawRadius(o, 'Comet'), activity)
      : 0;
  return {
    star: sun,
    au,
    flux,
    activity,
    px: len * z,
    shown: marks
      ? tailShown(len, z)
      : activity > 0 && lodAtLeast(lodOf(o, 'Comet'), LOD.SHADED),
    marks,
  };
}

/**
 * Draw the nucleus, the coma and the tail.
 *
 * In world coordinates like every other body: the render pass has already
 * applied pan, zoom and the reference-frame offset. (Converting to screen
 * coordinates first once put comets at the wrong place, unnoticed because
 * js/render.js never called this, so every comet was absent.)
 *
 * The nucleus is held at the shared screen-space floor, as an asteroid's is: a
 * comet's physical radius is well under a pixel at any opening zoom, so it
 * would be invisible and unclickable. The floor is a drawing decision only;
 * `this.radius` is what collisions and the inspector read.
 *
 * @param {CanvasRenderingContext2D} ctx - The world-transformed context
 */
function drawComet(o, ctx) {
  const world_pos = o.pos;
  const r = drawRadius(o, 'Comet');
  const z = (state && state.zoom) || 1;

  // Where the light is, which is what a comet's appearance is entirely about.
  // The tails are not exhaust: the ion tail is blown radially outward by the
  // stellar wind and points away from the star whichever way the comet is
  // traveling, and there is no coma at all until something warms the ice.
  const sun = dominantStarFor(world_pos);
  const activity = cometActivityAt(world_pos, sun);

  ctx.save();

  if (!smallBodyMarks()) {
    // The low tier: the comet as it was drawn before the marks. A coma and
    // tails from the shaded level up (a nucleus at least 3 px in radius before
    // the floor) and only while the star warms it; no stroke, and no tail
    // gate on the length. Nothing else is computed.
    if (activity > 0 && lodAtLeast(lodOf(o, 'Comet'), LOD.SHADED)) {
      drawTails(
        o,
        ctx,
        world_pos,
        r,
        z,
        sun,
        activity,
        tailLengthWorld(o.tailLength, z, r, activity)
      );
      drawComa(ctx, world_pos, r, activity);
    }
  } else {
    // A tail is drawn when the length it is drawn at is at least TAIL_MIN_PX
    // on screen, whatever the size of the nucleus: it is the length the code
    // really draws (js/bodyVisuals.js tailLengthWorld), so a nucleus held at
    // the marker floor still shows a tail whenever the Sun is warming it
    // enough for one.
    const len =
      activity > 0 ? tailLengthWorld(o.tailLength, z, r, activity) : 0;
    if (tailShown(len, z)) {
      drawTails(o, ctx, world_pos, r, z, sun, activity, len);
      drawComa(ctx, world_pos, r, activity);
    } else if (activity > 0) {
      // Warm, but the tail is too short to read: a short stroke away from the
      // star says which way it points. No allocation, and no tail geometry.
      const dx = world_pos.x - sun.pos.x;
      const dy = world_pos.y - sun.pos.y;
      const d = Math.hypot(dx, dy);
      if (d > 0) {
        const reach = r + COMET_STROKE_PX / z;
        ctx.strokeStyle = 'rgba(190,235,255,0.85)';
        ctx.lineWidth = 1.2 / z;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(world_pos.x, world_pos.y);
        ctx.lineTo(
          world_pos.x + (dx / d) * reach,
          world_pos.y + (dy / d) * reach
        );
        ctx.stroke();
      }
    }
  }

  // The nucleus. Always drawn, at the shared screen-space floor, so a comet
  // in the outer system is a visible speck rather than nothing - which is
  // what it looks like through a telescope, and what makes it clickable.
  ctx.fillStyle = activity > 0 ? '#f4f4ef' : '#cfd3d8';
  ctx.beginPath();
  ctx.arc(world_pos.x, world_pos.y, r, 0, 2 * Math.PI);
  ctx.fill();

  ctx.restore();

  bodyLabel(o, world_to_screen(world_pos), r * z, {
    px: 11,
    gate: r * z > 4,
    text: withUnit(formatNumber(o.massInComets), 'C'),
    known: o.name,
  });
}

/**
 * The coma: the halo of gas and dust boiled off the nucleus.
 *
 * Grows with activity, so the comet swells coming in and shrinks leaving.
 * One radial gradient rather than a sprite, because the radius changes
 * continuously, which a size-bucketed sprite cache serves badly.
 *
 * @param {CanvasRenderingContext2D} ctx - World-transformed context
 * @param {{x: number, y: number}} at - The nucleus
 * @param {number} r - Drawn nucleus radius, world units
 * @param {number} activity - 0 to 1
 */
function drawComa(ctx, at, r, activity) {
  const coma = r * (1.6 + 4.5 * activity);
  const grad = ctx.createRadialGradient(at.x, at.y, r * 0.5, at.x, at.y, coma);
  grad.addColorStop(0, `rgba(214,244,255,${0.5 * activity})`);
  grad.addColorStop(0.45, `rgba(170,225,245,${0.22 * activity})`);
  grad.addColorStop(1, 'rgba(150,200,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(at.x, at.y, coma, 0, 2 * Math.PI);
  ctx.fill();
}

/**
 * The two tails. The ion tail is gas swept straight away from the star by the
 * wind: narrow, blue, leading on the way out. The dust tail is grains that fall
 * behind the nucleus's orbital motion: broader, yellower, an arc between
 * anti-solar and the orbital trail. Geometry is in js/bodyVisuals.js.
 */
function drawTails(o, ctx, at, r, z, sun, activity, len) {
  // `len` is tailLengthWorld: `tailLength` was written as screen pixels at
  // zoom 1, so it carries over to world units one for one. Capped so a
  // zoomed-in comet does not streak across the whole canvas, floored so a
  // zoomed-out one is not swallowed by its own nucleus.
  if (!(len > 0)) return;

  const ion = ionTailDirection(at, sun.pos, o.vel);
  if (!ion) return;

  // --- the ion tail: straight, narrow, away from the star ---
  const ionEnd = { x: at.x + ion.x * len, y: at.y + ion.y * len };
  const ionGrad = ctx.createLinearGradient(at.x, at.y, ionEnd.x, ionEnd.y);
  ionGrad.addColorStop(0, `rgba(190,235,255,${0.55 * activity})`);
  ionGrad.addColorStop(0.4, `rgba(140,200,255,${0.28 * activity})`);
  ionGrad.addColorStop(1, 'rgba(120,170,255,0)');
  const halfWidth = r * 0.9;
  ctx.fillStyle = ionGrad;
  ctx.beginPath();
  ctx.moveTo(at.x - ion.y * halfWidth, at.y + ion.x * halfWidth);
  ctx.lineTo(ionEnd.x, ionEnd.y);
  ctx.lineTo(at.x + ion.y * halfWidth, at.y - ion.x * halfWidth);
  ctx.closePath();
  ctx.fill();

  // --- the dust tail: broader, yellower, curved along the orbit ---
  // Sampled rather than drawn as one wedge, because the whole point is that
  // it bends: each step asks bodyVisuals for the direction at that fraction
  // of the way out and walks along it.
  const dustLen = len * 0.8;
  const steps = 6;
  const spine = [];
  let px = at.x;
  let py = at.y;
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    const dir = dustTailDirection(at, sun.pos, o.vel, f);
    if (!dir) break;
    px += (dir.x * dustLen) / steps;
    py += (dir.y * dustLen) / steps;
    spine.push({ x: px, y: py, f });
  }
  if (spine.length < 2) return;

  const dustGrad = ctx.createLinearGradient(
    at.x,
    at.y,
    spine[spine.length - 1].x,
    spine[spine.length - 1].y
  );
  dustGrad.addColorStop(0, `rgba(255,238,205,${0.4 * activity})`);
  dustGrad.addColorStop(0.5, `rgba(240,215,170,${0.18 * activity})`);
  dustGrad.addColorStop(1, 'rgba(220,200,160,0)');

  // One closed path down one edge and back up the other, widening with
  // distance the way a real dust fan does.
  const widthAt = f => r * (1.1 + 2.6 * f);
  ctx.fillStyle = dustGrad;
  ctx.beginPath();
  ctx.moveTo(at.x, at.y);
  for (const pt of spine) {
    const prev = spine[spine.indexOf(pt) - 1] || at;
    const tx = pt.x - prev.x;
    const ty = pt.y - prev.y;
    const d = Math.hypot(tx, ty) || 1;
    const w = widthAt(pt.f);
    ctx.lineTo(pt.x - (ty / d) * w, pt.y + (tx / d) * w);
  }
  for (let i = spine.length - 1; i >= 0; i--) {
    const pt = spine[i];
    const prev = spine[i - 1] || at;
    const tx = pt.x - prev.x;
    const ty = pt.y - prev.y;
    const d = Math.hypot(tx, ty) || 1;
    const w = widthAt(pt.f);
    ctx.lineTo(pt.x + (ty / d) * w, pt.y - (tx / d) * w);
  }
  ctx.closePath();
  ctx.fill();
}

// Where the glow goes is the page's to say (js/render.js), passed through here so
// that importing the drawers is what registers them.
export { setBloomLayer } from './bodyDrawSky.js';

registerBodyDrawers({
  Planet: drawPlanet,
  GasGiant: drawGasGiant,
  Asteroid: drawAsteroid,
  Debris: drawDebris,
  Comet: drawComet,
  BlackHole: drawBlackHole,
});
