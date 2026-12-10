// Matched captures of the three places the 3-D lab's run controls can sit: A above
// the view (built), B in the panel beside the view (how the page was), C under the
// view. Both widths, two themes, both languages. Then the two labs with a guide open.
// Needs the site served at :4173 (node tools/static-server.mjs --root . --port 4173).
//   node spike/lab-workspaces/capture.cjs <outDir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || 'captures';
fs.mkdirSync(out, { recursive: true });
const SIZES = { 1366: { width: 1366, height: 800 }, 375: { width: 375, height: 812 } };
const executablePath = process.env.CHROMIUM || undefined;
const place = {
  A: () => {},
  B: () => {
    const t = document.getElementById('l3-transport');
    const fs0 = document.querySelector('.l3-panel fieldset');
    fs0.querySelector('.ui-toolbar').after(t);
  },
  C: () => {
    const t = document.getElementById('l3-transport');
    document.getElementById('l3-view').after(t);
  },
};
(async () => {
  const b = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
  for (const loc of ['en', 'es'])
    for (const theme of ['deep', 'daylight'])
      for (const [w, vp] of Object.entries(SIZES)) {
        const ctx = await b.newContext({ viewport: vp, serviceWorkers: 'block' });
        await ctx.addInitScript(([l, t]) => {
          try { localStorage.setItem('gravitas_locale', l); localStorage.setItem('gravitas_theme', t); } catch {}
        }, [loc, theme]);
        for (const v of ['A', 'B', 'C']) {
          const page = await ctx.newPage();
          await page.goto('http://127.0.0.1:4173/3d/', { waitUntil: 'networkidle' });
          await page.evaluate(place[v]);
          await page.waitForTimeout(500);
          await page.screenshot({ path: path.join(out, `3d-${v}-${w}-${theme}-${loc}.jpg`), type: 'jpeg', quality: 70 });
          await page.close();
        }
        for (const [name, url] of [['3d-guide', '/3d/?guide=l3-planes'], ['mission-lab', '/mission/lab/'], ['mission-guide', '/mission/lab/?guide=ml-orbit'], ['bench', '/experiments/']]) {
          if (theme !== 'deep' && name === 'bench') continue;
          const page = await ctx.newPage();
          await page.goto('http://127.0.0.1:4173' + url, { waitUntil: 'networkidle' });
          await page.waitForTimeout(600);
          await page.screenshot({ path: path.join(out, `${name}-${w}-${theme}-${loc}.jpg`), type: 'jpeg', quality: 70 });
          await page.close();
        }
        await ctx.close();
      }
  await b.close();
})();
