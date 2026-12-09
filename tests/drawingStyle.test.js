// =============================================================================
// Two drawing styles, one world
// -----------------------------------------------------------------------------
// The schematic style draws what the low quality tier draws (detail capped at
// shaded, no per-body glow); the rich style unlocks the detailed level and the
// glow. The style changes the drawing and nothing else, so this file holds:
//
//   the resolver's table, for every style on both tiers;
//   that a drawer asks the one resolver (drawingTier), so the styles cannot drift;
//   that schematic is the low tier's drawing, call for call, and rich is the
//     full tier's;
//   that drawing leaves get_state() unchanged, per drawer family and per style
//     (the pattern of tests/cometRendering.test.js);
//   the person's choice, the lesson's pin and what a build keeps.
//
// The whole-world version (the same seed, 300 steps, the full share state, the
// readout and the events, byte for byte) runs in the browser: e2e/drawingStyle.spec.js.
// =============================================================================

/* global localStorage */
import { describe, test, expect, beforeEach, afterEach } from '@jest/globals';
import {
  Planet,
  GasGiant,
  Asteroid,
  Comet,
  StarObject,
  NeutronStar,
  WhiteDwarf,
  BlackHole,
  Galaxy,
  stars,
  comets,
  asteroids,
  setStateReference,
} from '../js/physics.js';
import '../js/bodyDraw.js';
import { drawingTier, setBloomLayer } from '../js/bodyDrawSky.js';
import { setTier } from '../js/quality.js';
import { clearVisualCaches, displayFactorFor } from '../js/bodyVisuals.js';
import { SETTINGS, DEFAULT_SETTINGS } from '../js/appState.js';
import { SETTING_KEYS } from '../js/data/settingKeys.js';
import {
  DRAWING_STYLES,
  chooseDrawingStyle,
  drawingNow,
  isPinned,
  keptStyle,
  personalStyle,
  resolveDrawing,
  takeStyleFrom,
} from '../js/drawingStyle.js';
import { KEY_DRAWING_STYLE } from '../js/names.js';

/** A context that records every call, whatever it is: nothing is unexpected. */
function recorder() {
  const calls = [];
  const props = {};
  const gradient = { addColorStop: () => {} };
  const ctx = new Proxy(
    { calls },
    {
      get(target, p) {
        if (p in target) return target[p];
        if (p in props) return props[p];
        if (p === 'canvas') return { width: 800, height: 600 };
        return (...a) => {
          calls.push(
            `${String(p)}(${a.map(v => (typeof v === 'number' ? v.toFixed(6) : typeof v)).join(',')})`
          );
          if (/Gradient$/.test(String(p))) return gradient;
          if (p === 'measureText') return { width: 10 };
          return undefined;
        };
      },
      set(target, p, v) {
        props[p] = v;
        calls.push(`set ${String(p)}`);
        return true;
      },
    }
  );
  return ctx;
}

const view = { paused: true, zoom: 1, pan: { x: 0, y: 0 }, frame_count: 0 };

beforeEach(() => {
  setStateReference(view);
  view.zoom = 1;
  stars.length = 0;
  comets.length = 0;
  asteroids.length = 0;
  clearVisualCaches();
  setTier('full');
  SETTINGS.drawing_style = 'auto';
});

afterEach(() => {
  setTier('full');
  SETTINGS.drawing_style = 'auto';
  setBloomLayer(null);
  stars.length = 0;
  try {
    localStorage.removeItem(KEY_DRAWING_STYLE);
  } catch {
    /* no storage here */
  }
});

describe('the resolver', () => {
  // Item 1 of the prompt: 'low' when the quality tier is low or the style is
  // schematic, else 'full'; the quality tier is a ceiling the style cannot raise.
  const TABLE = [
    ['auto', 'full', 'full', 'rich', 'auto'],
    ['auto', 'low', 'low', 'schematic', 'device'],
    ['schematic', 'full', 'low', 'schematic', 'choice'],
    ['schematic', 'low', 'low', 'schematic', 'device'],
    ['rich', 'full', 'full', 'rich', 'choice'],
    ['rich', 'low', 'low', 'schematic', 'device'],
  ];
  test.each(TABLE)(
    'style %s on the %s tier draws at %s: %s (%s)',
    (style, tier, drawn, name, why) => {
      expect(resolveDrawing(tier, style)).toEqual({
        style: name,
        tier: drawn,
        why,
      });
    }
  );

  test('a lesson pin is said to be a pin, and the device still caps it', () => {
    expect(resolveDrawing('full', 'schematic', true).why).toBe('pin');
    expect(resolveDrawing('full', 'rich', true)).toEqual({
      style: 'rich',
      tier: 'full',
      why: 'pin',
    });
    expect(resolveDrawing('low', 'rich', true).tier).toBe('low');
  });

  test('a value that is not a style reads as auto', () => {
    expect(resolveDrawing('full', 'sparkly').style).toBe('rich');
    expect(resolveDrawing('low', undefined).tier).toBe('low');
  });

  test('the drawers read it: drawingTier follows the setting and the tier', () => {
    for (const [style, tier, drawn] of TABLE) {
      setTier(tier);
      SETTINGS.drawing_style = style;
      expect(drawingTier()).toBe(drawn);
    }
  });
});

