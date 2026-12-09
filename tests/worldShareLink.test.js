/* global document, localStorage, setTimeout */
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from '@jest/globals';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import * as app from '../js/appState.js';
import {
  SCENARIO_REVISIONS,
  buildPayload,
  decodePayload,
  encodePayload,
  payloadFromSetup,
  payloadSeed,
  pinnedSettings,
  pristineSettingsFor,
} from '../js/shareState.js';
import {
  SCENARIO_IDS,
  SCENARIO_PRESETS,
  applyPreset,
} from '../js/scenarios.js';
import { parseSeed } from '../js/rng.js';
import { getSimulationTime, setSimulationTime } from '../js/engine/state.js';
import { LISTS, bodyRecord, fnv } from './scenarioDigest.js';
import { EN_WORLDSHARE } from '../js/i18n/en.worldShare.js';
import { ES_WORLDSHARE } from '../js/i18n/es.worldShare.js';

// =============================================================================
// A link or a saved file rebuilds the world the sender saw
// -----------------------------------------------------------------------------
// js/shareState.js (`k`, the settings as built), js/world.js (capture, apply,
// the saved record) and js/worldShare.js (the statement and the file). The
// registry and the reader rule are SCENARIO_REVISIONS.md's; this file proves
// what a link made now means after a scenario's row is corrected, in the three
// situations that rule names.
// =============================================================================

const ROOT = path.resolve(import.meta.dirname, '..');
const BEFORE = JSON.parse(
  readFileSync(
    path.join(ROOT, 'tests/fixtures/worldLinksBeforePinning.json'),
    'utf8'
  )
);
const clone = o => JSON.parse(JSON.stringify(o));
const BODIES_ONE = {
  type: 'Planet',
  pos: { x: 1, y: 0 },
  vel: { x: 0, y: 1 },
  mass: 1,
};

let world;
let physics;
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
  await import('../js/bodyEffects.js');
  // What js/ui.js registers for the modules below it.
  app.registerCommands({
    captureShareState: world.captureShareState,
    applyShareState: world.applyShareState,
    savedRecord: world.savedRecord,
    openSavedFile: world.openSavedFile,
    markWorldTouched: world.markWorldTouched,
  });
});

/** What is built, as the headless digest says it: every body, and the settings. */
const worldDigest = () => ({
  rows: LISTS.flatMap(l => physics[l].map((b, i) => bodyRecord(l, i, b))),
  settings: fnv(
    Object.keys(app.SETTINGS)
      .filter(k => k !== 'quality_tier')
      .sort()
      .map(k => `${k}=${JSON.stringify(app.SETTINGS[k])}`)
      .join('\n')
  ),
});
const open = payload => world.applyShareState(payload);
const link = async (payload, origin) => {
  const text = await encodePayload(payload);
  return [text, await decodePayload(text), origin];
};
/** Build a scenario as a recipient's tab would, from a plain link to it. */
const build = (id, seed = 'orbit-1') =>
  open(payloadFromSetup({ scenario: id, seed }));
const settle = () => new Promise(r => setTimeout(r, 30));

// --- The settings as built ------------------------------------------------------

