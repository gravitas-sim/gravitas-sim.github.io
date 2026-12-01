import { describe, test, expect } from '@jest/globals';
import {
  buildPayload,
  encodePayload,
  decodePayload,
  payloadSeed,
  settingsDelta,
  pristineSettingsFor,
  diffSettings,
  packBody,
  chooseKind,
  shareUrl,
  COMFORTABLE_URL_LENGTH,
} from '../js/shareState.js';
import { withExtras, readExtras } from '../js/experiments/canonicalState.js';

// A stand-in for DEFAULT_SETTINGS: only the keys these tests touch, so the
// suite does not have to track every setting the simulation grows.
const DEFAULTS = {
  preset_scenario: 'binary-bh',
  gravitational_constant: 2.0,
  num_planets: 15,
  sim_speed: 1.0,
  show_trails: true,
  bh_masses: [],
  planet_base_color: '#6495ed',
};

describe('settings deltas', () => {
  test('a scenario at its own defaults produces no delta', () => {
    const pristine = pristineSettingsFor('binary-bh', DEFAULTS);
    expect(settingsDelta(pristine, DEFAULTS, 'binary-bh')).toEqual({});
  });

  test('records only what the author actually changed', () => {
    const settings = pristineSettingsFor('binary-bh', DEFAULTS);
    settings.gravitational_constant = 9.5;
    const delta = settingsDelta(settings, DEFAULTS, 'binary-bh');
    expect(delta).toEqual({ gravitational_constant: 9.5 });
  });

  test('never carries the scenario name, which travels separately', () => {
    const settings = pristineSettingsFor('star-cluster', DEFAULTS);
    settings.sim_speed = 3;
    expect(
      settingsDelta(settings, DEFAULTS, 'star-cluster')
    ).not.toHaveProperty('preset_scenario');
  });

  test('compares arrays by value, not identity', () => {
    const settings = pristineSettingsFor('binary-bh', DEFAULTS);
    // A fresh array with identical contents is not a change.
    settings.bh_masses = [...settings.bh_masses];
    expect(settingsDelta(settings, DEFAULTS, 'binary-bh')).toEqual({});
  });

  test('an unknown scenario degrades to the defaults rather than throwing', () => {
    expect(() =>
      pristineSettingsFor('No Such Scenario', DEFAULTS)
    ).not.toThrow();
  });
});

