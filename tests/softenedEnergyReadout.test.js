/**
 * The energy readouts agree with the softened force.
 *
 * Inside the minimum interaction distance R the engine's force
 * (js/engine/forces.js) holds the squared distance at R^2 and scales the
 * displacement by 1/R^3, so the radial acceleration toward a source of mass M
 * at separation r < R is G M r / R^3: linear in r. The pair potential that goes
 * with it, joined to -G m1 m2 / r outside, is
 *
 *   U(r) = -G m1 m2 (3 - (r/R)^2) / (2 R)        for r < R,
 *
 * finite at r = 0 and with U'(R) equal to the force there.
 *
 * The oracle here does not use that formula. It integrates the exported
 * acceleration (the force the engine applies) inward from a finite exterior
 * radius with the midpoint rule, starting from that radius's absolute
 * potential - an integral of a force fixes a potential only up to a constant,
 * and outside R the force is exactly Newtonian, so the anchor is
 * U(r0) = -G m1 m2 / r0 and is not zero. The fixture is G = 1, masses 1000 and
 * 1, R = 5, both at rest, so the energy is purely potential.
 *
 * Constants: the application's own gravitational_constant is 2 and the
 * integrator's bootstrap value is 1. Every readout reads the live
 * physicsSettings value, so each test sets it explicitly (here 1).
 */
import { describe, test, expect, beforeEach } from '@jest/globals';
import * as physics from '../js/physics.js';
import { gravitational_acceleration } from '../js/engine/forces.js';
import { barnesHutAccel } from '../js/engine/barnesHut.js';
import {
  conservedQuantities,
  calculateGravitationalPotentialEnergy,
  calculateTotalPotentialEnergy,
  calculateObjectEnergy,
} from '../js/engine/conservation.js';
import {
  updatePhysicsSettings,
  setBodyList,
  bumpWorldGeneration,
  resetSimulationTime,
} from '../js/engine/state.js';
import { DEFAULT_SETTINGS } from '../js/appState.js';
import { AU_METERS, G_SI } from '../js/constants.js';
import '../js/bodyEffects.js';

const LISTS = [
  'bh_list',
  'stars',
  'planets',
  'gas_giants',
  'asteroids',
  'comets',
  'neutron_stars',
  'white_dwarfs',
  'galaxies',
  'debris',
];

const G = 1;
const R = 5;
const M_SRC = 1000;
const M_TGT = 1;

const settings = extra => ({
  ...DEFAULT_SETTINGS,
  gravitational_constant: G,
  min_interaction_distance: R,
  mutual_gravity: true,
  galaxy_gravity: 'none',
  orbit_decay_rate: 0,
  enable_star_merging: false,
  use_barnes_hut: false,
  ...extra,
});

const star = (x, mass, vx = 0) => {
  const s = new physics.StarObject({ x, y: 0 }, { x: vx, y: 0 }, 1);
  s.mass = mass;
  return s;
};

// Joules in one simulation energy unit, worked from the anchors, not read from
// the module: T = sqrt(G L^3 / (G_SI M)), E = M L^2 / T^2.
const joulesPerUnit = g => {
  const L = AU_METERS / 100;
  const M = physics.MASS_UNIT_KG;
  const T = Math.sqrt((g * L ** 3) / (G_SI * M));
  return (M * L ** 2) / (T * T);
};

/**
 * The potential energy of `target` at separation r from `source`, from the
 * work the exported acceleration does: U(r) = U(r0) + the integral from r to r0
 * of F dx, F = m_target * a_x, midpoint rule, `steps` panels. `r0` must lie
 * outside R, where U(r0) = -G m1 m2 / r0.
 */