describe('the settings a link records as built', () => {
  const D = app.DEFAULT_SETTINGS;

  test('physics settings and every key the row sets, and none of the reader’s device', () => {
    const settings = pristineSettingsFor('binary-pair', D);
    const kept = pinnedSettings(settings, 'binary-pair');
    // A physics setting the row leaves at the default is recorded too.
    expect(kept).toHaveProperty('gravitational_constant');
    expect(kept).toHaveProperty('integrator');
    expect(kept).toHaveProperty('max_timestep');
    // A key the row sets is recorded whatever it is.
    for (const key of Object.keys(SCENARIO_PRESETS['binary-pair']))
      if (key !== 'preset_scenario') expect(kept).toHaveProperty(key);
    // The scenario's name travels as `s`; the device and the reader's own view
    // choices stay the reader's.
    for (const key of [
      'preset_scenario',
      'quality_tier',
      'target_fps',
      'adaptive_detail',
      'chart_update_hz',
    ])
      expect(kept).not.toHaveProperty(key);
    expect(kept).not.toHaveProperty('body_labels');
    expect(kept).not.toHaveProperty('sticky_dir_only_angle_deg');
  });

  test('a link carries them in `k`, beside `d` and never in it', () => {
    const settings = {
      ...pristineSettingsFor('binary-pair', D),
      sim_speed: 3,
      show_trails: false,
    };
    const payload = buildPayload({
      scenario: 'binary-pair',
      seed: 7,
      settings,
      generationSettings: settings,
      DEFAULT_SETTINGS: D,
      pinSettings: true,
    });
    // What the author changed is `d`, as it always was.
    expect(payload.d).toEqual({ sim_speed: 3, show_trails: false });
    // `k` is the rest, and holds nothing `d` already says.
    expect(payload.k.gravitational_constant).toBe(
      pristineSettingsFor('binary-pair', D).gravitational_constant
    );
    expect(Object.keys(payload.k)).not.toContain('sim_speed');
    expect(payload.v).toBe(2);
    expect(
      Object.keys(payload).filter(k => !'vsseeddkc'.includes(k[0]))
    ).toEqual([]);
  });

  test('without the option a link is what it was', () => {
    const settings = { ...pristineSettingsFor('binary-pair', D), sim_speed: 3 };
    const payload = buildPayload({
      scenario: 'binary-pair',
      seed: 7,
      settings,
      DEFAULT_SETTINGS: D,
    });
    expect(payload.k).toBeUndefined();
    expect(payload.d).toEqual({ sim_speed: 3 });
  });

  test('a decoded `k` that is not a plain object is dropped, and renamed settings are read by their new names', async () => {
    const { encodeTagged } = await import('../js/shareState.js');
    for (const bad of [[1], 'x', 7]) {
      const p = await decodePayload(
        await encodeTagged('', 2, { v: 2, s: 'binary-pair', seed: 'a', k: bad })
      );
      expect(p.k).toBeUndefined();
    }
    const p = await decodePayload(
      await encodeTagged('', 2, {
        v: 2,
        s: 'binary-pair',
        seed: 'a',
        k: { trail_colour_mode: 'type' },
      })
    );
    expect(p.k).toEqual({ trail_color_mode: 'type' });
  });
});

// --- A round trip for every scenario, and the length of each link ---------------

describe('every scenario round-trips', () => {
  const table = [];
  afterEach(() => {
    delete SCENARIO_REVISIONS.__none;
  });

  test.each([...SCENARIO_IDS])(
    '%s: a seeded link and a full link rebuild what the sender saw',
    async id => {
      build(id, 'orbit-1');
      const mine = worldDigest();

      // Seeded: the seed rebuilds every body, and the settings come back as built.
      const seeded = world.captureShareState({ kind: 'seeded' });
      const [seededText, seededBack] = await link(seeded);
      open(seededBack);
      expect(worldDigest()).toEqual(mine);

      // Full: the bodies to 12 digits, and the same settings.
      const full = world.captureShareState({ kind: 'full' });
      let fullText = '';
      try {
        fullText = await encodePayload(full);
      } catch (err) {
        // Too many bodies for any link (the limit is unchanged): the dialog
        // says so and the saved file carries the world.
        expect(err.code).toBe('tooLarge');
      }
      if (fullText) {
        const fullBack = await decodePayload(fullText);
        expect(fullBack.b).toHaveLength(full.b.length);
        open(fullBack);
        const after = worldDigest();
        expect(after.settings).toBe(mine.settings);
        expect(after.rows.length).toBe(mine.rows.length);
        // A body rebuilt from a link is the same body to the link's precision.
        // (`persistent`, a mark nothing reads since the distance cull went, is
        // not restored on a black hole; it is not part of what a body is.)
        const again = world.captureShareState({ kind: 'full' });
        const bare = bodies =>
          bodies.map(b => ({ ...b, persistent: undefined }));
        expect(bare(again.b)).toEqual(bare(full.b));
      }

      // The delta-only link the base wrote, for the table.
      const delta = clone(seeded);
      delete delta.k;
      table.push({
        id,
        seeded: seededText.length,
        before: (await encodePayload(delta)).length,
        full: fullText ? fullText.length : 'too large',
        bodies: full.b.length,
      });
    },
    60_000
  );

  test('the length table (written for the handoff; no link is over the limit for a seeded link)', () => {
    expect(table.length).toBe(SCENARIO_IDS.length);
    const seeded = table.map(r => r.seeded);
    expect(Math.max(...seeded)).toBeLessThanOrEqual(8000);
    if (process.env.GRAVITAS_WRITE_TABLE)
      writeFileSync(
        process.env.GRAVITAS_WRITE_TABLE,
        table
          .map(r => `${r.id}\t${r.before}\t${r.seeded}\t${r.full}\t${r.bodies}`)
          .join('\n') + '\n'
      );
  });
});

