// =============================================================================
// The runtime chunk's bare imports are cut, and nothing else changes
// -----------------------------------------------------------------------------
// tools/strip-runtime-imports.mjs cuts the `import "./chunk-HASH.js"` that
// esbuild puts at the start of every dynamically imported chunk once its
// runtime helper has a chunk of its own. This builds a small tree the way
// build.js does (splitting on, source maps on, a namespace object used as a
// value to make the helper needed, one lazy chunk with a second line), strips
// it, and holds that: the bare imports are gone and the helper's own user still
// imports it by name; each file is shorter by exactly the import; every
// generated column of the first line of each source map moved left by exactly
// that much and nothing else in the map changed; the metafile no longer lists
// the edge and says the new size; the stripped program runs and gives what the
// unstripped one gives; and when the helper is not the helper (its text
// differs) nothing is touched.
//
// esbuild cannot run inside Jest's module realm ("TextEncoder ... instanceof
// Uint8Array is incorrectly false"), so the build runs in a child Node process
// and reports what it found.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { readVlq, writeVlq } from '../tools/strip-runtime-imports.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const SCRIPT = `
import * as esbuild from 'esbuild';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { stripRuntimeImports, readVlq } from ${JSON.stringify(path.join(ROOT, 'tools/strip-runtime-imports.mjs'))};

const dir = mkdtempSync(path.join(tmpdir(), 'gravitas-runtime-'));
const src = path.join(dir, 'src');
mkdirSync(src);
const w = (f, t) => writeFileSync(path.join(src, f), t);
w('ns.js', 'export const N = 1;\\nexport const M = 2;\\n');
w('shared.js', 'export const S = [1, 2, 3].map(n => n * 2);\\n');
w('a.js', "import { S } from './shared.js';\\nexport const A = { x: S[0], y: S[1] };\\n");
// a template literal with a line break keeps a second line in the output
w('b.js', "import { S } from './shared.js';\\nexport const B = { x: S[0], y: \`two\\nlines\` };\\n");
w('entry.js', [
  "import * as ns from './ns.js';",
  'export const seen = [ns];',
  "export const a = () => import('./a.js');",
  "export const b = () => import('./b.js');",
].join('\\n'));
const build = async name => {
  const out = path.join(dir, name);
  const r = await esbuild.build({
    entryPoints: [{ in: path.join(src, 'entry.js'), out: 'app' }],
    bundle: true, minify: true, format: 'esm', splitting: true, sourcemap: 'external',
    chunkNames: 'chunk-[hash]', outdir: out, metafile: true, logLevel: 'error',
  });
  return { out, outputs: r.metafile.outputs };
};
const text = f => readFileSync(f, 'utf8');
const files = o => Object.keys(o.outputs).filter(f => f.endsWith('.js'));
const helperOf = o => path.basename(files(o).find(f => /defineProperty/.test(text(f))));
const bareFiles = o => files(o).filter(f => text(f).slice(0, 300).includes('import"./' + helperOf(o) + '";'));
const run = async o => {
  const m = await import(pathToFileURL(path.join(o.out, 'app.js')).href);
  return [Object.keys(m.seen[0]), (await m.a()).A, (await m.b()).B];
};
// every generated column on every line, absolute
const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const columns = mapText => JSON.parse(mapText).mappings.split(';').map(line => {
  let col = 0;
  return line === '' ? [] : line.split(',').map(seg => {
    col += readVlq(seg)[0];
    return col;
  });
});
const rest = mapText => { const m = JSON.parse(mapText); delete m.mappings; return m; };

