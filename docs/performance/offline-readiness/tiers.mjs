#!/usr/bin/env node
// The size of each precache tier of a staged tree, three ways: raw bytes, gzip
// level 6 of every file (what tools/data-budget.mjs counts against its ceilings)
// and the bytes the compressed static server of this probe sends (gzip level 6
// of the text types only; images, fonts and icons as they are).
//
//   node docs/performance/offline-readiness/tiers.mjs /path/to/stage-tip > tiers.json

import { readFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import vm from 'node:vm';

const root = resolve(process.argv[2]);
const ctx = { self: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(join(root, 'sw-manifest.js'), 'utf8'), ctx);
const self = ctx.self;
const TEXT = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.map',
  '.svg',
  '.txt',
  '.xml',
  '.csv',
  '.ipynb',
]);

const out = {
  version: self.__GRAVITAS_CACHE_VERSION,
  precacheBytesField: self.__GRAVITAS_PRECACHE_BYTES,
  tiers: {},
};
for (const [tier, list] of [
  ['core', self.__GRAVITAS_PRECACHE_CORE],
  ['optional', self.__GRAVITAS_PRECACHE_OPTIONAL],
  ['idle', self.__GRAVITAS_PRECACHE_IDLE],
]) {
  let raw = 0;
  let gzipAll = 0;
  let served = 0;
  const kinds = {};
  for (const u of list) {
    const buf = readFileSync(join(root, u));
    const ext = extname(u).toLowerCase();
    const gz = gzipSync(buf, { level: 6 }).length;
    const s = TEXT.has(ext) && buf.length >= 150 ? gz : buf.length;
    raw += buf.length;
    gzipAll += gz;
    served += s;
    const k = (kinds[ext] ||= { files: 0, raw: 0, gzipAll: 0, served: 0 });
    k.files++;
    k.raw += buf.length;
    k.gzipAll += gz;
    k.served += s;
  }
  out.tiers[tier] = { files: list.length, raw, gzipAll, served, kinds };
}
const first = ['core', 'optional'].map(t => out.tiers[t]);
out.firstVisit = {
  files: first.reduce((n, t) => n + t.files, 0),
  raw: first.reduce((n, t) => n + t.raw, 0),
  gzipAll: first.reduce((n, t) => n + t.gzipAll, 0),
  served: first.reduce((n, t) => n + t.served, 0),
};
out.allTiersRaw = Object.values(out.tiers).reduce((n, t) => n + t.raw, 0);
console.log(JSON.stringify(out, null, 1));
