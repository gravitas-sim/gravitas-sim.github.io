// =============================================================================
// What releasing the pointer will do: the launch preview and the circular snap
// -----------------------------------------------------------------------------
// Loaded on the first press of an armed placement (js/preview.js imports it on
// demand), so the start-up path carries a stub and this module's engine-side
// imports sit in a lazy chunk. It builds the snapshot of the live world and
// hands it to js/launchSim.js, the engine's step done on copies; the snap (the
// sticky snap while dragging, the Shift snap on release) is
// js/orbitHelper.js's circularSnap, the helper's own rule.
// =============================================================================

import {
  bh_list,
  stars,
  galaxies,
  gas_giants,
  neutron_stars,
  white_dwarfs,
  planets,
  asteroids,
  comets,
  DT,
  SOLAR_MASS_UNIT,
  EARTH_MASS_UNIT,
  JUPITER_MASS_UNIT,
  CERES_MASS_UNIT,
  HALLEY_MASS_UNIT,
} from './physics.js';
import { SETTINGS } from './appState.js';
import { canMoveNow, sourceLists, activeIntegrator } from './engine/state.js';
import { activeHalo } from './engine/forces.js';
import { twoBodySettings } from './twoBodySettings.js';
import { simulateLaunch, affordableSteps, MAX_STEPS } from './launchSim.js';
import { circularSnap, proposeOrbit } from './orbitHelper.js';
import { massChoice, TYPE_KIND } from './place/massChoice.js';
import { drawPreviewNotes } from './previewNotes.js';
import { substepPlan, frameAdvance, STEP_SECONDS } from './timestep.js';

const SIM_PER_UNIT = {
  Star: SOLAR_MASS_UNIT,
  NeutronStar: SOLAR_MASS_UNIT,
  WhiteDwarf: SOLAR_MASS_UNIT,
  BlackHole: SOLAR_MASS_UNIT,
  Planet: EARTH_MASS_UNIT,
  GasGiant: JUPITER_MASS_UNIT,
  Asteroid: CERES_MASS_UNIT,
  Comet: HALLEY_MASS_UNIT,
};

/**
 * A mass in the type's own unit as simulation mass units (what the pair's mu
 * and the preview sum).
 * @param {string} type - One of the eight
 * @param {number} value - In the type's unit
 * @returns {number} Simulation mass units
 */
export const toSimMass = (type, value) => value * (SIM_PER_UNIT[type] ?? 1);

const LISTS = {
  bh_list,
  stars,
  galaxies,
  gas_giants,
  neutron_stars,
  white_dwarfs,
  planets,
  asteroids,
  comets,
};

/** The groups of source lists, as the words the preview line uses. */
const GROUP_OF = {
  bh_list: 'core',
  stars: 'core',
  galaxies: 'core',
  gas_giants: 'giants',
  neutron_stars: 'giants',
  white_dwarfs: 'giants',
  planets: 'minor',
  asteroids: 'minor',
};

/**
 * The scene's sources as the engine would sum them, alive and with a mass.
 * @param {object} settings - twoBodySettings() (bh_behavior for who moves)
 * @returns {Array} Snapshot-ready bodies ({id, kind, pos, vel, mass, radius,
 *   moves, name})
 */
export function liveSources(settings) {
  const out = [];
  for (const name of sourceLists(settings)) {
    for (const b of LISTS[name] || []) {
      if (!b || b.alive === false || !b.pos || !(b.mass > 0)) continue;
      out.push({
        id: b.id,
        kind: b.kind,
        pos: { x: b.pos.x, y: b.pos.y },
        vel: { x: b.vel?.x ?? 0, y: b.vel?.y ?? 0 },
        mass: b.mass,
        radius: b.radius,
        moves: canMoveNow(b, settings),
        name: b.name,
        // The live body, for a snap that wants to name or read it.
        source: b,
      });
    }
  }
  return out;
}

/** The step the engine takes at the current speed and cap. */
export function engineStep() {
  const plan = substepPlan(
    frameAdvance(STEP_SECONDS, SETTINGS.sim_speed || 1, DT),
    SETTINGS.max_timestep
  );
  return plan.step > 0 ? plan.step : frameAdvance(STEP_SECONDS, 1, DT);
}

/**
 * Run the placed body forward as the engine would, for as long as the budget
 * allows.
 * @param {object} settings - twoBodySettings()
 * @param {Array} sources - liveSources(settings)
 * @param {{kind: string, pos: object, vel: object, mass: number}} body
 * @returns {{run: object, groups: string[], full: boolean, step: number}}
 */
function runSim(settings, sources, body) {
  const step = engineStep();
  const resolved = {
    ...settings,
    integrator: activeIntegrator(),
    halo: activeHalo(),
  };
  const pulling = sources.length;
  const { steps, full } = affordableSteps(pulling + 1, pulling, MAX_STEPS);
  const run = simulateLaunch({
    members: sources,
    body,
    settings: resolved,
    step,
    steps,
    bhFactor: SETTINGS.preview_collision_bh_factor || 0.6,
  });
  const groups = [
    ...new Set(
      sourceLists(settings)
        .map(l => GROUP_OF[l])
        .filter(Boolean)
    ),
  ];
  return { run, groups, full, step };
}

/**
 * The preview for a launch at the pointer's current place.
 *
 * @param {object} input
 * @param {{x: number, y: number}} input.start - Where the body starts
 * @param {{x: number, y: number}} input.vel - The launch velocity now
 * @param {string} input.type - The armed type
 * @param {number} [input.angleDeg] - The snap cone, degrees
 * @returns {?{points: Array, snapped: boolean, collision: ?object,
 *   horizon: number, shortened: boolean, groups: string[], snap: ?object,
 *   step: number}} null when no source pulls
 */
