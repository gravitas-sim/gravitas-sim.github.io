// =============================================================================
// The runtime chunk's bare imports are blanked, and nothing else changes
// -----------------------------------------------------------------------------
// tools/blank-runtime-imports.mjs blanks the `import "./chunk-HASH.js"` that
// esbuild puts at the start of every dynamically imported chunk once its
// runtime helper has a chunk of its own. This builds a small tree the way
// build.js does (splitting on, a namespace object used as a value to make the
// helper needed), blanks it, and holds that: the bare imports are gone and the
// helper's own user still imports it by name; every file keeps its length (so
// source map columns stay put); the metafile no longer lists the edge; the
// blanked program runs and gives what the unblanked one gives; and when the
// helper is not the helper (its text differs) nothing is touched.
//
// esbuild cannot run inside Jest's module realm ("TextEncoder ... instanceof
// Uint8Array is incorrectly false"), so the build runs in a child Node process
// and reports what it found.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const SCRIPT = `
import * as esbuild from 'esbuild';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { blankRuntimeImports } from ${JSON.stringify(path.join(ROOT, 'tools/blank-runtime-imports.mjs'))};

const dir = mkdtempSync(path.join(tmpdir(), 'gravitas-runtime-'));
const src = path.join(dir, 'src');
mkdirSync(src);
const w = (f, t) => writeFileSync(path.join(src, f), t);
w('ns.js', 'export const N = 1;\\nexport const M = 2;\\n');
w('a.js', 'export const A = { x: 1, y: 2 };\\n');
w('b.js', 'export const B = { x: 1, y: 3 };\\n');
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
    bundle: true, minify: true, format: 'esm', splitting: true,
    chunkNames: 'chunk-[hash]', outdir: out, metafile: true, logLevel: 'error',
  });
  return { out, outputs: r.metafile.outputs };
};
const text = f => readFileSync(f, 'utf8');
const files = o => Object.keys(o.outputs).filter(f => f.endsWith('.js'));
const bareFiles = o => files(o).filter(f => /^import"\\.\\/chunk-[A-Z0-9]+\\.js";/.test(text(f)));
const run = async o => {
  const m = await import(pathToFileURL(path.join(o.out, 'app.js')).href);
  return [Object.keys(m.seen[0]), (await m.a()).A, (await m.b()).B];
};

const plain = await build('plain');
const blanked = await build('blanked');
const report = { bareBefore: bareFiles(blanked).length };
const lengths = Object.fromEntries(files(blanked).map(f => [f, text(f).length]));
report.count = blankRuntimeImports(blanked.outputs);
report.bareAfter = bareFiles(blanked).length;
report.lengthsKept = files(blanked).every(f => text(f).length === lengths[f]);
const lazy = files(blanked).filter(f => !f.endsWith('app.js') && !/defineProperty/.test(text(f)));
report.lazyImportsListed = lazy.map(f => blanked.outputs[f].imports.length);
report.entryUsesHelperByName = /import\\{a as \\w+\\}from"\\.\\/chunk-/.test(text(files(blanked).find(f => f.endsWith('app.js'))));
report.sameResult = JSON.stringify(await run(blanked)) === JSON.stringify(await run(plain));

// Not the helper: its text differs, so nothing is recognised and nothing is touched.
const other = await build('other');
const helper = files(other).find(f => /defineProperty/.test(text(f)));
writeFileSync(helper, text(helper).replace('defineProperty', 'defineProperties'));
const snapshot = files(other).map(text);
report.otherCount = blankRuntimeImports(other.outputs);
report.otherUntouched = JSON.stringify(files(other).map(text)) === JSON.stringify(snapshot);
rmSync(dir, { recursive: true, force: true });
console.log(JSON.stringify(report));
`;

describe('blanking the helper chunk imports', () => {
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

  test('every file keeps its length, so source map columns stay where they were', () => {
    expect(report.lengthsKept).toBe(true);
  });

  test('the metafile no longer lists the edge', () => {
    expect(report.lazyImportsListed).toEqual([0, 0]);
  });

  test('the blanked program runs and gives what the unblanked one gives', () => {
    expect(report.sameResult).toBe(true);
  });

  test('a chunk that is not esbuild helper is not recognised', () => {
    expect(report.otherCount).toBe(0);
    expect(report.otherUntouched).toBe(true);
  });
});
