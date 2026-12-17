/**
 * @jest-environment jsdom
 */
/* global document, window, clearInterval, MutationObserver, localStorage */
// The card is shown only once its header and Details are painted, so the
// first selection cannot move the Follow and maneuver controls as it fills.
import {
  afterEach,
  beforeEach,
  beforeAll,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';

const NAMES = ['a<b', 'x&amp;y', 'quote"s', 'Zoë 北京', "it's <b> & <i>"];

let world;
let physics;
let appState;
let state;
let inspector;
let info;

beforeAll(async () => {
  const find = document.getElementById.bind(document);
  document.getElementById = id => {
    let el = find(id);
    if (!el) {
      el = document.createElement(/canvas/i.test(id) ? 'canvas' : 'div');
      el.id = id;
      document.body.appendChild(el);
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
  state = appState.state;
  info = await import('../js/inspectorInfo.js');
  inspector = await import('../js/inspectorWindow.js');
  await import('../js/bodyEffects.js');
  appState.SETTINGS.preset_scenario = 'solar-system';
  // The splash screen is over, as it is once a student can select a body.
  window.splashScreenEnded = true;
  window.isSplashActive = false;
});

beforeEach(async () => {
  jest.useFakeTimers();
  // The Solar System's comets are a scenario kit, fetched before the build (js/world/kits.js).
  await world.initialize_simulation({ seed: 7 });
});

afterEach(() => {
  jest.useRealTimers();
  clearInterval(state.inspectorUpdateInterval);
  state.inspectorUpdateInterval = null;
  state.inspector_open = false;
  state.selectedObject = null;
});

const earth = () => physics.planets.find(p => p.isEarth);

describe('the first selection paints before the card is shown', () => {
  test('header, maneuver button and Details are filled when it turns visible', () => {
    const planet = earth();
    const card = document.getElementById('objectInspector');
    const burn = document.getElementById('inspectorManeuver');
    burn.hidden = true; // as the page ships it
    card.classList.remove('visible');
    const seen = [];
    const add = card.classList.add.bind(card.classList);
    card.classList.add = (...names) => {
      if (names.includes('visible')) {
        seen.push({
          title: document.getElementById('inspectorTitle').textContent,
          kind: document.getElementById('inspectorKind').textContent,
          burnHidden: burn.hidden,
          details: document.getElementById('detailsTab').children.length,
        });
      }
      add(...names);
    };
    inspector.showObjectInspector(planet, 'Planet');
    card.classList.add = add;
    // No timer has run: the first fill did not wait for the interval.
    expect(seen).toHaveLength(1);
    expect(seen[0].title).toContain(planet.name);
    expect(seen[0].kind).not.toBe('');
    expect(seen[0].burnHidden).toBe(false);
    expect(seen[0].details).toBeGreaterThan(0);
  });
});