describe('encode and decode', () => {
  const basePayload = () =>
    buildPayload({
      scenario: 'binary-bh',
      seed: 12345,
      settings: pristineSettingsFor('binary-bh', DEFAULTS),
      DEFAULT_SETTINGS: DEFAULTS,
      camera: { zoom: 1.5, pan: { x: -20, y: 40 } },
    });

  test('round-trips a seeded payload', async () => {
    const payload = basePayload();
    const decoded = await decodePayload(await encodePayload(payload));
    expect(decoded.s).toBe('binary-bh');
    expect(payloadSeed(decoded)).toBe(12345);
    expect(decoded.c).toEqual([1.5, -20, 40]);
    expect(decoded.b).toBeUndefined();
  });

  test('round-trips settings changes', async () => {
    const settings = pristineSettingsFor('binary-bh', DEFAULTS);
    settings.gravitational_constant = 4.25;
    settings.show_trails = false;
    const payload = buildPayload({
      scenario: 'binary-bh',
      seed: 1,
      settings,
      DEFAULT_SETTINGS: DEFAULTS,
    });
    const decoded = await decodePayload(await encodePayload(payload));
    expect(decoded.d.gravitational_constant).toBe(4.25);
    expect(decoded.d.show_trails).toBe(false);
  });

  test('round-trips bodies', async () => {
    const bodies = [
      packBody({
        type: 'Planet',
        pos: { x: 100.5, y: -3.25 },
        vel: { x: 0, y: 12 },
        mass: 5,
        radius: 7,
      }),
      packBody({
        type: 'BlackHole',
        pos: { x: 0, y: 0 },
        vel: { x: 0, y: 0 },
        mass: 500,
      }),
    ];
    const payload = buildPayload({
      scenario: 'binary-bh',
      seed: 3,
      settings: pristineSettingsFor('binary-bh', DEFAULTS),
      DEFAULT_SETTINGS: DEFAULTS,
      bodies,
    });
    const decoded = await decodePayload(await encodePayload(payload));
    expect(decoded.b).toHaveLength(2);
    expect(decoded.b[0].pos).toEqual({ x: 100.5, y: -3.25 });
    expect(decoded.b[1].type).toBe('BlackHole');
  });

  test('a seeded link stays short enough to paste anywhere', async () => {
    const fragment = await encodePayload(basePayload());
    // The whole premise of the seeded kind: it fits in a message.
    expect(fragment.length).toBeLessThan(400);
  });

  test('omits the camera when it was not asked for', async () => {
    const payload = buildPayload({
      scenario: 'binary-bh',
      seed: 1,
      settings: pristineSettingsFor('binary-bh', DEFAULTS),
      DEFAULT_SETTINGS: DEFAULTS,
      camera: null,
    });
    const decoded = await decodePayload(await encodePayload(payload));
    expect(decoded.c).toBeUndefined();
  });

  test('carries the paused flag only when paused', async () => {
    const settings = pristineSettingsFor('binary-bh', DEFAULTS);
    const running = await decodePayload(
      await encodePayload(
        buildPayload({
          scenario: 'binary-bh',
          seed: 1,
          settings,
          DEFAULT_SETTINGS: DEFAULTS,
          paused: false,
        })
      )
    );
    const paused = await decodePayload(
      await encodePayload(
        buildPayload({
          scenario: 'binary-bh',
          seed: 1,
          settings,
          DEFAULT_SETTINGS: DEFAULTS,
          paused: true,
        })
      )
    );
    expect(running.p).toBeUndefined();
    expect(paused.p).toBe(1);
  });

  test('a seed survives as text, including the extremes', async () => {
    for (const seed of [0, 1, 0xffffffff]) {
      const payload = buildPayload({
        scenario: 'binary-bh',
        seed,
        settings: pristineSettingsFor('binary-bh', DEFAULTS),
        DEFAULT_SETTINGS: DEFAULTS,
      });
      const decoded = await decodePayload(await encodePayload(payload));
      expect(payloadSeed(decoded)).toBe(seed >>> 0);
    }
  });

  test('the fragment is URL-safe', async () => {
    const bodies = Array.from({ length: 200 }, (_, i) =>
      packBody({
        type: 'Planet',
        pos: { x: i * 1.7, y: -i * 0.3 },
        vel: { x: i, y: -i },
        mass: i + 1,
      })
    );
    const fragment = await encodePayload(
      buildPayload({
        scenario: 'star-cluster',
        seed: 9,
        settings: pristineSettingsFor('star-cluster', DEFAULTS),
        DEFAULT_SETTINGS: DEFAULTS,
        bodies,
      })
    );
    // '+', '/' and '=' would be re-encoded or truncated by chat clients and
    // LMS text fields, which is exactly how a shared link goes silently wrong.
    expect(fragment).toMatch(/^[0-9A-Za-z\-_]+$/);
  });
});

