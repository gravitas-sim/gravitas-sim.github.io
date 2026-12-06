// =============================================================================
// Earth, the Moon and the rocky planets keep their identity through a save
// -----------------------------------------------------------------------------
// The drawing reads a planet's own colour, whether it is the Earth or the Moon
// and whether one face stays toward its primary. Those used to be set by a
// scenario and left out of get_state(), so a saved world or a full share link
// reopened them as default-coloured generic planets. Here each scenario that
// shows rocky worlds is built, every planet is drawn into a recording context,
// and the world is saved and reloaded, then written as a full link, encoded,
// decoded and opened: every planet must make the same calls as before.
//
// Numbers are compared as structure, not digits: a link carries positions to
// six significant figures, so a coordinate can differ in the last place while
// the picture is the same. What a marking is, its colour, its order and its
// clip are compared exactly; the locked face's rotation is checked in
// tests/closeWorld.test.js.
// =============================================================================

import { describe, test, expect, beforeAll } from '@jest/globals';
import { drawAt } from './closeWorldSmall.js';

let world;
let physics;
let appState;
let share;

beforeAll(async () => {
  // world.js pulls in the renderer, which wants its canvases at import time.
  const find = globalThis.document.getElementById.bind(globalThis.document);
  globalThis.document.getElementById = id => {
    let el = find(id);
    if (!el) {
      el = globalThis.document.createElement(
        /canvas/i.test(id) ? 'canvas' : 'div'
      );
      el.id = id;
      globalThis.document.body.appendChild(el);
    }
    return el;
  };
  const ctx = new Proxy(
    {},
    {
      get: (t, k) => (k in t ? t[k] : () => ({ addColorStop() {} })),
      set: (t, k, v) => ((t[k] = v), true),
    }
  );
  globalThis.HTMLCanvasElement.prototype.getContext = () => ctx;
  world = await import('../js/world.js');
  physics = await import('../js/physics.js');
  appState = await import('../js/appState.js');
  share = await import('../js/shareState.js');
  await import('../js/bodyEffects.js');
});

const build = (key, seed) => {
  appState.SETTINGS.preset_scenario = key;
  world.initialize_simulation({ seed });
};

/** A recording with its digits taken out of the numbers but not of the colours. */
const shape = calls =>
  calls.map(c =>
    c.replace(/(?<![#\w.])-?\d+(\.\d+)?(e[+-]?\d+)?(?![\w])/g, '#')
  );

/** Every planet drawn small (below 10 px) and large (markings), in list order. */
const traces = () =>
  physics.planets.map(p => ({
    name: p.name,
    flags: [
      !!p.isEarth,
      !!p.isMoon,
      !!p.faceLocked,
      p.baseColor ?? null,
      // A rebuilt planet that is rocky says nothing, and is read as rocky.
      p.density ?? 'rocky',
    ],
    small: shape(drawAt(physics.state, p, 6)),
    large: shape(drawAt(physics.state, p, 40)),
  }));

const SCENES = [
  'earth-moon-system',
  'solar-system',
  'trappist-1-system',
  'kuiper-belt',
];

describe.each(SCENES)('%s', key => {
  test('a saved and reloaded world draws every planet as it did', () => {
    build(key, 'rocky-identity');
    const before = traces();
    expect(before.length).toBeGreaterThan(1);
    world.save_simulation_state();
    world.load_simulation_state();
    expect(traces()).toEqual(before);
  });

  test('a full link, encoded and opened, draws every planet as it did', async () => {
    build(key, 'rocky-identity');
    const before = traces();
    const payload = world.captureShareState({ kind: 'full' });
    const fragment = await share.encodePayload(payload);
    const opened = await share.decodePayload(fragment);
    world.applyShareState(opened);
    expect(traces()).toEqual(before);
  });
});

describe('what is carried', () => {
  test('Earth and Luna keep their identity, and Luna its locked face', () => {
    build('earth-moon-system', 'rocky-identity');
    const [earth, luna] = physics.planets;
    expect([earth.isEarth, luna.isMoon, luna.faceLocked]).toEqual([
      true,
      true,
      true,
    ]);
    expect(earth.get_state()).toMatchObject({ isEarth: true });
    expect(luna.get_state()).toMatchObject({ isMoon: true, faceLocked: true });
    const packed = share.packBody(luna.get_state());
    expect(packed).toMatchObject({
      isMoon: true,
      faceLocked: true,
      baseColor: '#8B8B8B',
    });
    // A plain planet pays for none of it.
    const plain = new physics.Planet({ x: 1, y: 2 }, { x: 0, y: 0 }, 1);
    expect(Object.keys(plain.get_state())).not.toEqual(
      expect.arrayContaining(['isEarth'])
    );
    expect(Object.keys(share.packBody(plain.get_state()))).not.toEqual(
      expect.arrayContaining(['isEarth', 'isMoon', 'faceLocked', 'density'])
    );
  });

  test('the Earth of the solar system is the Earth', () => {
    build('solar-system', 'rocky-identity');
    const flagged = physics.planets.filter(p => p.isEarth).map(p => p.name);
    expect(flagged).toEqual(['Earth']);
  });

  test('an old payload without the fields opens as it does today', () => {
    const old = {
      type: 'Planet',
      pos: { x: 10, y: 5 },
      vel: { x: 0, y: 0 },
      mass: 3,
      radius: 4,
      name: 'Old Earth',
      massInEarths: 1,
    };
    physics.planets.length = 0;
    const body = world.addBodyFromState(old);
    expect(body.isEarth).toBeUndefined();
    expect(body.isMoon).toBeUndefined();
    expect(body.baseColor).toBeFalsy();
    expect(() => drawAt(physics.state, body, 40)).not.toThrow();
  });

  test('a non-rocky planet keeps its kind through a link', () => {
    const icy = new physics.Planet({ x: 1, y: 2 }, { x: 0, y: 0 }, 0.5);
    icy.density = 'icy';
    expect(share.packBody(icy.get_state()).density).toBe('icy');
  });
});
