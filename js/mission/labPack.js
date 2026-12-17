// =============================================================================
// The mission lab's ephemeris pack, read from the sidecar
// -----------------------------------------------------------------------------
// The planets' pack is one file in two forms, a module for the tools and tests
// (js/data/ephemeris/solarSystem2025.js) and a JSON sidecar the Sky Lab fetches
// (sky/ephemeris.json, byte for byte the module's runtime part and data;
// `npm run ephemeris:check` and tests/missionPackSidecar.test.js hold it). The
// lab's Worker used to import the module, which put a second 107 KB copy in its
// bundle and in the offline install; it now reads the sidecar the Sky Lab
// already has installed. Nothing here changes a value: the Worker decodes the
// same pack with the same code (./ephemeris.js).
//
// Node callers (the tests and tools) give the pack through `usePack` instead,
// from the module (tools/mission-pack.mjs).
// =============================================================================

/** Where the sidecar is, from the site root (the Sky Lab's loader names it too). */
export const PACK_URL = '/sky/ephemeris.json';

let held = null;
let loading = null;

/** Hold a pack: `{pack, data}`, as the sidecar parses. */
export function usePack(file) {
  held = file;
  loading = null;
}

/** The held pack's record and data; it throws before the pack is loaded. */
export function pack() {
  if (!held) throw new Error('the ephemeris pack is not loaded');
  return held;
}

/**
 * Fetch the sidecar once and hold it.
 * @param {typeof fetch} [fetchImpl]
 * @returns {Promise<{pack: object, data: object}>}
 */
export function loadPack(fetchImpl = globalThis.fetch) {
  if (held) return Promise.resolve(held);
  loading ??= fetchImpl(PACK_URL)
    .then(res => {
      if (!res.ok) throw new Error(`${PACK_URL}: HTTP ${res.status}`);
      return res.json();
    })
    .then(file => (held = file))
    .catch(err => {
      loading = null;
      throw err;
    });
  return loading;
}
