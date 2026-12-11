// Matched captures and figures for three ways to compose the two diagnostics
// pages, taken after the page's checks have run. Nothing here changes a page:
// each variant is a rearrangement of the live DOM made by this script, so the
// figures are for the arrangement and not for a built page.
//
//   /lab3d/   A as built; B the verdict first (a one-line count of the checks
//             that pass, then the checks table, then what the run measured);
//             C a check sheet (the checks table beside the run controls at a
//             wide width, the measured quantities behind a disclosure).
//   /mission/ A as built; B the reference cases first (their section above the
//             six calculators); C one calculator open at a time (each section a
//             disclosure, the first open).
//
// For each: the page's height in viewport heights, the document y of the run
// control, of the first verdict a reader looks for and of the last, and the
// Tab presses from the top to the run control. Needs the site served:
//   node tools/static-server.mjs --root . --port 4173
//   node spike/lab-diagnostics/capture.cjs <outDir>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || 'captures';
fs.mkdirSync(out, { recursive: true });
const BASE = process.env.BASE || 'http://127.0.0.1:4173';
const SIZES = {
  1366: { width: 1366, height: 800 },
  375: { width: 375, height: 812 },
};
const executablePath = process.env.CHROMIUM || undefined;

const lab3d = {
  url: '/lab3d/',
  run: async page => {
    await page.click('#lb-go');
    await page.waitForSelector('#lb-checks table');
    await page.waitForTimeout(600);
  },
  runControl: '#lb-go',
  verdicts: '#lb-checks tbody tr',
  variants: {
    A: () => {},
    B: () => {
      const run = document.getElementById('lb-run-h').parentElement;
      const checksH = document.querySelector('#lb-checks').previousElementSibling;
      const checks = document.getElementById('lb-checks');
      const rows = [...checks.querySelectorAll('tbody tr')];
      const pass = rows.filter(r => /pass|cumple/i.test(r.lastElementChild.textContent)).length;
      const line = document.createElement('p');
      line.id = 'lb-verdict';
      line.setAttribute('role', 'status');
      line.textContent = `${pass} of ${rows.length} checks pass against ${document.getElementById('lb-problem').selectedOptions[0].textContent}.`;
      run.append(line, checksH, checks);
    },
    C: () => {
      const wrap = document.querySelector('.lb-wrap');
      const run = document.getElementById('lb-run-h').parentElement;
      const results = document.getElementById('lb-results-h').parentElement;
      const checksH = document.querySelector('#lb-checks').previousElementSibling;
      const checks = document.getElementById('lb-checks');
      const measured = document.getElementById('lb-results');
      const grid = document.createElement('div');
      grid.style.cssText =
        'display:grid;grid-template-columns:minmax(0,18rem) minmax(0,1fr);gap:1.5rem;align-items:start';
      if (innerWidth < 768) grid.style.gridTemplateColumns = '1fr';
      const sheet = document.createElement('section');
      sheet.append(checksH, checks);
      const det = document.createElement('details');
      const sum = document.createElement('summary');
      sum.textContent = results.querySelector('h2').textContent;
      det.append(sum, measured);
      sheet.append(det);
      grid.append(run, sheet);
      results.querySelector('h2').remove();
      wrap.insertBefore(grid, results);
    },
  },
};
const mission = {
  url: '/mission/',
  run: async page => {
    await page.click('#mn-check-go');
    await page.waitForSelector('#mn-check-out table', { timeout: 120000 });
    await page.waitForTimeout(600);
  },
  runControl: '#mn-transfer-go',
  verdicts: '#mn-check-out tbody tr',
  variants: {
    A: () => {},
    B: () => {
      const first = document.getElementById('mn-transfer-h').parentElement;
      first.before(document.getElementById('mn-check-h').parentElement);
    },
    C: () => {
      for (const id of ['transfer', 'meet', 'lambert', 'planets', 'window', 'flyby']) {
        const sec = document.getElementById(`mn-${id}-h`).parentElement;
        const det = document.createElement('details');
        if (id === 'transfer') det.open = true;
        const sum = document.createElement('summary');
        sum.textContent = document.getElementById(`mn-${id}-h`).textContent;
        document.getElementById(`mn-${id}-h`).remove();
        sec.before(det);
        det.append(sum, sec);
      }
    },
  },
};

(async () => {
  const b = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
  const rows = [];
  for (const loc of ['en', 'es'])
    for (const [w, vp] of Object.entries(SIZES))
      for (const pg of [lab3d, mission]) {
        for (const v of ['A', 'B', 'C']) {
          const ctx = await b.newContext({ viewport: vp, serviceWorkers: 'block' });
          await ctx.addInitScript(l => {
            try {
              localStorage.setItem('gravitas_locale', l);
              localStorage.setItem('gravitas_theme', 'deep');
            } catch {}
          }, loc);
          const page = await ctx.newPage();
          await page.goto(BASE + pg.url, { waitUntil: 'networkidle' });
          await pg.run(page);
          await page.evaluate(pg.variants[v]);
          await page.waitForTimeout(300);
          // Tab stops before the run control, counted in the arrangement's own
          // document order (a press count from the top is not used here: the
          // run's own click leaves the browser's focus start point mid-page).
          const tabs = await page.evaluate(sel => {
            const stops = [
              ...document.querySelectorAll(
                'a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
              ),
            ].filter(e => {
              const r = e.getBoundingClientRect();
              return r.width > 0 && r.height > 0 && !e.closest('[hidden], details:not([open]) > :not(summary)');
            });
            return stops.indexOf(document.querySelector(sel)) + 1;
          }, pg.runControl);
          const m = await page.evaluate(
            ([run, ver]) => {
              const y = el => Math.round(el.getBoundingClientRect().top + scrollY);
              const rowsV = [...document.querySelectorAll(ver)];
              return {
                height: +(document.documentElement.scrollHeight / innerHeight).toFixed(1),
                runY: y(document.querySelector(run)),
                firstVerdictY: rowsV.length ? y(rowsV[0]) : null,
                lastVerdictY: rowsV.length ? y(rowsV.at(-1)) : null,
                verdicts: rowsV.length,
              };
            },
            [pg.runControl, pg.verdicts]
          );
          rows.push({ page: pg.url, width: w, lang: loc, variant: v, tabs, ...m });
          if (loc === 'en')
            await page.screenshot({
              path: path.join(out, `${pg.url.replace(/\//g, '')}-${v}-${w}-en.jpg`),
              type: 'jpeg',
              quality: 45,
              fullPage: true,
            });
          await ctx.close();
        }
      }
  fs.writeFileSync(path.join(out, 'figures.json'), JSON.stringify(rows, null, 2) + '\n');
  console.table(rows);
  await b.close();
})();
