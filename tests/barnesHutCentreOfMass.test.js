/**
 * A cell whose centre of mass sits exactly on the target is opened, not skipped.
 *
 * With the target at the centre of mass of a populated cell, the separation is
 * zero, and the tree used to return zero force and zero potential for the whole
 * cell without visiting its bodies. The bodies need not cancel: masses 1 at +1
 * and 0.5 at -2 balance about 0 (1 x 1 + 0.5 x -2 = 0) but pull with
 * 1/1 - 0.5/4 = 0.875 G, and their potential is -(1/1 + 0.5/2) G = -1.25 G.
 * Every case below is compared with a direct sum over the same bodies.
 */
import { describe, test, expect } from '@jest/globals';
import { barnesHutAccel } from '../js/engine/barnesHut.js';

const f32 = a => Float32Array.from(a);

// The reference: the same softened pair force and potential, summed directly.
function direct(sx, sy, sm, tx, ty, self, G, minDistSq) {
  let ax = 0;
  let ay = 0;
  let phi = 0;
  for (let j = 0; j < sx.length; j++) {
    if (j === self) continue;
    const dx = sx[j] - tx;
    const dy = sy[j] - ty;
    const r2 = dx * dx + dy * dy;
    if (r2 === 0) {
      phi += minDistSq > 0 ? (-1.5 * G * sm[j]) / Math.sqrt(minDistSq) : 0;
      continue;
    }
    const d2 = Math.max(r2, minDistSq);
    const d = Math.sqrt(d2);
    const a = (G * sm[j]) / d2;
    ax += (a * dx) / d;
    ay += (a * dy) / d;
    phi += r2 < d2 ? (-G * sm[j] * (3 - r2 / d2)) / (2 * d) : -(G * sm[j]) / d;
  }
  return { ax, ay, phi };
}

const run = (c, theta, minDistSq) => {
  const sx = f32(c.sx);
  const sy = f32(c.sy);
  const sm = f32(c.sm);
  const out = barnesHutAccel(
    sx,
    sy,
    sm,
    f32([0]),
    f32([0]),
    c.self >= 0 ? Int32Array.of(c.self) : null,
    theta,
    1,
    minDistSq
  );
  return {
    tree: { ax: out.ax[0], ay: out.ay[0], phi: out.phi[0] },
    ref: direct(sx, sy, sm, 0, 0, c.self, 1, minDistSq),
  };
};

// Each has its centre of mass exactly on the target at the origin.
const CASES = {
  'symmetric pair, target is a source': {
    sx: [0, 1, -1],
    sy: [0, 0, 0],
    sm: [1, 1, 1],
    self: 0,
    ax: 0,
    phi: -2,
  },
  'unequal pair balanced about a source target': {
    sx: [0, 1, -2],
    sy: [0, 0, 0],
    sm: [1, 1, 0.5],
    self: 0,
    ax: 0.875,
    phi: -1.25,
  },
  'unequal pair balanced about a target that is not a source': {
    sx: [1, -2],
    sy: [0, 0],
    sm: [1, 0.5],
    self: -1,
    ax: 0.875,
    phi: -1.25,
  },
  'ring of four equal masses round a target that is not a source': {
    sx: [1, -1, 0, 0],
    sy: [0, 0, 1, -1],
    sm: [1, 1, 1, 1],
    self: -1,
    ax: 0,
    phi: -4,
  },
};

describe('target at the centre of mass of a populated cell', () => {
  describe.each(
    [0.5, 0].flatMap(theta => [0, 0.01].map(soft => [theta, soft]))
  )('theta %p, softening floor %p', (theta, soft) => {
    test.each(Object.entries(CASES))('%s matches direct summation', (_n, c) => {
      const { tree, ref } = run(c, theta, soft);
      expect(tree.ax).toBeCloseTo(ref.ax, 5);
      expect(tree.ay).toBeCloseTo(ref.ay, 5);
      expect(tree.phi).toBeCloseTo(ref.phi, 5);
    });
  });

  test.each(Object.entries(CASES))('%s has the analytic values', (_n, c) => {
    const { tree } = run(c, 0.5, 0);
    expect(tree.ax).toBeCloseTo(c.ax, 6);
    expect(tree.ay).toBe(0);
    expect(tree.phi).toBeCloseTo(c.phi, 6);
  });
});

describe('a leaf on the target is unchanged', () => {
  const at = (soft, self) =>
    barnesHutAccel(
      f32([0]),
      f32([0]),
      f32([1000]),
      f32([0]),
      f32([0]),
      self,
      0.5,
      1,
      soft
    );

  test('another body at the same point pulls nothing and has the softened well depth', () => {
    const out = at(25, null);
    expect(out.ax[0]).toBe(0);
    expect(out.ay[0]).toBe(0);
    expect(out.phi[0]).toBeCloseTo(-300, 6); // -1.5 G M / R, R = 5
  });

  test('with no softening it has no potential', () => {
    expect(at(0, null).phi[0]).toBe(0);
  });

  test('the target\u2019s own leaf is skipped', () => {
    const out = at(25, Int32Array.of(0));
    expect([out.ax[0], out.ay[0], out.phi[0]]).toEqual([0, 0, 0]);
  });
});