describe('malformed input', () => {
  test('rejects text that is not a Gravitas link', async () => {
    await expect(decodePayload('hello')).rejects.toThrow(
      /does not look like a Gravitas link/
    );
  });

  test('rejects an empty fragment', async () => {
    await expect(decodePayload('')).rejects.toThrow();
  });

  test('a truncated compressed payload gets a readable message', async () => {
    // The stream surfaces this as an opaque 'Failed to fetch'; a shared link
    // cut in half by a mail client is the likeliest real failure and has to
    // say so.
    const bodies = Array.from({ length: 300 }, (_, i) =>
      packBody({
        type: 'Planet',
        pos: { x: i, y: i },
        vel: { x: 1, y: 1 },
        mass: 1,
      })
    );
    const long = await encodePayload(
      buildPayload({
        scenario: 'star-cluster',
        seed: 1,
        settings: pristineSettingsFor('star-cluster', DEFAULTS),
        DEFAULT_SETTINGS: DEFAULTS,
        bodies,
      })
    );
    expect(long.startsWith('2z')).toBe(true); // actually compressed
    await expect(
      decodePayload(long.slice(0, long.length - 40))
    ).rejects.toThrow(/incomplete or was cut short/);
  });

  test('rejects a truncated payload', async () => {
    const fragment = await encodePayload(
      buildPayload({
        scenario: 'binary-bh',
        seed: 1,
        settings: pristineSettingsFor('binary-bh', DEFAULTS),
        DEFAULT_SETTINGS: DEFAULTS,
      })
    );
    // Mail clients wrapping a long URL is the likeliest real-world corruption.
    await expect(decodePayload(fragment.slice(0, 20))).rejects.toThrow();
  });

  test('rejects a payload from a newer version', async () => {
    await expect(decodePayload('99rZm9v')).rejects.toThrow(/newer version/);
  });

  test('tolerates a leading hash', async () => {
    const fragment = await encodePayload(
      buildPayload({
        scenario: 'binary-bh',
        seed: 1,
        settings: pristineSettingsFor('binary-bh', DEFAULTS),
        DEFAULT_SETTINGS: DEFAULTS,
      })
    );
    const decoded = await decodePayload(`#${fragment}`);
    expect(decoded.s).toBe('binary-bh');
  });
});

describe('packBody', () => {
  test('keeps the physics and drops per-frame noise', () => {
    const packed = packBody({
      type: 'BlackHole',
      pos: { x: 1, y: 2 },
      vel: { x: 3, y: 4 },
      mass: 500,
      alive: true,
      accretion_intensity: 0.731,
      time_since_last_accretion: 12.5,
    });
    expect(packed.type).toBe('BlackHole');
    expect(packed.mass).toBe(500);
    expect(packed).not.toHaveProperty('accretion_intensity');
    expect(packed).not.toHaveProperty('time_since_last_accretion');
  });

  test('trims float noise without moving anything visible', () => {
    const packed = packBody({
      type: 'Planet',
      pos: { x: 123.40000000000001, y: 0.1 + 0.2 },
      vel: { x: 1, y: 1 },
      mass: 1,
    });
    expect(packed.pos.x).toBe(123.4);
    expect(packed.pos.y).toBe(0.3);
  });

  test('replaces non-finite values rather than emitting invalid JSON', () => {
    const packed = packBody({
      type: 'Planet',
      pos: { x: NaN, y: Infinity },
      vel: { x: 0, y: 0 },
      mass: 1,
    });
    expect(packed.pos.x).toBe(0);
    expect(packed.pos.y).toBe(0);
  });
});

describe('generation-time versus later settings', () => {
  // Regression: some scenarios read settings while generating (Kepler's 2nd
  // Law derives launch velocities from the gravitational constant) and those
  // same settings can also be changed afterwards, applying live. Collapsing
  // both into one set rebuilt a different experiment from the one shared.
  const atBuild = () => {
    const s = pristineSettingsFor('keplers-2nd-law', DEFAULTS);
    s.gravitational_constant = 1;
    return s;
  };

  test('a setting changed after the build travels separately', () => {
    const built = atBuild();
    const now = { ...built, gravitational_constant: 8 };
    const payload = buildPayload({
      scenario: 'keplers-2nd-law',
      seed: 1,
      settings: now,
      generationSettings: built,
      DEFAULT_SETTINGS: DEFAULTS,
    });
    expect(payload.a).toEqual({ gravitational_constant: 8 });
    expect(payload.d?.gravitational_constant).not.toBe(8);
  });

  test('no after-delta when nothing changed since the build', () => {
    const built = atBuild();
    const payload = buildPayload({
      scenario: 'keplers-2nd-law',
      seed: 1,
      settings: built,
      generationSettings: built,
      DEFAULT_SETTINGS: DEFAULTS,
    });
    expect(payload.a).toBeUndefined();
  });

  test('falls back to the live settings when no build snapshot exists', () => {
    const now = atBuild();
    now.sim_speed = 2.5;
    const payload = buildPayload({
      scenario: 'keplers-2nd-law',
      seed: 1,
      settings: now,
      DEFAULT_SETTINGS: DEFAULTS,
    });
    expect(payload.a).toBeUndefined();
    expect(payload.d.sim_speed).toBe(2.5);
  });

  test('the split survives a round trip', async () => {
    const built = atBuild();
    const now = { ...built, gravitational_constant: 8, sim_speed: 0.5 };
    const decoded = await decodePayload(
      await encodePayload(
        buildPayload({
          scenario: 'keplers-2nd-law',
          seed: 1,
          settings: now,
          generationSettings: built,
          DEFAULT_SETTINGS: DEFAULTS,
        })
      )
    );
    expect(decoded.a).toEqual({ gravitational_constant: 8, sim_speed: 0.5 });
  });
});