describe('the setting', () => {
  test('it is a setting a lesson may set, and its default is auto', () => {
    expect(DEFAULT_SETTINGS.drawing_style).toBe('auto');
    expect(SETTING_KEYS).toContain('drawing_style');
    expect(DRAWING_STYLES).toEqual(['auto', 'schematic', 'rich']);
  });
});

/** One body of each family, at a size on screen that reaches the detailed level. */
const FAMILIES = [
  [
    'a rocky planet',
    () => {
      const p = new Planet({ x: 200, y: 0 }, { x: 0, y: 0 }, 1);
      p.density = 'rocky';
      return p;
    },
    'Planet',
  ],
  [
    'a giant',
    () => new GasGiant({ x: 300, y: 0 }, { x: 0, y: 0 }, 2),
    'GasGiant',
  ],
  [
    'an asteroid',
    () => new Asteroid({ x: 100, y: 0 }, { x: 0, y: 0 }, 1),
    'Asteroid',
  ],
  ['a comet', () => new Comet({ x: 100, y: 0 }, { x: 1, y: 0 }, 0.05), 'Comet'],
  ['a star', () => new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1), 'Star'],
  // The neutron star is no longer exempt: the stars and compact remnants
  // drawing has landed, and a pulsar's beam is a function of the simulated
  // clock, not a field the drawing advances.
  [
    'a pulsar',
    () => new NeutronStar({ x: 0, y: 0 }, { x: 0, y: 0 }, 1.4, true),
    'NeutronStar',
  ],
  [
    'a white dwarf',
    () => new WhiteDwarf({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.8),
    'WhiteDwarf',
  ],
  [
    'a black hole',
    () => new BlackHole({ x: 0, y: 0 }, 5e5, { x: 0, y: 0 }),
    'BlackHole',
  ],
  [
    'a galaxy',
    () => new Galaxy({ x: 0, y: 0 }, { x: 0, y: 0 }, 1e5, 'spiral'),
    'Galaxy',
  ],
];

const SMALL_BODIES = new Set(['Asteroid', 'Comet', 'Debris']);
const familyOf = kind => ({ StarObject: 'Star' })[kind] ?? kind;

/** Draw at a chosen drawn radius, in pixels. */
function drawAt(body, px) {
  view.zoom = px / (body.radius * displayFactorFor(familyOf(body.kind)));
  const ctx = recorder();
  body.draw(ctx);
  return ctx.calls;
}

describe('drawing leaves the body as it was', () => {
  for (const style of DRAWING_STYLES)
    for (const tier of ['full', 'low'])
      for (const [name, make] of FAMILIES)
        test(`${name}, ${style} style, ${tier} tier: get_state() is the same after`, () => {
          setTier(tier);
          SETTINGS.drawing_style = style;
          const body = make();
          if (body.kind === 'StarObject') stars.push(body);
          const before = JSON.stringify(body.get_state());
          for (const px of [2, 6, 40]) drawAt(body, px);
          expect(JSON.stringify(body.get_state())).toBe(before);
        });
});

