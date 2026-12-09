// =============================================================================
// The page's side of the stellar kernel's Worker
// -----------------------------------------------------------------------------
// request(type, payload) resolves with the Worker's answer. Where no Worker
// exists (a test, an old browser) the same handler runs in place, so a caller
// never branches. The Worker is created on the first request and kept: the
// kernel holds no state between requests.
//
// close() releases the Worker and settles what is still waiting: each pending
// request rejects with the usual cancellation, Error('canceled') named
// 'AbortError'. A Worker error rejects the pending requests with 'the stellar
// worker failed', terminates that Worker, and the client then answers in place
// (the intended fallback). Each Worker is terminated exactly once, its handlers
// are detached, and a late callback from a released Worker changes nothing.
// =============================================================================

import { handle } from './workerCore.js';

export function createStellarClient({ spawn } = {}) {
  const make =
    spawn ||
    (() =>
      typeof Worker === 'undefined'
        ? null
        : new Worker(new URL('./worker.js', import.meta.url), {
            type: 'module',
          }));
  const waiting = new Map();
  let worker;
  let next = 1;
  let failed = false;
  const settle = ({ data }) => {
    const w = waiting.get(data.id);
    if (!w) return;
    waiting.delete(data.id);
    if (data.type === 'result') w.resolve(data.result);
    else w.reject(new Error(data.message));
  };
  const rejectAll = error => {
    for (const [k, w] of waiting) {
      waiting.delete(k);
      w.reject(error());
    }
  };
  /** Detach a Worker's handlers and terminate it, once. */
  const release = w => {
    w.onmessage = null;
    w.onerror = null;
    try {
      w.terminate?.();
    } catch {
      // a Worker that cannot be terminated is already gone
    }
  };
  return {
    request(type, payload = {}) {
      const id = next++;
      return new Promise((resolve, reject) => {
        waiting.set(id, { resolve, reject });
        if (worker === undefined && !failed) {
          let own;
          try {
            own = make();
          } catch {
            own = null;
          }
          worker = own;
          if (own) {
            // Only the Worker that is still current may speak for the client.
            own.onmessage = event => {
              if (worker === own) settle(event);
            };
            own.onerror = () => {
              if (worker !== own) return;
              failed = true;
              worker = null;
              release(own);
              rejectAll(() => new Error('the stellar worker failed'));
            };
          }
        }
        if (worker) {
          try {
            worker.postMessage({ id, type, ...payload });
          } catch (error) {
            waiting.delete(id);
            reject(error);
          }
        } else
          handle({ id, type, ...payload }, message =>
            settle({ data: message })
          );
      });
    },
    close() {
      const w = worker;
      worker = undefined;
      if (w) release(w);
      rejectAll(() => {
        const e = new Error('canceled');
        e.name = 'AbortError';
        return e;
      });
    },
  };
}
