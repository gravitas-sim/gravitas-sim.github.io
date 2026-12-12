import { describe, test, expect, beforeAll, beforeEach } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The sandbox's one Undo stack (js/controls.js) and the world you can get back
// (js/world.js): each kind of entry undone and redone, the bound, a same-seed
// restart, and Back to How It Opened compared field by field with the world as
// it opened. Tolerances: tests/fixtures/world-history/thresholds.json,
// committed before any of these comparisons was run.

const HERE = dirname(fileURLToPath(import.meta.url));
const LIMITS = JSON.parse(
  readFileSync(join(HERE, 'fixtures/world-history/thresholds.json'), 'utf8')
);

let world;
let physics;
let appState;
let controls;
let rng;
let history;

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
];
const bodies = () => LISTS.flatMap(k => physics[k]);
const byId = id => bodies().find(b => b.id === id);
/** What a body is, to the last bit. */
const exact = b => ({
  id: b.id,
  kind: b.kind,
  name: b.name,
  mass: b.mass,
  radius: b.radius,
  pos: { ...b.pos },
  vel: { ...b.vel },
});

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
  appState = await import('../js/appState.js');
  controls = await import('../js/controls.js');
  rng = await import('../js/rng.js');
  history = await import('../js/history.js');
  appState.registerCommands({
    historyStack: controls.historyStack,
    captureShareState: world.captureShareState,
    applyShareState: world.applyShareState,
    addBodyFromState: world.addBodyFromState,
    recordWorld: controls.recordWorld,
    undo: controls.undo,
  });
  // As a rebuild does on the page (js/controls.js initControls).
  globalThis.addEventListener('gravitasSimulationReset', () =>
    controls.clearPlacementHistory()
  );
});

/** A star with three planets, built as a share link builds one. */
function handBuilt() {
  const star = new physics.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 });
  const states = [{ ...star.get_state(), type: 'StarObject' }];
  for (let i = 1; i <= 3; i++) {
    const r = 180 * i;
    const planet = new physics.Planet(
      { x: r, y: 0 },
      { x: 0, y: Math.sqrt(1 / r) * 14 }
    );
    states.push({ ...planet.get_state(), type: 'Planet' });
  }
  world.applyShareState({ s: 'None', b: states });
  appState.state.paused = true;
}

const place = (x, y) => {
  const p = new physics.Planet({ x, y }, { x: 0.5, y: -0.25 });
  physics.planets.push(p);
  controls.recordPlacement(p);
  return p;
};

beforeEach(() => {
  handBuilt();
  controls.clearPlacementHistory();
});

