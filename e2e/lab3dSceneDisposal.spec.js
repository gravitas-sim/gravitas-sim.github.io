// =============================================================================
// The 3-D lab's picture releases what it owns, in a real renderer
// -----------------------------------------------------------------------------
// tests/lab3dSceneDisposal.test.js counts dispose() calls with stand-ins for
// the renderer and the orbit controls. This runs the real createScene() from
// js/lab3d/view/scene.js against the lab's own three.js build
// (vendor/three/lab3d.module.js) and a real WebGL context, draws eight
// successive single-body-and-plane configurations, and counts dispose() on
// every geometry and material the scene graph holds:
//
//   - each replaced resource is released once, and each live one is not (the
//     shared marker sphere in particular survives every replacement);
//   - dispose() releases the rest once, the orbit controls and then the
//     renderer last, and a second dispose() adds no event;
//   - the canvas's context-loss callbacks run while the scene lives, a lost
//     context is recovered, and neither callback runs after dispose();
//   - on /3d/, changing scenario and switching trails, the plane and the
//     measuring lines on and off draws without an error, and with no WebGL
//     the tables are still the lab.
//
// These are ownership counts. They are not a measure of video memory or frame
// time, and renderer.info is not read for either.
// =============================================================================

import { test, expect } from './fixtures.js';

/** Any static page will do: the harness builds its own canvas. */
const BLANK = '/robots.txt';

/**
 * Put the harness on the page: the real createScene() on a new canvas, with
 * dispose() counted on the real classes' prototypes.
 */
