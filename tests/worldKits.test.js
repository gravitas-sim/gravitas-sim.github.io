/**
 * @jest-environment jsdom
 */
// =============================================================================
// World kits: a scenario's modules arrive before the build that reads them
// -----------------------------------------------------------------------------
// js/world/build.js is synchronous and seeded; the eight modules only some
// scenarios read (js/world/kits.js) are fetched first, from the scenario's
// declared geometry and preset, and a hint that misses costs a failed build
// and a round trip, never a wrong world. This file holds that to the world:
//
//   - every scenario built from nothing loaded is, to the bit, the world it
//     builds with every kit in, under the same seed;
//   - the settings a failed build had read are put back, a link's too, so the
//     build that follows starts from what the first one did, and a miss leaves
//     the same world and the same settings as a hit;
//   - what the hints name is what the build asks for, scenario by scenario.
// =============================================================================
import { beforeAll, describe, expect, test } from '@jest/globals';
import { SCENARIO_INFO } from '../js/data/scenarioInfo.js';

let world;
let physics;
let app;
let kits;
let shareState;
let scenarios;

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
  app = await import('../js/appState.js');
  kits = await import('../js/world/kits.js');
  shareState = await import('../js/shareState.js');
  scenarios = await import('../js/scenarios.js');
  await import('../js/bodyEffects.js');
});

const LISTS = [
  'bh_list',
  'stars',
  'planets',
  'gas_giants',
  'asteroids',
  'comets',
  'neutron_stars',
  'white_dwarfs',
  'galaxies',
  'debris',
];

/** Every body of the world on the lists, every number as it is, and the settings. */
const snapshot = () => ({
  bodies: LISTS.flatMap(l =>
    physics[l].map((b, i) =>
      [
        l,
        i,
        b.kind,
        b.id,
        b.name,
        b.mass,
        b.radius,
        b.pos.x,
        b.pos.y,
        b.vel.x,
        b.vel.y,
      ].join('|')
    )
  ),
  settings: JSON.stringify(
    Object.fromEntries(
      Object.entries(app.SETTINGS)
        .filter(([k]) => k !== 'quality_tier' && k !== 'drawing_style')
        .sort(([a], [b]) => (a < b ? -1 : 1))
    )
  ),
  scenario: app.current_scenario_name,
  camera: [app.state.zoom, app.state.pan.x, app.state.pan.y],
});

const SEED = 'kits';

describe('every kit is its own module, fetched once', () => {
  test('nothing is loaded until it is asked for, and a kit is its module', async () => {
    kits.forgetKits();
    expect(() => kits.kit('comets')).toThrow(kits.KitMissing);
    expect(kits.missingKits(['comets', 'binary'])).toEqual([
      'comets',
      'binary',
    ]);
    const first = kits.loadKits(['comets']);
    expect(kits.loadKits(['comets'])).toEqual(expect.any(Promise));
    await first;
    expect(kits.kit('comets').cometStart).toBe(
      (await import('../js/world/comets.js')).cometStart
    );
    expect(kits.missingKits(['comets', 'binary'])).toEqual(['binary']);
    await kits.loadAllKits();
    expect(kits.missingKits(Object.keys({ binary: 1, trappist: 1 }))).toEqual(
      []
    );
  });

  test('a build that is superseded, or whose kit cannot be fetched, does not happen', async () => {
    kits.forgetKits();
    const calls = [];
    const make = (needed, rebuild) =>
      kits.guard({
        needed,
        settings: {},
        pending: [() => null, () => {}],
        run: () => calls.push('run'),
        rebuild,
        failed: err => calls.push(`failed:${err.message}`),
      });
    // The second request replaces the first, which is dropped when its kits arrive.
    const first = make(['comets'], () => 'first');
    const second = make(['comets'], () => 'second');
    expect(await first).toBe(null);
    expect(await second).toBe('second');
    // A world that needs nothing is built at once, and the answer is nothing.
    expect(make([], () => 'never')).toBeUndefined();
    expect(calls).toEqual(['run']);
  });
});

describe('what the hints name', () => {
  test('the laboratories, the published systems and the Solar System', async () => {
    const { ENGINE_GEOMETRY } = await import('../js/world/build.js');
    const named = key =>
      kits.kitsFor(
        shareState.geometryFor(key) ??
          scenarios.SCENARIO_GEOMETRY[key] ??
          ENGINE_GEOMETRY[key],
        scenarios.SCENARIO_PRESETS[key]
      );
    expect(named('binary-planet-lab')).toEqual(['binary']);
    expect(named('circumbinary-planet-lab')).toEqual(['binary']);
    expect(named('gravity-assist-lab')).toEqual(['assist']);
    expect(named('trappist-1-system')).toEqual(['trappist']);
    expect(named('exoplanet-characterization-lab')).toEqual(['exoplanets']);
    expect(named('galilean-resonance')).toEqual(['resonance']);
    expect(named('ring-gap')).toEqual(['tidal']);
    expect(named('roche-pass')).toEqual(['tidal']);
    expect(named('slingshot-gauntlet')).toContain('slingshot');
    expect(named('solar-system')).toContain('comets');
    // The default world reads no kit, and a name that is no scenario reads none.
    expect(named('binary-bh')).toEqual([]);
    expect(named('no-such-scenario')).toEqual([]);
  });

  test('a scenario that reads no kit is built without a promise', () => {
    kits.forgetKits();
    app.SETTINGS.preset_scenario = 'binary-bh';
    const seed = world.initialize_simulation({ seed: SEED });
    expect(typeof seed).toBe('number');
  });
});