describe('diffSettings', () => {
  test('reports only what moved', () => {
    expect(diffSettings({ a: 1, b: 2 }, { a: 1, b: 3 })).toEqual({ b: 3 });
  });

  test('is empty for identical objects', () => {
    expect(diffSettings({ a: 1 }, { a: 1 })).toEqual({});
  });

  test('never reports the scenario name', () => {
    expect(
      diffSettings({ preset_scenario: 'A' }, { preset_scenario: 'B' })
    ).toEqual({});
  });

  test('tolerates a missing snapshot', () => {
    expect(diffSettings(null, { a: 1 })).toEqual({});
  });
});

describe('chooseKind', () => {
  test('a generated world defaults to the short seeded link', () => {
    expect(chooseKind({ touched: false })).toBe('seeded');
  });

  test('a hand-edited world has to carry its bodies', () => {
    // Nothing a seed produces resembles a world someone has built by hand.
    expect(chooseKind({ touched: true })).toBe('full');
  });

  test('running the simulation does not force the long link', () => {
    // The starting setup is still perfectly shareable while a scenario runs,
    // and that is the case an instructor hits most often.
    expect(chooseKind({ touched: false, elapsed: 300 })).toBe('seeded');
  });
});

describe('shareUrl', () => {
  test('joins a base and a fragment', () => {
    expect(shareUrl('1rABC', 'https://example.org/')).toBe(
      'https://example.org/#1rABC'
    );
  });

  test('exposes a sane length threshold', () => {
    expect(COMFORTABLE_URL_LENGTH).toBeGreaterThan(2000);
  });
});

// =============================================================================
// The observing context travels with an ordinary link
// -----------------------------------------------------------------------------
// Inclination, position angle, reference frame, observed star and assumed
// distance used to be carried only for the A/B bench. They are not incidental
// settings: they are what a sender is demonstrating, and a link that dropped
// them reopened on a different measurement while looking like the same one.
//
// One codec carries them - withExtras()/readExtras() - so these tests are about
// that codec surviving an encode, a decode, and a reader whose build predates
// the fields entirely.
// =============================================================================

const basePayload = () =>
  buildPayload({
    scenario: 'binary-star-system',
    seed: 12345,
    settings: {},
    DEFAULT_SETTINGS: {},
    camera: null,
    bodies: null,
    paused: false,
  });

const roundTrip = async extras =>
  readExtras(
    await decodePayload(await encodePayload(withExtras(basePayload(), extras)))
  );

