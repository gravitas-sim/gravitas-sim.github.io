#!/usr/bin/env node
// Summarise the raw probe files beside this script into the tables of
// docs/performance/rich-scene-cost.md. It reads only the JSON in the folders
// next to `analysis/`, applies the rules the page states, and prints one
// markdown section per name (pass a name to print one: five-run, paired,
// extension, style, bisect-a, bisect-b, bisect-c). It changes nothing.
//
//   node docs/performance/rich-scene-cost/analysis/summarise.mjs [section]
import { readdirSync, readFileSync } from 'node:fs';
import process from 'node:process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA = join(HERE, '..');
const SMALL = 16.7; // a scene at or above this many ms has the 1.00 limit

const median = a => {
  const s = [...a].sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const geoMean = a =>
  Math.exp(a.reduce((x, y) => x + Math.log(y), 0) / a.length);
const f2 = x => x.toFixed(2);
const f3 = x => x.toFixed(3);
const rng = (lo, hi) => `${f2(lo)}-${f2(hi)}`;

const files = dir =>
  readdirSync(join(DATA, dir)).filter(f => f.endsWith('.json'));
const load = (dir, f) => JSON.parse(readFileSync(join(DATA, dir, f), 'utf8'));

/** Mean frame time and heap per cell and build and run, from the five-run folder. */
function fiveRun() {
  const cells = {};
  for (const f of files('five-run')) {
    const m = f.match(/^(\w+)\.(scen|rec)\.(base|tip)\.r(\d+)\.json$/);
    if (!m) continue;
    for (const x of load('five-run', f).results) {
      const c = (cells[`${m[1]}|${x.key}`] ??= {
        setting: m[1],
        scene: x.key,
        base: {},
        tip: {},
        hb: {},
        ht: {},
      });
      c[m[3]][m[4]] = x.frame;
      c[m[3] === 'base' ? 'hb' : 'ht'][m[4]] = x.heapAfterMB;
    }
  }
  const original = JSON.parse(
    readFileSync(join(HERE, 'original-over.json'), 'utf8')
  );
  return Object.values(cells)
    .map(c => {
      const runs = Object.keys(c.base).filter(r => c.tip[r]);
      const b = runs.map(r => c.base[r]);
      const t = runs.map(r => c.tip[r]);
      const full = c.setting === 'full' || c.setting === 'cpu4';
      const mb = median(b);
      const mt = median(t);
      const limit = full ? (mb >= SMALL ? 1 : 1.1) : 1;
      const over = full ? mt / mb > limit : mt > Math.max(...b);
      const separated = Math.min(...t) > Math.max(...b);
      const pr = runs.map(r => c.tip[r] / c.base[r]);
      const o = original.find(x => x[1] === c.setting && x[2] === c.scene);
      return {
        ...c,
        group: o ? o[0] : '',
        earlier: o ? o[3] : '',
        n: runs.length,
        b,
        t,
        mb,
        mt,
        limit,
        over,
        separated,
        klass: over && separated ? 'REAL' : 'NOISE',
        pairedGm: geoMean(pr),
        slower: pr.filter(x => x > 1).length,
        dHeap: median(runs.map(r => c.ht[r])) - median(runs.map(r => c.hb[r])),
      };
    })
    .sort(
      (a, b) =>
        a.setting.localeCompare(b.setting) || a.scene.localeCompare(b.scene)
    );
}

function sectionFiveRun() {
  const rows = fiveRun();
  const head =
    '| Group | Setting | Scene | Earlier three-run finding | Baseline median (lowest-highest) | Tip median (lowest-highest) | Ratio | Limit | Over the budget | Ranges separated | Verdict | Heap change MB |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |';
  const body = rows.map(
    r =>
      `| ${r.group} | ${r.setting} | ${r.scene} | ${r.earlier} | ${f2(r.mb)} (${rng(Math.min(...r.b), Math.max(...r.b))}) | ${f2(r.mt)} (${rng(Math.min(...r.t), Math.max(...r.t))}) | ${f3(r.mt / r.mb)} | ${r.setting === 'full' || r.setting === 'cpu4' ? `${r.limit.toFixed(2)} of baseline` : 'baseline highest'} | ${r.over ? 'yes' : 'no'} | ${r.separated ? 'yes' : 'no'} | ${r.klass} | ${r.dHeap >= 0 ? '+' : ''}${f2(r.dHeap)} |`
  );
  const real = rows.filter(r => r.klass === 'REAL').length;
  return `${[head, ...body].join('\n')}\n\nREAL: ${real} of ${rows.length}. NOISE: ${rows.length - real} of ${rows.length}.`;
}

function sectionPaired() {
  const rows = fiveRun().sort((a, b) => b.pairedGm - a.pairedGm);
  const head =
    '| Setting | Scene | Paired ratio (geometric mean of tip over baseline, same round) | Rounds the tip was slower |\n| --- | --- | --- | --- |';
  const body = rows.map(
    r =>
      `| ${r.setting} | ${r.scene} | ${f3(r.pairedGm)} | ${r.slower} of ${r.n} |`
  );
  // Seeded bootstrap over cells, so the page's figures repeat.
  let s = 20260101;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ci = vals => {
    const lg = vals.map(Math.log);
    const out = [];
    for (let i = 0; i < 20000; i++) {
      let sum = 0;
      for (let j = 0; j < lg.length; j++)
        sum += lg[Math.floor(rand() * lg.length)];
      out.push(sum / lg.length);
    }
    out.sort((a, b) => a - b);
    return [Math.exp(out[500]), Math.exp(out[19500])];
  };
  const agg = ['all', 'full', 'cpu4', 'low', 'laptop', 'phone'].map(k => {
    const v = rows
      .filter(r => k === 'all' || r.setting === k)
      .map(r => r.pairedGm);
    const [lo, hi] = ci(v);
    return `| ${k} | ${v.length} | ${f3(geoMean(v))} | ${f3(lo)}-${f3(hi)} |`;
  });
  return `${[head, ...body].join('\n')}\n\n| Setting group | Cells | Geometric mean of the cells' paired ratios | 95 percent interval (bootstrap over cells) |\n| --- | --- | --- | --- |\n${agg.join('\n')}`;
}

/** n! over k!(n-k)! as a float, for the exact two-sided sign test. */
function signP(up, n) {
  const C = (m, k) => {
    let r = 1;
    for (let i = 1; i <= k; i++) r = (r * (m - k + i)) / i;
    return r;
  };
  let p = 0;
  for (let i = 0; i <= n; i++)
    if (Math.abs(i - n / 2) >= Math.abs(up - n / 2)) p += C(n, i) / 2 ** n;
  return Math.min(1, p);
}

function sectionExtension() {
  const d = {};
  const add = (dir, re, pick) => {
    for (const f of files(dir)) {
      const m = f.match(re);
      if (!m) continue;
      const x = load(dir, f).results[0];
      pick(m, x);
    }
  };
  add(
    'paired-extension',
    /^(\w+)\.(scen|rec)\.(.+)\.(base|tip)\.r(\d+)\.json$/,
    (m, x) => {
      (d[`${m[1]}|${m[3]}`] ??= { base: {}, tip: {} })[m[4]][m[5]] = x.frame;
    }
  );
  // The first five rounds of the same cells come from the five-run folder.
  for (const f of files('five-run')) {
    const m = f.match(/^(\w+)\.(scen|rec)\.(base|tip)\.r(\d+)\.json$/);
    if (!m) continue;
    for (const x of load('five-run', f).results) {
      const c = d[`${m[1]}|${x.key}`];
      if (c) c[m[3]][m[4]] = x.frame;
    }
  }
  const head =
    '| Setting | Scene | Rounds | Baseline median (lowest-highest) | Tip median (lowest-highest) | Ratio | Paired ratio | Rounds the tip was slower | Sign test, two-sided |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |';
  const body = Object.entries(d)
    .sort()
    .map(([k, v]) => {
      const runs = Object.keys(v.base).filter(r => v.tip[r]);
      const b = runs.map(r => v.base[r]);
      const t = runs.map(r => v.tip[r]);
      const pr = runs.map(r => v.tip[r] / v.base[r]);
      const up = pr.filter(x => x > 1).length;
      const p = signP(up, runs.length);
      return `| ${k.split('|')[0]} | ${k.split('|')[1]} | ${runs.length} | ${f2(median(b))} (${rng(Math.min(...b), Math.max(...b))}) | ${f2(median(t))} (${rng(Math.min(...t), Math.max(...t))}) | ${f3(median(t) / median(b))} | ${f3(geoMean(pr))} | ${up} of ${runs.length} | ${p < 0.001 ? 'p < 0.001' : `p = ${f3(p)}`} |`;
    });
  return [head, ...body].join('\n');
}

function sectionStyle() {
  const d = {};
  for (const f of files('style')) {
    const m = f.match(
      /^(\w+)\.(scen|rec)\.(.+)\.(rich|schematic)\.r(\d+)\.json$/
    );
    if (!m) continue;
    (d[`${m[1]}|${m[3]}`] ??= { rich: {}, schematic: {} })[m[4]][m[5]] = load(
      'style',
      f
    ).results[0].frame;
  }
  const head =
    '| Setting | Scene | Rich median (lowest-highest) | Schematic median (lowest-highest) | Ratio | Paired ratio | Rounds rich was slower |\n| --- | --- | --- | --- | --- | --- | --- |';
  const body = Object.entries(d)
    .sort()
    .map(([k, v]) => {
      const runs = Object.keys(v.rich).filter(r => v.schematic[r]);
      const a = runs.map(r => v.rich[r]);
      const b = runs.map(r => v.schematic[r]);
      const pr = runs.map(r => v.rich[r] / v.schematic[r]);
      return `| ${k.split('|')[0]} | ${k.split('|')[1]} | ${f2(median(a))} (${rng(Math.min(...a), Math.max(...a))}) | ${f2(median(b))} (${rng(Math.min(...b), Math.max(...b))}) | ${f3(median(a) / median(b))} | ${f3(geoMean(pr))} | ${pr.filter(x => x > 1).length} of ${runs.length} |`;
    });
  return [head, ...body].join('\n');
}

function sectionBisect(dir, order) {
  const d = {};
  for (const f of files(dir)) {
    const m = f.match(/^(\w+)\.(\w+)\.r(\d+)\.json$/);
    if (!m) continue;
    ((d[m[1]] ??= {})[m[2]] ??= {})[m[3]] = load(dir, f).results[0].frame;
  }
  const head =
    '| Cell | Build | Rounds | Median ms (lowest-highest) | Paired ratio to the baseline | Rounds slower than the baseline |\n| --- | --- | --- | --- | --- | --- |';
  const rows = [];
  for (const [cell, v] of Object.entries(d)) {
    const rounds = Object.keys(v.base).filter(r => order.every(b => v[b]?.[r]));
    for (const b of order) {
      const x = rounds.map(r => v[b][r]);
      const pr = rounds.map(r => v[b][r] / v.base[r]);
      rows.push(
        `| ${cell} | ${b} | ${rounds.length} | ${f2(median(x))} (${rng(Math.min(...x), Math.max(...x))}) | ${b === 'base' ? '1.000' : f3(geoMean(pr))} | ${b === 'base' ? '-' : `${pr.filter(y => y > 1).length} of ${rounds.length}`} |`
      );
    }
  }
  return [head, ...rows].join('\n');
}

const sections = {
  'five-run': sectionFiveRun,
  paired: sectionPaired,
  extension: sectionExtension,
  style: sectionStyle,
  'bisect-a': () =>
    sectionBisect('bisect-a', [
      'base',
      'm848',
      'm850',
      'm853',
      'm856',
      'm859',
      'm860',
      'tip',
    ]),
  'bisect-b': () =>
    sectionBisect('bisect-b', ['base', 'm853', 'm854', 'm855', 'm856', 'tip']),
  'bisect-c': () => sectionBisect('bisect-c', ['base', 'm855', 'm856']),
};
const want = process.argv[2];
for (const [name, fn] of Object.entries(sections)) {
  if (want && want !== name) continue;
  process.stdout.write(`<!-- ${name} -->\n${fn()}\n\n`);
}
