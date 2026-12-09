// =============================================================================
// A body a prescribed model owns stays where the model put it, in every scheme
// -----------------------------------------------------------------------------
// PhysicsObject.model_owned says the integrator must not move a body: it still
// pulls on everything else, it is just not pushed back. Symplectic Euler and
// Velocity Verlet honoured that. RK4 honoured it for the final write only: its
// three intermediate stages put every body at the stage position, and the owned
// body's stored velocity carried it along with them, so the neighbours' later
// force stages were evaluated against a source that had wandered off - and the
// neighbours' own motion was wrong by an amount that depended on a velocity the
// model never meant anybody to read.
//
// Every test builds the bodies exactly as the step does: the scratch buffers
// are sized by ensureStepScratch, the cached source list is the live one,
// a(t) is evaluated into stepAx/stepAy before the scheme is chosen, and the
// bodies are real PhysicsObject steppers. The control for each case is the same
// owned source carrying zero stored velocity, which no scheme could ever move.
//
// The comparisons are Object.is, bit for bit: the same arithmetic on the same
// inputs, with the source standing still in both runs, has no reason to differ
// by even one ulp.
// =============================================================================

import { describe, test, expect, beforeEach, afterEach } from '@jest/globals';
import {
  applyIntegratorStep,
  cachedMajorSources,
  computeAccelerations,
  ensureStepScratch,
  stepAx,
  stepAy,
} from '../js/engine/forces.js';
import { physicsSettings, updatePhysicsSettings } from '../js/engine/state.js';
import { setBodyList } from '../js/engine/state.js';
import { DEFAULT_SETTINGS } from '../js/appState.js';
import { PhysicsObject } from '../js/engine/bodies.js';

const SCHEMES = ['Symplectic Euler', 'Velocity Verlet', 'RK4'];
const DT = 0.1;

const body = (id, x, mass, owned = false) => ({
  id,
  kind: 'StarObject',
  alive: true,
  mass,
  model_owned: owned,
  pos: { x, y: 0 },
  vel: { x: 0, y: 0 },
  apply_step: PhysicsObject.prototype.apply_step,
});

let saved;
beforeEach(() => {
  saved = { ...physicsSettings };
});
afterEach(() => {
  setBodyList('stars', []);
  cachedMajorSources.length = 0;
  updatePhysicsSettings(saved);
});

/** One step the way js/engine/step.js takes it, over the given bodies. */
const stepOnce = (objs, dt, scheme) => {
  updatePhysicsSettings({
    ...DEFAULT_SETTINGS,
    gravitational_constant: 1,
    mutual_gravity: true,
    galaxy_gravity: 'none',
    integrator: scheme,
  });
  setBodyList('stars', objs);
  cachedMajorSources.splice(0, cachedMajorSources.length, ...objs);
  ensureStepScratch(objs.length);
  computeAccelerations(objs, objs.length, null, false, stepAx, stepAy);
  applyIntegratorStep(objs, objs.length, dt, null);
};

const snap = b => [b.pos.x, b.pos.y, b.vel.x, b.vel.y];
const sameBits = (a, b) => {
  expect(a.length).toBe(b.length);
  a.forEach((v, i) => expect(Object.is(v, b[i])).toBe(true));
};

describe.each(SCHEMES)('%s: an owned source with a stored velocity', scheme => {
  /** Owned source at the origin, free neighbour at (10, 0). */
  const run = speed => {
    const source = body(1, 0, 1000, true);
    const probe = body(2, 10, 1);
    source.vel = { x: speed, y: -speed / 2 };
    stepOnce([source, probe], DT, scheme);
    return { source, probe };
  };

  test('does not move, and its stored velocity is untouched', () => {
    const { source } = run(10);
    expect(source.pos).toEqual({ x: 0, y: 0 });
    expect(source.vel).toEqual({ x: 10, y: -5 });
  });

  test('leaves the neighbour exactly where a stationary source would', () => {
    const moving = run(10);
    const still = run(0);
    sameBits(snap(moving.probe), snap(still.probe));
    // No transverse motion: the source never left the x axis.
    expect(moving.probe.vel.y).toBe(0);
    expect(moving.probe.pos.y).toBe(0);
  });

  test('still pulls: the neighbour accelerates toward it', () => {
    const { probe } = run(10);
    // a = G M / r^2 = 1000 / 100 = 10 at the start, so about -1 after one 0.1
    // step (a little more where the stages see it nearer).
    expect(probe.vel.x).toBeLessThan(-0.9);
    expect(probe.vel.x).toBeGreaterThan(-1.2);
    expect(probe.pos.x).toBeLessThan(10);
  });

  test('is a source but not a target', () => {
    const source = body(1, 0, 1000, true);
    const probe = body(2, 10, 1);
    updatePhysicsSettings({
      ...DEFAULT_SETTINGS,
      gravitational_constant: 1,
      mutual_gravity: true,
      galaxy_gravity: 'none',
      integrator: scheme,
    });
    setBodyList('stars', [source, probe]);
    cachedMajorSources.splice(0, cachedMajorSources.length, source, probe);
    ensureStepScratch(2);
    computeAccelerations([source, probe], 2, null, false, stepAx, stepAy);
    expect(stepAx[0]).toBe(0);
    expect(stepAy[0]).toBe(0);
    expect(stepAx[1]).toBeLessThan(0);
  });
});

