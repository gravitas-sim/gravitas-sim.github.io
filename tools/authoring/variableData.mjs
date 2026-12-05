// =============================================================================
// The variable-star data, for the authoring checks
// -----------------------------------------------------------------------------
// The fold and Leavitt instruments fetch their light curves and Cepheid table
// by URL when they load, and their readout rows (the ids a lesson's reading is
// taken from) exist only once those have arrived. Node serves the sidecars
// from disk here and waits for them, so the checks see the rows a student
// sees. Node only: no route downloads any of it.
// =============================================================================

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);

const realFetch = globalThis.fetch;
globalThis.fetch = (url, ...rest) =>
  typeof url === 'string' && url.startsWith('/variables/')
    ? Promise.resolve({
        ok: true,
        json: async () =>
          JSON.parse(readFileSync(path.join(root, url.slice(1)), 'utf8')),
      })
    : realFetch(url, ...rest);

const W = await import('../../js/variableWidgets.js');
await W.variablesReady;
