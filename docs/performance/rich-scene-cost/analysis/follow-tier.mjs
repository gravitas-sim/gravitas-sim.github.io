#!/usr/bin/env node
// Summarise the raw probe files of ../follow-tier/ into the tables of the
// "After option A" section of docs/performance/rich-scene-cost.md. It reads only
// the JSON beside it, applies the rules that section states, prints markdown,
// and changes nothing.
//
//   node docs/performance/rich-scene-cost/analysis/follow-tier.mjs
//
// File names: <cell>.<scen|rec>.<base|tip>.r<N>.json (one probe call each).
import { readdirSync, readFileSync } from 'node:fs';
import process from 'node:process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'follow-tier');
const SMALL = 16.7; // a baseline at or above this many ms gets the limit 1.00

const median = a => {
  const s = [...a].sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const geoMean = a =>
  Math.exp(a.reduce((x, y) => x + Math.log(y), 0) / a.length);
const f2 = x => x.toFixed(2);
const f3 = x => x.toFixed(3);
const rng = a => `${f2(Math.min(...a))}-${f2(Math.max(...a))}`;

const CELLS = [
  ['laptop|rec', 'laptop record (CPU x6, low, 1366x768)', 'low'],
  ['phone|scen', 'phone scenario (CPU x6, low, 412x915, dpr 2.625)', 'low'],
  ['phone|rec', 'phone record (CPU x6, low, 412x915, dpr 2.625)', 'low'],
  ['cpu4|scen', 'CPU x4 scenario (tier automatic)', 'auto'],
  ['low|scen', 'solar-system, low tier, 1440x900', 'low'],
  ['lowkb|scen', 'kuiper-belt, low tier, 1440x900', 'low'],
  ['full|scen', 'solar-system, full tier, 1440x900', 'full'],
];

const runs = {};
for (const f of readdirSync(DIR).filter(f => f.endsWith('.json'))) {
  const m = f.match(/^(\w+)\.(scen|rec)\.(base|tip)\.r(\d+)\.json$/);
  if (!m) continue;
  const r = JSON.parse(readFileSync(join(DIR, f), 'utf8')).results[0];
  (runs[`${m[1]}|${m[2]}`] ??= { base: {}, tip: {} })[m[3]][m[4]] = {
    frame: r.frame,
    scene: r.scene,
    heap: r.heapAfterMB,
  };
}

const rows = [];
for (const [key, label, tierRule] of CELLS) {
  const c = runs[key];
  if (!c) continue;
  const ids = Object.keys(c.base)
    .filter(r => c.tip[r])
    .sort();
  const pick = (b, k) => ids.map(r => c[b][r][k]);
  const bf = pick('base', 'frame');
  const tf = pick('tip', 'frame');
  const bm = median(bf);
  const tm = median(tf);
  const pairs = ids.map(r => c.tip[r].frame / c.base[r].frame);
  const slower = pairs.filter(x => x > 1).length;
  const bs = pick('base', 'scene');
  const ts = pick('tip', 'scene');
  const limitKind = tierRule === 'low' ? 'low' : bm >= SMALL ? '1.00' : '1.10';
  const inside =
    limitKind === 'low'
      ? tm <= Math.max(...bf)
      : tm <= bm * (limitKind === '1.00' ? 1 : 1.1);
  const separated = Math.min(...tf) > Math.max(...bf);
  rows.push({
    label,
    n: ids.length,
    base: `${f2(bm)} (${rng(bf)})`,
    tip: `${f2(tm)} (${rng(tf)})`,
    ratio: f3(tm / bm),
    paired: `${f3(geoMean(pairs))}, ${slower} of ${ids.length} slower`,
    scene: `${f2(median(bs))} → ${f2(median(ts))}`,
    budget:
      limitKind === 'low'
        ? `tip median not above the baseline highest (${f2(Math.max(...bf))})`
        : `${limitKind} of the baseline median`,
    separated: separated ? 'yes, tip slower' : 'no',
    verdict: inside ? 'inside' : 'OVER',
    heap: `${median(pick('tip', 'heap')) - median(pick('base', 'heap')) >= 0 ? '+' : ''}${f2(
      median(pick('tip', 'heap')) - median(pick('base', 'heap'))
    )}`,
  });
}

console.log(
  '| Cell | Runs | Baseline median ms (lowest-highest) | Tip median ms (lowest-highest) | Ratio of medians | Paired per-round ratio | Scene drawing ms, median | Budget | Ranges separated | Verdict | Heap change MB |'
);
console.log(
  '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |'
);
for (const r of rows)
  console.log(
    `| ${r.label} | ${r.n} | ${r.base} | ${r.tip} | ${r.ratio} | ${r.paired} | ${r.scene} | ${r.budget} | ${r.separated} | ${r.verdict} | ${r.heap} |`
  );

// --- The second set: baseline, the build before this change (v4) and the tip,
// interleaved, in ../follow-tier-v4/, and the two sets pooled for the cells
// that both measured. -------------------------------------------------------
{
  const V4 = join(DIR, '..', 'follow-tier-v4');
  const sets = {};
  for (const f of readdirSync(V4).filter(
    f => f.endsWith('.json') && f !== 'family-bench.jsonl'
  )) {
    const m = f.match(/^(\w+)\.(scen|rec)\.(base|v4|tip)\.r(\d+)\.json$/);
    if (!m) continue;
    const r = JSON.parse(readFileSync(join(V4, f), 'utf8')).results[0];
    ((sets[`${m[1]}|${m[2]}`] ??= {})[m[3]] ??= {})[m[4]] = {
      frame: r.frame,
      scene: r.scene,
    };
  }
  const geo = (c, a, b, k = 'frame') => {
    const ids = Object.keys(c[a]).filter(r => c[b]?.[r]);
    const p = ids.map(r => c[a][r][k] / c[b][r][k]);
    return {
      g: geoMean(p),
      slower: p.filter(x => x > 1).length,
      n: ids.length,
    };
  };
  console.log('\nSecond set (three builds interleaved, rotating order):\n');
  console.log(
    '| Cell | Build | Frame median ms (lowest-highest) | Scene drawing median ms | Ratio of medians to baseline | Paired ratio to baseline | Paired ratio to v4 |'
  );
  console.log('| --- | --- | --- | --- | --- | --- | --- |');
  for (const [key, label] of CELLS) {
    const c = sets[key];
    if (!c) continue;
    for (const b of ['base', 'v4', 'tip']) {
      if (!c[b]) continue;
      const fr = Object.values(c[b]).map(x => x.frame);
      const sc = Object.values(c[b]).map(x => x.scene);
      const ref = c.base
        ? median(Object.values(c.base).map(x => x.frame))
        : null;
      const pb = c.base && b !== 'base' ? geo(c, b, 'base') : null;
      const pv = c.v4 && b === 'tip' ? geo(c, 'tip', 'v4') : null;
      console.log(
        `| ${label} | ${b === 'base' ? 'baseline a32511b52' : b === 'v4' ? 'v4 25f35998 (marks at every tier)' : 'tip'} | ${f2(median(fr))} (${rng(fr)}) | ${f2(median(sc))} | ${ref && b !== 'base' ? f3(median(fr) / ref) : '-'} | ${pb ? `${f3(pb.g)}, ${pb.slower} of ${pb.n} slower` : '-'} | ${pv ? `${f3(pv.g)}, ${pv.slower} of ${pv.n} slower` : '-'} |`
      );
    }
  }
  // pooled tip against baseline over both sets, where both measured the cell
  console.log(
    '\nPooled over both sets (tip against baseline, paired by round):\n'
  );
  for (const key of ['laptop|rec', 'lowkb|scen']) {
    const p = [];
    for (const [name, c] of [
      [0, runs[key]],
      [1, sets[key]],
    ]) {
      if (!c) continue;
      for (const r of Object.keys(c.base))
        if (c.tip[r]) p.push(c.tip[r].frame / c.base[r].frame);
    }
    const label = CELLS.find(x => x[0] === key)[1];
    console.log(
      `- ${label}: ${f3(geoMean(p))} over ${p.length} rounds, tip slower in ${p.filter(x => x > 1).length} of ${p.length}`
    );
  }
}
