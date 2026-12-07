// =============================================================================
// Comets, asteroids and debris at system scale
// -----------------------------------------------------------------------------
// What the drawing of a small body claims and does:
//   - a comet's coma and tails are drawn when the length they are drawn at is at
//     least TAIL_MIN_PX on screen, whatever the size of the nucleus; activity
//     still comes from the flux at the dominant star;
//   - at the marker floor a comet, an asteroid and a piece of debris differ in
//     mark, not in colour alone, and no mark touches the hit radius;
//   - debris is drawn larger with its fragment count (a drawing rule), exactly
//     as it was at one fragment;
//   - drawing writes nothing, draws no random number, and removes no body.
// The pixel-level half (the three marks as bitmaps, colour removed) is
// e2e/smallBodyMarks.spec.js.
// =============================================================================

import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';

import { SETTINGS, state as appState } from '../js/appState.js';
import {
  Asteroid,
  Comet,
  Debris,
  StarObject,
  findObjectAtPosition,
  setStateReference,
} from '../js/physics.js';
import { DEBRIS_RADIUS } from '../js/engine/bodies.js';
import { setBodyList, setLiveBodyCount } from '../js/engine/state.js';
import { auToSim } from '../js/constants.js';
import '../js/bodyDraw.js';
import { cometState } from '../js/bodyDraw.js';
import { setTier } from '../js/quality.js';
import {
  DISPLAY_MIN_PX,
  HIT_MIN_PX,
  TAIL_MIN_PX,
  debrisScale,
  displayFactorFor,
  drawnRadius,
  hitRadius,
  tailActivity,
  tailLengthWorld,
  tailShown,
} from '../js/bodyVisuals.js';
import { beginCrowdFrame, setCrowdCaps } from '../js/bodyDrawSky.js';
import * as i18n from '../js/i18n/index.js';
import { loadSmallLook, sceneNotes, smallNotes } from '../js/smallLook.js';
import { particles } from '../js/physics.js';

const view = {
  paused: true,
  zoom: 0.25,
  pan: { x: 0, y: 0 },
  frameOffset: { x: 0, y: 0 },
  frame_count: 0,
  selectedObject: null,
};

/** A context that records every call by name and its arguments. */
function recorder() {
  const calls = [];
  const target = {
    createLinearGradient: (...a) => (
      calls.push(['createLinearGradient', ...a]),
      { addColorStop() {} }
    ),
    createRadialGradient: (...a) => (
      calls.push(['createRadialGradient', ...a]),
      { addColorStop() {} }
    ),
  };
  const ctx = new Proxy(target, {
    get: (t, k) =>
      k in t ? t[k] : (...a) => void calls.push([String(k), ...a]),
    set: (t, k, v) => ((t[k] = v), true),
  });
  return { ctx, calls };
}
const names = calls => calls.map(c => c[0]);
const count = (calls, name) => calls.filter(c => c[0] === name).length;

/** A star of one solar mass at the origin, set as the world's only light. */
function sunAtOrigin() {
  const sun = new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
  sun.alive = true;
  setBodyList('stars', [sun]);
  setLiveBodyCount(1);
  appState.frame_count = (appState.frame_count || 0) + 1;
  view.frame_count = appState.frame_count;
  return sun;
}

/** A comet this many AU from the origin, with a stated tail length. */
function cometAt(au, tailLength = 40) {
  const c = new Comet({ x: auToSim(au), y: 0 }, { x: 0, y: 1 }, 0.05);
  c.alive = true;
  c.tailLength = tailLength;
  return c;
}

beforeEach(() => {
  setStateReference(view);
  view.zoom = 0.25;
  view.pan = { x: 0, y: 0 };
  view.selectedObject = null;
  appState.selectedObject = null;
  SETTINGS.show_trails = true;
  setTier('full');
  setCrowdCaps({ trails: 12, detail: 16 });
  setBodyList('stars', []);
  setBodyList('planets', []);
  setLiveBodyCount(0);
});

afterEach(() => {
  setTier('full');
  setBodyList('stars', []);
  setLiveBodyCount(0);
});