async function install(page) {
  await page.goto(BLANK);
  const webgl = await page.evaluate(() => {
    try {
      const c = document.createElement('canvas');
      return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      return false;
    }
  });
  expect(webgl, 'this Chromium gives a canvas WebGL').toBe(true);
  await page.evaluate(async () => {
    const THREE = await import('/vendor/three/lab3d.module.js');
    const { createScene, PALETTE } = await import('/js/lab3d/view/scene.js');
    const owner = (cls, name) => {
      let p = cls.prototype;
      while (p && !Object.prototype.hasOwnProperty.call(p, name))
        p = Object.getPrototypeOf(p);
      return p;
    };
    const h = {
      seen: new Map(), // geometry or material -> its type
      events: new Map(), // geometry or material -> dispose() calls
      log: [], // 'resource' | 'controls' | 'renderer', in order
      last: null, // the scene the renderer last drew
      callbacks: { lost: 0, restored: 0 },
    };
    const note = o => {
      for (const r of [o.geometry, o.material])
        if (r && !h.seen.has(r)) h.seen.set(r, r.type);
    };
    const hook = (proto, kind, count) => {
      const real = proto.dispose;
      proto.dispose = function (...a) {
        if (count) h.events.set(this, (h.events.get(this) || 0) + 1);
        h.log.push(kind);
        return real.apply(this, a);
      };
    };
    hook(owner(THREE.BufferGeometry, 'dispose'), 'resource', true);
    hook(owner(THREE.LineBasicMaterial, 'dispose'), 'resource', true);
    // Resources are met as they are added to the graph and as it is drawn.
    const add = Object.getPrototypeOf(THREE.Group.prototype).add;
    Object.getPrototypeOf(THREE.Group.prototype).add = function (...kids) {
      for (const k of kids) k.traverse?.(note);
      return add.apply(this, kids);
    };

    h.make = () => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 200;
      document.body.append(canvas);
      h.canvas = canvas;
      // OrbitControls makes its dispose() per instance, so it is seen by what
      // it does: it takes its pointer listener off the canvas.
      h.listeners = {};
      const add = canvas.addEventListener.bind(canvas);
      const remove = canvas.removeEventListener.bind(canvas);
      const tally = (kind, type) => {
        const t = (h.listeners[type] ||= { added: 0, removed: 0 });
        t[kind]++;
      };
      canvas.addEventListener = (type, ...rest) => {
        tally('added', type);
        return add(type, ...rest);
      };
      canvas.removeEventListener = (type, ...rest) => {
        tally('removed', type);
        if (type === 'pointerdown') h.log.push('controls');
        return remove(type, ...rest);
      };
      h.scene = createScene(canvas, {
        onLost: () => h.callbacks.lost++,
        onRestored: () => h.callbacks.restored++,
      });
      // This build's renderer makes render() and dispose() per instance too.
      const renderer = h.scene.renderer;
      const render = renderer.render;
      renderer.render = function (scene, camera) {
        h.last = scene;
        scene.traverse(note);
        return render.call(this, scene, camera);
      };
      const dispose = renderer.dispose;
      renderer.dispose = function () {
        h.log.push('renderer');
        return dispose.call(this);
      };
      h.scene.resize(200, 200);
      h.scene.setCamera({
        mode: 'perspective',
        eye: [0, 0, 5],
        target: [0, 0, 0],
        up: [0, 1, 0],
        fov: 45,
      });
    };
    h.frame = (n = 1) =>
      h.scene.draw({
        x: new Float64Array(3 * n),
        alive: new Uint8Array(n).fill(1),
        sizes: new Float64Array(n).fill(0.1),
        arrows: null,
        trails: true,
        drops: true,
        grid: true,
        distance: [
          [0, 0, 0],
          [1, 0, 0],
        ],
        angle: [
          [1, 0, 0],
          [0, 0, 0],
          [0, 1, 0],
        ],
      });
    h.eight = () => {
      for (let i = 0; i < 8; i++) {
        h.scene.setBodies([{ id: 'a', color: PALETTE[i] }], 50);
        h.scene.setGrid(10 + i, 10);
        h.scene.pushTrail(new Float32Array([i, 0, 0, i, 1, 0]), 2, 1);
        h.frame();
      }
    };
    h.report = () => {
      const live = new Set();
      h.last.traverse(o => {
        if (o.geometry) live.add(o.geometry);
        if (o.material) live.add(o.material);
      });
      const rows = {};
      for (const [r, type] of h.seen) {
        const row = (rows[type] ||= {
          seen: 0,
          events: 0,
          replacedOnce: 0,
          replacedOther: 0,
          liveReleased: 0,
        });
        const n = h.events.get(r) || 0;
        row.seen++;
        row.events += n;
        if (live.has(r)) row.liveReleased += n ? 1 : 0;
        else if (n === 1) row.replacedOnce++;
        else row.replacedOther++;
      }
      return {
        rows,
        total: Object.values(rows).reduce((s, r) => s + r.events, 0),
        log: h.log.slice(),
        tail: h.log.slice(-2),
        controls: h.log.filter(e => e === 'controls').length,
        renderers: h.log.filter(e => e === 'renderer').length,
        // Every resource: how many times it was released.
        listeners: JSON.parse(JSON.stringify(h.listeners)),
        counts: [...h.seen].map(([r, type]) => [type, h.events.get(r) || 0]),
      };
    };
    window.__own = h;
  });
}

const TYPES = [
  'LineBasicMaterial',
  'BufferGeometry',
  'SphereGeometry',
  'MeshStandardMaterial',
];

function table(title, rep) {
  const lines = TYPES.map(
    t =>
      `${t.padEnd(22)} distinct ${String(rep.rows[t]?.seen ?? 0).padStart(2)}` +
      `   dispose events ${String(rep.rows[t]?.events ?? 0).padStart(2)}`
  );
  return `${title}\n${lines.join('\n')}`;
}

