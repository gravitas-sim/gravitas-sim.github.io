import { describe, test, expect, beforeAll } from '@jest/globals';

// The delete bug: deleting a body did not mark the world as touched, so a
// seeded link made afterwards rebuilt the body that had been deleted. This is
// its own file so that no earlier edit in the same module registry has already
// marked the world.

let world;
let physics;
let appState;
let controls;
let win;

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
  await import('../js/bodyEffects.js');
  appState = await import('../js/appState.js');
  controls = await import('../js/controls.js');
  win = await import('../js/inspectorWindow.js');
  appState.registerCommands({
    historyStack: controls.historyStack,
    captureShareState: world.captureShareState,
    applyShareState: world.applyShareState,
    addBodyFromState: world.addBodyFromState,
    recordWorld: controls.recordWorld,
    undo: controls.undo,
    markWorldTouched: world.markWorldTouched,
  });
  globalThis.addEventListener('gravitasSimulationReset', () =>
    controls.clearPlacementHistory()
  );
});

describe('a delete', () => {
  test('marks the world touched: a link made afterwards carries the bodies', () => {
    // A scenario built from its seed is an untouched world.
    world.loadScenarioByKey('binary-pair');
    appState.state.paused = true;
    controls.clearPlacementHistory();
    // Untouched, a link is a seeded one: it names the seed and the generator
    // rebuilds the world, the deleted body included.
    const untouched = world.captureShareState({ kind: 'auto' });
    expect(untouched.b).toBeUndefined();
    const alive = [
      'bh_list',
      'stars',
      'planets',
      'gas_giants',
      'asteroids',
      'comets',
      'neutron_stars',
      'white_dwarfs',
    ].reduce((n, k) => n + physics[k].length, 0);
    const target = physics.stars[0] ?? physics.planets[0];
    win.deleteBody(target, 'Body');
    const touched = world.captureShareState({ kind: 'auto' });
    expect(Array.isArray(touched.b)).toBe(true);
    expect(touched.b.length).toBe(alive - 1);
  });
});
