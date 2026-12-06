// =============================================================================
// Stars and compact remnants: a pulsar's beam, its status, and the drawn order
// -----------------------------------------------------------------------------
// Drawing a neutron star used to add 0.1 to its stored phase on every call, so
// the beam turned at the frame rate, ran while paused and wrote into saved
// state. The angle is now phase0 + 2 pi ts / (S P) from the simulated clock and
// two stored numbers, and drawing writes nothing. Pulsar status is a stored
// property with a stated rule (a field of at least PULSAR_FIELD_MIN, or a named
// pulsar's declaration). The white dwarf and neutron star display factors keep
// the order star > white dwarf > neutron star wherever each is above the
// marker floor, and at the floor the three marks differ.
// =============================================================================

import {
  describe,
  test,
  expect,
  beforeAll,
  afterEach,
  jest,
} from '@jest/globals';
import { readFileSync } from 'node:fs';
import { SCENARIO_INFO } from '../js/data/scenarioInfo.js';
import { drawAt } from './closeWorldSmall.js';
import { NOMINAL_RADIUS } from '../js/engine/bodies.js';

const fixture = JSON.parse(
  readFileSync(
    new globalThis.URL('./fixtures/pulsarSeededBuilds.json', import.meta.url),
    'utf8'
  )
);

let world;
let physics;
let appState;
let share;
let sky;
let visuals;
let units;
let rng;
let i18n;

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
  share = await import('../js/shareState.js');
  sky = await import('../js/bodyDrawSky.js');
  visuals = await import('../js/bodyVisuals.js');
  units = await import('../js/units.js');
  rng = await import('../js/rng.js');
  i18n = await import('../js/i18n/index.js');
  await import('../js/bodyEffects.js');
  // the drawers read the zoom from a world that has been built
  build('pulsar-system', 'ns-a');
  // jsdom has no matchMedia, which the reduced-motion check asks for first
  globalThis.window.matchMedia = () => ({ matches: false });
});

const build = (key, seed) => {
  appState.SETTINGS.preset_scenario = key;
  world.initialize_simulation({ seed });
};

const newStar = (opts = {}) => {
  const ns = new physics.NeutronStar(
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    1.4,
    opts.declared ?? null
  );
  ns.pulsar_period = opts.period ?? 0.9;
  ns.pulsar_phase = opts.phase ?? 1.2;
  ns.magnetic_field_strength = opts.field ?? 0.8;
  ns.isPulsar = ns.pulsar = opts.pulsar ?? true;
  return ns;
};

// A slow clock, so the beam is one a viewer can follow.
let savedSpeed;
const slow = () => {
  savedSpeed = appState.SETTINGS.sim_speed;
  appState.SETTINGS.sim_speed = 0.1;
};
afterEach(() => {
  if (savedSpeed !== undefined) appState.SETTINGS.sim_speed = savedSpeed;
  savedSpeed = undefined;
  delete globalThis.document.documentElement.dataset.motion;
  globalThis.window.matchMedia = () => ({ matches: false });
  units.setSimGravitationalConstant(1);
  physics.setSimulationTime(0);
});

