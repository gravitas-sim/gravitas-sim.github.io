// =============================================================================
// The runtime chunk's bare imports, stripped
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
// The import is cut from the file, and the file's source map follows: the
// import is among the imports the first line starts with, ahead of every
// mapped column, so that line's columns move left by its length, and only the
// first column of the mappings is stored
// absolutely (the rest are differences, and every later line starts again at
// zero), so that one number is rewritten. The metafile loses the edge and
// the bytes, so the entry closures built from it, the preload list and the
// size budgets describe what the files are now.
//
// Only esbuild's own helper is recognised, by its exact text; anything else a
// chunk imports for order is left alone.
// =============================================================================

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/** esbuild's `__defProp` and `__export`, minified, as they stand alone in their chunk. */
export const RUNTIME_CHUNK =
  /^var \w+=Object\.defineProperty;var \w+=\(\w+,\w+\)=>\{for\(var \w+ in \w+\)\w+\(\w+,\w+,\{get:\w+\[\w+\],enumerable:!0\}\)\};export\{\w+ as a\};?\s*$/;

const BASE64 =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/** The base64 VLQ at the start of a source map's `mappings`: [value, length]. */
export function readVlq(text) {
  let value = 0;
  let shift = 0;
  for (let i = 0; i < text.length; i++) {
    const digit = BASE64.indexOf(text[i]);
    value += (digit & 31) << shift;
    if (!(digit & 32)) return [value & 1 ? -(value >> 1) : value >> 1, i + 1];
    shift += 5;
  }
  throw new Error('mappings end inside a number');
}

/** A number as a base64 VLQ. */
export function writeVlq(n) {
  let rest = n < 0 ? (-n << 1) | 1 : n << 1;
  let out = '';
  do {
    let digit = rest & 31;
    rest >>>= 5;
    if (rest) digit |= 32;
    out += BASE64[digit];
  } while (rest);
  return out;
}

/**
 * Move a source map's first line left by `width` columns.
 *
 * @param {string} mapText - The map's JSON
 * @param {number} width - How many columns were cut from the line's leading imports
 * @param {number} [before] - How many columns those imports took in all (the
 *   first mapped column must lie at or after them, so that nothing mapped was
 *   cut or moved other than by the whole width)
 * @returns {?string} The new JSON, or null when that does not hold (nothing
 *   is changed then)
 */
export function shiftMap(mapText, width, before = width) {
  const map = JSON.parse(mapText);
  // Nothing is mapped on the first line: nothing there to move.
  if (map.mappings === '' || map.mappings[0] === ';') return mapText;
  const [first, length] = readVlq(map.mappings);
  if (first < before) return null;
  map.mappings = writeVlq(first - width) + map.mappings.slice(length);
  return JSON.stringify(map);
}

/** The imports a chunk starts with, as one string: `import{a}from"./c.js";import"./d.js";` and so on. */
const PREAMBLE = /^(?:import(?:[^;"']|"[^"]*"|'[^']*')*;)*/;

/**
 * Cut each chunk's bare import of the runtime chunk, from the file, its source
 * map and the metafile's record of it. The import is found among the chunk's
 * leading imports, where esbuild puts it: first, or after the imports of the
 * chunks the file shares code with.
 *
 * @param {Record<string, {bytes: number, imports?: Array<{path: string}>}>} outputs -
 *   The metafile's outputs, keyed by the path of each written file
 * @returns {number} How many imports were cut
 */
export function stripRuntimeImports(outputs) {
  const files = Object.keys(outputs).filter(f => f.endsWith('.js'));
  const runtime = new Set(
    files.filter(f => RUNTIME_CHUNK.test(readFileSync(f, 'utf8')))
  );
  let stripped = 0;
  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    const preamble = text.match(PREAMBLE)[0];
    for (const r of runtime) {
      const bare = `import"./${path.basename(r)}";`;
      const at = preamble.indexOf(bare);
      if (at === -1 || (at > 0 && preamble[at - 1] !== ';')) continue;
      let map = null;
      if (existsSync(`${f}.map`)) {
        map = shiftMap(
          readFileSync(`${f}.map`, 'utf8'),
          bare.length,
          preamble.length
        );
        if (map === null) continue;
      }
      writeFileSync(f, text.slice(0, at) + text.slice(at + bare.length));
      if (map !== null) writeFileSync(`${f}.map`, map);
      outputs[f].bytes -= bare.length;
      outputs[f].imports = (outputs[f].imports || []).filter(i => i.path !== r);
      stripped++;
      break;
    }
  }
  return stripped;
}