// --- Drift: a later correction to a row ----------------------------------------

describe('a correction to the scenario’s row, after the link was made', () => {
  const ID = 'pulsar-system';
  const ROW = clone(SCENARIO_PRESETS[ID]);
  const SEED = 'orbit-1';
  // A value the link did not change, a key the row never set and a physics
  // setting the row left at its default.
  const CORRECTED = {
    ...ROW,
    num_asteroids: 3,
    trail_length: 99,
    num_planets: 2,
    num_stars: 4,
    gravitational_constant: 3.25,
  };
  const correctRow = row => {
    for (const k of Object.keys(SCENARIO_PRESETS[ID]))
      delete SCENARIO_PRESETS[ID][k];
    Object.assign(SCENARIO_PRESETS[ID], row);
  };
  afterEach(() => {
    correctRow(ROW);
    delete SCENARIO_REVISIONS[ID];
    document.querySelector('#revisionNotice')?.remove();
  });
  const notice = () => document.querySelector('#revisionNotice');

  /** The world a link made now describes, and the link. */
  const made = async () => {
    build(ID, SEED);
    app.SETTINGS.sim_speed = 2.5; // changed by hand, after the build
    const mine = worldDigest();
    const payload = world.captureShareState({ kind: 'seeded' });
    return { mine, text: await encodePayload(payload), payload };
  };

  test('a new link rebuilds the original; the same link without `k` drifts, as it did', async () => {
    const { mine, text } = await made();
    correctRow(CORRECTED);
    open(await decodePayload(text));
    expect(worldDigest()).toEqual(mine);

    // What the base wrote for this world: a delta only. It is read against the
    // row as it is now, which is what a later correction reached.
    const old = await decodePayload(text);
    delete old.k;
    open(old);
    expect(worldDigest().rows).not.toEqual(mine.rows);
    expect(app.SETTINGS.num_stars).toBe(4);
  }, 30_000);

  test('retained: an earlier revision’s link opens the old world, with no notice', async () => {
    const { mine, text } = await made();
    correctRow(CORRECTED);
    SCENARIO_REVISIONS[ID] = {
      revision: 2,
      rows: { 1: ROW },
      earlier: { 1: 'retained' },
    };
    const back = await decodePayload(text);
    expect(open(back).revision).toBe(1);
    expect(worldDigest()).toEqual(mine);
    await settle();
    expect(notice()).toBeNull();
  }, 30_000);

  test('migrated: the corrected world opens under the notice, with the author’s changes and not the old row', async () => {
    const { text } = await made();
    correctRow(CORRECTED);
    SCENARIO_REVISIONS[ID] = {
      revision: 2,
      earlier: {
        1: {
          migrated: {
            en: 'the asteroids were corrected.',
            es: 'se corrigieron los asteroides.',
          },
        },
      },
    };
    const back = await decodePayload(text);
    const result = open(back);
    expect(result.revision).toBe(2);
    await settle();
    expect(notice()).not.toBeNull();
    // The corrected row, not the old one the link recorded as built...
    expect(app.SETTINGS.num_stars).toBe(4);
    expect(app.SETTINGS.gravitational_constant).toBe(3.25);
    expect(app.SETTINGS.num_asteroids).toBe(3);
    // ...and what the author changed after the build still applies.
    expect(app.SETTINGS.sim_speed).toBe(2.5);
    // It is the world an old link to it opens (the base's, with no `k`).
    const corrected = worldDigest();
    const old = await decodePayload(text);
    delete old.k;
    open(old);
    expect(worldDigest()).toEqual(corrected);
  }, 30_000);
});

// --- The clock, the pinned form and an empty world -----------------------------