describe('each kind of entry, undone and redone', () => {
  test('a placement: undo removes the body, redo puts it back exactly', async () => {
    const p = place(700, 40);
    const was = exact(p);
    const n = bodies().length;
    expect(await controls.undo()).toBe(true);
    expect(bodies().length).toBe(n - 1);
    expect(byId(was.id)).toBeUndefined();
    expect(await controls.redo()).toBe(true);
    expect(exact(byId(was.id))).toEqual(was);
  });

  test('a deletion: undo restores the exact state, redo deletes again', async () => {
    const target = physics.planets[1];
    const was = exact(target);
    history.recordDelete(target);
    target.alive = false; // as the inspector's Delete does
    expect(await controls.undo()).toBe(true);
    const back = byId(was.id);
    expect(back.alive).not.toBe(false);
    expect(exact(back)).toEqual(was);
    // One body with that id, not the swept one beside a new one.
    expect(bodies().filter(b => b.id === was.id)).toHaveLength(1);
    expect(await controls.redo()).toBe(true);
    expect(byId(was.id)).toBeUndefined();
  });

  test('a mass edit: undo restores every changed field exactly, redo reapplies', async () => {
    const target = physics.planets[0];
    const was = exact(target);
    const before = { ...target };
    history.editBody(target, () => {
      target.mass *= 3;
      target.massInEarths *= 3;
      target.radius *= 1.4;
      return target;
    });
    // A slider drag: a second step merges into the same entry.
    history.editBody(target, () => {
      target.mass *= 2;
      return target;
    });
    history.endEdit();
    const edited = exact(target);
    expect(await controls.undo()).toBe(true);
    expect(exact(target)).toEqual(was);
    expect(target.massInEarths).toBe(before.massInEarths);
    expect(await controls.undo()).toBe(false); // one entry for the whole drag
    expect(await controls.redo()).toBe(true);
    expect(exact(target)).toEqual(edited);
  });

  test('a change of kind: undo puts the old body back, redo the new one', async () => {
    const old = physics.planets[2];
    const was = exact(old);
    let made;
    history.editBody(old, () => {
      // What a mass past the gas-giant limit does in the inspector.
      made = new physics.GasGiant({ ...old.pos }, { ...old.vel });
      physics.planets.splice(physics.planets.indexOf(old), 1);
      physics.gas_giants.push(made);
      return made;
    });
    const madeWas = exact(made);
    expect(await controls.undo()).toBe(true);
    expect(byId(madeWas.id)).toBeUndefined();
    expect(exact(byId(was.id))).toEqual(was);
    expect(await controls.redo()).toBe(true);
    expect(byId(was.id)).toBeUndefined();
    expect(exact(byId(madeWas.id))).toEqual(madeWas);
  });

  test('a world entry: Clear All Bodies is undone whole and redone', async () => {
    const was = bodies().map(exact);
    world.replaceWorld('clear', () => {
      physics.planets.length = 0;
      physics.stars.length = 0;
      globalThis.dispatchEvent(
        new globalThis.CustomEvent('gravitasSimulationReset')
      );
    });
    expect(bodies()).toHaveLength(0);
    expect(await controls.undo()).toBe(true);
    const back = bodies().map(exact);
    expect(back.map(b => b.id)).toEqual(was.map(b => b.id));
    back.forEach((b, i) => {
      for (const k of ['x', 'y']) {
        const rel = LIMITS.opened.relativeTolerance;
        expect(Math.abs(b.pos[k] - was[i].pos[k])).toBeLessThanOrEqual(
          rel * Math.max(1, Math.abs(was[i].pos[k]))
        );
      }
    });
    expect(await controls.redo()).toBe(true);
    expect(bodies()).toHaveLength(0);
  });

  test('a gallery load whose scenario kits are fetched first still leaves its entry', async () => {
    // The Solar System's comets are a kit (js/world/kits.js): with none loaded
    // the build comes later, and the entry for the world it replaced must be
    // made when it has, not before (the rebuild empties the stack).
    const kits = await import('../js/world/kits.js');
    kits.forgetKits();
    const was = bodies().map(exact);
    const loaded = world.loadScenarioByKey('solar-system', { record: true });
    expect(loaded).toBeInstanceOf(Promise);
    expect(await loaded).toBe(true);
    const { undoStack } = controls.historyStack();
    expect(undoStack.map(e => `${e.k}:${e.kind}`)).toEqual(['world:load']);
    expect(await controls.undo()).toBe(true);
    expect(bodies().map(b => b.id)).toEqual(was.map(b => b.id));
  });

  test('a replacement that is not built (superseded) leaves no entry', async () => {
    const { recordWorld } = controls;
    expect(await recordWorld('load', () => Promise.resolve(null))).toBe(false);
    expect(controls.historyStack().undoStack).toHaveLength(0);
    expect(await recordWorld('load', () => Promise.resolve(7))).toBe(true);
    expect(controls.historyStack().undoStack).toHaveLength(1);
  });

  test('entries before a world entry still apply after it is undone', async () => {
    const p = place(500, 500);
    const id = p.id;
    world.replaceWorld('clear', () => {
      physics.planets.length = 0;
      physics.stars.length = 0;
      globalThis.dispatchEvent(
        new globalThis.CustomEvent('gravitasSimulationReset')
      );
    });
    await controls.undo(); // the world comes back, by capture
    expect(byId(id)).toBeDefined();
    await controls.undo(); // and the placement, by id
    expect(byId(id)).toBeUndefined();
  });

  test('a body that merged away is skipped, not resurrected', async () => {
    const a = place(100, 100);
    place(200, 200);
    // The simulation removes the first.
    physics.planets.splice(physics.planets.indexOf(a), 1);
    a.alive = false;
    expect(await controls.undo()).toBe(true); // the second
    expect(await controls.undo()).toBe(false); // the first has gone: nothing
    expect(byId(a.id)).toBeUndefined();
  });

  test('a new action empties Redo', async () => {
    place(10, 10);
    await controls.undo();
    place(20, 20);
    expect(await controls.redo()).toBe(false);
  });
});

