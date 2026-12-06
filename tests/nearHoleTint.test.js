// =============================================================================
// The near-hole tint is one rule
// -----------------------------------------------------------------------------
// A body is blended toward a warning color near a black hole, for emphasis. It
// used to be three thresholds in world units for four kinds of body, and a
// large hole's reach fell inside its own horizon. These tests hold the rule as
// it is now stated (js/utils.js): one function of the distance in the hole's
// model radii, zero at and beyond TINT_REACH_RADII radii, never rising with
// distance, and the same for every kind of body - what differs by kind is only
// the color it is blended toward.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import {
  TINT_REACH_RADII,
  TINT_TARGETS,
  computeDynamicColor,
  nearHoleTint,
  hexToRgb,
  lerpColor,
} from '../js/utils.js';

const hole = (x, y, radius) => ({ pos: { x, y }, radius });

describe('nearHoleTint', () => {
  test('is zero at the reach and beyond it, in the hole’s own radii', () => {
    for (const R of [8, 16, 78, 505]) {
      expect(nearHoleTint(TINT_REACH_RADII * R, R)).toBe(0);
      expect(nearHoleTint(TINT_REACH_RADII * R + 1, R)).toBe(0);
      expect(nearHoleTint(1e9, R)).toBe(0);
    }
  });

  test('never rises with distance inside the reach, and is full at the centre', () => {
    const R = 16;
    const reach = TINT_REACH_RADII * R;
    let last = Infinity;
    for (let i = 0; i <= 400; i++) {
      const f = nearHoleTint((reach * i) / 400, R);
      expect(f).toBeLessThanOrEqual(last);
      expect(f).toBeGreaterThanOrEqual(0);
      expect(f).toBeLessThanOrEqual(1);
      last = f;
    }
    expect(nearHoleTint(0, R)).toBe(1);
    // Strictly falling while it is inside: a tint that is flat is not a ramp.
    expect(nearHoleTint(reach * 0.25, R)).toBeGreaterThan(
      nearHoleTint(reach * 0.5, R)
    );
    expect(nearHoleTint(reach * 0.5, R)).toBeGreaterThan(
      nearHoleTint(reach * 0.75, R)
    );
  });

  test('is a function of distance in radii: the same picture at every mass', () => {
    for (const k of [0.5, 1, 3, 10, 19.9]) {
      const a = nearHoleTint(k * 16, 16);
      expect(nearHoleTint(k * 78.2, 78.2)).toBeCloseTo(a, 12);
      expect(nearHoleTint(k * 505, 505)).toBeCloseTo(a, 12);
    }
  });

  test('is zero, not an error, for a hole with no radius or a bad distance', () => {
    expect(nearHoleTint(10, 0)).toBe(0);
    expect(nearHoleTint(10, -3)).toBe(0);
    expect(nearHoleTint(10, NaN)).toBe(0);
    expect(nearHoleTint(NaN, 16)).toBe(0);
    expect(nearHoleTint(-1, 16)).toBe(0);
  });

  test('states its reach: 20 radii, 320 world units for the 10-solar-mass hole', () => {
    expect(TINT_REACH_RADII).toBe(20);
    expect(nearHoleTint(319, 16)).toBeGreaterThan(0);
    expect(nearHoleTint(320, 16)).toBe(0);
  });
});

describe('computeDynamicColor', () => {
  const base = '#6495ed';
  const baseRgb = hexToRgb(base);
  const R = 16;
  const H = [hole(0, 0, R)];
  const rgb = ({ r, g, b }) => `rgb(${r}, ${g}, ${b})`;

  test('a body beyond the reach is exactly its own color, for every kind of target', () => {
    const far = { x: TINT_REACH_RADII * R + 5, y: 0 };
    for (const target of Object.values(TINT_TARGETS))
      expect(computeDynamicColor(base, far, H, target)).toBe(rgb(baseRgb));
    expect(computeDynamicColor(base, far, H)).toBe(rgb(baseRgb));
  });

  test('every kind of body gets the same strength at the same distance', () => {
    const pos = { x: 6 * R, y: 0 };
    const f = nearHoleTint(6 * R, R);
    for (const target of Object.values(TINT_TARGETS))
      expect(computeDynamicColor(base, pos, H, target)).toBe(
        rgb(lerpColor(baseRgb, target, f))
      );
  });

  test('a planet’s default target is the warning color', () => {
    const pos = { x: 4 * R, y: 3 * R };
    expect(computeDynamicColor(base, pos, H)).toBe(
      computeDynamicColor(base, pos, H, TINT_TARGETS.warning)
    );
  });

  test('the strongest hole wins, measured in each hole’s own radii', () => {
    const small = hole(0, 0, 16);
    const large = hole(1000, 0, 400);
    const pos = { x: 600, y: 0 };
    // 600 from the small hole is far outside its 320 reach; 400 from the large
    // hole is one radius in, so the large hole tints it.
    const f = Math.max(nearHoleTint(600, 16), nearHoleTint(400, 400));
    expect(f).toBeGreaterThan(0.9);
    expect(computeDynamicColor(base, pos, [small, large])).toBe(
      rgb(lerpColor(baseRgb, TINT_TARGETS.warning, f))
    );
  });

  test('is off when the setting is off, and when there is no hole', () => {
    const pos = { x: 10, y: 0 };
    expect(
      computeDynamicColor(base, pos, H, undefined, {
        dynamic_object_properties: false,
      })
    ).toBe(base);
    expect(computeDynamicColor(base, pos, [])).toBe(base);
    expect(computeDynamicColor(base, pos, null)).toBe(base);
  });
});