describe('the tail gate: the length the code really draws, at least 6 px', () => {
  // A nucleus at the 2.75 px marker floor at zoom 0.25 is 11 world units; the
  // drawn length is activity x max(min(tailLength x zoom, 140), 4 x 2.75) px.
  const zoom = 0.25;
  const nucleus = DISPLAY_MIN_PX / zoom;
  const px = (tailLength, activity) =>
    tailLengthWorld(tailLength, zoom, nucleus, activity) * zoom;

  test('the value is 6 px', () => {
    expect(TAIL_MIN_PX).toBe(6);
  });

  test('floor-dominated: tailLength 20 (5 px) under a floor term of 11 px', () => {
    expect(px(20, 0.5)).toBeCloseTo(5.5, 12);
    expect(tailShown(tailLengthWorld(20, zoom, nucleus, 0.5), zoom)).toBe(
      false
    );
    expect(px(20, 0.6)).toBeCloseTo(6.6, 12);
    expect(tailShown(tailLengthWorld(20, zoom, nucleus, 0.6), zoom)).toBe(true);
  });

  test('length-dominated: tailLength 69 (17.25 px) over the same floor term', () => {
    expect(px(69, 0.3)).toBeCloseTo(5.175, 12);
    expect(tailShown(tailLengthWorld(69, zoom, nucleus, 0.3), zoom)).toBe(
      false
    );
    expect(px(69, 0.4)).toBeCloseTo(6.9, 12);
    expect(tailShown(tailLengthWorld(69, zoom, nucleus, 0.4), zoom)).toBe(true);
  });

  test('below, at and above 6 px with the same activity', () => {
    // Powers of two, so the product is exact: 0.5 x 0.25 x tailLength.
    const shown = len =>
      tailShown(tailLengthWorld(len, zoom, nucleus, 0.5), zoom);
    expect(px(47, 0.5)).toBe(5.875);
    expect(shown(47)).toBe(false);
    expect(px(48, 0.5)).toBe(6);
    expect(shown(48)).toBe(true);
    expect(px(49, 0.5)).toBe(6.125);
    expect(shown(49)).toBe(true);
  });

  test('the drawn length is the old one: the same cap and the same floor', () => {
    for (const [len, z, r, a] of [
      [20, 0.25, 11, 1],
      [69, 3, 0.9, 0.4],
      [45, 6, 0.6, 0.05],
      [30, 0.05, 55, 0.7],
    ])
      expect(tailLengthWorld(len, z, r, a)).toBe(
        Math.max(Math.min(len, 140 / z) * a, r * 4 * a)
      );
  });

  test('the cometState the label reads is what the drawing decides', () => {
    sunAtOrigin();
    for (const au of [0.5, 1, 2, 3, 3.5, 5]) {
      for (const tailLength of [20, 45, 69]) {
        const c = cometAt(au, tailLength);
        const s = cometState(c);
        const { ctx, calls } = recorder();
        c.draw(ctx);
        const tail = count(calls, 'createLinearGradient') > 0;
        expect([au, tailLength, tail]).toEqual([au, tailLength, s.shown]);
        expect(s.activity > 0).toBe(
          tailActivity(s.flux) > 0 && s.star !== null
        );
      }
    }
  });
});

describe('a comet 1 AU from a solar-mass star at zoom 0.25 has a tail, one at 5 AU none', () => {
  test('1 AU: full activity, a tail and a coma', () => {
    sunAtOrigin();
    const c = cometAt(1);
    expect(cometState(c).activity).toBeCloseTo(1, 1);
    const { ctx, calls } = recorder();
    c.draw(ctx);
    expect(count(calls, 'createLinearGradient')).toBe(2);
    expect(count(calls, 'createRadialGradient')).toBe(1);
  });

  test('5 AU: no activity, no tail, no coma, no stroke', () => {
    sunAtOrigin();
    const c = cometAt(5);
    expect(cometState(c).activity).toBe(0);
    const { ctx, calls } = recorder();
    c.draw(ctx);
    expect(count(calls, 'createLinearGradient')).toBe(0);
    expect(count(calls, 'createRadialGradient')).toBe(0);
    expect(count(calls, 'stroke')).toBe(0);
  });

  test('warm but too short to draw: a short stroke away from the star, no tail', () => {
    sunAtOrigin();
    // 3 AU: activity just above zero; a short stored length keeps the tail
    // under 6 px at this zoom.
    let au = 2.9;
    let c = cometAt(au, 20);
    while (cometState(c).activity <= 0 || cometState(c).shown) {
      au += 0.01;
      c = cometAt(au, 20);
      if (au > 3.2) throw new Error('no warm, short comet found');
    }
    const { ctx, calls } = recorder();
    c.draw(ctx);
    expect(count(calls, 'createLinearGradient')).toBe(0);
    expect(count(calls, 'stroke')).toBe(1);
    // the stroke points away from the star: its end is further out in +x
    const move = calls.find(k => k[0] === 'moveTo');
    const line = calls.find(k => k[0] === 'lineTo');
    expect(line[1]).toBeGreaterThan(move[1]);
    expect(Math.abs(line[2] - move[2])).toBeLessThan(1e-9);
  });
});

