// =============================================================================
// The runtime chunk's bare imports, blanked
// -----------------------------------------------------------------------------
// esbuild's runtime helper (`__export`, which builds a namespace object) goes in
// a chunk of its own once any module needs one, and esbuild then starts every
// chunk that is the target of a dynamic import() with a bare
// `import "./chunk-HASH.js"` of it, to keep side effects in order. The helper
// has none: it defines two functions. The few modules that use it import it by
// name. So the other chunks, hundreds of them, carry 28 bytes each (about 20
// gzipped, because the hash does not compress) for an order that does not
// matter.
//
// The import is blanked with spaces rather than cut: gzip nearly erases a run
// of spaces, and every column of the source maps stays where it was. The
// metafile loses the edge too, so the entry closures built from it (and the
// preload list) describe what the files now import.
//
// Only esbuild's own helper is recognised, by its exact text; anything else a
// chunk imports for order is left alone.
// =============================================================================

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/** esbuild's `__defProp` and `__export`, minified, as they stand alone in their chunk. */
export const RUNTIME_CHUNK =
  /^var \w+=Object\.defineProperty;var \w+=\(\w+,\w+\)=>\{for\(var \w+ in \w+\)\w+\(\w+,\w+,\{get:\w+\[\w+\],enumerable:!0\}\)\};export\{\w+ as a\};?\s*$/;

/**
 * Blank each chunk's bare import of the runtime chunk, in the file and in the
 * metafile's record of its imports.
 *
 * @param {Record<string, {imports?: Array<{path: string}>}>} outputs - The
 *   metafile's outputs, keyed by the path of each written file
 * @returns {number} How many imports were blanked
 */
export function blankRuntimeImports(outputs) {
  const files = Object.keys(outputs).filter(f => f.endsWith('.js'));
  const runtime = new Set(
    files.filter(f => RUNTIME_CHUNK.test(readFileSync(f, 'utf8')))
  );
  let blanked = 0;
  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    let out = text;
    for (const r of runtime) {
      const bare = `import"./${path.basename(r)}";`;
      if (!out.startsWith(bare)) continue;
      out = ' '.repeat(bare.length) + out.slice(bare.length);
      outputs[f].imports = (outputs[f].imports || []).filter(i => i.path !== r);
      blanked++;
    }
    if (out !== text) writeFileSync(f, out);
  }
  return blanked;
}
