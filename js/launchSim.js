// =============================================================================
// A short run of the engine's own law, for a body that has not been placed yet
// -----------------------------------------------------------------------------
// What the launch preview draws and what the Orbit helper previews. It is the
// engine's step done on copies: the sources the engine sums (js/engine/state.js
// gravityRoles, the same rule js/engine/step.js builds its list from, galaxies
// included), moved by the pulls the relation gives them (a fixed black hole
// stays, a model-owned body stays), the placed body moved as the engine moves
// it, the engine's softening floor on every pair, the halo or MOND where the
// scene has one, and the scene's integrator (symplectic Euler, Velocity Verlet
// or RK4) at a stated step. Nothing is boosted: the preview used to multiply
// gravity by four, unlabelled, against sources that did not move.
//
// Pure: no DOM, no engine globals. The caller hands the snapshot in, so the
// same function is the preview, the helper's preview and the test's reference
// for "a real run of the placed body".
// =============================================================================

import { gravityRoles } from './engine/state.js';
import { haloAcceleration } from './darkMatter.js';
import { mondVector } from './mond.js';

// Bound once: free globals are 8-25x slower in Jest's vm context.
const { Math } = globalThis;

/**
 * How many pair terms a frame may spend on the preview, so a large world draws
 * a shorter horizon rather than costing a frame. Measured on a headless
 * Chromium with other work running: 470k terms (24 steps of the 140-body
 * star cluster) took 12.5 ms a call, so 120k is about 3 ms; the fewest steps
 * drawn, MIN_STEPS, can still exceed it in a very large world.
 */
export const PAIR_BUDGET = 120000;
/** The most steps drawn, and the fewest worth drawing. */
export const MAX_STEPS = 300;
export const MIN_STEPS = 8;

/**
 * How many steps the budget buys for this many bodies, and whether that is the
 * full horizon.
 * @param {number} bodies - Bodies in the run, the placed one included
 * @param {number} sources - Of those, how many pull
 * @param {number} [wanted] - The steps asked for
 * @returns {{steps: number, full: boolean}} The steps to run
 */
export function affordableSteps(bodies, sources, wanted = MAX_STEPS) {
  const perStep = Math.max(1, bodies * Math.max(1, sources));
  const steps = Math.max(
    MIN_STEPS,
    Math.min(wanted, Math.floor(PAIR_BUDGET / perStep))
  );
  return { steps, full: steps >= wanted };
}

/**
 * Run the placed body forward with the engine's law.
 *
 * @param {object} run
 * @param {Array<{id: *, kind: string, pos: {x:number,y:number}, vel: {x:number,y:number},
 *   mass: number, moves: boolean, radius?: number}>} run.members - Bodies that
 *   may pull or be pulled: the scene's bodies of a source kind (others cannot
 *   affect the placed body and need not be listed)
 * @param {{kind: string, pos: object, vel: object, mass: number, radius?: number}} run.body
 *   - The body being placed
 * @param {object} run.settings - gravitational_constant, mutual_gravity,
 *   star_only_gravity, bh_behavior, integrator, softening, mondA0, halo
 * @param {number} run.step - The step, simulation time
 * @param {number} run.steps - Steps to run
 * @param {number} [run.bhFactor] - Collision radius factor for a hole
 * @param {boolean} [run.recordState] - Also return the body's state each step
 * @returns {{points: Array, collision: ?object, steps: number, step: number,
 *   horizon: number, states?: Array}} The placed body's path and what ended it
 */