describe('a build from nothing is the build with every kit in', () => {
  test.each(Object.keys(SCENARIO_INFO))(
    '%s: the same world, the same settings, the same camera',
    async key => {
      await kits.loadAllKits();
      app.SETTINGS.preset_scenario = key;
      await world.initialize_simulation({ seed: SEED });
      const loaded = snapshot();
      expect(loaded.bodies.length).toBeGreaterThan(0);

      kits.forgetKits();
      app.SETTINGS.preset_scenario = key;
      const built = world.initialize_simulation({ seed: SEED });
      // The kits the scenario's declaration hints at are fetched first; the
      // answer is then a promise of the seed, and nothing is built before it.
      const { ENGINE_GEOMETRY } = await import('../js/world/build.js');
      const wanted = kits.kitsFor(
        shareState.geometryFor(key) ??
          scenarios.SCENARIO_GEOMETRY[key] ??
          ENGINE_GEOMETRY[key],
        scenarios.SCENARIO_PRESETS[key]
      );
      expect(Boolean(built?.then)).toBe(wanted.length > 0);
      await built;
      expect(snapshot()).toEqual(loaded);
    }
  );
});

describe('a hint that misses', () => {
  const link = (scenario, settings) =>
    shareState.payloadFromSetup({ scenario, seed: SEED, settings });

  // The slingshot star is read out of a setting a link adds after the
  // scenario's own are applied, which no declaration can say.
  test.each(['quasar-cannon', 'sagittarius-a'])(
    '%s with the slingshot star asked for: one failed build, the kit, the world it makes with the kit in',
    async key => {
      const settings = { test_star_slingshot: true };
      await kits.loadAllKits();
      await world.applyShareState(link(key, settings));
      const loaded = snapshot();
      expect(loaded.settings).toContain('"test_star_slingshot":true');

      kits.forgetKits();
      // Everything but that kit is in, so only that one is missed.
      await kits.loadKits([
        'binary',
        'assist',
        'tidal',
        'comets',
        'exoplanets',
        'trappist',
        'resonance',
      ]);
      const open = world.applyShareState(link(key, settings));
      // The link's settings were taken by the failed build; the rebuild has them.
      expect(open).toEqual(expect.any(Promise));
      const result = await open;
      expect(result.scenario).toBe(key);
      expect(kits.missingKits(['slingshot'])).toEqual([]);
      expect(snapshot()).toEqual(loaded);
    }
  );

  test('what a failed build had read is put back: the settings, and what a link was holding', async () => {
    kits.forgetKits();
    const settings = { a: 1, nested: { c: 2 } };
    let pending = { link: true };
    let attempts = 0;
    const out = await kits.guard({
      needed: [],
      settings,
      pending: [() => pending, v => (pending = v)],
      run: () => {
        attempts++;
        // What a build does before it finds the kit missing: the preset is
        // applied over the settings and the link's are taken.
        settings.a = 99;
        settings.nested.c = 99;
        settings.extra = true;
        pending = null;
        kits.kit('comets');
      },
      rebuild: () => [attempts, settings, pending],
      failed: () => {},
    });
    const [n, put, held] = out;
    expect(n).toBe(1);
    expect(put).toBe(settings); // the same object, put back in place
    expect(JSON.stringify(put)).toBe('{"a":1,"nested":{"c":2}}');
    expect(held).toEqual({ link: true });
    expect(kits.missingKits(['comets'])).toEqual([]);
  });

  test('a kit that cannot be fetched leaves the world on screen as it was, and says so', async () => {
    const failed = [];
    const out = await kits.guard({
      needed: ['no-such-kit'],
      settings: {},
      pending: [() => null, () => {}],
      run: () => {
        throw new Error('the build must not run');
      },
      rebuild: () => 'rebuilt',
      failed: err => failed.push(err.message),
    });
    expect(out).toBe(null);
    expect(failed).toHaveLength(1);
  });
});

describe('what a step or a link names is read as the build reads it', () => {
  test('a scenario named by its English name, or with settings of its own, names its kits', () => {
    kits.forgetKits();
    // A lesson step's setup says 'Solar System', not its id (js/investigations.js).
    expect(world.kitsDue('Solar System')).toEqual(
      world.kitsDue('solar-system')
    );
    expect(world.kitsDue('Solar System')).toContain('comets');
    expect(world.kitsDue('TRAPPIST-1 System')).toEqual(['trappist']);
    // A step's own settings can add what its scenario's row has none of.
    expect(world.kitsDue('binary-bh')).not.toContain('comets');
    expect(world.kitsDue('binary-bh', undefined, { num_comets: 3 })).toContain(
      'comets'
    );
    expect(world.kitsDue(undefined)).toEqual([]);
  });
});