describe('at the marker floor the three families differ in mark', () => {
  /** A comet, an asteroid and a piece of debris, each small enough to be at the floor. */
  const family = () => {
    const comet = new Comet({ x: 100, y: 0 }, { x: 0, y: 1 }, 0.05);
    const rock = new Asteroid({ x: 100, y: 0 }, { x: 0, y: 1 }, 1);
    const grit = new Debris({ x: 100, y: 0 }, { x: 0, y: 1 }, 1);
    for (const o of [comet, rock, grit]) o.alive = true;
    return { comet, rock, grit };
  };
  const draw = o => {
    const { ctx, calls } = recorder();
    o.draw(ctx);
    return calls;
  };

  test('each is at the 2.75 px floor, and the marks are three different drawings', () => {
    const { comet, rock, grit } = family();
    const floor = DISPLAY_MIN_PX / view.zoom;
    expect(drawnRadius(comet.radius, 'Comet', view.zoom)).toBe(floor);
    expect(drawnRadius(rock.radius, 'Asteroid', view.zoom)).toBe(floor);
    expect(drawnRadius(grit.radius, 'Debris', view.zoom)).toBe(floor);
    const [cc, ca, cd] = [comet, rock, grit].map(draw);
    // a comet is a round nucleus: one arc, one fill
    expect(count(cc, 'arc')).toBe(1);
    // an asteroid is angular: five vertices, no arc
    expect(count(ca, 'arc')).toBe(0);
    expect(count(ca, 'moveTo') + count(ca, 'lineTo')).toBe(5);
    // debris is a speck cluster: four arcs in one path
    expect(count(cd, 'arc')).toBe(4);
    expect(count(cd, 'fill')).toBe(1);
    expect(new Set([cc, ca, cd].map(c => JSON.stringify(c))).size).toBe(3);
    expect(new Set([cc, ca, cd].map(c => names(c).join('|'))).size).toBe(3);
  });

  test('an active comet adds a stroke the others do not have', () => {
    sunAtOrigin();
    const warm = cometAt(3.0, 20);
    // find a warm comet whose tail is too short to draw at this zoom
    let au = 2.9;
    let c = warm;
    while (cometState(c).activity <= 0) c = cometAt((au += 0.01), 20);
    const calls = draw(c);
    expect(names(calls)).toContain('stroke');
    const { rock, grit } = family();
    expect(names(draw(rock))).not.toContain('stroke');
    expect(names(draw(grit))).not.toContain('stroke');
  });

  test('in a crowd the asteroid is still the five-edged mark, never an outline or a disc', () => {
    const { rock } = family();
    setLiveBodyCount(255);
    view.zoom = 30 / (rock.radius * displayFactorFor('Asteroid'));
    beginCrowdFrame();
    const calls = draw(rock);
    // a crowd gives detail only to the granted: this body is in no list, so it
    // is a point, drawn as the mark
    expect(count(calls, 'moveTo') + count(calls, 'lineTo')).toBe(5);
    expect(count(calls, 'arc')).toBe(0);
    expect(count(calls, 'clip')).toBe(0);
  });

  test('no mark touches the hit radius', () => {
    const { comet, rock, grit } = family();
    for (const [o, type] of [
      [comet, 'Comet'],
      [rock, 'Asteroid'],
      [grit, 'Debris'],
    ]) {
      const r = Math.max(o.radius, (HIT_MIN_PX[type] ?? 10) / view.zoom);
      expect(hitRadius(o.radius, type, view.zoom)).toBe(r);
    }
    // and a click on each still finds it
    setBodyList('comets', [comet]);
    setBodyList('asteroids', [rock]);
    const found = findObjectAtPosition({ x: 100, y: 0 });
    expect(found).toBeTruthy();
    setBodyList('comets', []);
    setBodyList('asteroids', []);
  });
});