describe('the observing context survives a share link', () => {
  const context = {
    frame: { mode: 'body', objectId: 42 },
    observer: { positionAngle: 137.5, inclination: 31.25 },
    observedStarId: 7,
    distancePc: 480.5,
  };

  test('a non-default inclination, position angle and distance come back', async () => {
    const back = await roundTrip(context);
    expect(back.observer.inclination).toBeCloseTo(31.25, 6);
    expect(back.observer.positionAngle).toBeCloseTo(137.5, 6);
    expect(back.distancePc).toBeCloseTo(480.5, 6);
  });

  test('a body-centered reference frame comes back with its target', async () => {
    const back = await roundTrip(context);
    expect(back.frame.mode).toBe('body');
    expect(back.frame.objectId).toBe(42);
  });

  test('the observed star comes back', async () => {
    expect((await roundTrip(context)).observedStarId).toBe(7);
  });

  test('a star id of zero is carried, not swallowed as falsy', async () => {
    // Body ids start at zero, so `if (id)` would silently drop the first body
    // in the world - which in a two-star scenario is half the cases.
    const back = await roundTrip({ ...context, observedStarId: 0 });
    expect(back.observedStarId).toBe(0);
  });

  test('a frame target of zero survives too', async () => {
    const back = await roundTrip({
      ...context,
      frame: { mode: 'body', objectId: 0 },
    });
    expect(back.frame.objectId).toBe(0);
  });

  test('defaults are omitted from the encoding rather than written out', () => {
    // The reason it is safe to put this on every link: a reader who never
    // touched an observing control pays nothing for the feature.
    const payload = withExtras(
      {},
      {
        frame: { mode: 'world', objectId: null },
        observer: { positionAngle: 0, inclination: 90 },
        observedStarId: null,
        distancePc: null,
      }
    );
    expect(Object.keys(payload.x)).toEqual(['v']);
  });

  test('a link from before these fields existed reads as the defaults', async () => {
    // Not an error: no `x` block describes a world in the world frame with an
    // edge-on observer and no particular star, which is exactly what those
    // links meant.
    const back = readExtras(
      await decodePayload(await encodePayload(basePayload()))
    );
    expect(back.observer).toEqual({ positionAngle: 0, inclination: 90 });
    expect(back.frame).toEqual({ mode: 'world', objectId: null });
    expect(back.observedStarId).toBeNull();
    expect(back.distancePc).toBeNull();
  });

  test('an x block carrying only some fields keeps defaults for the rest', () => {
    const back = readExtras({ x: { v: 1, inc: 12 } });
    expect(back.observer.inclination).toBe(12);
    expect(back.observer.positionAngle).toBe(0);
    expect(back.distancePc).toBeNull();
    expect(back.observedStarId).toBeNull();
  });
});

describe('body ids travel when the restored context points at a body', () => {
  test('packBody carries the id when asked and omits it when not', () => {
    const state = {
      type: 'StarObject',
      pos: { x: 1, y: 2 },
      vel: { x: 0, y: 0 },
      mass: 1000,
      id: 29,
    };
    expect(packBody(state, { withId: true }).id).toBe(29);
    expect(packBody(state).id).toBeUndefined();
  });
});