describe.each(SCHEMES)('%s: a dead body', scheme => {
  test('is skipped whatever it carries, and its neighbour is unchanged', () => {
    const run = speed => {
      const dead = body(1, 0, 1000, true);
      dead.alive = false;
      dead.vel = { x: speed, y: -speed / 2 };
      const ghost = body(3, -20, 5);
      ghost.alive = false;
      ghost.vel = { x: speed, y: speed };
      const probe = body(2, 10, 1);
      stepOnce([dead, ghost, probe], DT, scheme);
      return { dead, ghost, probe };
    };
    const a = run(10);
    const b = run(0);
    expect(a.dead.pos).toEqual({ x: 0, y: 0 });
    expect(a.dead.vel).toEqual({ x: 10, y: -5 });
    // An ordinary, un-owned body that is not alive is not integrated either.
    expect(a.ghost.pos).toEqual({ x: -20, y: 0 });
    expect(a.ghost.vel).toEqual({ x: 10, y: 10 });
    sameBits(snap(a.probe), snap(b.probe));
  });
});

describe.each(SCHEMES)('%s: ordinary integrated bodies', scheme => {
  test('a two-body pair still moves and conserves momentum', () => {
    const big = body(1, 0, 1000);
    const small = body(2, 10, 1);
    small.vel = { x: 0, y: 10 };
    stepOnce([big, small], DT, scheme);
    expect(small.pos.x).not.toBe(10);
    expect(small.pos.y).toBeGreaterThan(0.9);
    // Equal and opposite impulses: the pair's momentum stays what it began as.
    expect(Math.abs(1000 * big.vel.x + 1 * small.vel.x)).toBeLessThan(1e-9);
    expect(Math.abs(1000 * big.vel.y + 1 * (small.vel.y - 10))).toBeLessThan(
      1e-9
    );
    expect(big.vel.x).toBeGreaterThan(0);
  });
});

describe('RK4 keeps its fourth order for sources it does integrate', () => {
  // A heavy body that is free to move, with a light companion on a circular
  // orbit about it. The reference is the same run at a much smaller step.
  const finalState = steps => {
    const dt = 2 / steps;
    const big = body(1, 0, 1000);
    const small = body(2, 10, 1);
    small.vel = { x: 0, y: 10 };
    big.vel = { x: 0, y: -0.01 };
    const objs = [big, small];
    for (let i = 0; i < steps; i++) stepOnce(objs, dt, 'RK4');
    return [...snap(big), ...snap(small)];
  };
  const distance = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));

  test('halving the step cuts the error about sixteen-fold', () => {
    const reference = finalState(1280);
    const e1 = distance(finalState(20), reference);
    const e2 = distance(finalState(40), reference);
    const e3 = distance(finalState(80), reference);
    expect(e1 / e2).toBeGreaterThan(12);
    expect(e2 / e3).toBeGreaterThan(12);
  });

  test('a moving, unowned source does advance at the stages', () => {
    const run = owned => {
      const source = body(1, 0, 1000, owned);
      const probe = body(2, 10, 1);
      source.vel = { x: 10, y: -5 };
      stepOnce([source, probe], DT, 'RK4');
      return { source, probe };
    };
    const free = run(false);
    const fixed = run(true);
    // The free source moved a step's worth (about v dt, plus a little).
    expect(free.source.pos.x).toBeGreaterThan(0.99);
    expect(free.source.pos.y).toBeLessThan(-0.49);
    expect(fixed.source.pos).toEqual({ x: 0, y: 0 });
    // And the neighbour of a free source feels it move.
    expect(free.probe.vel.y).not.toBe(fixed.probe.vel.y);
  });
});