describe('debris is drawn from its mass', () => {
  const debrisArcs = (m, zoom) => {
    view.zoom = zoom;
    const o = new Debris({ x: 5, y: 5 }, { x: 0, y: 0 }, m);
    o.alive = true;
    const { ctx, calls } = recorder();
    o.draw(ctx);
    return { o, arcs: calls.filter(c => c[0] === 'arc') };
  };

  test('one fragment is exactly what it was', () => {
    expect(Object.is(debrisScale(1), 1)).toBe(true);
    for (const bad of [0, -3, NaN, undefined, null, Infinity - Infinity])
      expect(debrisScale(bad)).toBe(1);
    expect(debrisScale(0.5)).toBe(1);
    // 8 px of drawn radius: shaded, so the speck mark
    const z = 8;
    const { o } = debrisArcs(1, z);
    // the drawn radius for one fragment is the family display radius, unchanged
    const old = drawnRadius(DEBRIS_RADIUS, 'Debris', z, 0);
    const { arcs } = debrisArcs(1, z);
    // four specks: their offsets are fixed fractions of this radius, so the
    // largest speck radius is 0.4 of it, bit for bit
    expect(Math.max(...arcs.map(a => a[3]))).toBe(old * 0.4);
    expect(o.radius).toBe(DEBRIS_RADIUS);
  });

  test('the drawn radius follows the cube root of the fragments, above the floor', () => {
    const z = 40;
    const r1 = Math.max(...debrisArcs(1, z).arcs.map(a => a[3]));
    const r8 = Math.max(...debrisArcs(8, z).arcs.map(a => a[3]));
    const r27 = Math.max(...debrisArcs(27, z).arcs.map(a => a[3]));
    expect(r8 / r1).toBeCloseTo(2, 12);
    expect(r27 / r1).toBeCloseTo(3, 12);
  });

  test('the model and collision radius, the mass and the hit radius do not move', () => {
    const z = 40;
    const { o } = debrisArcs(27, z);
    expect(o.radius).toBe(DEBRIS_RADIUS);
    expect(hitRadius(o.radius, 'Debris', z)).toBe(Math.max(o.radius, 10 / z));
  });

  test('at full detail each fragment is a grain, never more than the cap', () => {
    // far enough in that a single fragment is over 10 px: 0.75 x z > 10
    const z = 40;
    const small = debrisArcs(3, z).arcs.length;
    const huge = debrisArcs(1000, z).arcs.length;
    expect(small).toBe(3);
    expect(huge).toBe(24);
  });

  test('the low tier is capped one level down, and crowds grant detail by the cap', () => {
    const z = 40;
    setTier('low');
    // a single piece of debris large enough on screen draws shaded at the low
    // tier: the specks of the mark, not the grains
    const { arcs } = debrisArcs(1000, z);
    expect(arcs.length).toBe(4);
  });
});

describe('drawing writes nothing, draws no random number and removes no body', () => {
  test('a comet, an asteroid and debris are unchanged by 50 draws at each tier', () => {
    sunAtOrigin();
    const bodies = [
      cometAt(1),
      cometAt(5),
      new Asteroid({ x: 9, y: 9 }, { x: 0, y: 0 }, 1),
      new Debris({ x: 3, y: 4 }, { x: 0, y: 0 }, 8),
    ];
    for (const b of bodies) b.alive = true;
    const before = JSON.stringify(bodies.map(b => b.get_state()));
    const random = Math.random;
    let draws = 0;
    Math.random = () => (draws++, 0.5);
    try {
      for (const tier of ['low', 'full', 'ultra']) {
        setTier(tier);
        for (let i = 0; i < 50; i++)
          for (const b of bodies) b.draw(recorder().ctx);
      }
    } finally {
      Math.random = random;
    }
    expect(draws).toBe(0);
    expect(JSON.stringify(bodies.map(b => b.get_state()))).toBe(before);
    for (const b of bodies) expect(b.alive).toBe(true);
  });
});

