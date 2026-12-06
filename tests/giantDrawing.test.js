// =============================================================================
// Giant planets: their own colour, the light on them, their rings' shadow
// -----------------------------------------------------------------------------
// Pure arithmetic first (colour precedence, the shadow's half-angle and
// direction), then the drawer through a recording context: an authored colour
// reaches the canvas, a generated giant keeps its class colours, the ring
// shadow lies away from the light, a body the model holds as a star can be
// drawn as a giant without ceasing to be one, and the lit fraction of a giant
// is the one the close-world fixture holds a planet to.
// =============================================================================

/* global URL */
import { describe, test, expect, beforeEach, afterEach } from '@jest/globals';
import { readFileSync } from 'node:fs';
import {
  GasGiant,
  StarObject,
  stars,
  gas_giants,
  setStateReference,
} from '../js/physics.js';
import '../js/bodyDraw.js';
import { lightingNotes } from '../js/bodyDraw.js';
import { lightingFor } from '../js/bodyDrawSky.js';
import { setTier } from '../js/quality.js';
import {
  GIANT_CLASS_PALETTE,
  RING_SHADOW_FALLBACK,
  clearVisualCaches,
  giantPalette,
  nightPath,
  presentedKind,
  ringShadowCentre,
  ringShadowHalfAngle,
} from '../js/bodyVisuals.js';
import { packBody } from '../js/shareState.js';
import { drawAt } from './closeWorldSmall.js';

const TOL = JSON.parse(
  readFileSync(
    new URL('./fixtures/light-phase-tolerances.json', import.meta.url),
    'utf8'
  )
);

const view = { paused: true, zoom: 1, pan: { x: 0, y: 0 }, frame_count: 0 };
const reset = () => {
  stars.length = 0;
  gas_giants.length = 0;
  clearVisualCaches();
  setTier('full');
};
beforeEach(() => {
  setStateReference(view);
  view.zoom = 1;
  view.frame_count = 0;
  reset();
});
afterEach(reset);

const giant = (mj = 1, extra = {}) => {
  const g = new GasGiant({ x: 0, y: 0 }, { x: 0, y: 0 }, mj);
  Object.assign(g, extra);
  gas_giants.push(g);
  return g;
};
const sunAt = (x, y) => {
  const s = new StarObject({ x, y }, { x: 0, y: 0 }, 1);
  stars.push(s);
  return s;
};
const fills = calls => calls.filter(c => c.startsWith('fill|'));

describe('the shadow half-angle', () => {
  test('is asin(r_planet / r_ring)', () => {
    expect(ringShadowHalfAngle(1, 2)).toBeCloseTo(Math.PI / 6, 12);
    expect(ringShadowHalfAngle(10, 25)).toBeCloseTo(Math.asin(0.4), 12);
    expect(ringShadowHalfAngle(1, 1.0000001)).toBeLessThanOrEqual(Math.PI / 2);
  });

  test('narrows as the ring edge moves out', () => {
    const near = ringShadowHalfAngle(1, 1.9);
    const far = ringShadowHalfAngle(1, 2.6);
    expect(far).toBeLessThan(near);
  });

  test('falls back to the fixed wedge without usable radii', () => {
    for (const [p, r] of [
      [1, 1],
      [1, 0.5],
      [0, 2],
      [1, NaN],
      [1, Infinity],
      [NaN, 2],
    ]) {
      expect(ringShadowHalfAngle(p, r)).toBe(RING_SHADOW_FALLBACK);
    }
    expect(RING_SHADOW_FALLBACK).toBe(0.42);
  });
});