export function launchPreview({ start, vel, type, angleDeg }) {
  const settings = twoBodySettings();
  const sources = liveSources(settings);
  if (sources.length === 0) return null;
  const mass = toSimMass(type, massChoice(type).value);
  const body = {
    kind: TYPE_KIND[type],
    pos: { ...start },
    vel: { ...vel },
    mass,
  };

  // The sticky snap: the drag within the cone of the circular direction, about
  // the source that pulls hardest here, by the helper's own class rule.
  const cone =
    ((angleDeg ?? SETTINGS.sticky_dir_only_angle_deg ?? 15) * Math.PI) / 180;
  const snap = circularSnap({
    at: start,
    toward: vel,
    type,
    mass,
    bodies: sources,
    settings,
  });
  let snapped = null;
  if (snap?.offered) {
    const sv = snap.relVel;
    const dv = {
      x: vel.x - (snap.primaryVel?.x ?? 0),
      y: vel.y - (snap.primaryVel?.y ?? 0),
    };
    const dm = Math.hypot(dv.x, dv.y);
    const sm = Math.hypot(sv.x, sv.y);
    const cos = (dv.x * sv.x + dv.y * sv.y) / Math.max(1e-9, dm * sm);
    const err = Math.acos(Math.max(-1, Math.min(1, cos)));
    // Direction only, as the snap has always been: within the cone, whatever
    // the speed (snap_min_speed gated only the non-snapped path).
    if (err <= cone) snapped = snap;
  }
  if (snapped) body.vel = { ...snapped.vel };

  const { run, groups, full, step } = runSim(settings, sources, body);
  const out = {
    points: run.points,
    snapped: Boolean(snapped),
    collision: snapped ? null : run.collision,
    horizon: run.horizon,
    shortened: !full,
    groups,
    step,
    snap: snapped
      ? {
          primaryName: snapped.primaryName,
          labels: snapped.labels,
          pairClass: snapped.pairClass,
          vel: snapped.vel,
          primaryId: snapped.primaryId,
        }
      : null,
  };
  return withNotes(out);
}

/**
 * Give a preview the means to draw its notes (js/previewNotes.js, a lazy file
 * the renderer need not import).
 * @param {object} preview - A preview
 * @returns {object} The same preview
 */
function withNotes(preview) {
  preview.drawNotes = (ctx, toScreen) =>
    drawPreviewNotes(ctx, preview, toScreen);
  return preview;
}

/**
 * The Shift snap on release: the helper's circular state for the armed type,
 * or null where it is not offered.
 * @param {object} input
 * @param {{x: number, y: number}} input.at - The start point
 * @param {{x: number, y: number}} input.toward - The launch velocity
 * @param {string} input.type - The armed type
 * @returns {?object} circularSnap's result when offered
 */
export function shiftSnap({ at, toward, type }) {
  const settings = twoBodySettings();
  const sources = liveSources(settings);
  const snap = circularSnap({
    at,
    toward,
    type,
    mass: toSimMass(type, massChoice(type).value),
    bodies: sources,
    settings,
  });
  return snap?.offered ? snap : null;
}

/** Every live body the helper may take as a primary, in list order. */
export function primaryChoices() {
  const out = [];
  for (const list of [
    bh_list,
    stars,
    galaxies,
    gas_giants,
    neutron_stars,
    white_dwarfs,
    planets,
    asteroids,
  ])
    for (const b of list)
      if (b && b.alive !== false && b.pos && b.mass > 0) out.push(b);
  return out;
}

/**
 * The helper's proposal for a request, from the live world now.
 * @param {object} req - {primaryId, type, a, e, bearing, ccw, point}
 * @returns {?{proposal: object, primary: object, sources: Array,
 *   settings: object, mass: number}} null when the primary is gone
 */
export function proposalFor(req) {
  const primary = primaryChoices().find(b => b.id === req.primaryId);
  if (!primary) return null;
  const settings = twoBodySettings();
  const sources = liveSources(settings);
  const mass = toSimMass(req.type, massChoice(req.type).value);
  const proposal = proposeOrbit({
    primary: {
      id: primary.id,
      kind: primary.kind,
      pos: primary.pos,
      vel: primary.vel,
      mass: primary.mass,
      name: primary.name,
    },
    type: req.type,
    mass,
    settings,
    others: sources,
    a: req.a,
    e: req.e,
    bearing: req.bearing,
    ccw: req.ccw,
    point: req.point,
  });
  return { proposal, primary, sources, settings, mass };
}

/**
 * The helper's preview: the proposed state run on the engine's law, drawn the
 * way a launch preview is. Recomputed from the live primary every frame, so
 * the path is the one Place would give now.
 * @param {object} req - As proposalFor's
 * @returns {?object} A launch preview's shape, or null when not offered
 */
export function helperPreview(req) {
  const got = proposalFor(req);
  if (!got?.proposal.offered) return null;
  const { proposal, sources, settings, mass } = got;
  const body = {
    kind: TYPE_KIND[req.type],
    pos: proposal.pos,
    vel: proposal.vel,
    mass,
  };
  const { run, groups, full, step } = runSim(settings, sources, body);
  return withNotes({
    points: run.points,
    snapped: true,
    collision: null,
    horizon: run.horizon,
    shortened: !full,
    groups,
    step,
    snap: {
      primaryName: proposal.primaryName,
      labels: proposal.labels,
      pairClass: proposal.pairClass,
      vel: proposal.vel,
      primaryId: proposal.primaryId,
    },
  });
}
