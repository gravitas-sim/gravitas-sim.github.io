// =============================================================================
// The galactic data, for the authoring checks
// -----------------------------------------------------------------------------
// The galactic instruments fetch their packs' sidecar files (gaia/*.json) by
// URL when they load, and their readout rows (the ids a lesson's reading is
// taken from) exist only once those have arrived. Node serves the sidecars
// from disk here and waits for them, so the checks see the rows a student
// sees. Node only: no route downloads any of it.
// =============================================================================

import { diskFetch } from './galacticPacks.mjs';

const realFetch = globalThis.fetch;
globalThis.fetch = (url, ...rest) =>
  typeof url === 'string' && url.startsWith('/gaia/')
    ? diskFetch(url)
    : realFetch(url, ...rest);

const W = await import('../../js/galacticWidgets.js');
await W.galacticReady;