describe('the shadow direction', () => {
  test('the ellipse point at the centre lies opposite the light', () => {
    for (const th of [0, 0.7, 2, -2.6, 3.1]) {
      for (const angle of [0, 0.4, 1.9, -1]) {
        for (const flatten of [0.12, 0.3, 0.58, 1]) {
          const light = { x: Math.cos(th), y: Math.sin(th) };
          const t = ringShadowCentre(light, angle, flatten);
          // The point on the ring ellipse, turned into the screen frame.
          const ex = Math.cos(t);
          const ey = flatten * Math.sin(t);
          const sx = ex * Math.cos(angle) - ey * Math.sin(angle);
          const sy = ex * Math.sin(angle) + ey * Math.cos(angle);
          const cross = sx * light.y - sy * light.x;
          const dot = sx * light.x + sy * light.y;
          expect(Math.abs(cross)).toBeLessThan(1e-9);
          expect(dot).toBeLessThan(0);
        }
      }
    }
  });
});

describe('colour precedence', () => {
  test('an authored colour wins over the class', () => {
    const p = giantPalette('#e3cf9e', 'neptune_like');
    expect(p.base).toBe('#e3cf9e');
    expect(p.authored).toBe(true);
    expect(p.band).not.toBe(GIANT_CLASS_PALETTE.neptune_like.band);
  });

  test('bands are darker and highlights lighter than the authored colour', () => {
    const num = s => s.match(/\d+/g).slice(0, 3).map(Number);
    const p = giantPalette('#808080', 'jupiter_like');
    expect(num(p.band).every(v => v < 128)).toBe(true);
    expect(num(p.highlight).every(v => v > 128)).toBe(true);
  });

  test('a giant with none keeps its class colours exactly', () => {
    for (const [type, own] of Object.entries(GIANT_CLASS_PALETTE)) {
      expect(giantPalette(null, type)).toEqual({ ...own, authored: false });
      expect(giantPalette(undefined, type).base).toBe(own.base);
    }
    expect(giantPalette(null, 'nonsense').base).toBe(
      GIANT_CLASS_PALETTE.mini_neptune.base
    );
  });

  test('an unreadable colour counts as none', () => {
    expect(giantPalette('blue', 'super_jupiter').authored).toBe(false);
    expect(giantPalette(42, 'super_jupiter').base).toBe(
      GIANT_CLASS_PALETTE.super_jupiter.base
    );
  });
});