describe('what the label says, in both languages', () => {
  beforeEach(async () => {
    await loadSmallLook();
    await i18n.setLocale('en', { persist: false });
  });
  afterEach(async () => {
    await i18n.setLocale('en', { persist: false });
    particles.length = 0;
    setBodyList('debris', []);
  });

  test('a warm comet: modeled from the flux, tail length an illustration, and the state now', () => {
    sunAtOrigin();
    const rows = smallNotes(cometAt(1, 40), cometState).join(' ');
    expect(rows).toMatch(/Coma and tails are modeled from sunlight/);
    expect(rows).toMatch(/one ninth of the flux Earth receives/);
    expect(rows).toMatch(/ion tail points away from the star/);
    expect(rows).toMatch(/dust tail curves with the comet.s velocity/);
    expect(rows).toMatch(/AU from .*, [\d.]+ times Earth.s flux, activity 1/);
    expect(rows).toMatch(/Tail length is illustration/);
    expect(rows).toMatch(/at least 6 px/);
  });

  test('a cold comet says there is no coma or tail, and why', () => {
    sunAtOrigin();
    expect(smallNotes(cometAt(5), cometState).join(' ')).toMatch(
      /below the onset: no coma or tail/
    );
  });

  test('a comet too short to draw says a stroke is drawn instead', () => {
    sunAtOrigin();
    let au = 2.9;
    let c = cometAt(au, 20);
    while (cometState(c).activity <= 0) c = cometAt((au += 0.01), 20);
    expect(smallNotes(c, cometState).join(' ')).toMatch(
      /under 6 px on screen, so a short stroke away from the star is drawn/
    );
  });

  test('an asteroid says its shape is an illustration', () => {
    const rows = smallNotes(new Asteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, 1));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatch(/Asteroid shape is illustration/);
  });

  test('the scene says debris is sized from mass, bursts are effects, tracers are modeled', () => {
    expect(sceneNotes()).toEqual([]);
    const piece = new Debris({ x: 1, y: 1 }, { x: 0, y: 0 }, 8);
    piece.alive = true;
    setBodyList('debris', [piece]);
    particles.push({}, {}, {});
    const text = sceneNotes().join(' ');
    expect(text).toMatch(/Debris size is modeled from mass/);
    expect(text).toMatch(/cube root of the number of fragments/);
    expect(text).toMatch(/3 burst particles are effects, not bodies/);
    expect(text).toMatch(/Their colors are illustration/);
  });

  test('Spanish says the same things, and no raw key shows in either language', async () => {
    const en = await import('../js/i18n/en.smalllook.js');
    const es = await import('../js/i18n/es.smalllook.js');
    expect(Object.keys(es.ES_SMALLLOOK).sort()).toEqual(
      Object.keys(en.EN_SMALLLOOK).sort()
    );
    const vars = x => (x.match(/\{\w+\}/g) || []).sort();
    for (const k of Object.keys(en.EN_SMALLLOOK))
      expect([k, vars(es.ES_SMALLLOOK[k])]).toEqual([
        k,
        vars(en.EN_SMALLLOOK[k]),
      ]);
    sunAtOrigin();
    await i18n.setLocale('es', { persist: false });
    const rows = smallNotes(cometAt(1, 40), cometState).join(' ');
    expect(rows).toMatch(/La coma y las colas se modelan/);
    expect(rows).toMatch(/La longitud de la cola es ilustración/);
    expect(rows).not.toMatch(/inspector\.small\./);
    const rock = smallNotes(new Asteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, 1));
    expect(rock.join(' ')).toMatch(/La forma del asteroide es ilustración/);
    const piece = new Debris({ x: 1, y: 1 }, { x: 0, y: 0 }, 8);
    piece.alive = true;
    setBodyList('debris', [piece]);
    particles.push({}, {}, {});
    expect(sceneNotes().join(' ')).toMatch(
      /3 partículas de explosión son efectos, no cuerpos/
    );
  });
});