const plain = await build('plain');
const cut = await build('cut');
const report = { bareBefore: bareFiles(cut).length };
const before = Object.fromEntries(files(cut).map(f => [f, { length: text(f).length, bytes: cut.outputs[f].bytes, map: text(f + '.map') }]));
report.count = stripRuntimeImports(cut.outputs);
report.bareAfter = bareFiles(cut).length;
const widths = files(cut).map(f => before[f].length - text(f).length);
report.cutWidths = widths.filter(x => x > 0);
report.entryUsesHelperByName = /import\\{a as \\w+\\}from"\\.\\/chunk-/.test(text(files(cut).find(f => f.endsWith('app.js'))));
report.metafileBytes = files(cut).every(f => cut.outputs[f].bytes === before[f].bytes - (before[f].length - text(f).length));
report.mapsShifted = files(cut).every(f => {
  const w = before[f].length - text(f).length;
  const a = columns(before[f].map), b = columns(text(f + '.map'));
  return a.length === b.length && a.every((line, i) => line.every((c, j) => b[i][j] === (i === 0 ? c - w : c)));
});
report.mapsOtherwiseSame = files(cut).every(f => JSON.stringify(rest(before[f].map)) === JSON.stringify(rest(text(f + '.map'))));
report.twoLines = files(cut).some(f => text(f + '.map').includes(';'));
report.helperListedByLazy = files(cut).filter(f => !f.endsWith('app.js')).some(f => (cut.outputs[f].imports || []).some(i => path.basename(i.path) === helperOf(cut)));
report.sameResult = JSON.stringify(await run(cut)) === JSON.stringify(await run(plain));

// Not the helper: its text differs, so nothing is recognised and nothing is touched.
const other = await build('other');
const helper = files(other).find(f => /defineProperty/.test(text(f)));
writeFileSync(helper, text(helper).replace('defineProperty', 'defineProperties'));
const snapshot = JSON.stringify(files(other).map(text));
report.otherCount = stripRuntimeImports(other.outputs);
report.otherUntouched = JSON.stringify(files(other).map(text)) === snapshot;
rmSync(dir, { recursive: true, force: true });
console.log(JSON.stringify(report));
`;

describe('cutting the helper chunk imports', () => {
  const report = JSON.parse(
    execFileSync(process.execPath, ['--input-type=module', '-e', SCRIPT], {
      cwd: ROOT,
      encoding: 'utf8',
      timeout: 60_000,
    })
  );

  test('the bare imports are there before, gone after, and the helper still has its user', () => {
    expect(report.bareBefore).toBe(2);
    expect(report.count).toBe(2);
    expect(report.bareAfter).toBe(0);
    expect(report.entryUsesHelperByName).toBe(true);
  });

  test('each file is shorter by exactly the import, and the metafile says so', () => {
    expect(report.cutWidths).toHaveLength(2);
    expect(new Set(report.cutWidths).size).toBe(1);
    expect(report.cutWidths[0]).toBe('import"./chunk-XXXXXXXX.js";'.length);
    expect(report.metafileBytes).toBe(true);
  });

  test('every column of each map moved left by that much, a map of two lines included, and nothing else changed', () => {
    expect(report.twoLines).toBe(true);
    expect(report.mapsShifted).toBe(true);
    expect(report.mapsOtherwiseSame).toBe(true);
  });

  test('the metafile no longer lists the edge (the shared chunk stays)', () => {
    expect(report.helperListedByLazy).toBe(false);
  });

  test('the stripped program runs and gives what the unstripped one gives', () => {
    expect(report.sameResult).toBe(true);
  });

  test('a chunk that is not esbuild helper is not recognised', () => {
    expect(report.otherCount).toBe(0);
    expect(report.otherUntouched).toBe(true);
  });
});

describe('the number codec of source maps', () => {
  test.each([0, 1, -1, 15, 16, -16, 28, 1000, -1000, 123456])(
    '%i survives a round trip',
    n => {
      const [value, length] = readVlq(writeVlq(n) + 'AAAA');
      expect(value).toBe(n);
      expect(length).toBe(writeVlq(n).length);
    }
  );

  test('28 is 4B, the first column of a chunk that starts after a bare import', () => {
    expect(writeVlq(28)).toBe('4B');
  });
});
