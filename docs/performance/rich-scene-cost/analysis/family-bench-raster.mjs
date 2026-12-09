// Scratch: time the draw of the asteroids, comets and debris of a scene record in a tight loop,
// at one tier, in the checkout's own page. node family-bench.mjs <checkout> <port> <tier> <record-id> <blocks>
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const [root, port, tier, id, blocks] = process.argv.slice(2);
const R = resolve(root);
const sc = await import(pathToFileURL(`${R}/tools/scene-capture.mjs`).href);
const rec = await import(pathToFileURL(`${R}/tools/scene-record.mjs`).href);
const record = rec.loadRecord(`${R}/tests/fixtures/scene-records/${id}.json`);
const env = await sc.launch({ port: Number(port) });
try {
  const page = await sc.openPage(env.browser, env.origin, record);
  await sc.applyScene(page, record, { run: true });
  const out = await page.evaluate(
    async ([tier, blocks]) => {
      const ui = await import('/js/ui.js');
      const physics = await import('/js/physics.js');
      const quality = await import('/js/quality.js');
      ui.SETTINGS.quality_tier = tier;
      quality.setTier(tier);
      ui.state.paused = true;
      const canvas = document.getElementById('simulationCanvas');
      const ctx = canvas.getContext('2d');
      const set = [
        ...physics.asteroids,
        ...physics.comets,
        ...physics.debris,
      ].filter(o => o.alive !== false);
      const frame = () => {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(
          canvas.width / 2 + ui.state.pan.x,
          canvas.height / 2 + ui.state.pan.y
        );
        ctx.scale(ui.state.zoom, -ui.state.zoom);
        ctx.translate(-ui.state.frameOffset.x, -ui.state.frameOffset.y);
        for (const o of set) o.draw(ctx);
        ctx.restore();
        ctx.getImageData(0, 0, 1, 1); // forces the raster of everything drawn
      };
      for (let i = 0; i < 100; i++) frame();
      const per = [];
      for (let b = 0; b < blocks; b++) {
        const t0 = performance.now();
        for (let i = 0; i < 100; i++) frame();
        per.push((performance.now() - t0) / 100);
      }
      return {
        bodies: set.length,
        a: physics.asteroids.length,
        c: physics.comets.length,
        d: physics.debris.length,
        per,
      };
    },
    [tier, Number(blocks)]
  );
  const s = [...out.per].sort((x, y) => x - y);
  console.log(
    JSON.stringify({
      root: R.split('/').pop(),
      tier,
      id,
      ...out,
      median: s[Math.floor(s.length / 2)],
      min: s[0],
      max: s[s.length - 1],
    })
  );
  await page.close();
} finally {
  await env.close();
}