const workIntegralPotential = (source, target, r, { r0 = 10, steps = 1e5 }) => {
  const anchor = (-G * source.mass * target.mass) / r0;
  const dx = (r0 - r) / steps;
  let work = 0;
  for (let i = 0; i < steps; i++) {
    // The target stands at +x of the source, at distance r + (i + 1/2) dx.
    const x = source.pos.x + r + (i + 0.5) * dx;
    work +=
      target.mass * gravitational_acceleration({ x, y: 0 }, [source]).ax * dx;
  }
  return anchor + work;
};

beforeEach(() => {
  physics.setStateReference({
    frame_count: 0,
    zoom: 1,
    pan: { x: 0, y: 0 },
    paused: true,
    selectedObject: null,
    orbit_helper: { preview: null },
    mouse: { x: 0, y: 0 },
  });
  // physics.js reassigns its body arrays: read them through setBodyList and
  // the live exports, never from a reference captured once.
  for (const l of LISTS) setBodyList(l, []);
  updatePhysicsSettings(settings());
  resetSimulationTime();
});

/** Two real stars on the x axis at 0 and r, both at rest. */
const pair = r => {
  const src = star(0, M_SRC);
  const tgt = star(r, M_TGT);
  setBodyList('stars', [src, tgt]);
  bumpWorldGeneration();
  return { src, tgt };
};

// r / R = 0, 0.25, 0.5, 0.99, 1, 2 at R = 5.
const SEPARATIONS = [0, 1.25, 2.5, 4.95, 5, 10];
// What the integral of the actual force gives at those separations, by the
// closed form (-G m1 m2 (3 - (r/R)^2) / (2 R) inside, -G m1 m2 / r outside).
const EXPECTED = [-300, -293.75, -275, -201.99, -200, -100];

describe('the model energy is the work done by the actual force', () => {
  test.each(SEPARATIONS.map((r, i) => [r, EXPECTED[i]]))(
    'separation %p: integrated potential %p, to 1e-6',
    (r, expected) => {
      const { src, tgt } = pair(r);
      const integrated = workIntegralPotential(src, tgt, r, {});
      // The oracle itself, before it is used on anything.
      expect(Math.abs(integrated - expected)).toBeLessThan(1e-6);
      const q = conservedQuantities();
      expect(Math.abs(q.model.energy - integrated)).toBeLessThan(1e-6);
    }
  );

  test('the readout moves with the settled floor, not only at the default', () => {
    updatePhysicsSettings(settings({ min_interaction_distance: 2 }));
    for (const r of [0, 0.5, 1, 1.99, 2, 4]) {
      const { src, tgt } = pair(r);
      const integrated = workIntegralPotential(src, tgt, r, {
        r0: 4,
        steps: 2e5,
      });
      expect(
        Math.abs(conservedQuantities().model.energy - integrated)
      ).toBeLessThan(1e-6);
    }
  });

  test('a zero floor falls back to the engine default (5), as the force does', () => {
    updatePhysicsSettings(settings({ min_interaction_distance: 0 }));
    for (const r of [0, 2.5, 4.95]) {
      const { src, tgt } = pair(r);
      const integrated = workIntegralPotential(src, tgt, r, {});
      expect(
        Math.abs(conservedQuantities().model.energy - integrated)
      ).toBeLessThan(1e-6);
    }
  });

  test('potential and force join at R: no step in U and dU/dr = -m a_r', () => {
    const energyAt = r => {
      pair(r);
      return conservedQuantities().model.energy;
    };
    // Continuity across R.
    const eps = 1e-9;
    expect(Math.abs(energyAt(R - eps) - energyAt(R + eps))).toBeLessThan(1e-6);
    // The slope, inside and outside, against the engine's own acceleration:
    // dU/dr = -m_target a_x for a target at +x. A central difference, so
    // away from R, where U'' jumps and a central difference is not a slope.
    const h = 1e-4;
    for (const r of [1, 2.5, 4.9, 6, 8]) {
      const slope = (energyAt(r + h) - energyAt(r - h)) / (2 * h);
      const { src, tgt } = pair(r);
      const ax = gravitational_acceleration(tgt.pos, [src]).ax;
      expect(Math.abs(slope - -tgt.mass * ax)).toBeLessThan(1e-5);
    }
    // At R itself, the two one-sided slopes, both equal to the force there
    // (G m1 m2 / R^2 = 40): the value and the slope join.
    const hs = 1e-6;
    const { src, tgt } = pair(R);
    const forceAtR = -tgt.mass * gravitational_acceleration(tgt.pos, [src]).ax;
    expect(forceAtR).toBeCloseTo((G * M_SRC * M_TGT) / R ** 2, 9);
    const inside = (energyAt(R) - energyAt(R - hs)) / hs;
    const outside = (energyAt(R + hs) - energyAt(R)) / hs;
    expect(Math.abs(inside - forceAtR)).toBeLessThan(1e-3);
    expect(Math.abs(outside - forceAtR)).toBeLessThan(1e-3);
  });

  test('the all-pairs comparator keeps its definition: unsoftened, no term at r = 0', () => {
    const all = r => {
      pair(r);
      return conservedQuantities().energy;
    };
    expect(all(1.25)).toBeCloseTo((-G * M_SRC * M_TGT) / 1.25, 9);
    expect(all(2.5)).toBeCloseTo((-G * M_SRC * M_TGT) / 2.5, 9);
    expect(all(10)).toBeCloseTo(-100, 9);
    // Coincident bodies add nothing to it.
    expect(all(0)).toBe(0);
  });
});

