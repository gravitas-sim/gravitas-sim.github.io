/**
 * @jest-environment jsdom
 */
/* global document, window, clearInterval */
// The Primary row of the inspector's Details tab carries the primary body's
// name as its value. A name is data a student types or a shared file carries
// in: the row shows it as text, literal angle brackets, ampersands, quotes and
// non-ASCII characters exactly as written, with no element made from it. The
// scene table reads the same row and gets the same name back.
import {
  afterEach,
  beforeEach,
  beforeAll,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';

const NAMES = ['a<b', 'x&amp;y', 'quote"s', 'Zoë 北京'];

let world;
let physics;
let appState;
let state;
let inspector;
let info;
let orbit;
let sceneTable;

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
  orbit = await import('../js/inspectorOrbit.js');
  inspector = await import('../js/inspectorWindow.js');
  sceneTable = await import('../js/sceneTable.js');
  await import('../js/bodyEffects.js');
  appState.SETTINGS.preset_scenario = 'solar-system';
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
const sun = () => orbit.orbitReadout(earth()).primary;

const primaryRow = () =>
  [...document.querySelectorAll('.insp-prop')].find(r =>
    /primary/i.test(r.querySelector('.insp-prop-label').textContent)
  );

const select = planet => {
  inspector.showObjectInspector(planet, 'Planet');
  jest.advanceTimersByTime(150);
};

describe('the Primary row shows the primary body name as text', () => {
  test.each(NAMES)('the row data for %j is the name, escaped once', name => {
    const star = sun();
    const before = star.name;
    star.name = name;
    const rows = orbit.orbitRows(earth());
    const row = rows.find(r => /primary/i.test(r.label));
    const box = document.createElement('div');
    box.innerHTML = row.value;
    expect(box.textContent).toBe(name);
    expect(box.children).toHaveLength(0);
    star.name = before;
  });

  test.each(NAMES)('a real selection with %j reads the name exactly', name => {
    const star = sun();
    const before = star.name;
    star.name = name;
    select(earth());
    const value = primaryRow().querySelector('.insp-prop-value');
    expect(value.textContent).toBe(name);
    expect(value.children).toHaveLength(0);
    expect(value.childNodes).toHaveLength(1);
    expect(value.firstChild.nodeType).toBe(3);
    star.name = before;
  });

  test('a rename while the card is open shows the new name, still text', () => {
    const star = sun();
    const before = star.name;
    select(earth());
    star.name = 'a<b';
    jest.advanceTimersByTime(150);
    const value = primaryRow().querySelector('.insp-prop-value');
    expect(value.textContent).toBe('a<b');
    expect(value.children).toHaveLength(0);
    star.name = before;
  });

  test('an ordinary name and an unnamed primary read as they did', () => {
    select(earth());
    expect(primaryRow().querySelector('.insp-prop-value').textContent).toBe(
      sun().name
    );
    const star = sun();
    const before = star.name;
    star.name = '';
    const row = orbit.orbitRows(earth()).find(r => /primary/i.test(r.label));
    expect(row.value).toBe(
      orbit.orbitRows(earth()).find(r => r.label === row.label).value
    );
    expect(row.value).not.toMatch(/[<>]/);
    star.name = before;
  });
});

describe('the scene table reads the same name', () => {
  test.each(NAMES)('the orbit sentence for %j carries the name', async name => {
    jest.useRealTimers();
    const star = sun();
    const before = star.name;
    star.name = name;
    const sentences = await sceneTable.orbitSentences(
      earth(),
      'Planet',
      (key, vars) => `${key} ${JSON.stringify(vars ?? {})}`
    );
    // The first sentence is the elements, built from the inspector's own rows.
    expect(sentences[0]).toContain(JSON.stringify(name).slice(1, -1));
    star.name = before;
  });
});

describe('a name survives a saved world', () => {
  test.each(NAMES)('%j round-trips and the row shows it', name => {
    sun().name = name;
    const record = JSON.parse(JSON.stringify(world.savedRecord()));
    expect(world.openSavedFile(record)).toBe(true);
    const back = world.allBodies().filter(b => b.name === name);
    expect(back).toHaveLength(1);
    const planet = physics.planets.find(p => p.isEarth);
    const row = orbit.orbitRows(planet).find(r => /primary/i.test(r.label));
    const box = document.createElement('div');
    box.innerHTML = row.value;
    expect(box.textContent).toBe(name);
    expect(info.getPlanetInfo(planet).title).toBe(planet.name);
  });
});