// =============================================================================
// A renamed setting must not silently drop out of an old link
// -----------------------------------------------------------------------------
// `trail_colour_mode` became `trail_color_mode` when the source was made
// consistently American. A key in DEFAULT_SETTINGS is not prose: it is the name
// a share link and a browser save store the value under, and links outlive the
// rename. Assigning an unknown key into SETTINGS sets a property nothing reads,
// so the trails would come back the default color with nothing to say a
// setting had been dropped - which is the failure mode this repository already
// worries about out loud, in the comment about a link that reopens on a
// different measurement.
describe('settings that have been renamed', () => {
  test('an old name is read as the current one', async () => {
    const { migrateSettings: withCurrentSettingNames } =
      await import('../js/shareState.js');
    const fromAnOldLink = { trail_colour_mode: 'speed', sim_speed: 2 };
    expect(withCurrentSettingNames(fromAnOldLink)).toEqual({
      trail_color_mode: 'speed',
      sim_speed: 2,
    });
  });

  test('a current name is left alone, and wins over an old one', async () => {
    const { migrateSettings: withCurrentSettingNames } =
      await import('../js/shareState.js');
    expect(withCurrentSettingNames({ trail_color_mode: 'type' })).toEqual({
      trail_color_mode: 'type',
    });
    expect(
      withCurrentSettingNames({
        trail_colour_mode: 'speed',
        trail_color_mode: 'type',
      })
    ).toEqual({ trail_color_mode: 'type' });
  });

  // The two misspellings were live. A substring rule turned
  // `realistic_disk_physics` into `realiztic_disk_physics` and
  // `habitable_zone_optimism` into `habitable_zone_optimizm`, both were
  // deployed, and the spelling has since been repaired - so the names in these
  // links exist nowhere in the source any more, which is exactly the condition
  // under which a link goes quiet instead of failing.
  test('a link written while the names were misspelled still opens', async () => {
    const { migrateSettings: withCurrentSettingNames } =
      await import('../js/shareState.js');
    expect(
      withCurrentSettingNames({
        realiztic_disk_physics: false,
        habitable_zone_optimizm: 1.3,
        sim_speed: 2,
      })
    ).toEqual({
      realistic_disk_physics: false,
      habitable_zone_optimism: 1.3,
      sim_speed: 2,
    });
  });

  test('a link and a saved world are read through the same rename', async () => {
    // The names are retired from js/appState.js into the readers (Prompt 140):
    // decodePayload migrates the link's delta and its overrides, and the saved
    // world's loader calls the same function, so a version 1 and a version 2
    // link open alike.
    const { encodePayload, decodePayload } =
      await import('../js/shareState.js');
    const fragment = await encodePayload({
      v: 2,
      s: 'binary-pair',
      seed: 'abc',
      p: 0,
      a: { trail_colour_mode: 'speed' },
      d: { realiztic_disk_physics: false },
    });
    const payload = await decodePayload(fragment);
    expect(payload.a).toEqual({ trail_color_mode: 'speed' });
    expect(payload.d).toEqual({ realistic_disk_physics: false });
    const appState = await import('../js/appState.js');
    expect(appState.RENAMED_SETTINGS).toBeUndefined();
    expect(appState.withCurrentSettingNames).toBeUndefined();
  });
});

// Roadmap II Prompt 67: a link may not inflate past eight times the
// comfortable link length, and the read stops there.
describe('a link that inflates past what a link can carry', () => {
  const bomb = async tag => {
    const { deflateRawSync } = await import('node:zlib');
    const { Buffer } = await import('node:buffer');
    // A megabyte of spaces deflates to about a kilobyte.
    const z = deflateRawSync(Buffer.alloc(1_000_000, 0x20));
    return `${tag}z${Buffer.from(z).toString('base64url')}`;
  };

  test('a world link is refused, in words', async () => {
    const { MAX_INFLATED_BYTES } = await import('../js/shareState.js');
    expect(MAX_INFLATED_BYTES).toBe(64000);
    await expect(decodePayload(await bomb('1'))).rejects.toThrow(
      /more than a link can carry/
    );
  });

  test('an assignment, course or submission link is refused by its code', async () => {
    const { decodeTagged } = await import('../js/shareState.js');
    await expect(decodeTagged('a', await bomb('a2'), 2)).rejects.toThrow(
      'tooLarge'
    );
  });

  test('a payload over the limit is refused at encode, in both languages', async () => {
    const { encodeTagged } = await import('../js/shareState.js');
    const big = { v: 1, pad: 'x'.repeat(70000) };
    const err = await encodeTagged('', 1, big).catch(e => e);
    expect(err.code).toBe('tooLarge');
    expect(err.messages.en).toMatch(/too large/);
    expect(err.messages.es).toMatch(/demasiado grande/);
    // Just under it still makes a link that opens.
    const ok = { v: 1, pad: 'x'.repeat(60000) };
    await expect(encodeTagged('', 1, ok)).resolves.toMatch(/^1[zr]/);
  });

  test('a large world that is still a link opens', async () => {
    const payload = {
      v: 1,
      s: 'solar-system',
      seed: 'e2e',
      b: Array.from({ length: 400 }, (_, i) => [i, i * 0.37, -i, 1e-3 * i]),
    };
    const fragment = await encodePayload(payload);
    expect((await decodePayload(fragment)).b).toHaveLength(400);
  });
});