test.describe('the 3-D lab picture releases what it owns', () => {
  test('eight draws: replaced resources are released once, live ones are kept', async ({
    page,
  }, info) => {
    await install(page);
    const rep = await page.evaluate(() => {
      window.__own.make();
      window.__own.eight();
      return window.__own.report();
    });
    const text = table('after eight draws, before dispose()', rep);
    console.log(text);
    await info.attach('after-eight-draws.txt', { body: text });
    expect(rep.rows.LineBasicMaterial.seen).toBe(35);
    expect(rep.rows.BufferGeometry.seen).toBe(35);
    expect(rep.rows.SphereGeometry.seen).toBe(1);
    expect(rep.rows.MeshStandardMaterial.seen).toBe(8);
    // 7 replaced bodies (3 lines each) and 7 replaced planes, each once; the
    // last body, the last plane and the measuring lines are still in use.
    expect(rep.rows.LineBasicMaterial.replacedOnce).toBe(28);
    expect(rep.rows.BufferGeometry.replacedOnce).toBe(28);
    expect(rep.rows.MeshStandardMaterial.replacedOnce).toBe(7);
    for (const row of Object.values(rep.rows)) {
      expect(row.replacedOther).toBe(0);
      expect(row.liveReleased).toBe(0);
    }
    // The shared sphere has not been released.
    expect(rep.rows.SphereGeometry.events).toBe(0);
  });

  test('dispose releases the rest once, the controls then the renderer, and twice is harmless', async ({
    page,
  }, info) => {
    await install(page);
    const out = await page.evaluate(() => {
      const h = window.__own;
      h.make();
      h.eight();
      h.scene.dispose();
      const once = h.report();
      let threw = null;
      try {
        h.scene.dispose();
      } catch (e) {
        threw = String(e);
      }
      return { once, twice: h.report(), threw };
    });
    const text = table('after dispose()', out.once);
    console.log(text);
    await info.attach('after-dispose.txt', { body: text });
    expect(out.once.rows.LineBasicMaterial).toMatchObject({
      seen: 35,
      events: 35,
    });
    expect(out.once.rows.BufferGeometry).toMatchObject({
      seen: 35,
      events: 35,
    });
    expect(out.once.rows.SphereGeometry).toMatchObject({
      seen: 1,
      events: 1,
    });
    expect(out.once.rows.MeshStandardMaterial).toMatchObject({
      seen: 8,
      events: 8,
    });
    // Every resource exactly once.
    for (const [, n] of out.once.counts) expect(n).toBe(1);
    expect(out.once.tail).toEqual(['controls', 'renderer']);
    expect(out.once.controls).toBe(1);
    expect(out.once.renderers).toBe(1);
    // Every listener put on the canvas, the scene's own included, is taken off.
    for (const type of [
      'pointerdown',
      'webglcontextlost',
      'webglcontextrestored',
    ])
      expect(out.once.listeners[type].removed, type).toBe(
        out.once.listeners[type].added
      );
    expect(out.threw).toBeNull();
    expect(out.twice.log).toEqual(out.once.log);
    expect(out.twice.counts).toEqual(out.once.counts);
  });

  test('a lost context is recovered, and the callbacks are gone after dispose', async ({
    page,
  }) => {
    await install(page);
    const out = await page.evaluate(async () => {
      const h = window.__own;
      h.make();
      h.eight();
      const lose = (
        h.canvas.getContext('webgl2') || h.canvas.getContext('webgl')
      ).getExtension('WEBGL_lose_context');
      const next = name =>
        new Promise(r => h.canvas.addEventListener(name, r, { once: true }));
      const later = ms => new Promise(r => setTimeout(r, ms));
      const lost = next('webglcontextlost');
      lose.loseContext();
      await lost;
      // The extension restores a context only after the loss has settled.
      await later(100);
      h.frame();
      const whileLost = { sceneLost: h.scene.lost, ...h.callbacks };
      const restored = next('webglcontextrestored');
      lose.restoreContext();
      await restored;
      h.frame();
      const afterRestore = { sceneLost: h.scene.lost, ...h.callbacks };
      h.scene.dispose();
      const before = { ...h.callbacks };
      h.canvas.dispatchEvent(
        new Event('webglcontextlost', { cancelable: true })
      );
      h.canvas.dispatchEvent(new Event('webglcontextrestored'));
      return {
        whileLost,
        afterRestore,
        before,
        after: { ...h.callbacks },
        sceneLost: h.scene.lost,
      };
    });
    expect(out.whileLost).toEqual({ sceneLost: true, lost: 1, restored: 0 });
    expect(out.afterRestore).toEqual({
      sceneLost: false,
      lost: 1,
      restored: 1,
    });
    // After dispose() the abandoned callbacks do not run.
    expect(out.after).toEqual(out.before);
    expect(out.after).toEqual({ lost: 1, restored: 1 });
  });
});

