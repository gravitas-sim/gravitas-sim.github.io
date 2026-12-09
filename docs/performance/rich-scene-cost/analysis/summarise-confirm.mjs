// Prints the tables of the star-cluster confirmation: node summarise-confirm.mjs [dir]
import { readFileSync, readdirSync } from 'node:fs';
import process from 'node:process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = resolve(process.argv[2] ?? resolve(dirname(fileURLToPath(import.meta.url)), '../confirm'));
const rounds = [...new Set(readdirSync(dir).map(f => f.match(/^r(\d+)-/)?.[1]).filter(Boolean))].sort();
const val = (r, name, key = 'frame') =>
  JSON.parse(readFileSync(`${dir}/r${r}-${name}.json`, 'utf8')).results[0][key];

const sorted = a => [...a].sort((x, y) => x - y);
// Linear-interpolation quantile (the usual "type 7").
const q = (a, p) => {
  const s = sorted(a), h = (s.length - 1) * p, lo = Math.floor(h), hi = Math.ceil(h);
  return s[lo] + (s[hi] - s[lo]) * (h - lo);
};
const med = a => q(a, 0.5);
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const sd = a => Math.sqrt(a.reduce((s, x) => s + (x - mean(a)) ** 2, 0) / (a.length - 1));
// Two-sided 97.5 percent point of Student's t, df 1..30.
const T975 = [0,12.706,4.303,3.182,2.776,2.571,2.447,2.365,2.306,2.262,2.228,2.201,2.179,2.160,2.145,2.131,2.120,2.110,2.101,2.093,2.086,2.080,2.074,2.069,2.064,2.060,2.056,2.052,2.048,2.045,2.042];
const f = (x, n = 2) => x.toFixed(n);
const fmt = a => `${f(med(a))} (${f(Math.min(...a))}-${f(Math.max(...a))})`;

function pair(tip, base, label) {
  const lr = tip.map((t, i) => Math.log(t / base[i]));
  const m = mean(lr), se = sd(lr) / Math.sqrt(lr.length), t = T975[lr.length - 1];
  const slower = lr.filter(x => x > 0).length;
  // Exact two-sided sign test.
  const n = lr.length;
  let p = 0;
  const C = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i; return c; };
  const k = Math.max(slower, n - slower);
  for (let i = k; i <= n; i++) p += C(n, i);
  p = Math.min(1, (2 * p) / 2 ** n);
  // Bootstrap of the geometric mean ratio (deterministic seed).
  let s = 12345; const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const bs = [];
  for (let b = 0; b < 20000; b++) { let a = 0; for (let i = 0; i < n; i++) a += lr[Math.floor(rnd() * n)]; bs.push(a / n); }
  console.log(
    `${label}: n=${n}  geo-mean ratio ${f(Math.exp(m), 3)}  t 95% ${f(Math.exp(m - t * se), 3)}-${f(Math.exp(m + t * se), 3)}  bootstrap 95% ${f(Math.exp(q(bs, 0.025)), 3)}-${f(Math.exp(q(bs, 0.975)), 3)}  ` +
      `slower ${slower} of ${n} (sign p ${p.toFixed(4)})  median of pair ratios ${f(med(tip.map((x, i) => x / base[i])), 3)}`
  );
}

const S = {};
for (const name of ['base', 'tip', 'rich', 'schem']) S[name] = rounds.map(r => val(r, name));
for (const name of ['base', 'tip', 'rich', 'schem'])
  console.log(`${name.padEnd(6)} mean frame ms, median (min-max) ${fmt(S[name])}  Q1 ${f(q(S[name], 0.25))}  Q3 ${f(q(S[name], 0.75))}  p50-frame ${fmt(rounds.map(r => val(r, name, 'framePercentiles')?.p50 ?? NaN))}`);
console.log('median-over-median tip/base', f(med(S.tip) / med(S.base), 3), ' rich/schem', f(med(S.rich) / med(S.schem), 3));
console.log();
pair(S.tip, S.base, 'tip over base       ');
pair(S.rich, S.base, 'tip rich over base  ');
pair(S.rich, S.schem, 'tip rich over schem ');
pair(S.tip, S.rich, 'tip(auto) over tip rich (same style, a noise check)');
// First nine rounds, the minimum the rule asks for; and odd/even order halves.
console.log();
const idx = rounds.map((_, i) => i);
const sub = (a, ids) => ids.map(i => a[i]);
const odd = idx.filter(i => i % 2 === 0), even = idx.filter(i => i % 2 === 1);
pair(sub(S.tip, odd), sub(S.base, odd), 'base-first rounds (odd) ');
pair(sub(S.tip, even), sub(S.base, even), 'tip-first rounds (even)');
console.log();
// The maintainer's rule: ratio >= 1.12 and tip Q1 above base Q3.
const r = Math.exp(mean(S.tip.map((t, i) => Math.log(t / S.base[i]))));
console.log(`rule: paired ratio ${f(r, 3)} >= 1.12 ? ${r >= 1.12}   tip Q1 ${f(q(S.tip, 0.25))} > base Q3 ${f(q(S.base, 0.75))} ? ${q(S.tip, 0.25) > q(S.base, 0.75)}`);
console.log();
console.log('round  order  base   tip   rich  schem');
rounds.forEach((rr, i) => console.log(rr, (i % 2 === 0 ? 'B,T,R,S' : 'T,B,S,R'), ...['base', 'tip', 'rich', 'schem'].map(n => f(S[n][i]).padStart(6))));
console.log();
for (const k of ['script', 'commit', 'composite']) {
  const g = n => rounds.map(r => JSON.parse(readFileSync(`${dir}/r${r}-${n}.json`, 'utf8')).results[0].trace.buckets[k] / JSON.parse(readFileSync(`${dir}/r${r}-${n}.json`, 'utf8')).results[0].trace.windowMs * 1000);
  console.log(`${k} ms/s  base ${fmt(g('base'))}  tip ${fmt(g('tip'))}  rich ${fmt(g('rich'))}  schem ${fmt(g('schem'))}`);
}
for (const k of ['scene', 'star', 'bloom'])
  console.log(`${k} ms/frame  base ${fmt(rounds.map(r => val(r, 'base', k)))}  tip ${fmt(rounds.map(r => val(r, 'tip', k)))}  rich ${fmt(rounds.map(r => val(r, 'rich', k)))}  schem ${fmt(rounds.map(r => val(r, 'schem', k)))}`);
console.log(`heap after MB  base ${fmt(rounds.map(r => val(r, 'base', 'heapAfterMB')))}  tip ${fmt(rounds.map(r => val(r, 'tip', 'heapAfterMB')))}`);
