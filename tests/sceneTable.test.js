/**
 * The Scene table and the orbit in words (js/sceneTable.js).
 *
 * What is held: every row of the table equals the inspector's own numbers for
 * the same body, in physical and in simulation units, for the reference
 * scenarios; each sentence of "Describe this orbit" equals the authority it
 * reads (the inspector's orbit rows, the orbit geometry, the barycentre marker,
 * the overlay's ring sentences); the table is capped and searched as the
 * Bodies list is; it builds nothing inside a lesson; it is rebuilt on a press
 * and on a pause and not on a clock; it is not a live region.
 */
/* global document, setTimeout, window, CustomEvent */
import {
  describe,
  test,
  expect,
  beforeAll,
  beforeEach,
  afterEach,
  jest,
} from '@jest/globals';

let world;
let physics;
let appState;
let table;
let view;
let orbit;
let units;
let words;
let panelMod;
let scene;
let rings;
let geometry;
let twoBody;
let names;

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
  appState = await import('../js/appState.js');
  table = await import('../js/sceneTable.js');
  view = await import('../js/inspectorView.js');
  orbit = await import('../js/inspectorOrbit.js');
  units = await import('../js/units.js');
  words = await import('../js/bodiesWords.js');
  panelMod = await import('../js/bodiesPanel.js');
  scene = await import('../js/sceneStatement.js');
  rings = await import('../js/overlayRings.js');
  geometry = await import('../js/orbitGeometry.js');
  twoBody = await import('../js/twoBodySettings.js');
  names = await import('../js/names.js');
  await import('../js/bodyEffects.js');
});

const build = key => {
  appState.SETTINGS.preset_scenario = key;
  world.initialize_simulation({ seed: 7 });
};
const named = (re, type) => {
  const hit = panelMod
    .rankedBodies()
    .filter(e => re.test(e.name) && (!type || e.type === type));
  expect(hit).toHaveLength(1);
  return hit[0];
};

beforeEach(() => {
  document.body.className = '';
  appState.state.selectedObject = null;
  appState.state.overlayRings = { roche: false, hill: false, grid: false };
});
afterEach(() => {
  units.setUnitMode('physical');
  jest.useRealTimers();
});

/** The inspector's row for a quantity, as the inspector would print it. */
const inspectorValue = (entry, label) => {
  const info = view.objectInfoFor(entry.body, entry.type);
  const v = view.buildInspectorView(entry.body, entry.type, info);
  return String(
    v.groups.flatMap(g => g.rows).find(r => r.label === label).value
  );
};

describe.each(['solar-system', 'binary-pair', 'earth-moon-system'])(
  'reference scenario %s',
  key => {
    describe.each(['physical', 'simulation'])('in %s units', mode => {
      test('every row equals the inspector numbers, and the distance is the separation', async () => {
        build(key);
        units.setUnitMode(mode);
        const say = await words.bodyWords();
        const { rows, total } = await table.sceneModel(say);
        expect(rows.length).toBe(total);
        expect(rows.length).toBeGreaterThan(1);
        for (const row of rows) {
          expect(row.mass).toBe(inspectorValue(row.entry, 'Mass'));
          expect(row.speed).toBe(inspectorValue(row.entry, 'Velocity'));
          const primary = orbit.primaryFor(row.entry.body);
          const want = primary
            ? units.formatDistance(
                Math.hypot(
                  row.entry.body.pos.x - primary.pos.x,
                  row.entry.body.pos.y - primary.pos.y
                )
              )
            : say('table.noPrimary');
          expect(row.distance).toBe(want);
        }
      });
    });
  }
);

