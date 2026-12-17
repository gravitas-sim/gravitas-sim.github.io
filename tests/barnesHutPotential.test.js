/**
 * The Barnes-Hut potential is the potential of the softened force.
 *
 * Inside the softening radius R the tree holds the squared distance at R^2 and
 * scales the displacement by 1/R^3, so the acceleration toward a source of
 * mass M at separation r < R is -G M r / R^3 (linear in r). The potential per
 * unit mass whose slope that is, joined to -G M / r outside, is
 *
 *   phi(r) = -G M (3 - (r/R)^2) / (2 R)        for r < R,
 *
 * the same form js/engine/conservation.js uses for the pair energy
 * (interiorInverseDistance). The worker's energy readout is phi * m, so phi
 * has to be that potential and not a constant -G M / R inside R.
 *
 * Fixture: G = 1, M = 1000, R = 5 (minDistSq = 25), one source at the origin
 * and the target on +x. Values are single precision, as the worker returns
 * them.
 */
import { describe, test, expect } from '@jest/globals';
import { barnesHutAccel } from '../js/engine/barnesHut.js';

const G = 1;
const M = 1000;
const R = 5;
const MIN_DIST_SQ = R * R;

const at = (r, minDistSq = MIN_DIST_SQ) =>
  barnesHutAccel(
    Float32Array.of(0),
    Float32Array.of(0),
    Float32Array.of(M),
    Float32Array.of(r),
    Float32Array.of(0),
    null,
    0.5,
    G,
    minDistSq
  );

// r, the acceleration (unchanged by the fix), the consistent potential, and
// what the potential was before the fix (constant -200 inside R).
const TABLE = [
  [1, -8, -296, -200],
  [2.5, -20, -275, -200],
  [4.95, -39.6, -201.99, -200],
  [5, -40, -200, -200],
  [10, -10, -100, -100],
];

describe('barnesHutAccel potential inside the softening radius', () => {
  test.each(TABLE)('r = %p: acceleration %p, potential %p', (r, ax, phi) => {
    const out = at(r);
    expect(out.ax[0]).toBeCloseTo(ax, 4);
    expect(out.ay[0]).toBe(0);
    expect(out.phi[0]).toBeCloseTo(phi, 3);
  });

  test('the potential is continuous across R and its slope is the force', () => {
    // Two points 2e-3 apart differ by the slope there (40 x 2e-3 = 0.08).
    expect(Math.abs(at(R - 1e-3).phi[0] - at(R + 1e-3).phi[0])).toBeLessThan(
      0.1
    );
    // force = -dphi/dr, with the target on +x of the source: a = -dphi/dr.
    // A central difference of the single-precision potential, away from R
    // where phi'' jumps; h is wide enough that the float32 rounding of phi
    // (about 3e-5) is far below the tolerance.
    const h = 0.05;
    for (const r of [0.5, 1, 2.5, 4.5, 6, 8]) {
      const slope = (at(r + h).phi[0] - at(r - h).phi[0]) / (2 * h);
      expect(Math.abs(-slope - at(r).ax[0])).toBeLessThan(5e-3);
    }
  });

  test('coincident source and target have the finite limit, not zero', () => {
    const out = at(0);
    expect(out.ax[0]).toBe(0);
    expect(out.phi[0]).toBeCloseTo((-1.5 * G * M) / R, 3);
    // No floor: nothing to soften, and nothing finite to return.
    expect(at(0, 0).phi[0]).toBe(0);
  });

  test('a body does not feel its own potential', () => {
    const out = barnesHutAccel(
      Float32Array.of(0),
      Float32Array.of(0),
      Float32Array.of(M),
      Float32Array.of(0),
      Float32Array.of(0),
      Int32Array.of(0),
      0.5,
      G,
      MIN_DIST_SQ
    );
    expect(out.phi[0]).toBe(0);
  });

  test('without a floor the potential is the Newtonian -G M / r', () => {
    for (const r of [0.5, 2, 7]) {
      expect(at(r, 0).phi[0]).toBeCloseTo((-G * M) / r, 3);
    }
  });

  test('with several sources the tree (theta 0) sums the softened pair potentials', () => {
    const sx = Float32Array.of(0, 3, -4, 12);
    const sy = Float32Array.of(0, 1, 2, -6);
    const sm = Float32Array.of(1000, 40, 7, 300);
    const tx = Float32Array.of(2, 6, -1);
    const ty = Float32Array.of(1, -1, 0.5);
    const out = barnesHutAccel(sx, sy, sm, tx, ty, null, 0, G, MIN_DIST_SQ);
    for (let t = 0; t < tx.length; t++) {
      let phi = 0;
      for (let s = 0; s < sx.length; s++) {
        const r = Math.hypot(tx[t] - sx[s], ty[t] - sy[s]);
        phi +=
          r >= R
            ? -(G * sm[s]) / r
            : (-G * sm[s] * (3 - (r / R) ** 2)) / (2 * R);
      }
      expect(Math.abs(out.phi[t] - phi) / Math.abs(phi)).toBeLessThan(1e-5);
    }
  });
});
