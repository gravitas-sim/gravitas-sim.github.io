// Captures the contents row of a generated investigation page in two
// compositions (A: a wrapped row of links; B: a two-column list), at 1366 and
// 375 px wide, in two themes and both languages. Run from the repository root
// with the site served at BASE (default http://localhost:8123):
//   node spike/teaching-contents/capture.cjs
const { chromium } = require('playwright');
const base = process.env.BASE || 'http://localhost:8123';
const css = {
  A: '/* A: the row as built */',
  B: '.ad-toc ul { display: block !important; columns: 2; column-gap: 2rem; } .ad-toc li { break-inside: avoid; }',
};
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[1366, 800], [375, 812]])
    for (const theme of ['deep', 'daylight'])
      for (const lang of ['en', 'es'])
        for (const alt of ['A', 'B']) {
          const ctx = await b.newContext({ viewport: { width: w, height: h } });
          await ctx.addInitScript(([l, t]) => { try { localStorage.setItem('gravitas_locale', l); } catch {} document.documentElement.dataset.theme = t; }, [lang, theme]);
          const p = await ctx.newPage();
          await p.goto(`${base}/teaching/investigation/keplers-laws/`);
          await p.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
          await p.addStyleTag({ content: css[alt] });
          const box = await p.locator('nav.ad-toc').boundingBox();
          const top = Math.max(0, box.y - 80);
          await p.screenshot({ path: `spike/teaching-contents/${alt}-${w}-${theme}-${lang}.png`, clip: { x: 0, y: top, width: w, height: Math.min(box.height + 160, 600) }, fullPage: true });
          const n = await p.locator('nav.ad-toc').evaluate(e => Math.round(e.getBoundingClientRect().height));
          console.log(alt, w, theme, lang, 'contents height', n);
          await ctx.close();
        }
  await b.close();
})();