describe('schematic is the low tier, and rich is the full tier', () => {
  for (const [name, make] of FAMILIES)
    test(`${name}: the same calls`, () => {
      // One body: a second one has its own marks, which differ by design.
      const body = make();
      if (body.kind === 'StarObject') stars.push(body);
      const at = (tier, style, px) => {
        setTier(tier);
        SETTINGS.drawing_style = style;
        clearVisualCaches();
        return drawAt(body, px);
      };
      for (const px of [2, 6, 40]) {
        const low = at('low', 'auto', px);
        // The small-body marks follow the device's tier and not the style
        // (js/quality.js smallBodyMarks): the schematic style at the full tier
        // keeps them, so for these three it is not the low tier's drawing.
        if (!SMALL_BODIES.has(body.kind))
          expect(at('full', 'schematic', px)).toEqual(low);
        expect(at('low', 'rich', px)).toEqual(low);
        expect(at('low', 'schematic', px)).toEqual(low);
        const full = at('full', 'auto', px);
        expect(at('full', 'rich', px)).toEqual(full);
      }
    });

  test('the small-body marks follow the device tier: schematic at the full tier keeps them', () => {
    const rock = new Asteroid({ x: 100, y: 0 }, { x: 0, y: 1 }, 1);
    const calls = (tier, style) => {
      setTier(tier);
      SETTINGS.drawing_style = style;
      clearVisualCaches();
      return drawAt(rock, 2).filter(c => c.startsWith('lineTo')).length;
    };
    expect(calls('full', 'schematic')).toBe(4);
    expect(calls('full', 'rich')).toBe(4);
    expect(calls('low', 'auto')).toBe(0);
  });

  test('rich unlocks detail that schematic does not draw', () => {
    for (const [, make] of FAMILIES.slice(0, 3)) {
      const body = make();
      const draw = style => {
        setTier('full');
        SETTINGS.drawing_style = style;
        clearVisualCaches();
        return drawAt(body, 40);
      };
      expect(draw('rich').length).toBeGreaterThan(draw('schematic').length);
    }
  });

  test('rich lets a planet glow and schematic does not', () => {
    const glow = style => {
      let asked = 0;
      const bloom = recorder();
      setBloomLayer(() => {
        asked++;
        return bloom;
      });
      setTier('full');
      SETTINGS.drawing_style = style;
      stars.push(new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1));
      const planet = new Planet({ x: 200, y: 0 }, { x: 0, y: 0 }, 1);
      drawAt(planet, 12);
      return { asked, painted: bloom.calls.length };
    };
    const rich = glow('rich');
    expect(rich.asked).toBeGreaterThan(0);
    expect(rich.painted).toBeGreaterThan(0);
    const plain = glow('schematic');
    expect(plain.painted).toBe(0);
  });
});

describe("the person's choice and a lesson's pin", () => {
  test('a choice is kept, and read back where a build puts it', () => {
    expect(chooseDrawingStyle('schematic')).toBe(true);
    expect(personalStyle()).toBe('schematic');
    expect(SETTINGS.drawing_style).toBe('schematic');
    expect(localStorage.getItem(KEY_DRAWING_STYLE)).toBe('schematic');
    expect(keptStyle()).toEqual({ drawing_style: 'schematic' });
    chooseDrawingStyle('auto');
  });

  test('a word that is not a style is refused', () => {
    expect(chooseDrawingStyle('sparkly')).toBe(false);
    expect(personalStyle()).toBe('auto');
  });

  test('a pin shows in force and writes nothing; the choice is what comes back', () => {
    chooseDrawingStyle('rich');
    // A lesson step sets it in its setup settings, which land in SETTINGS.
    SETTINGS.drawing_style = 'schematic';
    expect(isPinned()).toBe(true);
    expect(drawingNow()).toMatchObject({ style: 'schematic', why: 'pin' });
    expect(localStorage.getItem(KEY_DRAWING_STYLE)).toBe('rich');
    // The person chooses while it is pinned: kept, but the pin stays in force.
    expect(chooseDrawingStyle('auto')).toBe(false);
    expect(SETTINGS.drawing_style).toBe('schematic');
    expect(personalStyle()).toBe('auto');
    expect(localStorage.getItem(KEY_DRAWING_STYLE)).toBe('auto');
    // Settings Apply, untouched under a pin, neither lifts nor writes it.
    const next = takeStyleFrom({ ...SETTINGS, drawing_style: personalStyle() });
    expect(next.drawing_style).toBe('schematic');
    expect(localStorage.getItem(KEY_DRAWING_STYLE)).toBe('auto');
  });

  test("what a build keeps is the person's choice, so a build lifts a pin", () => {
    // js/world.js lays keptStyle() over the settings after every preset reset
    // (the scenario loads in e2e/drawingStyle.spec.js run the real path).
    chooseDrawingStyle('schematic');
    SETTINGS.drawing_style = 'rich';
    expect({ ...SETTINGS, ...keptStyle() }.drawing_style).toBe('schematic');
    chooseDrawingStyle('auto');
  });

  test('the canvas summary names the style in force, in words', async () => {
    const { drawingNote } = await import('../js/drawingStyle.js');
    SETTINGS.drawing_style = 'schematic';
    expect(drawingNote()).toBe('Drawing: schematic');
    SETTINGS.drawing_style = 'rich';
    expect(drawingNote()).toBe('Drawing: rich');
    setTier('low');
    expect(drawingNote()).toBe('Drawing: schematic');
  });

  test('Settings Apply keeps a changed row as the choice', () => {
    chooseDrawingStyle('auto');
    const next = takeStyleFrom({ ...SETTINGS, drawing_style: 'rich' });
    expect(next.drawing_style).toBe('rich');
    expect(personalStyle()).toBe('rich');
    expect(localStorage.getItem(KEY_DRAWING_STYLE)).toBe('rich');
    chooseDrawingStyle('auto');
  });
});