describe('the time, the pinned form and an empty world', () => {
  beforeEach(() => {
    build('binary-bh', 'clock');
    setSimulationTime(37.5);
  });

  test('"include the time" puts the clock in x.clock, on a link that carries the bodies', async () => {
    const full = world.captureShareState({ kind: 'full', includeClock: true });
    expect(full.x.clock).toBe(37.5);
    const seeded = world.captureShareState({
      kind: 'seeded',
      includeClock: true,
    });
    expect(seeded.x?.clock).toBeUndefined();
    const plain = world.captureShareState({ kind: 'full' });
    expect(plain.x?.clock).toBeUndefined();
    open(await decodePayload(await encodePayload(full)));
    expect(getSimulationTime()).toBe(37.5);
  });

  test('pinned is the bodies, the settings as built and the clock, paused', async () => {
    app.state.paused = false;
    const pinned = world.captureShareState({ pinned: true });
    expect(pinned.b.length).toBeGreaterThan(0);
    expect(pinned.k).toBeDefined();
    expect(pinned.x.clock).toBe(37.5);
    expect(pinned.p).toBe(1);
    setSimulationTime(0);
    app.state.paused = false;
    open(await decodePayload(await encodePayload(pinned)));
    expect(getSimulationTime()).toBe(37.5);
    expect(app.state.paused).toBe(true);
  });

  test('a world with no bodies is a full world of none, and a link to it opens empty', async () => {
    world.clearWorld();
    world.markWorldTouched();
    const payload = world.captureShareState({ kind: 'auto' });
    expect(payload.b).toEqual([]);
    open(await decodePayload(await encodePayload(payload)));
    expect(world.allBodies()).toHaveLength(0);
  });

  test('deleting a body marks the world touched, so the link carries the bodies', async () => {
    const { deleteBody } = await import('../js/inspectorWindow.js');
    build('binary-bh', 'clock');
    expect(world.captureShareState().b).toBeUndefined();
    const victim = world.allBodies().at(-1);
    deleteBody(victim, 'Planet');
    const payload = world.captureShareState();
    expect(Array.isArray(payload.b)).toBe(true);
    expect(payload.b.length).toBe(world.allBodies().length - 1);
  });
});

// --- Links made before this change, opened now ---------------------------------

describe('links the base wrote still open as documented', () => {
  const ID = BEFORE.scenario;
  const seed = parseSeed(BEFORE.seed);

  test('version 1 (the English name), version 2 seeded, a full link and one with an unknown extras key', async () => {
    const v1 = await decodePayload(BEFORE.v1);
    expect(v1.s).toBe(ID);
    expect(open(v1)).toMatchObject({ scenario: ID, kind: 'seeded' });
    const plain = worldDigest();

    const seeded = await decodePayload(BEFORE.seeded);
    expect(seeded.k).toBeUndefined();
    expect(payloadSeed(seeded)).toBe(seed);
    expect(seeded.d).toEqual({ gravitational_constant: 3.5 });
    open(seeded);
    expect(app.SETTINGS.gravitational_constant).toBe(3.5);
    expect(app.state.paused).toBe(true);
    // The gravity it carries is read by the generator, so it is another world.
    expect(worldDigest().rows.length).toBe(plain.rows.length);

    const full = await decodePayload(BEFORE.full);
    const result = open(full);
    expect(result).toMatchObject({ kind: 'full', bodies: 3 });
    expect(
      world
        .allBodies()
        .map(b => b.name)
        .sort()
    ).toEqual(['Alpha', 'Beta', 'Gamma']);

    const extras = await decodePayload(BEFORE.unknownExtras);
    expect(extras.x.future).toEqual({ a: 1 });
    expect(() => open(extras)).not.toThrow();
    expect(world.allBodies().length).toBeGreaterThan(0);
  });
});

// --- The saved world -------------------------------------------------------------