// The live lab: /3d/ (the diagnostics page /lab3d/ is a different page).
const mass = page =>
  page.evaluate(() => JSON.stringify(window.gravitasLab3d.frame()?.m ?? null));

async function openLab(page) {
  await page.goto('/3d/?system=R3', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
    timeout: 30_000,
  });
}

test.describe('the 3-D lab (/3d/) replaces its picture as the reader changes it', () => {
  test('switching scenario, trails, the plane and the instruments draws without error', async ({
    page,
  }) => {
    await openLab(page);
    expect(await page.evaluate(() => window.gravitasLab3d.webgl)).toBe(true);
    // The page's own error check (fixtures.js) fails this test on any
    // uncaught error or console error from here on.
    // Each scenario replaces the bodies and the plane.
    for (const id of ['R1', 'R2', 'R5', 'R3', 'R4']) {
      const before = await mass(page);
      await page.locator('#l3-system').selectOption(id);
      await expect.poll(() => mass(page), { timeout: 15_000 }).not.toBe(before);
      expect(await page.evaluate(() => window.gravitasLab3d.lost)).toBe(false);
    }
    // Trails, height lines, the plane, arrows: off and on.
    const t0 = await page.evaluate(() => window.gravitasLab3d.tau);
    for (const box of ['#l3-trails', '#l3-drops', '#l3-grid', '#l3-arrows']) {
      await page.locator(box).click();
      await page.locator(box).click();
    }
    await page.locator('#l3-cleartrails').click();
    // The measuring lines: a distance, then an angle.
    await page.locator('#l3-tool').selectOption('distance');
    await page.locator('#l3-a').selectOption({ index: 0 });
    await page.locator('#l3-b').selectOption({ index: 1 });
    await expect(page.locator('#l3-reading')).not.toBeEmpty();
    await page.locator('#l3-tool').selectOption('angle');
    await page.locator('#l3-a').selectOption({ index: 0 });
    await page.locator('#l3-v').selectOption({ index: 1 });
    await page.locator('#l3-b').selectOption({ index: 2 });
    await expect(page.locator('#l3-reading')).not.toBeEmpty();
    // Low quality replaces the bodies again.
    await page.locator('#l3-low').check();
    await page.locator('#l3-low').uncheck();
    // The run goes on through all of it, and the picture is still the lab's.
    await expect
      .poll(() => page.evaluate(() => window.gravitasLab3d.tau), {
        timeout: 15_000,
      })
      .toBeGreaterThan(t0);
    expect(await page.evaluate(() => window.gravitasLab3d.webgl)).toBe(true);
    expect(await page.evaluate(() => window.gravitasLab3d.lost)).toBe(false);
  });

  test('with no WebGL the tables are still the lab', async ({ page }) => {
    await page.addInitScript(() => {
      const real = window.HTMLCanvasElement.prototype.getContext;
      window.HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
        if (/webgl/.test(kind)) return null;
        return real.call(this, kind, ...rest);
      };
    });
    await openLab(page);
    expect(await page.evaluate(() => window.gravitasLab3d.webgl)).toBe(false);
    await expect(page.locator('#l3-notice')).toContainText('no WebGL');
    await page.locator('#l3-system').selectOption('R2');
    await expect(page.locator('#l3-state tbody tr')).toHaveCount(2);
    await expect(page.locator('#l3-elements tbody tr')).toHaveCount(1);
  });
});
