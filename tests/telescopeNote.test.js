import { noteCorner } from '../js/telescopeWidgets.js';

const TW = 90;
const LH = 13;
const SIDE = 260;

/** Gap between a box and a circle, negative when they overlap. */
const gap = ([x, y], { cx, cy, cr }) =>
  Math.hypot(
    cx - Math.max(x, Math.min(cx, x + TW)),
    cy - Math.max(y, Math.min(cy, y + LH))
  ) - cr;

describe('the note beside the faint star’s ring', () => {
  test('stays at the top left when the ring is elsewhere', () => {
    expect(noteCorner([{ cx: 150, cy: 150, cr: 20 }], TW, 0, SIDE)).toEqual([
      6, 22,
    ]);
  });

  test('moves off a ring that would lie across it', () => {
    const ring = { cx: 40, cy: 28, cr: 18 };
    const at = noteCorner([ring], TW, 0, SIDE);
    expect(at).not.toEqual([6, 22]);
    expect(gap(at, ring)).toBeGreaterThan(3);
  });

  test('clears every circle on the picture, not only its own ring', () => {
    const rings = [
      { cx: 20, cy: 10, cr: 24 },
      { cx: 140, cy: 120, cr: 20 },
    ];
    const at = noteCorner(rings, TW, 0, SIDE);
    for (const r of rings) expect(gap(at, r)).toBeGreaterThan(3);
  });

  test('clears the ring wherever it sits in the picture', () => {
    for (let cx = 10; cx <= SIDE - 10; cx += 25)
      for (let cy = 10; cy <= SIDE - 10; cy += 25)
        for (const cr of [9, 20, 35]) {
          const ring = { cx, cy, cr };
          const at = noteCorner([ring], TW, 0, SIDE);
          // Four corners cannot all be blocked by one ring of this size.
          expect(gap(at, ring)).toBeGreaterThan(3);
        }
  });
});