describe('each sentence of the orbit equals its authority', () => {
  test('Earth about Sol: elements, apsides, foci, barycentres', async () => {
    build('solar-system');
    const say = await words.bodyWords();
    const earth = named(/^Earth$/);
    const sentences = await table.orbitSentences(earth.body, earth.type, say);
    const strip = h => {
      const d = document.createElement('div');
      d.innerHTML = h;
      return d.textContent.replace(/\s+/g, ' ').trim();
    };

    const rows = orbit.orbitRows(earth.body);
    expect(sentences[0]).toBe(
      say('orbit.elements', {
        rows: rows.map(r => `${strip(r.label)}: ${strip(r.value)}`).join('; '),
      })
    );
    // The sentence says it is the two-body model.
    expect(sentences[0]).toMatch(/two-body/);

    physics.barycenterBodies();
    const g = geometry.orbitGeometry(
      earth.body,
      physics.gravitySourcesFor(earth.body),
      twoBody.twoBodySettings()
    );
    expect(g.ok).toBe(true);
    expect(sentences[1]).toBe(
      say('orbit.apsides', {
        peri: units.formatDistance(g.a * (1 - g.e)),
        apo: units.formatDistance(g.a * (1 + g.e)),
        primary: 'Sol',
      })
    );
    expect(sentences[2]).toBe(
      say('orbit.foci', {
        d: units.formatDistance(2 * g.a * g.e),
        primary: 'Sol',
      })
    );
    const pair = scene.markerPoint('pair', earth.body);
    expect(sentences[3]).toBe(
      say('orbit.barycenter.pair', {
        body: 'Earth',
        primary: pair.members[1].name,
        d: units.formatDistance(
          Math.hypot(
            pair.center.x - earth.body.pos.x,
            pair.center.y - earth.body.pos.y
          )
        ),
      })
    );
    const system = scene.markerPoint('system', earth.body);
    expect(sentences[4]).toBe(
      say('orbit.barycenter.system', {
        n: system.members.length,
        body: 'Earth',
        d: units.formatDistance(
          Math.hypot(
            system.center.x - earth.body.pos.x,
            system.center.y - earth.body.pos.y
          )
        ),
      })
    );
    // No ring is drawn, so none is described.
    expect(sentences).toHaveLength(5);
  });

  test('Roche and Hill radii appear exactly when the overlay draws them', async () => {
    build('earth-moon-system');
    const say = await words.bodyWords();
    const moon = named(/^(Luna|Moon)$/);
    appState.state.overlayRings = { roche: true, hill: true, grid: false };
    const sentences = await table.orbitSentences(moon.body, moon.type, say);
    const primary = orbit.primaryFor(moon.body);
    const r = rings.pairRings(moon.body, primary, twoBody.twoBodySettings());
    expect(sentences.slice(-3)).toEqual([
      `${rings.ringText('rigid', r.rigid)}.`,
      `${rings.ringText('fluid', r.fluid)}.`,
      `${rings.ringText('hill', r.hill)}.`,
    ]);
    appState.state.overlayRings = { roche: false, hill: true, grid: false };
    const some = await table.orbitSentences(moon.body, moon.type, say);
    expect(some.slice(-1)).toEqual([`${rings.ringText('hill', r.hill)}.`]);
    expect(some).toHaveLength(sentences.length - 2);
  });

  test('a body with no primary says so in place of the apsides, in both languages', async () => {
    build('earth-moon-system');
    const earth = named(/^Earth$/);
    const i18n = await import('../js/i18n/index.js');
    const seen = [];
    try {
      for (const locale of ['en', 'es']) {
        await i18n.setLocale(locale, { persist: false });
        const say = await words.bodyWords();
        const sentences = await table.orbitSentences(
          earth.body,
          earth.type,
          say
        );
        expect(sentences.join(' ')).toContain(say('orbit.noApsides'));
        seen.push(say('orbit.noApsides'));
      }
    } finally {
      await i18n.setLocale('en', { persist: false });
    }
    expect(seen[0]).not.toBe(seen[1]);
    expect(seen[1]).toMatch(/Sin periapsis/);
  });
});

describe('the table is a snapshot, capped and searched as the list is', () => {
  test('rows are capped, and a search narrows them', async () => {
    build('solar-system');
    const say = await words.bodyWords();
    const all = await table.sceneModel(say, '', 3);
    expect(all.rows).toHaveLength(3);
    expect(all.total).toBeGreaterThan(3);
    const one = await table.sceneModel(say, 'earth');
    expect(one.rows.map(r => r.name)).toEqual(['Earth']);
  });

  test('it builds nothing and describes nothing inside a lesson', async () => {
    build('solar-system');
    const say = await words.bodyWords();
    document.body.classList.add('investigation-open');
    expect((await table.sceneModel(say)).rows).toEqual([]);
    const earth = named(/^Earth$/);
    expect(await table.orbitSentences(earth.body, earth.type, say)).toEqual([]);
  });

  test('rebuilt on Refresh and on a pause, not on a clock, and not a live region', async () => {
    build('solar-system');
    const host = document.createElement('div');
    document.body.append(host);
    await table.syncSceneTable(host, true);
    const html = () => host.querySelector('#sceneTable')?.outerHTML;
    expect(html()).toBeTruthy();
    expect(
      host.querySelector('[aria-live], [role="status"], [role="alert"]')
    ).toBeNull();
    expect(host.querySelector('table caption').textContent).toMatch(/snapshot/);

    // A clock does nothing: the world moves and the table stays as built.
    jest.useFakeTimers();
    const before = html();
    physics.planets[0].pos.x += 123;
    jest.advanceTimersByTime(60000);
    expect(html()).toBe(before);
    jest.useRealTimers();

    // A press rebuilds it from the world as it now is.
    host.querySelector('#sceneTableRefresh').click();
    await new Promise(r => setTimeout(r, 50));
    expect(html()).not.toBe(before);

    // A pause rebuilds it too.
    const paused = html();
    physics.planets[0].pos.x += 321;
    window.dispatchEvent(new CustomEvent(names.EV_WORLD_PAUSED));
    await new Promise(r => setTimeout(r, 50));
    expect(html()).not.toBe(paused);
    await table.syncSceneTable(host, false);
    expect(host.innerHTML).toBe('');
  });

  test('a row selects its body', async () => {
    build('solar-system');
    const selected = [];
    const { setBodySelector } = await import('../js/widgetRuntime.js');
    setBodySelector((body, type) => selected.push([body, type]));
    const host = document.createElement('div');
    document.body.append(host);
    await table.syncSceneTable(host, true);
    const earth = named(/^Earth$/);
    [...host.querySelectorAll('.scene-pick')]
      .find(b => b.textContent === 'Earth')
      .click();
    expect(selected).toEqual([[earth.body, earth.type]]);
    await table.syncSceneTable(host, false);
  });
});