describe('a saved world names its world', () => {
  const KEY = 'gravitas_simulation_save';
  beforeEach(() => {
    localStorage.clear();
    build('binary-bh', 'saved');
    app.SETTINGS.gravitational_constant = 4.5;
    setSimulationTime(12);
    app.state.paused = true;
  });

  test('the record keeps the three fields every build reads, and adds the world as a link payload without bodies', () => {
    world.save_simulation_state();
    const record = JSON.parse(localStorage.getItem(KEY));
    expect(Object.keys(record).sort()).toEqual([
      'objects',
      'settings',
      'view',
      'world',
    ]);
    expect(record.objects.length).toBeGreaterThan(0);
    expect(record.world).toMatchObject({ v: 2, s: 'binary-bh' });
    expect(record.world.b).toBeUndefined();
    expect(record.world.x.clock).toBe(12);
    expect(record.world.seed).toBeTruthy();
  });

  test('the drawing style is the reader’s view: a save does not carry it, and a load does not take it from a record', async () => {
    const style = await import('../js/drawingStyle.js');
    style.chooseDrawingStyle('schematic');
    world.save_simulation_state();
    const saved = localStorage.getItem(KEY);
    const record = JSON.parse(saved);
    // Not in the settings, and not anywhere else in the record or its file.
    expect(record.settings).not.toHaveProperty('drawing_style');
    expect(saved).not.toContain('drawing_style');
    expect(JSON.stringify(world.savedRecord())).not.toContain('drawing_style');
    // Every other setting is still there, so the record is otherwise as it was.
    const others = JSON.parse(JSON.stringify(app.SETTINGS));
    delete others.drawing_style;
    expect(Object.keys(record.settings).sort()).toEqual(
      Object.keys(others).sort()
    );
    // A record from before that change may carry one; a load ignores it.
    record.settings.drawing_style = 'rich';
    localStorage.setItem(KEY, JSON.stringify(record));
    expect(world.load_simulation_state()).toBe(true);
    expect(app.SETTINGS.drawing_style).toBe('schematic');
    expect(style.isPinned()).toBe(false);
    expect(localStorage.getItem('gravitas_drawing_style')).toBe('schematic');
    style.chooseDrawingStyle('auto');
  });

  test('loading it gives back the scenario, the seed, the clock and the bodies', () => {
    world.save_simulation_state();
    const record = JSON.parse(localStorage.getItem(KEY));
    const bodies = world.allBodies().map(b => b.name);
    const seed = record.world.seed;
    // Another world, another clock.
    build('solar-system', 'elsewhere');
    setSimulationTime(0);
    expect(world.load_simulation_state()).toBe(true);
    expect(app.current_scenario_name).toBe('binary-bh');
    expect(app.current_scenario_revision).toBe(1);
    expect(world.captureShareState({ kind: 'seeded' }).seed).toBe(seed);
    expect(getSimulationTime()).toBe(12);
    // A loaded world runs, as it always did.
    expect(app.state.paused).toBe(false);
    expect(world.allBodies().map(b => b.name)).toEqual(bodies);
    expect(app.SETTINGS.gravitational_constant).toBe(4.5);
    // A link from it carries the bodies, and is about this scenario.
    const link = world.captureShareState();
    expect(link.s).toBe('binary-bh');
    expect(Array.isArray(link.b)).toBe(true);
  });

  test('a save from before records named their world loads as it did, and the world stays as it was', () => {
    world.save_simulation_state();
    const record = JSON.parse(localStorage.getItem(KEY));
    delete record.world;
    localStorage.setItem(KEY, JSON.stringify(record));
    build('solar-system', 'elsewhere');
    expect(world.load_simulation_state()).toBe(true);
    expect(world.allBodies()).toHaveLength(record.objects.length);
    expect(app.current_scenario_name).toBe('solar-system');
  });

  test('a record from a newer version is refused, with nothing changed', async () => {
    world.save_simulation_state();
    const record = JSON.parse(localStorage.getItem(KEY));
    record.world.v = 4;
    localStorage.setItem(KEY, JSON.stringify(record));
    build('solar-system', 'elsewhere');
    const before = worldDigest();
    expect(world.load_simulation_state()).toBe(false);
    expect(worldDigest()).toEqual(before);
    expect(app.current_scenario_name).toBe('solar-system');
    // In words, and with a way to get the world out.
    const { savedWords } = await import('../js/worldShare.js');
    expect(savedWords('newer', record)).toMatch(/newer version.*Save to file/s);
    // A revision this build does not hold is a newer record too.
    record.world.v = 3;
    record.world.r = 9;
    localStorage.setItem(KEY, JSON.stringify(record));
    expect(world.load_simulation_state()).toBe(false);
  });

  test('a file is the same record: Open a saved file reads it, and a file that is not a saved world is refused', async () => {
    const { openFromFile } = await import('../js/worldShare.js');
    const record = world.savedRecord();
    const file = text => ({
      size: text.length,
      text: async () => text,
    });
    build('solar-system', 'elsewhere');
    expect(await openFromFile(file(JSON.stringify(record)))).toBe(true);
    expect(app.current_scenario_name).toBe('binary-bh');
    for (const bad of ['not json', '{"a":1}', '[]', '{"objects":5}'])
      expect(await openFromFile(file(bad))).toBe(false);
    expect(await openFromFile({ size: 1e9, text: async () => '' })).toBe(false);
  });
});