describe('the bound', () => {
  test(`at most ${LIMITS.bound.entries} entries`, async () => {
    for (let i = 0; i < LIMITS.bound.entries + 10; i++) place(1000 + i, 0);
    let n = 0;
    while (await controls.undo()) n++;
    expect(n).toBe(LIMITS.bound.entries);
  });

  test(`at most ${LIMITS.bound.worldEntries} world entries, the latest`, async () => {
    const marks = [];
    for (let i = 0; i < LIMITS.bound.worldEntries + 2; i++) {
      const p = place(3000 + i, 0);
      marks.push(p.id);
      world.replaceWorld('clear', () => {
        globalThis.dispatchEvent(
          new globalThis.CustomEvent('gravitasSimulationReset')
        );
      });
    }
    let worlds = 0;
    while (await controls.undo()) worlds += 1;
    // Each kept world entry has its placement behind it; the evicted ones
    // took everything before them.
    expect(worlds).toBe(LIMITS.bound.worldEntries * 2);
  });
});

describe('Restart and New Random Version', () => {
  const digest = () =>
    bodies()
      .map(b =>
        [b.id, b.name, b.mass, b.radius, b.pos.x, b.pos.y, b.vel.x, b.vel.y]
          .map(String)
          .join(',')
      )
      .join('|');

  for (const key of ['solar-system', 'star-cluster', 'binary-bh']) {
    test(`${key}: the same seed builds the same world; a new seed another`, async () => {
      appState.SETTINGS.preset_scenario = key;
      await world.initialize_simulation({ seed: 'characterization' });
      const first = digest();
      const seed = rng.getWorldSeed();
      place(9000, 9000);
      appState.SETTINGS.trail_length = 999;
      appState.SETTINGS.preset_scenario = key;
      world.initialize_simulation({ keepSeed: true });
      expect(rng.getWorldSeed()).toBe(seed);
      expect(digest()).toBe(first);
      expect(appState.SETTINGS.trail_length).not.toBe(999);
      appState.SETTINGS.preset_scenario = key;
      world.initialize_simulation();
      expect(rng.getWorldSeed()).not.toBe(seed);
      expect(digest()).not.toBe(first);
    });
  }

  test('the seed line names the seed, or says there is no random choice', async () => {
    const doc = globalThis.document;
    const box = doc.getElementById('scenarioInfoBox');
    const text = doc.getElementById('scenarioSeedText');
    const copy = doc.getElementById('scenarioSeedCopy');
    appState.SETTINGS.preset_scenario = 'solar-system';
    await world.initialize_simulation({ seed: 'a' });
    expect(rng.drawsLastSeeded()).toBeGreaterThan(0);
    // A new scenario's card arrives closed; the line is written on opening.
    box.open = true;
    await world.paintSeed();
    const seed = rng.formatSeed(rng.getWorldSeed());
    expect(text.textContent).toBe(
      `Seed ${seed}: Restart Scenario builds this same world again, New Random Version another.`
    );
    expect(copy.hidden).toBe(false);
    // Its few draws choose nothing a body holds.
    appState.SETTINGS.preset_scenario = 'keplers-2nd-law';
    world.initialize_simulation({ seed: 'a' });
    box.open = true;
    await world.paintSeed();
    expect(text.textContent).toMatch(/no random choices/);
    expect(copy.hidden).toBe(true);
    box.open = false;
    // Counting draws does not change them.
    expect(rng.withSeed(7, () => [Math.random(), Math.random()])).toEqual(
      rng.withSeed(7, () => [Math.random(), Math.random()])
    );
    expect(rng.withSeed(1, () => 2 + 2)).toBe(4);
    expect(rng.drawsLastSeeded()).toBe(0);
  });
});

