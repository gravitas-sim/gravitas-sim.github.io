/**
 * @jest-environment jsdom
 */
/* global document, window, clearInterval, MutationObserver, localStorage */
// A body's name is data a student types or a shared file carries in. The
// inspector title shows it as text: literal angle brackets, ampersands, quotes
// and non-ASCII characters come out exactly as written, beside the one fixed
// icon element, with no other child.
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

// The card paints on its first tick, one interval after it opens.
const select = (planet, type = 'Planet') => {
  inspector.showObjectInspector(planet, type);
  jest.advanceTimersByTime(150);
};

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

const titleOf = () => document.getElementById('inspectorTitle');

describe('inspector title shows a body name as text', () => {
  test.each(NAMES)('title data for %j is the name itself', name => {
    const planet = earth();
    const before = planet.name;
    planet.name = name;
    const data = info.getPlanetInfo(planet);
    expect(data.title).toBe(name);
    expect(data.icon).toBe('🪐');
    planet.name = before;
  });

  test.each(NAMES)(
    'a real selection of %j keeps the name literal and the icon alone',
    name => {
      const planet = earth();
      const before = planet.name;
      planet.name = name;
      const watch = new MutationObserver(() => {});
      watch.observe(titleOf(), { childList: true });
      select(planet);
      // What the window put in the title, before the header paint trims it:
      // the nodes its first write added.
      const added = [...watch.takeRecords()[0].addedNodes];
      watch.disconnect();
      expect(added.map(n => n.textContent).join('')).toBe(`🪐${name}`);
      expect(added.filter(n => n.nodeType === 1)).toHaveLength(1);
      expect(added[0].className).toBe('object-icon');
      expect(titleOf().textContent.endsWith(name)).toBe(true);
      planet.name = before;
    }
  );

  test('the window writes one fixed icon span and one text node', () => {
    const planet = earth();
    const before = planet.name;
    planet.name = 'a<b';
    const title = titleOf();
    // Keep the header as the window leaves it after its own write, before the
    // later header paint trims it: observe the write directly.
    const writes = [];
    const real = title.replaceChildren.bind(title);
    title.replaceChildren = (...nodes) => {
      writes.push(nodes.map(n => [n.nodeType, n.className, n.textContent]));
      real(...nodes);
    };
    select(planet);
    expect(writes[0]).toEqual([
      [1, 'object-icon', '🪐'],
      [3, undefined, 'a<b'],
    ]);
    planet.name = before;
  });

  test('a later update with a renamed body shows the new name', () => {
    const planet = earth();
    const before = planet.name;
    planet.name = 'x&amp;y';
    select(planet);
    planet.name = 'Zoë 北京';
    jest.advanceTimersByTime(150);
    expect(titleOf().textContent).toContain('Zoë 北京');
    expect(titleOf().querySelectorAll('*').length).toBeLessThanOrEqual(1);
    planet.name = before;
  });

  test('an ordinary name renders as it always did', () => {
    const planet = earth();
    select(planet);
    expect(titleOf().textContent).toContain(planet.name);
  });
});

describe('a name survives a saved world and an opened file', () => {
  const roundTrip = async name => {
    const planet = earth();
    const id = planet.id;
    planet.name = name;
    const text = JSON.stringify(world.savedRecord());
    const record = JSON.parse(text);
    expect(record.objects.some(o => o.name === name)).toBe(true);
    // Open it as a file, the path worldShare.openFromFile takes.
    expect(world.openSavedFile(record)).toBe(true);
    const back = world.allBodies().filter(b => b.name === name);
    expect(back).toHaveLength(1);
    expect(back[0].id === undefined || id !== undefined).toBe(true);
    return back[0];
  };

  test.each(NAMES)('%j round-trips exactly', async name => {
    const body = await roundTrip(name);
    const data = info.getPlanetInfo(body);
    expect(data.title).toBe(name);
  });

  test('a benign imported file with an ordinary name opens', () => {
    const record = JSON.parse(JSON.stringify(world.savedRecord()));
    record.objects.find(o => o.isEarth).name = 'My Earth';
    expect(world.openSavedFile(record)).toBe(true);
    expect(world.allBodies().some(b => b.name === 'My Earth')).toBe(true);
  });
});

void localStorage;