describe('the drawer', () => {
  // A giant built with 1 is Neptune-like whatever its mass becomes: the
  // scenario builder does exactly that.
  test('an authored colour reaches the canvas, below the shaded size', () => {
    const g = giant(1, { baseColor: '#e3cf9e' });
    expect(g.giantType).toBe('neptune_like');
    const calls = drawAt(view, g, 3);
    expect(fills(calls).some(c => c.includes('#e3cf9e'))).toBe(true);
    expect(calls.join('\n')).not.toContain(
      GIANT_CLASS_PALETTE.neptune_like.base
    );
  });

  test('a generated giant is drawn in its class colour', () => {
    const g = giant(1);
    const calls = drawAt(view, g, 3);
    expect(fills(calls).some(c => c.includes('#4169E1'))).toBe(true);
  });

  test('below the threshold the trace differs only in the colour', () => {
    const own = giant(2);
    own.baseColor = null;
    const same = giant(2, { baseColor: GIANT_CLASS_PALETTE.jupiter_like.base });
    const a = drawAt(view, own, 3);
    const b = drawAt(view, same, 3);
    expect(own.giantType).toBe('jupiter_like');
    expect(b).toEqual(a);
    const other = giant(2, { baseColor: '#112233' });
    const c = drawAt(view, other, 3);
    const strip = s => s.replace(/#[0-9a-f]{6}/gi, '#');
    expect(c.map(strip)).toEqual(a.map(strip));
    expect(c).not.toEqual(a);
  });

  test('the bands take the authored colour as well', () => {
    const g = giant(2, { baseColor: '#336699' });
    const calls = drawAt(view, g, 60);
    const p = giantPalette('#336699', g.giantType);
    expect(calls.some(c => c.includes(p.band))).toBe(true);
    expect(
      calls.some(c => c.includes(GIANT_CLASS_PALETTE.jupiter_like.band))
    ).toBe(false);
  });
});

describe('the ring shadow', () => {
  const erasing = c => /^fill\|.*\|destination-out\|/.test(c);

  test('each ringed giant is shadowed on the side away from the star', () => {
    for (const [sx, sy] of [
      [-4000, 0],
      [3000, 3000],
      [0, -5000],
      [-2500, 4100],
    ]) {
      reset();
      sunAt(sx, sy);
      const g = giant(4, { hasRings: true });
      const calls = drawAt(view, g, 60);
      const geo = g.ringGeometry();
      // The wedge is the last erasing fill (the division is the other); its
      // two arcs immediately precede it.
      const erase = calls.map(erasing).lastIndexOf(true);
      expect(erase).toBeGreaterThan(-1);
      const arcs = calls
        .slice(0, erase)
        .filter(c => c.startsWith('ellipse('))
        .slice(-2)
        .map(c => /\((.*)\)/.exec(c)[1].split(',').map(Number));
      const [t0, t1] = [arcs[0][5], arcs[0][6]];
      const centre = (t0 + t1) / 2;
      expect((t1 - t0) / 2).toBeCloseTo(ringShadowHalfAngle(1, geo.outer), 4);
      // Where that point of the ring lies on the screen, against the light.
      const ex = Math.cos(centre);
      const ey = geo.flatten * Math.sin(centre);
      const px = ex * Math.cos(geo.angle) - ey * Math.sin(geo.angle);
      const py = ex * Math.sin(geo.angle) + ey * Math.cos(geo.angle);
      const L = Math.hypot(sx - g.pos.x, sy - g.pos.y);
      const lx = (sx - g.pos.x) / L;
      const ly = (sy - g.pos.y) / L;
      expect(px * lx + py * ly).toBeLessThan(0);
      expect(Math.abs(px * ly - py * lx)).toBeLessThan(1e-3);
    }
  });

  test('no star, no shadow', () => {
    const count = () =>
      drawAt(view, giant(4, { hasRings: true }), 60).filter(erasing).length;
    const without = count();
    reset();
    sunAt(-4000, 0);
    expect(count()).toBe(without + 1);
  });
});

describe('a giant is lit like any other world', () => {
  test('its lit fraction is the fixture’s half, on the side toward the star', () => {
    sunAt(-4000, 0);
    const g = giant(4);
    const { source, light, cosA } = lightingFor(g);
    expect(source).not.toBeNull();
    expect(cosA).toBe(0);
    const pts = [];
    const ctx = {
      beginPath() {},
      closePath() {},
      arc(x, y, r, a0, a1) {
        for (let i = 0; i <= 2000; i++) {
          const a = a0 + ((a1 - a0) * i) / 2000;
          pts.push([x + r * Math.cos(a), y + r * Math.sin(a)]);
        }
      },
      ellipse(x, y, rx, ry, rot, a0, a1, ccw) {
        let span = a1 - a0;
        if (ccw && span > 0) span -= 2 * Math.PI;
        if (!ccw && span < 0) span += 2 * Math.PI;
        for (let i = 0; i <= 2000; i++) {
          const a = a0 + (span * i) / 2000;
          const ex = rx * Math.cos(a);
          const ey = ry * Math.sin(a);
          pts.push([
            x + ex * Math.cos(rot) - ey * Math.sin(rot),
            y + ex * Math.sin(rot) + ey * Math.cos(rot),
          ]);
        }
      },
    };
    nightPath(ctx, { x: 0, y: 0 }, 1, light, cosA);
    let s = 0;
    let cx = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      s += x1 * y2 - x2 * y1;
      cx += pts[i][0] * light.x + pts[i][1] * light.y;
    }
    const night = Math.abs(s) / 2 / Math.PI;
    expect(Math.abs(1 - night - 0.5)).toBeLessThan(TOL.litFraction);
    // The night region sits on the far side from the light.
    expect(cx).toBeLessThan(0);
  });

  test('a giant is drawn with a night side from a star, and none without', () => {
    const night = calls => calls.filter(c => c.includes('rgba(2,4,12,0.82)'));
    expect(night(drawAt(view, giant(4), 40)).length).toBe(0);
    reset();
    sunAt(-4000, 0);
    expect(night(drawAt(view, giant(4), 40)).length).toBe(1);
  });
});