describe('the per-object energy readout uses the same pair potential', () => {
  const perUnit = joulesPerUnit(G);

  test.each(SEPARATIONS)(
    'the pair potential at separation %p matches the integral, in sim units',
    r => {
      const { src, tgt } = pair(r);
      const integrated = workIntegralPotential(src, tgt, r, {});
      const joules = calculateGravitationalPotentialEnergy(src, tgt, r);
      expect(Math.abs(joules / perUnit - integrated)).toBeLessThan(1e-6);
    }
  );

  test('coincident objects have the finite limit, not zero', () => {
    const { src, tgt } = pair(0);
    const joules = calculateGravitationalPotentialEnergy(src, tgt, 0);
    expect(joules / perUnit).toBeCloseTo((-1.5 * G * M_SRC * M_TGT) / R, 9);
    // The exported pair potential stays zero for a negative distance and for
    // a missing object, which are not separations.
    expect(calculateGravitationalPotentialEnergy(src, tgt, -1)).toBe(0);
    expect(calculateGravitationalPotentialEnergy(null, tgt, 1)).toBe(0);
  });

  test('an object takes the whole pair energy of each other object, with no role filter', () => {
    const a = star(0, M_SRC);
    const b = star(2.5, M_TGT);
    const c = star(10, 3);
    setBodyList('stars', [a, b, c]);
    const u = (p, q) => {
      const d = Math.abs(p.pos.x - q.pos.x);
      return workIntegralPotential(p, q, d, {});
    };
    // Only valid because every pair here is on the x axis; the oracle is the
    // work integral of the pair's own force.
    const perObject = o =>
      calculateTotalPotentialEnergy(o, [a, b, c]) / perUnit;
    expect(Math.abs(perObject(a) - (u(a, b) + u(a, c)))).toBeLessThan(1e-5);
    expect(Math.abs(perObject(b) - (u(a, b) + u(b, c)))).toBeLessThan(1e-5);
    expect(Math.abs(perObject(c) - (u(a, c) + u(b, c)))).toBeLessThan(1e-5);
    // The object record carries the same potential and kinetic + potential.
    const e = calculateObjectEnergy(b, 1, [a, b, c]);
    expect(e.pe / perUnit).toBeCloseTo(perObject(b), 9);
    expect(e.total).toBe(e.ke + e.pe);
  });
});

