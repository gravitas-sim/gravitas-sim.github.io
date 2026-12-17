// =============================================================================
// The mission lab's Worker: where every mission and window is computed
// -----------------------------------------------------------------------------
// It carries the ephemeris pack, so the page does not: the page asks, this
// realm computes, and the client (./api.js) ends it after each request. The
// protocol is ./labCore.js's. The pack is the Sky Lab's sidecar, fetched once
// when the Worker starts (./labPack.js); a message that needs it waits for it,
// in the order it arrived, and a pack that cannot be had is answered as an
// error for that message.
// =============================================================================

import { handle } from './labCore.js';
import { loadPack } from './labPack.js';

const ready = loadPack();
ready.catch(() => {});

self.onmessage = ({ data }) => {
  const post = (message, transfer) => self.postMessage(message, transfer || []);
  if (data?.type === 'hello') return handle(data, post);
  return ready.then(
    () => handle(data, post),
    err =>
      post({
        type: 'error',
        id: data?.id ?? null,
        message: String(err?.message || err).slice(0, 500),
      })
  );
};
