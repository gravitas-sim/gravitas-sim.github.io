// =============================================================================
// The timeline puts bodies back as they were (js/timeline.js)
// =============================================================================

import { describe, test, expect, beforeAll } from '@jest/globals';

let world;
let physics;
let timeline;

beforeAll(async () => {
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
  const app = await import('../js/appState.js');
  app.registerCommands({
    captureShareState: world.captureShareState,
    applyShareState: world.applyShareState,
  });
  timeline = await import('../js/timeline.js');
});

const clearLists = () => {
  for (const l of [
    physics.bh_list,
    physics.stars,
    physics.planets,
    physics.gas_giants,
    physics.asteroids,
    physics.comets,
    physics.neutron_stars,
    physics.white_dwarfs,
    physics.galaxies,
  ])
    l.length = 0;
};

describe('going back past a merger and returning to live', () => {
  test('a body that is gone comes back with its own name, and a black hole keeps its glow', () => {
    clearLists();
    timeline.resetTimeline();
    const hole = new physics.BlackHole({ x: 0, y: 0 }, 1e6, { x: 0, y: 0 });
    hole.accretion_intensity = 0.6;
    hole.jet_intensity = 0.3;
    physics.bh_list.push(hole);
    const planet = new physics.StarObject({ x: 5, y: 0 }, { x: 0, y: 1 });
    planet.name = 'Zed';
    planet.baseColor = '#123456';
    physics.stars.push(planet);
    const id = planet.id;
    timeline.recordFrame();
    // A merger takes the planet out of the world.
    physics.stars.length = 0;
    timeline.recordFrame();

    timeline.scrubTo(1);
    const back = physics.stars.find(p => p.id === id);
    expect(back).toBeTruthy();
    expect(back.name).toBe('Zed');
    expect(back.baseColor).toBe('#123456');

    timeline.returnToLive();
    expect(physics.stars).toHaveLength(0);
    expect(physics.bh_list[0].accretion_intensity).toBeCloseTo(0.6, 10);
    expect(physics.bh_list[0].jet_intensity).toBeCloseTo(0.3, 10);
  });
});