// --- The statement and its words ---------------------------------------------------

describe('what the dialog says a link carries', () => {
  test('both languages carry the same keys and the same placeholders', () => {
    expect(Object.keys(ES_WORLDSHARE).sort()).toEqual(
      Object.keys(EN_WORLDSHARE).sort()
    );
    const holes = text => (text.match(/\{\w+\}/g) || []).sort().join();
    for (const key of Object.keys(EN_WORLDSHARE))
      expect(holes(ES_WORLDSHARE[key])).toBe(holes(EN_WORLDSHARE[key]));
  });

  test('it says only what the link holds, and names what it leaves out', async () => {
    const i18n = await import('../js/i18n/index.js');
    const { carriedLines } = await import('../js/worldShare.js');
    build('binary-bh', 'say');
    const seeded = carriedLines(world.captureShareState({ kind: 'seeded' }));
    const text = seeded.lines.join(' ');
    expect(text).toMatch(/seed/i);
    expect(text).not.toMatch(/objects, each/);
    expect(text).toMatch(/physics settings as the world was built/);
    expect(text).not.toMatch(/clock/i);
    expect(seeded.not).toMatch(/trails, history, the selected object/);
    expect(seeded.not).toMatch(/measurement tools/);

    app.state.paused = true;
    setSimulationTime(5);
    const pinned = carriedLines(world.captureShareState({ pinned: true }));
    const pinnedText = pinned.lines.join(' ');
    expect(pinnedText).toMatch(/objects, each with its position/);
    expect(pinnedText).toMatch(/clock reading/);
    expect(pinnedText).toMatch(/opens paused/);
    expect(pinnedText).not.toMatch(/The seed/);

    // In Spanish, from the same payload.
    await i18n.setLocale?.('es');
    const es = carriedLines(world.captureShareState({ pinned: true }));
    expect(es.lines.join(' ')).toMatch(/objetos/);
    expect(es.not).toMatch(/estelas/);
    await i18n.setLocale?.('en');
  });

  test('a world with no scenario says so, in a link and in a saved record', async () => {
    const { carriedLines, savedWords } = await import('../js/worldShare.js');
    const none = buildPayload({
      scenario: 'None',
      seed: 3,
      settings: {},
      DEFAULT_SETTINGS: {},
      bodies: [BODIES_ONE],
    });
    expect(carriedLines(none).lines[0]).toMatch(/No scenario/);
    expect(
      savedWords('opened', {
        objects: [1],
        world: { v: 2, s: 'None', seed: 'a' },
      })
    ).toMatch(/a world with no scenario, seed a, 1 objects/);
  });

  test('a world at an earlier revision is named, and the pinned form is offered', async () => {
    const ID = 'pulsar-system';
    build(ID, 'rev');
    const payload = world.captureShareState({ kind: 'seeded' });
    SCENARIO_REVISIONS[ID] = {
      revision: 2,
      rows: { 1: clone(SCENARIO_PRESETS[ID]) },
      earlier: { 1: 'retained' },
    };
    try {
      const { carriedLines } = await import('../js/worldShare.js');
      const said = carriedLines(payload);
      expect(said.earlier).toBe(true);
      expect(said.lines.join(' ')).toMatch(/revision 1.*revision 2/s);
      expect(said.lines.join(' ')).toMatch(/choose Pinned/);
    } finally {
      delete SCENARIO_REVISIONS[ID];
    }
  });
});

// Keep jest from treating the unused import as the file's only effect.
void applyPreset;