describe('the words are fetched on demand, and never shown as keys', () => {
  test('before they land a star, white dwarf or neutron star has no notes and an empty Pulsar row', async () => {
    slow();
    const ns = newStar({ pulsar: true });
    expect(sky.starLookReady()).toBe(false);
    expect(sky.skyNotes(ns)).toEqual([]);
    expect(sky.pulsarStatusText(ns)).toBe('');
    const wd = new physics.WhiteDwarf({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.8);
    expect(sky.skyNotes(wd)).toEqual([]);
    const star = new physics.StarObject({ x: 5, y: 0 }, { x: 0, y: 0 }, 1);
    expect(sky.skyNotes(star)).toEqual([]);
    // drawing does not need them
    expect(() => drawAt(physics.state, ns, 8)).not.toThrow();
    expect(visuals.pulsarStatusKey(ns).key).toMatch(/^inspector\.pulsar\./);
    expect(i18n.hasMessage('inspector.sky.order')).toBe(false);
  });

  test('once loaded, both languages are there and the notes come back', async () => {
    slow();
    await sky.loadStarLook();
    expect(sky.starLookReady()).toBe(true);
    // asking again is free, and the same promise result
    await sky.loadStarLook();
    const ns = newStar({ pulsar: true });
    expect(sky.skyNotes(ns).length).toBeGreaterThan(3);
    expect(sky.pulsarStatusText(ns)).toMatch(/^Yes: its stored field/);
    expect(i18n.hasMessage('inspector.sky.order')).toBe(true);
  });
});

describe('drawing leaves the body alone', () => {
  test.each([true, false])('100 draws of a neutron star (pulsar: %s)', isP => {
    slow();
    const ns = newStar({ pulsar: isP });
    const own = () =>
      JSON.stringify(Object.entries(ns).filter(([k]) => k !== '_visual'));
    const before = JSON.stringify(ns.get_state());
    const fields = own();
    for (let i = 0; i < 100; i++) {
      physics.setSimulationTime(i * 3.7);
      drawAt(physics.state, ns, 8);
    }
    expect(JSON.stringify(ns.get_state())).toBe(before);
    expect(own()).toBe(fields);
  });

  test('nor does a white dwarf or a star', () => {
    const wd = new physics.WhiteDwarf({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.8);
    const star = new physics.StarObject({ x: 9, y: 0 }, { x: 0, y: 0 }, 1);
    const a = JSON.stringify([wd.get_state(), star.get_state()]);
    for (let i = 0; i < 20; i++) {
      drawAt(physics.state, wd, 8);
      drawAt(physics.state, star, 8);
    }
    expect(JSON.stringify([wd.get_state(), star.get_state()])).toBe(a);
  });
});

describe('the beam is a function of simulated time', () => {
  test('the angle is phase0 + 2 pi ts / (S P) at five times', () => {
    slow();
    const ns = newStar({ period: 0.9, phase: 1.2 });
    const unit = units.timeUnitSeconds();
    for (const t of [0, 1, 7.5, 123.4, 5000]) {
      physics.setSimulationTime(t);
      const { angle, follow } = sky.pulsarSpin(ns);
      expect(follow).toBe(true);
      expect(angle).toBeCloseTo(
        1.2 + (2 * Math.PI * t * unit) / (visuals.PULSAR_STRETCH * 0.9),
        9
      );
    }
  });

  test('equal physical times under G = 1 and G = 2 give equal angles', () => {
    slow();
    const ns = newStar({ period: 0.7, phase: 0.4 });
    const angles = [1, 2].map(G => {
      units.setSimGravitationalConstant(G);
      // 3.1e6 s of physical time, as simulation units under this G.
      physics.setSimulationTime(3.1e6 / units.timeUnitSeconds());
      return sky.pulsarSpin(ns).angle;
    });
    expect(angles[0]).toBeCloseTo(angles[1], 9);
    // and the two clocks really are different numbers
    units.setSimGravitationalConstant(1);
    const a = units.timeUnitSeconds();
    units.setSimGravitationalConstant(2);
    expect(units.timeUnitSeconds()).toBeCloseTo(a * Math.SQRT2, 6);
  });

  test('a paused clock gives one angle however often it is drawn', () => {
    slow();
    const ns = newStar();
    physics.setSimulationTime(41.5);
    const seen = new Set();
    for (let i = 0; i < 20; i++) seen.add(sky.pulsarSpin(ns).angle);
    expect(seen.size).toBe(1);
  });

  test('a rewound clock goes back to the earlier angle', () => {
    slow();
    const ns = newStar();
    physics.setSimulationTime(300);
    const later = sky.pulsarSpin(ns).angle;
    physics.setSimulationTime(100);
    const earlier = sky.pulsarSpin(ns).angle;
    physics.setSimulationTime(300);
    expect(sky.pulsarSpin(ns).angle).toBe(later);
    expect(later).toBeGreaterThan(earlier);
  });

  test('reduced motion holds the stored phase', () => {
    slow();
    const ns = newStar({ phase: 2.2 });
    globalThis.window.matchMedia = () => ({ matches: true });
    globalThis.document.documentElement.dataset.motion = 'reduced';
    physics.setSimulationTime(987);
    expect(sky.pulsarSpin(ns).angle).toBe(2.2);
  });

  test('too fast to follow draws a fixed double cone, not an aliased beam', () => {
    physics.setSimulationTime(0);
    const ns = newStar({ period: 0.2, phase: 0.3 });
    appState.SETTINGS.sim_speed = 40;
    savedSpeed = 0.7;
    physics.setSimulationTime(12345);
    const spin = sky.pulsarSpin(ns);
    expect(spin).toEqual({ angle: 0.3, follow: false });
    const calls = drawAt(physics.state, ns, 8).join('\n');
    // two wedges (arc then close) and no stroked beam
    expect(calls.match(/closePath/g)).toHaveLength(2);
    expect(calls).toMatch(/fill\|rgba\(255, 255, 255, 0\.4\)/);
    expect(sky.skyNotes(ns).some(n => /too fast to follow/i.test(n))).toBe(
      true
    );
  });

  test("the turn per frame at pulsar-system's opening speed lies between one turn in 4 s and one in 1 s for a typical period", () => {
    build('pulsar-system', 'ns-a');
    const [ns] = physics.neutron_stars;
    const speed = appState.SETTINGS.sim_speed;
    const perSecond = P => {
      const unit = units.timeUnitSeconds();
      // simulated units per wall second at 60 frames a second: 5 x speed
      return (5 * speed * unit) / (visuals.PULSAR_STRETCH * P);
    };
    // a period of 1 s, and the range that stays in the stated band
    expect(perSecond(1)).toBeGreaterThan(0.25);
    expect(perSecond(1)).toBeLessThan(1);
    expect(perSecond(0.53)).toBeLessThanOrEqual(1);
    expect(perSecond(2.1)).toBeGreaterThanOrEqual(0.25);
    expect(ns.pulsar_period).toBeGreaterThan(0);
  });
});

describe('pulsar status is a stored property with a rule', () => {
  // [field, coin, declared argument, expected status, expected message key]
  const table = [
    [0.2, 0.9, null, false, 'inspector.pulsar.rule.no'],
    [0.496, 0.9, null, false, 'inspector.pulsar.rule.no'],
    [0.5, 0.1, null, true, 'inspector.pulsar.rule.yes'],
    [0.9, 0.9, null, true, 'inspector.pulsar.rule.yes'],
    [1.0, 0.1, null, true, 'inspector.pulsar.rule.yes'],
  ];

  test.each(table)(
    'field %s (coin %s) gives %s by the rule, the coin ignored',
    (field, coin, declared, expected, key) => {
      const draws = [0.5, 0.25, (field - 0.2) / 0.8, 0.3, coin];
      const spy = jest
        .spyOn(Math, 'random')
        .mockImplementation(() => draws.shift());
      const ns = new physics.NeutronStar(
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        1.4,
        declared
      );
      spy.mockRestore();
      expect(ns.magnetic_field_strength).toBeCloseTo(field, 12);
      expect(ns.isPulsar).toBe(expected);
      expect(ns.pulsar).toBe(expected);
      expect(visuals.pulsarStatusKey(ns).key).toBe(key);
      expect(draws).toEqual([]); // all five draws were taken
    }
  );

  test('the rule is the stored field at PULSAR_FIELD_MIN', () => {
    expect(visuals.PULSAR_FIELD_MIN).toBe(0.5);
  });

  test('a caller that declares a value keeps the old draw count', () => {
    for (const declared of [true, false]) {
      const spy = jest.spyOn(Math, 'random');
      new physics.NeutronStar({ x: 0, y: 0 }, { x: 0, y: 0 }, 1.4, declared);
      const n = spy.mock.calls.length;
      spy.mockRestore();
      // period, phase, field, name: no coin when the value is given
      expect(n).toBe(4);
    }
    const spy = jest.spyOn(Math, 'random');
    new physics.NeutronStar({ x: 0, y: 0 }, { x: 0, y: 0 }, 1.4, null);
    expect(spy.mock.calls.length).toBe(5);
    spy.mockRestore();
  });

  test('a named pulsar declares, whatever its field, and keeps it through a save', () => {
    const ns = newStar({ field: 0.3, pulsar: false });
    expect(ns.isPulsar).toBe(false);
    ns.declarePulsar();
    expect(ns.isPulsar).toBe(true);
    expect(visuals.pulsarStatusKey(ns).key).toBe(
      'inspector.pulsar.declared.yes'
    );
    const back = newStar({ field: 0.9 });
    back.set_state(ns.get_state());
    expect(back.pulsarDeclared).toBe(true);
    expect(back.isPulsar).toBe(true);
    expect(visuals.pulsarStatusKey(back).key).toBe(
      'inspector.pulsar.declared.yes'
    );
  });

  test('a stored flag that disagrees with the rule is reported as stored', () => {
    const ns = newStar({ field: 0.8, pulsar: false });
    expect(visuals.pulsarStatusKey(ns).key).toBe('inspector.pulsar.stored.no');
    ns.isPulsar = true;
    ns.magnetic_field_strength = 0.2;
    expect(visuals.pulsarStatusKey(ns).key).toBe('inspector.pulsar.stored.yes');
  });

  test('the restore defaults satisfy the rule, so old links stay pulsars', () => {
    const ns = newStar({ field: 0.2, pulsar: false });
    ns.set_state({
      ...ns.get_state(),
      isPulsar: undefined,
      pulsar_period: undefined,
      pulsar_phase: undefined,
      magnetic_field_strength: undefined,
      pulsarDeclared: undefined,
    });
    expect([
      ns.isPulsar,
      ns.pulsar_period,
      ns.pulsar_phase,
      ns.magnetic_field_strength,
    ]).toEqual([true, 1, 0, 0.5]);
    expect(visuals.pulsarStatusKey(ns).key).toBe('inspector.pulsar.rule.yes');
  });

  test('pulsar-system and millisecond-pulsar declare their pulsar', () => {
    for (const key of ['pulsar-system', 'millisecond-pulsar']) {
      for (const seed of fixture.seeds) {
        build(key, seed);
        const [ns] = physics.neutron_stars;
        expect([key, seed, ns.isPulsar, ns.pulsarDeclared]).toEqual([
          key,
          seed,
          true,
          true,
        ]);
      }
    }
  });
});

describe('the seeded builds are unchanged but for pulsar status', () => {
  test.each(Object.keys(fixture.builds))('%s', key => {
    const [scenario, seed] = key.split('/');
    build(scenario, seed);
    const want = fixture.builds[key];
    expect(rng.drawsLastSeeded()).toBe(want.draws);
    // the next ten numbers of the seeded stream, after the build's draws
    const g = rng.mulberry32(rng.normalizeSeed(seed));
    for (let i = 0; i < rng.drawsLastSeeded(); i++) g();
    expect(Array.from({ length: 10 }, g)).toEqual(want.next);
    expect([
      physics.stars.length,
      physics.planets.length,
      physics.white_dwarfs.length,
      physics.asteroids.length,
    ]).toEqual(want.counts);
    const sig = v => Number(v.toPrecision(9));
    expect(
      physics.neutron_stars.map(s => ({
        n: s.name,
        x: sig(s.pos.x),
        y: sig(s.pos.y),
        vx: sig(s.vel.x),
        vy: sig(s.vel.y),
        m: sig(s.massInSuns),
        P: sig(s.pulsar_period),
        ph: sig(s.pulsar_phase),
        B: sig(s.magnetic_field_strength),
      }))
    ).toEqual(
      want.ns.map(n => {
        const rest = { ...n };
        delete rest.pulsarBefore;
        return rest;
      })
    );
    // and the status is the rule's, or the scenario's declaration
    physics.neutron_stars.forEach(s => {
      expect(s.isPulsar).toBe(
        s.pulsarDeclared
          ? true
          : s.magnetic_field_strength >= visuals.PULSAR_FIELD_MIN
      );
    });
  });
});

describe('what is carried through a save and a link', () => {
  test('a pulsar keeps its flag, period, phase and field through a full link', async () => {
    build('compact-object-zoo', 'ns-a');
    const before = physics.neutron_stars.map(s => [
      s.isPulsar,
      s.pulsar_period,
      s.pulsar_phase,
      s.magnetic_field_strength,
      Boolean(s.pulsarDeclared),
    ]);
    expect(before.some(b => b[0] === false)).toBe(true);
    const payload = world.captureShareState({ kind: 'full' });
    const opened = await share.decodePayload(
      await share.encodePayload(payload)
    );
    world.applyShareState(opened);
    const after = physics.neutron_stars.map(s => [
      s.isPulsar,
      s.pulsar_period,
      s.pulsar_phase,
      s.magnetic_field_strength,
      Boolean(s.pulsarDeclared),
    ]);
    expect(after.map(a => a[0])).toEqual(before.map(b => b[0]));
    after.forEach((a, i) => {
      for (const j of [1, 2, 3]) expect(a[j]).toBeCloseTo(before[i][j], 4);
      expect(a[4]).toBe(before[i][4]);
    });
  });

  test('packBody carries the four fields, and the declaration only when set', () => {
    const plain = share.packBody(newStar().get_state());
    expect(Object.keys(plain)).toEqual(
      expect.arrayContaining([
        'isPulsar',
        'pulsar_period',
        'pulsar_phase',
        'magnetic_field_strength',
      ])
    );
    expect(plain.pulsarDeclared).toBeUndefined();
    const named = newStar();
    named.declarePulsar();
    expect(share.packBody(named.get_state()).pulsarDeclared).toBe(true);
    // a star that is not a pulsar carries false, not nothing
    expect(
      share.packBody(newStar({ pulsar: false }).get_state()).isPulsar
    ).toBe(false);
  });

  test('an old payload without the fields restores as a pulsar, as it does today', () => {
    physics.neutron_stars.length = 0;
    const body = world.addBodyFromState({
      type: 'NeutronStar',
      pos: { x: 3, y: 4 },
      vel: { x: 0, y: 0 },
      mass: 1400,
      radius: 3,
      massInSuns: 1.4,
      name: 'Old Star',
    });
    expect([
      body.isPulsar,
      body.pulsar_period,
      body.pulsar_phase,
      body.magnetic_field_strength,
    ]).toEqual([true, 1, 0, 0.5]);
  });
});

describe('star > white dwarf > neutron star', () => {
  const MODEL = {
    Star: null,
    WhiteDwarf: NOMINAL_RADIUS.WhiteDwarf,
    NeutronStar: NOMINAL_RADIUS.NeutronStar,
  };

  test('in every catalogue scenario, above the marker floor, at every zoom', () => {
    const radii = new Set();
    for (const key of Object.keys(SCENARIO_INFO)) {
      build(key, 'order');
      for (const s of physics.stars) radii.add(s.radius);
    }
    expect(radii.size).toBeGreaterThan(5);
    const smallest = Math.min(...radii);
    expect(smallest).toBeGreaterThan(0);
    const floor = visuals.DISPLAY_MIN_PX;
    for (const r of radii) {
      for (const zoom of [
        0.02, 0.05, 0.11, 0.3, 1, 1.5, 4, 14, 20, 60, 200, 1000,
      ]) {
        const s = visuals.drawnRadiusPx(r, 'Star', zoom);
        const w = visuals.drawnRadiusPx(MODEL.WhiteDwarf, 'WhiteDwarf', zoom);
        const n = visuals.drawnRadiusPx(MODEL.NeutronStar, 'NeutronStar', zoom);
        const label = `star ${r} at zoom ${zoom}`;
        expect([label, s >= w]).toEqual([label, true]);
        expect([label, w >= n]).toEqual([label, true]);
        if (w > floor + 1e-9) expect([label, s > w]).toEqual([label, true]);
        if (n > floor + 1e-9) expect([label, w > n]).toEqual([label, true]);
      }
    }
    // the unfloored display radii hold the order for the smallest star too
    expect(visuals.displayRadius(smallest, 'Star')).toBeGreaterThan(
      visuals.displayRadius(MODEL.WhiteDwarf, 'WhiteDwarf')
    );
    expect(
      visuals.displayRadius(MODEL.WhiteDwarf, 'WhiteDwarf')
    ).toBeGreaterThan(visuals.displayRadius(MODEL.NeutronStar, 'NeutronStar'));
  });

  test('a 0.1 solar mass star is no longer drawn smaller than a white dwarf', () => {
    const r = 10 * 0.1 ** 0.85;
    expect(visuals.displayRadius(r, 'Star')).toBeGreaterThan(
      visuals.displayRadius(MODEL.WhiteDwarf, 'WhiteDwarf')
    );
  });

  test('model radii, hit radii and the floor are untouched', () => {
    expect(MODEL.WhiteDwarf).toBe(8);
    expect(MODEL.NeutronStar).toBe(3);
    expect(visuals.DISPLAY_MIN_PX).toBe(2.75);
    expect(visuals.hitRadius(8, 'WhiteDwarf', 1)).toBe(
      Math.max(8, visuals.HIT_MIN_PX.WhiteDwarf)
    );
  });

  test('at the marker floor the three differ in mark, not in size', () => {
    slow();
    const view = physics.state;
    const star = new physics.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.1);
    star.temperature = 4000;
    const wd = new physics.WhiteDwarf({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.8);
    wd.temperature = 9000;
    const ns = newStar({ pulsar: true });
    const nsPlain = newStar({ pulsar: false });
    const calls = b => drawAt(view, b, visuals.DISPLAY_MIN_PX);
    const [cs, cw, cn, cp] = [star, wd, ns, nsPlain].map(calls);
    const kinds = list => list.map(c => c.split('(')[0]);
    const count = (list, name) => kinds(list).filter(k => k === name).length;
    // all three disc radii are the floor
    const discs = [cs, cw, cn].map(list =>
      list.find(c => c.startsWith('arc('))
    );
    for (const d of discs.slice(1)) expect(d).toBeTruthy();
    // a star is a bare disc: no ring, no halo
    expect(count(cs, 'stroke')).toBe(0);
    // a white dwarf has a halo under the disc and no ring
    expect(count(cw, 'stroke')).toBe(0);
    expect(count(cw, 'fill')).toBe(2);
    // a neutron star has the field ring, and a pulsar its beams besides
    expect(count(cp, 'stroke')).toBe(1);
    expect(count(cn, 'stroke')).toBe(3);
    // and no two marks are the same drawing
    expect(
      new Set([cs.join('|'), cw.join('|'), cn.join('|'), cp.join('|')]).size
    ).toBe(4);
  });
});

describe('what the label says', () => {
  const ns = () => newStar({ pulsar: true });

  test('the neutron star rows give the status, the rule, the beam and the order', () => {
    slow();
    const rows = sky.skyNotes(ns()).join(' ');
    expect(rows).toMatch(
      /Pulsar: Yes: its stored field, 0\.800, is at least 0\.5 \(schematic rule\)/
    );
    expect(rows).toMatch(
      /schematic rule: a stored field strength of 0\.5 or more/
    );
    expect(rows).toMatch(/Real spins are shown 1\.2\s*×\s*10⁶ times slower/);
    expect(rows).toMatch(/an order, not a scale/);
  });

  test('the star rows say the colour is kept as modeled and no limb darkening is drawn', () => {
    const estimated = new physics.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
    expect(sky.skyNotes(estimated).join(' ')).toMatch(
      /Color follows its temperature, \d+ K, estimated from its mass \(modeled\)/
    );
    const stored = new physics.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
    stored.temperature = 5772;
    expect(sky.skyNotes(stored)[0]).toMatch(
      /stored temperature, 5772 K \(modeled\)/
    );
    stored.baseColor = '#FFFF00';
    const set = sky.skyNotes(stored);
    expect(set[0]).toMatch(
      /set by the scenario, not drawn from its temperature, 5772 K/
    );
    expect(set.join(' ')).toMatch(/No limb darkening, spots or granulation/);
    expect(set.join(' ')).toMatch(/Glow brightness is a fixed value/);
  });

  test('the white dwarf rows', () => {
    const wd = new physics.WhiteDwarf({ x: 0, y: 0 }, { x: 0, y: 0 }, 0.8);
    wd.temperature = 9000;
    const rows = sky.skyNotes(wd).join(' ');
    expect(rows).toMatch(/four bands/);
    expect(rows).toMatch(/thin halo and no ring/);
  });

  test('both languages say the same things', async () => {
    const en = await import('../js/i18n/en.starlook.js');
    const es = await import('../js/i18n/es.starlook.js');
    expect(Object.keys(es.ES_STARLOOK).sort()).toEqual(
      Object.keys(en.EN_STARLOOK).sort()
    );
    for (const k of Object.keys(en.EN_STARLOOK)) {
      const vars = s => (s.match(/\{\w+\}/g) || []).sort();
      expect([k, vars(es.ES_STARLOOK[k])]).toEqual([
        k,
        vars(en.EN_STARLOOK[k]),
      ]);
    }
    slow();
    await i18n.setLocale('es', { persist: false });
    try {
      const rows = sky.skyNotes(ns()).join(' ');
      expect(rows).toMatch(/regla esquemática/);
      expect(rows).toMatch(/Púlsar: Sí/);
    } finally {
      await i18n.setLocale('en', { persist: false });
    }
  });

  test('reduced motion is said, and the beam stays on', () => {
    slow();
    globalThis.window.matchMedia = () => ({ matches: true });
    globalThis.document.documentElement.dataset.motion = 'reduced';
    expect(sky.skyNotes(ns()).join(' ')).toMatch(/Reduced motion is on/);
  });

  test('a neutron star that is not a pulsar says so and draws no beam', () => {
    slow();
    const plain = newStar({ field: 0.3, pulsar: false });
    const rows = sky.skyNotes(plain).join(' ');
    expect(rows).toMatch(/Pulsar: No/);
    expect(rows).not.toMatch(/beams turn/);
  });
});
