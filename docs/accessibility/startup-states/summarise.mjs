// Prints the tables of docs/accessibility/startup-states-audit.md from the raw
// files in raw/. It reads only those files and changes nothing.
//
//   node docs/accessibility/startup-states/summarise.mjs [matrix|root|pages|load]
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const RAW = join(dirname(fileURLToPath(import.meta.url)), 'raw');
const read = f => JSON.parse(readFileSync(join(RAW, f), 'utf8'));
const med = a => {
  const s = [...a].sort((x, y) => x - y);
  return s.length ? s[s.length >> 1] : null;
};
const want = process.argv[2];

if (!want || want === 'matrix') {
  const { cases } = read('matrix-axe.json');
  const g = {};
  const total = {};
  for (const c of cases) {
    const [t, route] = c.id.split('|');
    total[`${t}|${route}`] = (total[`${t}|${route}`] || 0) + 1;
    for (const f of c.findings) {
      const k = `${t}|${route}|${f.rule}|${f.node}`;
      const x = (g[k] ||= {
        t,
        route,
        ...f,
        cases: 0,
        runs: 0,
        first: 1e9,
        last: 0,
        worst: null,
      });
      x.cases++;
      x.runs += f.runs;
      x.first = Math.min(x.first, f.first);
      x.last = Math.max(x.last, f.last);
      if (f.min && (!x.worst || f.min[2] < x.worst[2])) x.worst = f.min;
    }
  }
  console.log('## matrix: findings by page and build\n');
  console.log(
    '| Build | Page | Rule | Node | Cases with it | Axe runs | First start (ms) | Last end (ms) | Worst contrast |'
  );
  console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const x of Object.values(g).sort((a, b) =>
    (a.t + a.route + a.rule + a.node).localeCompare(
      b.t + b.route + b.rule + b.node
    )
  ))
    console.log(
      `| ${x.t} | ${x.route} | ${x.rule} | \`${x.node}\` | ${x.cases} of ${total[`${x.t}|${x.route}`]} | ${x.runs} | ${x.first} | ${x.last} | ${x.worst ? `${x.worst[2]} (${x.worst[0]} on ${x.worst[1]}, needs ${x.worst[3]})` : ''} |`
    );
  console.log(
    '\nCases with no finding at all:',
    Object.entries(total)
      .filter(([k]) => !Object.values(g).some(x => `${x.t}|${x.route}` === k))
      .map(([k, n]) => `${k} (${n})`)
      .join(', ') || 'none'
  );
}

if (!want || want === 'root') {
  const { cases } = read('frames-root.json');
  const g = {};
  for (const c of cases) {
    const [t, , vp, , , mode] = c.id.split('|');
    const x = (g[`${t}|${mode}`] ||= {
      n: 0,
      hit: 0,
      ms: [],
      open: 0,
      shown: [],
    });
    x.n++;
    const w = c.windows.brand;
    if (w) {
      x.hit++;
      if (w.to === null) x.open++;
      else x.ms.push(w.to - w.from);
    }
    x.shown.push(c.shellVisibleAt);
  }
  console.log('\n## root: the brand link and selects, frame by frame\n');
  console.log(
    '| Build | Startup | Runs | Runs with an unnamed-exposed window | Window, ms (least, median, greatest) | Never closed | Shell first visible (ms) |'
  );
  console.log('| --- | --- | --- | --- | --- | --- | --- |');
  for (const [k, x] of Object.entries(g)) {
    const [t, mode] = k.split('|');
    const s = [...x.ms].sort((a, b) => a - b);
    console.log(
      `| ${t} | ${mode} | ${x.n} | ${x.hit} | ${s.length ? `${s[0]}, ${med(s)}, ${s.at(-1)}` : 'none'} | ${x.open} | ${Math.min(...x.shown)} to ${Math.max(...x.shown)} |`
    );
  }
}

if (!want || want === 'pages') {
  const { cases } = read('frames-pages.json');
  console.log('\n## pages: /studio/, /3d/ and /lab3d/ under load\n');
  console.log(
    '| Build | Page | Load | Language | Page script ready (DOMContentLoaded, ms) | First exposed unnamed (ms) | Named at (ms) | Window (ms) | Tab landed on a watched control inside it |'
  );
  console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const c of cases) {
    const [t, route, , , lang, mode] = c.id.split('|');
    const ws = Object.values(c.windows);
    if (!ws.length) {
      console.log(
        `| ${t} | ${route} | ${mode} | ${lang} | ${c.dcl} | none | | 0 | n/a |`
      );
      continue;
    }
    const w = ws[0];
    const tabs = ws.reduce((n, x) => n + (x.tabLandedInside || 0), 0);
    console.log(
      `| ${t} | ${route} | ${mode} | ${lang} | ${c.dcl} | ${w.from} | ${w.to} | ${w.to - w.from} | ${tabs} |`
    );
  }
}

if (!want || want === 'load') {
  const { cases } = read('frames-root-load.json');
  console.log(
    '\n## root: slowed loads, the Spanish catalogue and the keyboard\n'
  );
  console.log(
    '| Case | DOMContentLoaded (ms) | Final startup state | Shell first visible (ms) | Brand window (ms) | Names at the end |'
  );
  console.log('| --- | --- | --- | --- | --- | --- |');
  for (const c of cases) {
    const w = c.windows.brand;
    console.log(
      `| ${c.id.replace('|root|1280|midnight|', ' ')} | ${c.dcl ?? 'not reached'} | ${c.startup} | ${c.shellVisibleAt} | ${w ? `${w.from} to ${w.to} (${w.to - w.from})` : 'none'} | ${(c.finalNames || []).join(' / ')} |`
    );
  }
}
