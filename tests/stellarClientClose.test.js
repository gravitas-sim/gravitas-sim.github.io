import { jest } from '@jest/globals';
// The stellar client's Worker bookkeeping: close(), a Worker error and a send
// that throws all settle what is waiting and release the Worker exactly once.
// A fake Worker stands in; every wait is raced against a short timer so a
// request left pending fails the test instead of hanging it.
import {
  createStellarClient,
  solvePolytrope,
} from '../js/kernels/stellar/index.js';
import { handle } from '../js/kernels/stellar/workerCore.js';

const PENDING = Symbol('still pending');
const settled = p =>
  Promise.race([
    p.then(
      v => ({ ok: v }),
      e => ({ err: e })
    ),
    new Promise(r => setTimeout(() => r(PENDING), 50)),
  ]);

/** A Worker that accepts messages and never answers, unless `reply` is set. */
function silentWorker({ reply = false, throwOnSend = false } = {}) {
  const w = {
    posted: [],
    terminate: jest.fn(),
    postMessage(data) {
      if (throwOnSend) throw new Error('cannot clone');
      w.posted.push(data);
      if (reply)
        queueMicrotask(() => handle(data, m => w.onmessage?.({ data: m })));
    },
  };
  return w;
}
const spawner = (...opts) => {
  const made = [];
  const spawn = () => {
    const w = silentWorker(...opts);
    made.push(w);
    return w;
  };
  return { spawn, made };
};

describe('the stellar client releases its Worker', () => {
  test('close() rejects every pending request with a cancellation and terminates once', async () => {
    const { spawn, made } = spawner();
    const c = createStellarClient({ spawn });
    const a = settled(c.request('table'));
    const b = settled(c.request('polytrope', { n: 3 }));
    c.close();
    const [ra, rb] = await Promise.all([a, b]);
    for (const r of [ra, rb]) {
      expect(r).not.toBe(PENDING);
      expect(r.err.name).toBe('AbortError');
      expect(r.err.message).toBe('canceled');
    }
    expect(made).toHaveLength(1);
    expect(made[0].terminate).toHaveBeenCalledTimes(1);
    expect(made[0].onmessage).toBeNull();
    expect(made[0].onerror).toBeNull();
  });

  test('a second close() does nothing', async () => {
    const { spawn, made } = spawner();
    const c = createStellarClient({ spawn });
    const a = settled(c.request('table'));
    c.close();
    c.close();
    expect((await a).err.name).toBe('AbortError');
    expect(made[0].terminate).toHaveBeenCalledTimes(1);
  });

  test('a Worker error rejects the pending requests, terminates the Worker once, and the client falls back in place', async () => {
    const { spawn, made } = spawner();
    const c = createStellarClient({ spawn });
    const a = settled(c.request('table'));
    const b = settled(c.request('table'));
    made[0].onerror(new Event('error'));
    const [ra, rb] = await Promise.all([a, b]);
    for (const r of [ra, rb]) {
      expect(r).not.toBe(PENDING);
      expect(r.err.message).toBe('the stellar worker failed');
    }
    expect(made[0].terminate).toHaveBeenCalledTimes(1);
    expect(made[0].onmessage).toBeNull();
    expect(made[0].onerror).toBeNull();
    // the intended failure fallback: later requests run in place, no new Worker
    const sol = await c.request('polytrope', { n: 3 });
    expect(sol.xi1).toBe(solvePolytrope(3).xi1);
    expect(made).toHaveLength(1);
    c.close();
    expect(made[0].terminate).toHaveBeenCalledTimes(1);
  });

  test('a send that throws rejects, leaves nothing waiting, and later requests still work', async () => {
    const { spawn, made } = spawner({ throwOnSend: true });
    const c = createStellarClient({ spawn });
    const r = await settled(c.request('table'));
    expect(r).not.toBe(PENDING);
    expect(r.err.message).toBe('cannot clone');
    // nothing left to cancel: close settles no stray entry and terminates once
    c.close();
    expect(made[0].terminate).toHaveBeenCalledTimes(1);
    const next = await settled(c.request('table'));
    expect(next).not.toBe(PENDING);
  });

  test('after a normal close a new request makes a new Worker, and a late callback from the old one is ignored', async () => {
    const { spawn, made } = spawner();
    const c = createStellarClient({ spawn });
    const old = settled(c.request('table'));
    const oldWorker = made[0];
    const oldMessage = oldWorker.onmessage;
    const oldError = oldWorker.onerror;
    c.close();
    expect((await old).err.name).toBe('AbortError');
    const fresh = settled(c.request('polytrope', { n: 3 }));
    expect(made).toHaveLength(2);
    // late reply and late error from the terminated Worker, aimed at the new request's id
    oldMessage?.({
      data: { id: made[1].posted[0].id, type: 'result', result: 'stale' },
    });
    oldError?.(new Event('error'));
    handle(made[1].posted[0], m => made[1].onmessage({ data: m }));
    const r = await fresh;
    expect(r.ok.xi1).toBe(solvePolytrope(3).xi1);
    expect(made[1].terminate).not.toHaveBeenCalled();
    expect(oldWorker.terminate).toHaveBeenCalledTimes(1);
    c.close();
    expect(made[1].terminate).toHaveBeenCalledTimes(1);
  });

  test('normal results through a replying Worker match the in-place result', async () => {
    const { spawn } = spawner({ reply: true });
    const viaWorker = createStellarClient({ spawn });
    const inPlace = createStellarClient({ spawn: () => null });
    for (const n of [1, 1.5, 3]) {
      expect(await viaWorker.request('polytrope', { n })).toEqual(
        await inPlace.request('polytrope', { n })
      );
    }
    viaWorker.close();
  });
});