describe('a body the model holds as a star, drawn as a giant', () => {
  const primary = () => {
    const s = new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.00095);
    Object.assign(s, {
      name: 'Jupiter',
      baseColor: '#c8a97a',
      drawAs: 'GasGiant',
      giantType: 'jupiter_like',
    });
    stars.push(s);
    return s;
  };

  test('it keeps its model class', () => {
    const s = primary();
    expect(s.kind).toBe('StarObject');
    expect(presentedKind(s)).toBe('GasGiant');
    expect(stars).toContain(s);
    expect(gas_giants).not.toContain(s);
  });

  test('it is drawn by the giant drawer, in its own colour, with bands', () => {
    const s = primary();
    const calls = drawAt(view, s, 80);
    expect(calls.some(c => c.includes('#c8a97a'))).toBe(true);
    expect(calls.filter(c => c.startsWith('clip')).length).toBeGreaterThan(0);
    // The star drawer's glow is a radial gradient out to a corona; the giant
    // drawer's NaN-free label proves the mass came from the model mass.
    expect(calls.join('\n')).not.toContain('NaN');
  });

  test('without drawAs it is still drawn as a star', () => {
    const s = primary();
    delete s.drawAs;
    const a = drawAt(view, s, 80);
    s.drawAs = 'GasGiant';
    const b = drawAt(view, s, 80);
    expect(a).not.toEqual(b);
  });

  test('the presentation class and the colour survive a save', () => {
    const s = primary();
    const packed = packBody(s.get_state());
    expect(packed.drawAs).toBe('GasGiant');
    expect(packed.giantType).toBe('jupiter_like');
    const g = giant(1, { baseColor: '#e3cf9e' });
    expect(packBody(g.get_state()).baseColor).toBe('#e3cf9e');
    const plain = giant(1);
    expect(packBody(plain.get_state()).baseColor).toBeUndefined();
    expect(packBody(plain.get_state()).drawAs).toBeUndefined();
  });
});

describe('the labels', () => {
  test('say what is modeled and what is illustration', () => {
    sunAt(-4000, 0);
    const g = giant(4, { hasRings: true });
    const notes = lightingNotes(g);
    expect(notes).toContain(
      'The shadowed side faces away from that star (modeled).'
    );
    expect(notes.some(n => /schematic/.test(n))).toBe(true);
    expect(
      notes.some(n => /tilt, flattening and bands are illustration/.test(n))
    ).toBe(true);
    expect(notes.some(n => /mass class: illustration/.test(n))).toBe(true);
  });

  test('a ring extent is stated only where the scenario set one', () => {
    sunAt(-4000, 0);
    const plain = giant(4, { hasRings: true });
    expect(lightingNotes(plain).some(n => /Ring edges/.test(n))).toBe(false);
    const set = giant(4, {
      hasRings: true,
      ringInnerRadius: plain.radius * 1.5,
      ringOuterRadius: plain.radius * 2.25,
    });
    const row = lightingNotes(set).find(n => /Ring edges/.test(n));
    expect(row).toContain('1.50 and 2.25 planet radii');
  });

  test('an unringed giant has no ring rows, and an authored colour no class row', () => {
    sunAt(-4000, 0);
    const g = giant(4, { baseColor: '#aabbcc' });
    const notes = lightingNotes(g);
    expect(notes.some(n => /ring/i.test(n))).toBe(false);
    expect(notes.some(n => /mass class/.test(n))).toBe(false);
  });
});
