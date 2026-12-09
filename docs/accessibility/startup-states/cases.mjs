// Writes the case lists the record's four passes ran (probe.mjs reads them).
//
//   node docs/accessibility/startup-states/cases.mjs <outdir> [src=4311] [dist=4312]
//
// matrix-axe.json     every page x source and build x viewport x theme x language, axe run back to back
// frames-root.json    the front page, four startup modes, frame sampler
// frames-pages.json   /studio/, /3d/ and /lab3d/ under ordinary and slowed loads, with the keyboard
// frames-root-load.json  the front page under slowed loads, a delayed and a refused Spanish catalogue, and the keyboard
import { mkdirSync, writeFileSync } from 'node:fs';
import process from 'node:process';

const [outDir = '.', ...rest] = process.argv.slice(2);
const port = Object.fromEntries(rest.map(a => a.split('=')));
const TARGETS = [
  ['src', Number(port.src || 4311)],
  ['dist', Number(port.dist || 4312)],
];
const THEMES = ['midnight', 'deep', 'observatory', 'daylight'];
const LANGS = ['en', 'es'];
const VIEWPORTS = [
  [1280, 900],
  [375, 812],
];
const ROUTES = {
  root: '/',
  lab3d: '/lab3d/',
  '3d': '/3d/?system=R3',
  studio: '/studio/',
};
const base = (t, p) => `http://localhost:${p}`;

const matrix = [];
for (const [t, p] of TARGETS)
  for (const [rn, ru] of Object.entries(ROUTES))
    for (const vp of VIEWPORTS)
      for (const th of THEMES)
        for (const lg of LANGS) {
          const end = rn === 'root' ? 5600 : 3600;
          matrix.push({
            id: `${t}|${rn}|${vp[0]}|${th}|${lg}|axe`,
            base: base(t, p),
            route: ru,
            viewport: vp,
            theme: th,
            lang: lg,
            until: end,
            axe: true,
            axeUntil: end,
            cdp: false,
          });
        }

const root = [];
for (const [t, p] of TARGETS)
  for (const vp of VIEWPORTS)
    for (const th of THEMES)
      for (const lg of LANGS)
        for (const mode of ['std', 'reducedOS', 'reducedApp', 'skip']) {
          const c = {
            id: `${t}|root|${vp[0]}|${th}|${lg}|${mode}`,
            base: base(t, p),
            route: '/',
            viewport: vp,
            theme: th,
            lang: lg,
            until: 4400,
            cdp: false,
          };
          if (mode === 'reducedOS') c.reduced = true;
          if (mode === 'reducedApp') c.motion = 'reduce';
          if (mode === 'skip') c.skip = true;
          root.push(c);
        }

const WATCH = {
  studio: {
    new: '#st-new',
    copy: '#st-copy',
    drafts: '#st-drafts',
    checks: '#st-checks-h',
  },
  '3d': { padin: '#l3-pad-in', cam: 'button[data-cam="1,0"]' },
  lab3d: { problem: '#lb-problem', go: '#lb-go' },
};
const MODES = [
  ['ordinary', {}],
  ['slownet', { load: 'slow' }],
  ['cpu4', { cpu: 4 }],
  ['slownet+cpu4', { load: 'slow', cpu: 4 }],
];
const pages = [];
for (const [t, p] of TARGETS)
  for (const rn of ['studio', '3d', 'lab3d'])
    for (const [mn, mo] of MODES)
      for (const lg of LANGS)
        pages.push({
          id: `${t}|${rn}|1280|midnight|${lg}|${mn}`,
          base: base(t, p),
          route: ROUTES[rn],
          viewport: [1280, 900],
          theme: 'midnight',
          lang: lg,
          until: mn.includes('slownet') ? 12000 : 5000,
          cdp: false,
          watch: WATCH[rn],
          keys: true,
          ...mo,
        });

const load = [];
for (const [t, p] of TARGETS) {
  const one = (id, extra) => ({
    id: `${t}|root|1280|midnight|${id}`,
    base: base(t, p),
    route: '/',
    viewport: [1280, 900],
    theme: 'midnight',
    cdp: false,
    ...extra,
  });
  for (const [mn, mo] of [
    ['slownet', { load: 'slow' }],
    ['cpu4', { cpu: 4 }],
  ])
    for (const red of [false, true])
      load.push(
        one(`en|${mn}${red ? '+reducedOS' : ''}`, {
          lang: 'en',
          until: mn === 'slownet' ? 11000 : 5000,
          ...mo,
          ...(red ? { reduced: true } : {}),
        })
      );
  load.push(
    one('es|catalogue-delayed-3s', {
      lang: 'es',
      until: 7500,
      delayCatalogue: 3000,
    }),
    one('es|catalogue-refused', {
      lang: 'es',
      until: 7500,
      delayCatalogue: 300,
      failCatalogue: true,
    })
  );
  load.push(
    one('en|keys-and-tree', {
      lang: 'en',
      until: 4600,
      keys: true,
      snapSel: 'body',
      snapLen: 3000,
      snaps: [1500, 3000, 4300],
    }),
    one('en|keys-and-tree-reducedOS', {
      lang: 'en',
      until: 3000,
      keys: true,
      reduced: true,
      snapSel: 'body',
      snapLen: 3000,
      snaps: [300, 1200],
    })
  );
}

mkdirSync(outDir, { recursive: true });
for (const [name, list] of [
  ['matrix-axe', matrix],
  ['frames-root', root],
  ['frames-pages', pages],
  ['frames-root-load', load],
])
  writeFileSync(`${outDir}/${name}.cases.json`, JSON.stringify(list));
console.log(
  `matrix ${matrix.length}, root ${root.length}, pages ${pages.length}, root-load ${load.length}`
);