describe('the Barnes-Hut worker potential feeds the same readout', () => {
  const perUnit = joulesPerUnit(G);

  // Three stars on the x axis, two of them inside R of the first. The worker's
  // per-unit-mass potential, times the body's mass, is what the readout takes
  // when the worker path is running (calculateTotalPotentialEnergy); the
  // all-pairs sum is what it takes otherwise. They are one quantity.
  test('phi * m equals the pair-sum energy of each object, inside and outside R', () => {
    const a = star(0, M_SRC);
    const b = star(2.5, M_TGT);
    const c = star(4, 3);
    const d = star(15, 2);
    const objs = [a, b, c, d];
    setBodyList('stars', objs);
    bumpWorldGeneration();
    const direct = objs.map(
      o => calculateTotalPotentialEnergy(o, objs) / perUnit
    );
    const out = barnesHutAccel(
      Float32Array.from(objs, o => o.pos.x),
      Float32Array.from(objs, () => 0),
      Float32Array.from(objs, o => o.mass),
      Float32Array.from(objs, o => o.pos.x),
      Float32Array.from(objs, () => 0),
      Int32Array.from(objs, (_, i) => i),
      0,
      G,
      R * R
    );
    updatePhysicsSettings(settings({ use_barnes_hut: true }));
    objs.forEach((o, i) => {
      o.cached_phi = out.phi[i];
      const viaWorker = calculateTotalPotentialEnergy(o, objs) / perUnit;
      expect(viaWorker).toBeCloseTo(out.phi[i] * o.mass, 9);
      expect(
        Math.abs(viaWorker - direct[i]) / Math.abs(direct[i])
      ).toBeLessThan(1e-5);
    });
  });
});

describe('a close pass inside the floor, without merging', () => {
  // Two stars of mass 1000 start 40 apart with a small sideways speed and swing past,
  // inside R = 5 (the closest approach is about 1). Before the readout matched
  // the force, the energy it printed for this pass moved by an amount that did
  // not shrink with the timestep, because the integrator was right and the
  // readout's interior potential was not; now the printed drift is the
  // integrator's alone and falls as dt does.
  const pass = dt => {
    updatePhysicsSettings(
      settings({ integrator: 'Velocity Verlet', max_timestep: 0 })
    );
    const a = star(-20, 1000, 0);
    const b = star(20, 1000, 0);
    a.vel.y = 0.4;
    b.vel.y = -0.4;
    for (const l of LISTS) setBodyList(l, []);
    setBodyList('stars', [a, b]);
    bumpWorldGeneration();
    physics.resetConservationBaseline();
    const e0 = physics.conservationDrift(true).model.energy;
    let worst = 0;
    let closest = Infinity;
    const T = 40;
    for (let i = 0; i < Math.round(T / dt); i++) {
      physics.updatePhysics(dt);
      const sep = Math.hypot(a.pos.x - b.pos.x, a.pos.y - b.pos.y);
      closest = Math.min(closest, sep);
      const d = physics.conservationDrift(true);
      // A merge or a bounce would be an event, not drift: the pass must not
      // have one for the figure to mean anything.
      expect(d.model.event).toBeNull();
      expect(d.model.conserved).toBe(true);
      worst = Math.max(worst, Math.abs(d.model.energy - e0) / Math.abs(e0));
    }
    expect(a.alive).not.toBe(false);
    expect(b.alive).not.toBe(false);
    return { worst, closest };
  };

  test('the pass reaches inside R, and halving dt reduces the energy drift', () => {
    const coarse = pass(0.02);
    const mid = pass(0.01);
    const fine = pass(0.005);
    expect(coarse.closest).toBeLessThan(R);
    expect(fine.closest).toBeLessThan(R);
    // Each halving takes the drift down by more than a factor 2 (measured
    // 2.8 and 3.1): the energy shown is converging to the exact one. With
    // the old interior potential it sat at about 2.61 of |E0| at every dt.
    expect(mid.worst).toBeLessThan(coarse.worst / 2);
    expect(fine.worst).toBeLessThan(mid.worst / 2);
    expect(fine.worst).toBeLessThan(0.01);
  });
});
