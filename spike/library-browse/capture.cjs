// Matched captures of the browse row alternatives: both widths, two themes, both
// languages. Needs the site served at :4173 (node tools/static-server.mjs --root . --port 4173).
//   node spike/library-browse/capture.cjs <outDir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || 'captures';
fs.mkdirSync(out, { recursive: true });
const css = fs.readFileSync(path.join(__dirname, 'variants.css'), 'utf8');
const SIZES = { 1366: { width: 1366, height: 800 }, 375: { width: 375, height: 812 } };
const executablePath = process.env.CHROMIUM || undefined;
(async () => {
  const b = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
  for (const loc of ['en', 'es'])
    for (const theme of ['deep', 'daylight'])
      for (const [w, vp] of Object.entries(SIZES)) {
        const ctx = await b.newContext({ viewport: vp });
        await ctx.addInitScript(([l, t]) => {
          try { localStorage.setItem('gravitas_locale', l); localStorage.setItem('gravitas_theme', t); } catch {}
        }, [loc, theme]);
        const page = await ctx.newPage();
        await page.goto('http://127.0.0.1:4173/library/?browse=1', { waitUntil: 'networkidle' });
        await page.addStyleTag({ content: css });
        await page.evaluate(() => document.querySelector('#libCount').scrollIntoView());
        for (const v of ['A', 'B', 'C']) {
          await page.evaluate(x => (document.documentElement.dataset.variant = x), v);
          await page.waitForTimeout(400);
          await page.screenshot({ path: path.join(out, `browse-${v}-${w}-${theme}-${loc}.jpg`), type: 'jpeg', quality: 72 });
        }
        // The second browse alternative: arranged by subject, with counts.
        await page.goto('http://127.0.0.1:4173/library/?browse=1&group=subject', { waitUntil: 'networkidle' });
        await page.evaluate(() => document.querySelector('#libCount').scrollIntoView());
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(out, `browse-subject-${w}-${theme}-${loc}.jpg`), type: 'jpeg', quality: 72 });
        await ctx.close();
      }
  await b.close();
})();