describe('Back to How It Opened', () => {
  const rel = LIMITS.opened.relativeTolerance;
  const close = (a, b) =>
    Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b), 1e-300);
  // Settings a reader can change; quality_tier is the machine's, kept across.
  const touchable = s => {
    const out = { ...s };
    delete out.quality_tier;
    return out;
  };

  function compare(opened) {
    const now = bodies().filter(b => b.alive !== false);
    expect(now.map(b => b.id)).toEqual(opened.bodies.map(b => b.id));
    now.forEach((b, i) => {
      const o = opened.bodies[i];
      expect(b.kind).toBe(o.kind);
      for (const [v, w] of [
        [b.pos.x, o.pos.x],
        [b.pos.y, o.pos.y],
        [b.vel.x, o.vel.x],
        [b.vel.y, o.vel.y],
        [b.mass, o.mass],
      ])
        expect(close(v, w)).toBe(true);
    });
    expect(
      Math.abs(physics.getSimulationTime() - opened.clock)
    ).toBeLessThanOrEqual(LIMITS.opened.clockAbsoluteToleranceSimUnits);
    expect(close(appState.state.zoom, opened.zoom)).toBe(true);
    expect(close(appState.state.pan.x, opened.pan.x)).toBe(true);
    expect(close(appState.state.pan.y, opened.pan.y)).toBe(true);
    expect(appState.state.paused).toBe(opened.paused);
    expect(touchable(appState.SETTINGS)).toEqual(touchable(opened.settings));
  }

  function snapshot() {
    return {
      bodies: bodies()
        .filter(b => b.alive !== false)
        .map(exact),
      clock: physics.getSimulationTime(),
      zoom: appState.state.zoom,
      pan: { ...appState.state.pan },
      paused: appState.state.paused,
      settings: JSON.parse(JSON.stringify(appState.SETTINGS)),
    };
  }

  function wander() {
    // Everything a reader can do to a world: run it, add to it, delete from
    // it, change a setting, move the camera.
    appState.state.paused = false;
    for (let i = 0; i < 40; i++) physics.updatePhysics(physics.DT);
    place(-800, 300);
    const victim = bodies()[1];
    history.recordDelete(victim);
    victim.alive = false;
    appState.SETTINGS.trail_length = 321;
    appState.SETTINGS.show_trails = !appState.SETTINGS.show_trails;
    appState.state.zoom = 0.123;
    appState.state.pan = { x: 77, y: -31 };
    appState.state.paused = true;
  }

  test('a hand-built world comes back field by field', async () => {
    for (let i = 0; i < 25; i++) physics.updatePhysics(physics.DT);
    appState.state.zoom = 0.8;
    appState.state.pan = { x: 12, y: 5 };
    appState.state.paused = true;
    world.embedWorldBuilt();
    const opened = snapshot();
    expect(opened.clock).toBeGreaterThan(0);
    wander();
    expect(world.backToOpened()).toBe(true);
    compare(opened);
    // And it can itself be undone, back to the wandered world.
    expect(await controls.undo()).toBe(true);
    expect(appState.state.zoom).toBeCloseTo(0.123, 10);
  });

  test('a generated world comes back field by field', async () => {
    appState.SETTINGS.preset_scenario = 'solar-system';
    world.initialize_simulation({ seed: 'characterization' });
    for (let i = 0; i < 25; i++) physics.updatePhysics(physics.DT);
    appState.state.paused = true;
    world.embedWorldBuilt();
    const opened = snapshot();
    wander();
    expect(world.backToOpened()).toBe(true);
    compare(opened);
  });
});
