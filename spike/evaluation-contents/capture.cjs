// Captures the three tasks and the contents of /evaluation/ in two
// compositions (A: a wrapped row of links; B: columns that fall to one on a phone, built), at 1366 and
// 375 px wide, in two themes and both languages. Run from the repository root
// with the site served at BASE (default http://localhost:8123):
//   node spike/evaluation-contents/capture.cjs
const { chromium } = require('playwright');
const base = process.env.BASE || 'http://localhost:8123';
const css = {
  A: '.ek-toc ul { columns: auto !important; display: flex; flex-wrap: wrap; gap: 0 1.5rem; }',
  B: '/* B: the columns as built */',
};
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  for (const [w, h] of [[1366, 800], [375, 812]])
    for (const theme of ['deep', 'daylight'])
      for (const lang of ['en', 'es'])
        for (const alt of ['A', 'B']) {
          const ctx = await b.newContext({ viewport: { width: w, height: h } });
          await ctx.addInitScript(([l]) => { try { localStorage.setItem('gravitas_locale', l); } catch {} }, [lang]);
          const p = await ctx.newPage();
          await p.goto(`${base}/evaluation/`);
          await p.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
          await p.addStyleTag({ content: css[alt] });
          const a = await p.locator('nav.ek-tasks').boundingBox();
          const c = await p.locator('nav.ek-toc').boundingBox();
          await p.screenshot({ path: `spike/evaluation-contents/${alt}-${w}-${theme}-${lang}.png`, clip: { x: 0, y: Math.max(0, a.y - 60), width: w, height: Math.min(c.y + c.height - a.y + 100, 900) }, fullPage: true });
          console.log(alt, w, theme, lang, 'contents height', Math.round(c.height));
          await ctx.close();
        }
  await b.close();
})();