export function simulateLaunch(run) {
  const { settings, step, steps } = run;
  const G = settings.gravitational_constant;
  const soft2 = settings.softening * settings.softening;
  const roles = gravityRoles(settings);
  const bhFactor = run.bhFactor ?? 0.6;

  // The placed body is index 0 and moves; a member is listed only if it pulls
  // the placed body or is pulled by it (kinds are the engine's own).
  const all = [
    { ...run.body, id: '__placed__', moves: true },
    ...run.members.filter(
      m =>
        roles.pulls(m.kind, run.body.kind) || roles.pulls(run.body.kind, m.kind)
    ),
  ];
  const n = all.length;
  const px = new Float64Array(n);
  const py = new Float64Array(n);
  const vx = new Float64Array(n);
  const vy = new Float64Array(n);
  const mass = new Float64Array(n);
  const moves = new Uint8Array(n);
  // pull[i * n + j] = 1 when j pulls i (j != i)
  const pull = new Uint8Array(n * n);
  for (let i = 0; i < n; i++) {
    px[i] = all[i].pos.x;
    py[i] = all[i].pos.y;
    vx[i] = all[i].vel?.x ?? 0;
    vy[i] = all[i].vel?.y ?? 0;
    mass[i] = all[i].mass;
    moves[i] = all[i].moves ? 1 : 0;
    for (let j = 0; j < n; j++)
      if (j !== i && roles.pulls(all[j].kind, all[i].kind)) pull[i * n + j] = 1;
  }

  const halo = settings.halo || null;
  const mondA0 = settings.mondA0 || 0;
  const ax = new Float64Array(n);
  const ay = new Float64Array(n);

  // The engine's sum: r^2 floored at the softening length squared, a = G m / r^2
  // along the unit vector of the floored r.
  const accel = (X, Y, outX, outY) => {
    for (let i = 0; i < n; i++) {
      let sx = 0;
      let sy = 0;
      if (moves[i]) {
        if (halo) {
          const h = haloAcceleration({ x: X[i], y: Y[i] }, halo);
          sx += h.ax;
          sy += h.ay;
        }
        for (let j = 0; j < n; j++) {
          if (!pull[i * n + j]) continue;
          const dx = X[j] - X[i];
          const dy = Y[j] - Y[i];
          let r2 = dx * dx + dy * dy;
          if (r2 < soft2) r2 = soft2;
          if (r2 === 0) continue;
          const f = (G * mass[j]) / r2;
          const inv = 1 / Math.sqrt(r2);
          sx += f * dx * inv;
          sy += f * dy * inv;
        }
        if (mondA0 > 0) {
          const m = mondVector(sx, sy, mondA0);
          sx = m.ax;
          sy = m.ay;
        }
      }
      outX[i] = sx;
      outY[i] = sy;
    }
  };

  const integrator = settings.integrator;
  const states = run.recordState ? [] : null;
  const points = [{ x: px[0], y: py[0] }];
  if (states) states.push({ x: px[0], y: py[0], vx: vx[0], vy: vy[0] });
  let collision = null;
  const bx = new Float64Array(n);
  const by = new Float64Array(n);
  const k = [0, 1, 2, 3].map(() => ({
    x: new Float64Array(n),
    y: new Float64Array(n),
    vx: new Float64Array(n),
    vy: new Float64Array(n),
  }));
  const tx = new Float64Array(n);
  const ty = new Float64Array(n);

  accel(px, py, ax, ay);
  let done = 0;
  for (let s = 0; s < steps; s++) {
    const h = step;
    if (integrator === 'Velocity Verlet') {
      for (let i = 0; i < n; i++) {
        if (!moves[i]) continue;
        px[i] += vx[i] * h + 0.5 * ax[i] * h * h;
        py[i] += vy[i] * h + 0.5 * ay[i] * h * h;
      }
      accel(px, py, bx, by);
      for (let i = 0; i < n; i++) {
        if (!moves[i]) continue;
        vx[i] += 0.5 * (ax[i] + bx[i]) * h;
        vy[i] += 0.5 * (ay[i] + by[i]) * h;
        ax[i] = bx[i];
        ay[i] = by[i];
      }
    } else if (integrator === 'RK4') {
      // Classical RK4 on the whole state; the stage accelerations come from
      // the staged positions, the stage positions from the stage velocities.
      const [k1, k2, k3, k4] = k;
      for (let i = 0; i < n; i++) {
        k1.x[i] = vx[i];
        k1.y[i] = vy[i];
        k1.vx[i] = ax[i];
        k1.vy[i] = ay[i];
      }
      const next = (prev, scale, out) => {
        for (let i = 0; i < n; i++) {
          tx[i] = px[i] + (moves[i] ? scale * prev.x[i] : 0);
          ty[i] = py[i] + (moves[i] ? scale * prev.y[i] : 0);
        }
        accel(tx, ty, out.vx, out.vy);
        for (let i = 0; i < n; i++) {
          out.x[i] = vx[i] + scale * prev.vx[i];
          out.y[i] = vy[i] + scale * prev.vy[i];
        }
      };
      next(k1, h / 2, k2);
      next(k2, h / 2, k3);
      next(k3, h, k4);
      for (let i = 0; i < n; i++) {
        if (!moves[i]) continue;
        px[i] += (h / 6) * (k1.x[i] + 2 * k2.x[i] + 2 * k3.x[i] + k4.x[i]);
        py[i] += (h / 6) * (k1.y[i] + 2 * k2.y[i] + 2 * k3.y[i] + k4.y[i]);
        vx[i] += (h / 6) * (k1.vx[i] + 2 * k2.vx[i] + 2 * k3.vx[i] + k4.vx[i]);
        vy[i] += (h / 6) * (k1.vy[i] + 2 * k2.vy[i] + 2 * k3.vy[i] + k4.vy[i]);
      }
      accel(px, py, ax, ay);
    } else {
      // Symplectic Euler, the engine's default: kick, then drift with the new
      // velocity, every acceleration from the same snapshot of positions.
      for (let i = 0; i < n; i++) {
        if (!moves[i]) continue;
        vx[i] += ax[i] * h;
        vy[i] += ay[i] * h;
        px[i] += vx[i] * h;
        py[i] += vy[i] * h;
      }
      accel(px, py, ax, ay);
    }
    done = s + 1;
    points.push({ x: px[0], y: py[0] });
    if (states) states.push({ x: px[0], y: py[0], vx: vx[0], vy: vy[0] });

    // A source the placed body runs into: inward motion inside its radius.
    for (let j = 1; j < n; j++) {
      const rad = all[j].radius;
      if (!(rad > 0)) continue;
      const r = all[j].kind === 'BlackHole' ? rad * bhFactor : rad;
      const dx = px[0] - px[j];
      const dy = py[0] - py[j];
      if (
        dx * dx + dy * dy <= r * r &&
        dx * (vx[0] - vx[j]) + dy * (vy[0] - vy[j]) < 0
      ) {
        collision = { x: px[0], y: py[0], withId: all[j].id ?? null };
        break;
      }
    }
    if (collision) break;
  }
  const result = {
    points,
    collision,
    steps: done,
    step,
    horizon: done * step,
  };
  if (states) result.states = states;
  return result;
}
