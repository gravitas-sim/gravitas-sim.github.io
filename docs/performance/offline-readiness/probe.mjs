#!/usr/bin/env node
// =============================================================================
// Offline-readiness probe
// -----------------------------------------------------------------------------
// Development only. Measures how a staged build installs, upgrades and reopens
// offline (docs/performance/offline-readiness.md holds the question, the
// definitions and the pass lines, which were committed before this ran).
//
//   node docs/performance/offline-readiness/probe.mjs \
//     --tip /path/to/stage-tip --prior /path/to/stage-prior \
//     --scenario s1 --profile low-end-laptop --runs 5 --out raw
//
// Scenarios: s0 (worker blocked), s1 (fresh install, then the idle tier, then
// a warm offline reopen), s2 (fresh install, network cut at `ready`, reopen),
// s3 (upgrade from the prior worker), s4 (core 503, fresh), s5 (optional 503,
// fresh), s6 (core 503 during an upgrade).
//
// What it adds to the repository's tools, and why: tools/static-server.mjs
// serves the staged tree (gzip and the host's cache headers, as the route
// harness does) and tools/route-harness.mjs supplies the committed device
// profiles, the context, the CPU throttle and the "usable" definition. A
// browser throttle on the page does not shape the service worker's own fetches
// (the worker is another target), so the link is modelled here, in front of the
// static server, for the page and the worker alike: one shared downlink of R
// bit/s in 16 KB slices, one RTT before the first byte of each response. No
// loss, no slow start, no radio, HTTP/1.1. The layer also logs every request
// and can answer one chosen request once with a 503.
//
// Nothing here changes the application, the worker or the manifest.
// =============================================================================

/* global window, document, navigator, performance, MessageChannel, setInterval, setTimeout, caches */
import { createServer, request as httpRequest, Agent } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '../../..');
const { serveStatic } = await import(join(REPO, 'tools/static-server.mjs'));
const { PROFILES, contextFor, throttle, withQuality, median } = await import(
  join(REPO, 'tools/route-harness.mjs')
);
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROUTE = '/#investigation=keplers-laws';
const NEXT = '#investigationNext';
const DEBUG = process.env.PROBE_DEBUG === '1';
const dbg = (...a) => DEBUG && console.log('  ·', ...a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const now = () => performance.now();

/** The profiles of the page: the committed ones, plus healthy and classroom-80. */
const MY_PROFILES = {
  healthy: {
    ...PROFILES['throttled-desktop'],
    cpu: 1,
    network: null,
    link: null,
    quality: 'auto',
    capS: 180,
  },
  'low-end-laptop': {
    ...PROFILES['low-end-laptop'],
    link: { downKbps: 10000, rttMs: 40 },
    network: null,
    capS: 180,
  },
  'mid-range-phone': {
    ...PROFILES['mid-range-phone'],
    link: { downKbps: 1600, rttMs: 150 },
    network: null,
    capS: 300,
  },
  'classroom-80': {
    ...PROFILES['low-end-laptop'],
    link: { downKbps: 10000, rttMs: 80 },
    network: null,
    capS: 180,
  },
};

// --- the manifest of a staged tree -------------------------------------------

function loadManifest(stage) {
  const ctx = { self: {} };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(join(stage, 'sw-manifest.js'), 'utf8'), ctx);
  const s = ctx.self;
  const strip = u => u.replace(/^\./, '');
  const tier = new Map();
  for (const u of s.__GRAVITAS_PRECACHE_CORE) tier.set(strip(u), 'core');
  for (const u of s.__GRAVITAS_PRECACHE_OPTIONAL)
    tier.set(strip(u), 'optional');
  for (const u of s.__GRAVITAS_PRECACHE_IDLE) tier.set(strip(u), 'idle');
  return {
    version: s.__GRAVITAS_CACHE_VERSION,
    core: s.__GRAVITAS_PRECACHE_CORE.map(strip),
    optional: s.__GRAVITAS_PRECACHE_OPTIONAL.map(strip),
    idle: s.__GRAVITAS_PRECACHE_IDLE.map(strip),
    tier,
  };
}

// --- the shaping layer --------------------------------------------------------

/**
 * A server in front of one or two static servers: shapes the link, logs every
 * request and answers chosen requests once with a 503.
 */
async function startLink({ tipRoot, priorRoot }) {
  const backends = {
    tip: await serveStatic({ root: tipRoot, gzip: true, cacheHeaders: true }),
    prior: await serveStatic({
      root: priorRoot,
      gzip: true,
      cacheHeaders: true,
    }),
  };
  const manifests = {
    tip: loadManifest(tipRoot),
    prior: loadManifest(priorRoot),
  };
  const agent = new Agent({ keepAlive: true, maxSockets: 64 });
  const state = {
    backend: 'tip',
    link: null, // {downKbps, rttMs} or null
    linkFree: 0,
    log: [],
    faults: [], // {path, needPragma, status, remaining, fired}
    t0: now(),
  };

  const server = createServer(async (req, res) => {
    const tStart = now();
    const url = new URL(req.url, 'http://x');
    const path = decodeURIComponent(url.pathname);
    const man = manifests[state.backend];
    const entry = {
      t: tStart,
      path,
      tier:
        path === '/sw.js' || path === '/sw-manifest.js'
          ? 'script'
          : man.tier.get(path) || 'other',
      pragma: /no-cache/.test(req.headers.pragma || ''),
      conditional: Boolean(req.headers['if-none-match']),
      backend: state.backend,
      status: 0,
      bytes: 0,
      headerBytes: 0,
      tFirstByte: null,
      tEnd: null,
      fault: false,
    };
    state.log.push(entry);
    const link = state.link;
    try {
      if (link) await sleep(link.rttMs);

      const fault = state.faults.find(
        f =>
          f.remaining > 0 && f.path === path && (!f.needPragma || entry.pragma)
      );
      if (fault) {
        fault.remaining--;
        fault.fired++;
        entry.fault = true;
        const body = Buffer.from('injected transient failure');
        entry.status = fault.status;
        entry.tFirstByte = now();
        res.writeHead(fault.status, {
          'Content-Type': 'text/plain',
          'Content-Length': body.length,
          'Cache-Control': 'no-store',
        });
        res.end(body);
        entry.bytes = body.length;
        entry.tEnd = now();
        return;
      }

      const backend = backends[state.backend];
      const headers = { ...req.headers };
      delete headers.host;
      const upstream = await new Promise((ok, fail) => {
        const r = httpRequest(
          {
            host: '127.0.0.1',
            port: backend.port,
            path: req.url,
            method: req.method,
            headers,
            agent,
          },
          ok
        );
        r.on('error', fail);
        r.end();
      });
      const chunks = [];
      for await (const c of upstream) chunks.push(c);
      const body = Buffer.concat(chunks);
      entry.status = upstream.statusCode;
      const head = { ...upstream.headers };
      entry.headerBytes =
        `HTTP/1.1 ${upstream.statusCode} X\r\n`.length +
        Object.entries(head).reduce(
          (n, [k, v]) => n + k.length + String(v).length + 4,
          0
        );
      entry.tFirstByte = now();
      res.writeHead(upstream.statusCode, head);
      if (!link || body.length === 0) {
        res.end(body);
      } else {
        const SLICE = 16 * 1024;
        for (let i = 0; i < body.length; i += SLICE) {
          const slice = body.subarray(i, i + SLICE);
          const t = now();
          const start = Math.max(t, state.linkFree);
          state.linkFree = start + (slice.length * 8) / link.downKbps; // ms
          if (start > t) await sleep(start - t);
          if (!res.write(slice)) await new Promise(r => res.once('drain', r));
        }
        res.end();
      }
      entry.bytes = body.length;
      entry.tEnd = now();
    } catch (e) {
      entry.status = entry.status || -1;
      entry.error = String(e.message).slice(0, 80);
      entry.tEnd = now();
      try {
        res.destroy();
      } catch {
        /* closed */
      }
    }
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const api = {
    url: `http://127.0.0.1:${server.address().port}`,
    state,
    manifests,
    setBackend: b => {
      state.backend = b;
    },
    setLink: l => {
      state.link = l;
      state.linkFree = 0;
    },
    fault: f => {
      state.faults.push({ remaining: 1, fired: 0, status: 503, ...f });
      return state.faults[state.faults.length - 1];
    },
    clearFaults: () => {
      state.faults = [];
    },
    mark: () => state.log.length,
    since: i => state.log.slice(i),
    async close() {
      server.closeAllConnections?.();
      await new Promise(ok => server.close(ok));
      for (const b of Object.values(backends)) {
        b.closeAllConnections?.();
        await new Promise(ok => b.close(ok));
      }
      agent.destroy();
    },
  };
  return api;
}

/** Wire figures of a slice of the log, per tier, for one origin time. */
function wire(slice, t0, { manifestOf } = {}) {
  void manifestOf;
  const out = {};
  const tiers = ['script', 'core', 'optional', 'idle', 'other'];
  for (const tier of tiers) {
    for (const src of ['install', 'page']) {
      const rows = slice.filter(
        e => e.tier === tier && (src === 'install' ? e.pragma : !e.pragma)
      );
      if (!rows.length) continue;
      const starts = rows.map(e => e.t);
      const ends = rows.map(e => e.tEnd ?? e.t);
      const first = Math.min(...starts);
      const last = Math.max(...ends);
      const buckets = new Map();
      for (const s of starts) {
        const b = Math.floor((s - first) / 1000);
        buckets.set(b, (buckets.get(b) || 0) + 1);
      }
      // peak concurrency: sweep of [start, end]
      const edges = [];
      for (const e of rows) {
        edges.push([e.t, 1], [e.tEnd ?? e.t, -1]);
      }
      edges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      let cur = 0;
      let peakConc = 0;
      for (const [, d] of edges) {
        cur += d;
        peakConc = Math.max(peakConc, cur);
      }
      const span = Math.max(last - first, 1) / 1000;
      out[`${tier}.${src}`] = {
        requests: rows.length,
        bodyBytes: rows.reduce((n, e) => n + e.bytes, 0),
        headerBytes: rows.reduce((n, e) => n + e.headerBytes, 0),
        non200: rows.filter(e => e.status !== 200).length,
        status304: rows.filter(e => e.status === 304).length,
        firstS: +((first - t0) / 1000).toFixed(2),
        lastS: +((last - t0) / 1000).toFixed(2),
        meanReqPerS: +(rows.length / span).toFixed(1),
        peakReqPerS: Math.max(...buckets.values()),
        peakConcurrent: peakConc,
      };
    }
  }
  return out;
}

// --- the page-side hook -------------------------------------------------------

function HOOK() {
  const T = (window.__tl = {
    states: [],
    ready: null,
    idleComplete: null,
    controllerchange: [],
    status: null,
    polls: 0,
  });
  const sw = navigator.serviceWorker;
  if (!sw) return;
  const orig = sw.register.bind(sw);
  const watch = (w, tag) => {
    if (!w || w.__watched) return;
    w.__watched = true;
    const rec = s =>
      T.states.push({ t: performance.now(), state: s, tag, url: w.scriptURL });
    rec('seen:' + w.state);
    w.addEventListener('statechange', () => rec(w.state));
  };
  sw.register = async function (...args) {
    if (window.__uvc)
      args[1] = { ...(args[1] || {}), updateViaCache: window.__uvc };
    const reg = await orig(...args);
    if (reg) {
      watch(reg.installing, 'installing');
      watch(reg.waiting, 'waiting');
      watch(reg.active, 'active');
      reg.addEventListener('updatefound', () => {
        T.states.push({ t: performance.now(), state: 'updatefound' });
        watch(reg.installing, 'update');
      });
    }
    return reg;
  };
  sw.addEventListener('controllerchange', () =>
    T.controllerchange.push(performance.now())
  );
  // The worker's own account of what it holds, asked of the controller every
  // 100 ms; `ready` is the first reply that says the core is complete.
  const ask = () =>
    new Promise(resolve => {
      const c = sw.controller;
      if (!c) return resolve(null);
      const ch = new MessageChannel();
      const timer = setTimeout(() => resolve(null), 2000);
      ch.port1.onmessage = e => {
        clearTimeout(timer);
        resolve(e.data);
      };
      try {
        c.postMessage({ type: 'status' }, [ch.port2]);
      } catch {
        clearTimeout(timer);
        resolve(null);
      }
    });
  setInterval(async () => {
    T.polls++;
    const s = await ask();
    if (!s) return;
    T.status = s;
    if (T.ready === null && s.coreComplete) T.ready = performance.now();
    if (T.idleComplete === null && s.idleCached >= s.idleCount)
      T.idleComplete = performance.now();
  }, 100);
}

// --- one run's helpers --------------------------------------------------------

async function newContext(browser, profile, baseURL, opts = {}) {
  const ctx = await contextFor(browser, profile, baseURL, {
    serviceWorkers: opts.block ? 'block' : 'allow',
  });
  if (process.env.UVC) {
    await ctx.addInitScript(v => {
      window.__uvc = v;
    }, process.env.UVC);
  }
  await ctx.addInitScript(HOOK);
  return ctx;
}

async function openPage(ctx, profile) {
  const page = await ctx.newPage();
  await throttle(page, profile); // CPU only: the profiles here carry no network
  return page;
}

/** Navigate to the route and read `usable` as the route harness does. */
async function visit(page, base, profile, capMs) {
  const t = now();
  await page.goto(base + withQuality(ROUTE, profile), {
    waitUntil: 'domcontentloaded',
    timeout: capMs,
  });
  const h = await page.waitForFunction(
    sel => {
      const e = document.querySelector(sel);
      return e &&
        e.getClientRects().length > 0 &&
        getComputedStyle(e).visibility !== 'hidden'
        ? performance.now()
        : false;
    },
    NEXT,
    { polling: 'raf', timeout: capMs }
  );
  return { usable: await h.jsonValue(), tNav: t };
}

/** Whether the page saw a second worker come into being (an update found). */
const updateSeen = tl =>
  tl.states.some(
    s =>
      s.state === 'updatefound' ||
      s.state === 'seen:installing' ||
      s.state === 'seen:waiting' ||
      s.state === 'installing' ||
      s.state === 'installed'
  );

const timeline = page =>
  page.evaluate(() => JSON.parse(JSON.stringify(window.__tl)));

async function waitFor(page, pred, arg, capMs) {
  const t = now();
  while (now() - t < capMs) {
    const v = await page.evaluate(pred, arg).catch(() => null);
    if (v) return v;
    await sleep(60);
  }
  return null;
}

/** What the page can see of Cache Storage: name -> entries and core held. */
async function cacheView(page, coreList) {
  return page.evaluate(async core => {
    const out = {};
    for (const name of await caches.keys()) {
      const c = await caches.open(name);
      const keys = await c.keys();
      const paths = new Set(keys.map(k => new URL(k.url).pathname));
      out[name] = {
        entries: keys.length,
        coreHeld: core.filter(p => paths.has(p)).length,
      };
    }
    return out;
  }, coreList);
}

const revision = page =>
  page.evaluate(
    () => document.querySelector('meta[name="gravitas-revision"]')?.content
  );

const statusOf = page =>
  page.evaluate(
    () =>
      new Promise(resolve => {
        const c = navigator.serviceWorker.controller;
        if (!c) return resolve(null);
        const ch = new MessageChannel();
        ch.port1.onmessage = e => resolve(e.data);
        c.postMessage({ type: 'status' }, [ch.port2]);
        setTimeout(() => resolve(null), 3000);
      })
  );

/** Cut the network, open the route in a fresh page, report usable and what reached the server. */
async function offlineReopen(
  ctx,
  link,
  base,
  profile,
  { noHttpCache = false } = {}
) {
  await ctx.setOffline(true);
  const mark = link.mark();
  const p = await openPage(ctx, profile);
  let usable = null;
  let error = null;
  try {
    if (noHttpCache) {
      const cdp = await p.context().newCDPSession(p);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    }
    ({ usable } = await visit(p, base, profile, 60_000));
  } catch (e) {
    error = String(e.message).split('\n')[0].slice(0, 120);
  }
  const allRows = link.since(mark);
  const reachedRows = allRows.filter(e => e.tier !== 'script');
  const reached = reachedRows.length;
  const reachedScripts = allRows.length - reachedRows.length;
  const reachedInstall = reachedRows.filter(e => e.pragma).length;
  const rev = await revision(p).catch(() => null);
  await p.close();
  await ctx.setOffline(false);
  return {
    opened: usable !== null,
    usable,
    reachedServer: reached,
    reachedScripts,
    reachedInstall,
    reachedPage: reached - reachedInstall,
    reachedPaths: allRows
      .slice(0, 5)
      .map(e => `${e.path} ${e.status}${e.pragma ? ' install' : ''}`),
    revision: rev,
    error,
  };
}

function summariseTimes(tl, usable) {
  const at = s => tl.states.find(x => x.state === s)?.t ?? null;
  return {
    usable,
    installed: at('installed'),
    activated: at('activated'),
    ready: tl.ready,
    idleComplete: tl.idleComplete,
    redundant: at('redundant'),
    updatefound: at('updatefound'),
  };
}

// --- scenarios ----------------------------------------------------------------

async function runS0(env) {
  const { browser, link, profile } = env;
  link.setBackend('tip');
  link.setLink(profile.link);
  const ctx = await newContext(browser, profile, link.url, { block: true });
  const page = await openPage(ctx, profile);
  const mark = link.mark();
  const t0 = now();
  const { usable } = await visit(page, link.url, profile, profile.capS * 1000);
  await sleep(1500);
  const w = wire(link.since(mark), t0);
  await ctx.close();
  return { usable, wire: w };
}

/** Fresh install: first visit with the worker installing, then the idle tier. */
async function runS1(env) {
  const { browser, link, profile } = env;
  link.setBackend('tip');
  link.setLink(profile.link);
  const ctx = await newContext(browser, profile, link.url);
  const page = await openPage(ctx, profile);
  const mark = link.mark();
  const t0 = now();
  const run = { checks: {} };
  const { usable } = await visit(page, link.url, profile, profile.capS * 1000);
  const readyHandle = await waitFor(
    page,
    () => window.__tl.ready,
    null,
    profile.capS * 1000
  );
  const idleHandle = await waitFor(
    page,
    () => window.__tl.idleComplete,
    null,
    profile.capS * 1000
  );
  const tl = await timeline(page);
  run.times = summariseTimes(tl, usable);
  run.times.readyWaited = readyHandle !== null;
  run.times.idleWaited = idleHandle !== null;
  await sleep(500);
  const slice = link.since(mark);
  run.wire = wire(slice, t0);
  const man = link.manifests.tip;
  const instReq = slice.filter(
    e => e.pragma && (e.tier === 'core' || e.tier === 'optional')
  );
  run.install = {
    coreRequests: instReq.filter(e => e.tier === 'core').length,
    optionalRequests: instReq.filter(e => e.tier === 'optional').length,
    uniquePaths: new Set(instReq.map(e => e.path)).size,
    outsideManifest: slice.filter(e => e.pragma && e.tier === 'other').length,
    non200: instReq.filter(e => e.status !== 200).length,
    compressedBodyBytes: instReq.reduce((n, e) => n + e.bytes, 0),
    compressedHeaderBytes: instReq.reduce((n, e) => n + e.headerBytes, 0),
  };
  const st = await statusOf(page);
  run.status = st && {
    version: st.version,
    cachedCount: st.cachedCount,
    coreComplete: st.coreComplete,
    idleCached: st.idleCached,
    idleCount: st.idleCount,
  };
  run.cache = await cacheView(page, man.core);
  // series per second, for the shape of the install
  const sec = new Map();
  for (const e of slice) {
    const b = Math.floor((e.t - t0) / 1000);
    const k = sec.get(b) || {
      s: b,
      page: 0,
      core: 0,
      optional: 0,
      idle: 0,
      bytes: 0,
    };
    if (!e.pragma) k.page++;
    else if (k[e.tier] !== undefined) k[e.tier]++;
    k.bytes += e.bytes;
    sec.set(b, k);
  }
  run.perSecond = [...sec.values()].sort((a, b) => a.s - b.s);

  // warm revisit online with the same version installed
  await page.close();
  const m2 = link.mark();
  const p2 = await openPage(ctx, profile);
  const tW = now();
  const warm = await visit(p2, link.url, profile, profile.capS * 1000);
  await sleep(1500);
  const ws = link.since(m2);
  run.warmRevisit = {
    usable: warm.usable,
    requests: ws.length,
    byPath: Object.fromEntries(
      Object.entries(
        ws.reduce((o, e) => ((o[e.path] = (o[e.path] || 0) + 1), o), {})
      ).slice(0, 12)
    ),
    bodyBytes: ws.reduce((n, e) => n + e.bytes, 0),
    non200: ws.filter(e => e.status !== 200).length,
    spanS: +((now() - tW) / 1000).toFixed(1),
  };
  await p2.close();

  // C2.2: warm offline reopen, HTTP cache off, after the idle tier
  run.warmOffline = await offlineReopen(ctx, link, link.url, profile, {
    noHttpCache: true,
  });
  await ctx.close();
  return run;
}

/** Fresh install, network cut at `ready`, then the route reopened. */
async function runS2(env) {
  const { browser, link, profile } = env;
  link.setBackend('tip');
  link.setLink(profile.link);
  const ctx = await newContext(browser, profile, link.url);
  const page = await openPage(ctx, profile);
  const { usable } = await visit(page, link.url, profile, profile.capS * 1000);
  // as soon as ready holds
  const t = now();
  let ready = null;
  let tSeen = null;
  while (now() - t < profile.capS * 1000 && ready === null) {
    ready = await page.evaluate(() => window.__tl.ready).catch(() => null);
    if (ready === null) await sleep(25);
    else tSeen = now();
  }
  const tCut = now();
  const off = await offlineReopen(ctx, link, link.url, profile, {
    noHttpCache: true,
  });
  const tl = await timeline(page);
  await ctx.close();
  return {
    times: summariseTimes(tl, usable),
    cutAfterReadyMs: ready === null ? null : +(tCut - tSeen).toFixed(0),
    readyWaitedMs: ready === null ? null : +(tSeen - t).toFixed(0),
    readyReached: ready !== null,
    offline: off,
  };
}

async function setupPrior(env, ctxProfile) {
  const { browser, link } = env;
  dbg('setup prior');
  link.setBackend('prior');
  link.setLink(null); // setup is not part of the measurement
  const ctx = await newContext(browser, ctxProfile, link.url);
  const page = await openPage(ctx, ctxProfile);
  await visit(page, link.url, ctxProfile, 180_000);
  dbg('prior visited');
  await waitFor(page, () => window.__tl.idleComplete, null, 180_000);
  dbg('prior idle complete');
  const st = await statusOf(page);
  return {
    ctx,
    page,
    priorVersion: st?.version,
    priorRevision: await revision(page),
  };
}

/**
 * Ask the browser for an update check the way a returning visit gets one: a
 * reload of the open lesson. The host's cache headers (the repository's
 * `--cache-headers` mode, which reproduces what GitHub Pages sends) make
 * sw-manifest.js, an imported script, fresh in the browser's HTTP cache for ten
 * minutes, and the browser reads imports from that cache, so on a build whose
 * only change is the manifest's content the check can find nothing new. That
 * first attempt is recorded. The second attempt empties the HTTP cache (the
 * ten minutes having passed) and asks the registration to update.
 */
async function triggerUpdate(
  page,
  { tryFresh = true, waitFreshMs = 8000 } = {}
) {
  const out = { foundWithManifestFresh: null, how: null };
  out.base = await page.evaluate(() => window.__tl.states.length);
  if (tryFresh) {
    await page.reload({ waitUntil: 'domcontentloaded' });
    out.base = 0; // a new page: a new timeline
    await waitFor(page, settledAfter, 0, waitFreshMs);
    out.foundWithManifestFresh = updateSeen(await timeline(page));
    out.how = 'reload';
    if (out.foundWithManifestFresh) return out;
  }
  if (!process.env.UVC) {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.clearBrowserCache');
    out.clearedHttpCache = true;
  }
  out.tCall = await page.evaluate(async () => {
    const t = performance.now();
    (await navigator.serviceWorker.getRegistration()).update();
    return t;
  });
  out.how = out.how
    ? out.how + ' then registration.update()'
    : 'registration.update()';
  return out;
}

/** In-page: when a worker reached `installed` after state number `base`, or false. */
const installedAfter = base =>
  window.__tl.states.slice(base).find(s => s.state === 'installed')?.t ?? false;
/** In-page: when a worker reached `installed` or `redundant` after state number `base`, or false. */
const settledAfter = base =>
  window.__tl.states
    .slice(base)
    .find(s => s.state === 'installed' || s.state === 'redundant')?.t ?? false;

/** Upgrade from the prior worker. */
async function runS3(env) {
  const { link, profile } = env;
  const { ctx, page, priorVersion, priorRevision } = await setupPrior(
    env,
    profile
  );
  const man = link.manifests.tip;
  const run = { priorVersion, priorRevision };
  link.setBackend('tip');
  link.setLink(profile.link);
  const mark = link.mark();
  const t0 = now();
  dbg('trigger update');
  const trig = await triggerUpdate(page, { tryFresh: !process.env.UVC });
  run.how = trig;
  const installed = await waitFor(
    page,
    installedAfter,
    trig.base,
    profile.capS * 1000
  );
  run.scriptRequests = link
    .since(mark)
    .filter(e => e.tier === 'script')
    .map(
      e =>
        `${e.path} ${e.status} ${e.conditional ? 'conditional' : 'unconditional'} ${e.backend}`
    );
  dbg('installed', installed);
  const tl1 = await timeline(page);
  run.states = tl1.states.map(
    s => `${s.state}@${Math.round(s.t)}${s.tag ? ':' + s.tag : ''}`
  );
  run.updatefound = tl1.states.find(s => s.state === 'updatefound')?.t ?? null;
  run.installed = installed || null;
  run.installFromCheckMs =
    installed && trig.tCall ? +(installed - trig.tCall).toFixed(0) : null;
  run.activatedBeforeAccept = tl1.states.some(
    s => s.state === 'activated' && s.tag !== 'active'
  );
  await sleep(500);
  const slice = link.since(mark);
  run.wire = wire(slice, t0);
  const instReq = slice.filter(
    e => e.pragma && (e.tier === 'core' || e.tier === 'optional')
  );
  run.install = {
    coreRequests: instReq.filter(e => e.tier === 'core').length,
    optionalRequests: instReq.filter(e => e.tier === 'optional').length,
    non200: instReq.filter(e => e.status !== 200).length,
    conditional: instReq.filter(e => e.conditional).length,
    compressedBodyBytes: instReq.reduce((n, e) => n + e.bytes, 0),
  };
  run.cacheWaiting = await cacheView(page, man.core);
  run.revisionWaiting = await revision(page);
  run.badgeVisible = await page.evaluate(() => {
    const b = document.getElementById('updateBadge');
    return Boolean(b && !b.hidden);
  });
  run.statusWaiting = (({ version, coreComplete }) => ({
    version,
    coreComplete,
  }))((await statusOf(page)) || {});
  // C3.2: the old version still opens the route offline
  run.offlineWhileWaiting = await offlineReopen(ctx, link, link.url, profile, {
    noHttpCache: true,
  });
  dbg('offline while waiting', run.offlineWhileWaiting);
  // accept, through the update badge's own button
  let navs = 0;
  page.on('framenavigated', f => {
    if (f === page.mainFrame()) navs++;
  });
  const tipRev = readFileSync(join(env.tipRoot, 'index.html'), 'utf8').match(
    /name="gravitas-revision" content="([^"]*)"/
  )?.[1];
  run.tipRevision = tipRev;
  const tAccept = now();
  await page.locator('#updateBadgeApply').click();
  const swapOk = await waitFor(
    page,
    ([sel, want]) => {
      const rev = document.querySelector(
        'meta[name="gravitas-revision"]'
      )?.content;
      const e = document.querySelector(sel);
      return rev === want && !!e && e.getClientRects().length > 0
        ? performance.now()
        : false;
    },
    [NEXT, tipRev],
    profile.capS * 1000
  );
  run.acceptToUsableMs = swapOk ? +(now() - tAccept).toFixed(0) : null;
  await sleep(1500);
  run.navigationsAfterAccept = navs;
  const tl2 = await timeline(page);
  run.controllerChangesInNewPage = tl2.controllerchange.length;
  run.cacheAfterSwap = await cacheView(page, man.core);
  run.revisionAfterSwap = await revision(page);
  run.offlineAfterSwap = await offlineReopen(ctx, link, link.url, profile, {
    noHttpCache: true,
  });
  await ctx.close();
  return run;
}

/** A fresh install that meets one fault, then a clean visit. */
async function runFault(env, kind) {
  const { browser, link, profile } = env;
  link.setBackend('tip');
  link.setLink(profile.link);
  const man = link.manifests.tip;
  const path = kind === 'core' ? man.core[0] : man.optional[0];
  const fault = link.fault({ path, needPragma: true });
  const ctx = await newContext(browser, profile, link.url);
  const page = await openPage(ctx, profile);
  const consoleLog = [];
  page.on('console', m => {
    if (/gravitas/i.test(m.text()))
      consoleLog.push(`${m.type()}: ${m.text().slice(0, 200)}`);
  });
  const mark = link.mark();
  const t0 = now();
  const run = { fault: { path, kind } };
  const { usable } = await visit(page, link.url, profile, profile.capS * 1000);
  if (kind === 'core') {
    await waitFor(
      page,
      () => window.__tl.states.some(s => s.state === 'redundant'),
      null,
      profile.capS * 1000
    );
  } else {
    await waitFor(page, () => window.__tl.ready, null, profile.capS * 1000);
  }
  await sleep(1200);
  const tl = await timeline(page);
  run.visit1 = {
    times: summariseTimes(tl, usable),
    faultFired: fault.fired,
    states: tl.states.map(s => s.state),
    controller: await page.evaluate(() =>
      Boolean(navigator.serviceWorker.controller)
    ),
    cache: await cacheView(page, man.core),
    console: consoleLog,
    wire: wire(link.since(mark), t0),
    updateBadge: await page.evaluate(() => {
      const b = document.getElementById('updateBadge');
      return Boolean(b && !b.hidden);
    }),
  };
  if (kind === 'optional') {
    const st = await statusOf(page);
    run.visit1.status = st && {
      coreComplete: st.coreComplete,
      cachedCount: st.cachedCount,
    };
    const cached = await page.evaluate(async list => {
      const c = await caches.open((await caches.keys())[0]);
      const have = new Set((await c.keys()).map(k => new URL(k.url).pathname));
      return list.filter(p => !have.has(p));
    }, man.optional);
    run.visit1.missingOptional = cached;
    // what the missing file is used by
    run.visit1.offline = await offlineReopen(ctx, link, link.url, profile, {
      noHttpCache: true,
    });
  }
  // the clean visit: a new navigation, the fault spent
  await page.close();
  const m2 = link.mark();
  const p2 = await openPage(ctx, profile);
  const t2 = now();
  const v2 = await visit(p2, link.url, profile, profile.capS * 1000);
  await waitFor(p2, () => window.__tl.ready, null, profile.capS * 1000);
  await sleep(800);
  const tl2 = await timeline(p2);
  const st2 = await statusOf(p2);
  run.visit2 = {
    times: summariseTimes(tl2, v2.usable),
    wire: wire(link.since(m2), t2),
    cache: await cacheView(p2, man.core),
    status: st2 && {
      coreComplete: st2.coreComplete,
      cachedCount: st2.cachedCount,
    },
  };
  if (kind === 'optional') {
    const again = await p2.evaluate(async list => {
      const names = await caches.keys();
      const c = await caches.open(names[0]);
      const have = new Set((await c.keys()).map(k => new URL(k.url).pathname));
      return list.filter(p => !have.has(p));
    }, man.optional);
    run.visit2.missingOptional = again;
    // what happens when the page asks for the missing file online: the fetch
    // handler's runtime caching may add it
    const miss = again[0];
    if (miss) {
      run.visit2.fetchedOnline = await p2.evaluate(async u => {
        const r = await fetch(u);
        return r.status;
      }, miss);
      await sleep(500);
      run.visit2.missingAfterFetch = await p2.evaluate(
        async ([list, u]) => {
          const c = await caches.open((await caches.keys())[0]);
          const have = new Set(
            (await c.keys()).map(k => new URL(k.url).pathname)
          );
          return list.filter(x => !have.has(x) && x === u);
        },
        [man.optional, miss]
      );
      // and offline, before it was fetched there is nothing: what the page sees
      run.visit2.usedBy = man.optional.length && miss;
    }
  }
  if (kind === 'core') {
    link.clearFaults();
    run.visit2.offline = await offlineReopen(ctx, link, link.url, profile, {
      noHttpCache: true,
    });
  }
  await ctx.close();
  return run;
}

/** A core 503 during an upgrade: the old worker is retained. */
async function runS6(env) {
  const { link, profile } = env;
  const { ctx, page, priorVersion, priorRevision } = await setupPrior(
    env,
    profile
  );
  const man = link.manifests.tip;
  const run = { priorVersion, priorRevision };
  link.setBackend('tip');
  link.setLink(profile.link);
  const fault = link.fault({ path: man.core[0], needPragma: true });
  const mark = link.mark();
  const t0 = now();
  const trig = await triggerUpdate(page, { tryFresh: false });
  run.how = trig;
  await waitFor(page, settledAfter, trig.base, profile.capS * 1000);
  await sleep(1000);
  const tl = await timeline(page);
  const st = await statusOf(page);
  run.faultFired = fault.fired;
  run.states = tl.states.slice(trig.base).map(s => s.state);
  run.statusAfterFault = st && {
    version: st.version,
    coreComplete: st.coreComplete,
  };
  run.cacheAfterFault = await cacheView(page, man.core);
  run.revisionAfterFault = await revision(page);
  run.wireFault = wire(link.since(mark), t0);
  run.offlineAfterFault = await offlineReopen(ctx, link, link.url, profile, {
    noHttpCache: true,
  });
  // the clean visit: the next check, the fault spent
  link.clearFaults();
  const m2 = link.mark();
  const t2 = now();
  const trig2 = await triggerUpdate(page, { tryFresh: false });
  run.how2 = trig2;
  const inst = await waitFor(
    page,
    installedAfter,
    trig2.base,
    profile.capS * 1000
  );
  await sleep(600);
  run.recovery = {
    installedAt: inst || null,
    installFromCheckMs:
      inst && trig2.tCall ? +(inst - trig2.tCall).toFixed(0) : null,
    states: (await timeline(page)).states.map(x => x.state),
    wire: wire(link.since(m2), t2),
    cache: await cacheView(page, man.core),
    revision: await revision(page),
    status: (({ version, coreComplete }) => ({ version, coreComplete }))(
      (await statusOf(page)) || {}
    ),
  };
  await ctx.close();
  return run;
}

// --- driver -------------------------------------------------------------------

async function main() {
  const argv = process.argv.slice(2);
  const val = (k, d) => {
    const i = argv.indexOf(k);
    return i >= 0 ? argv[i + 1] : d;
  };
  const tipRoot = resolve(val('--tip'));
  const priorRoot = resolve(val('--prior'));
  const scenario = val('--scenario');
  const profileId = val('--profile', 'healthy');
  const runs = Number(val('--runs', '3'));
  const out = resolve(val('--out', 'raw'));
  const profile = { ...MY_PROFILES[profileId] };
  if (process.env.CAP_S) profile.capS = Number(process.env.CAP_S);
  if (!profile) throw new Error(`no profile ${profileId}`);
  mkdirSync(out, { recursive: true });

  const link = await startLink({ tipRoot, priorRoot });
  const browser = await chromium.launch({
    args: [`--js-flags=--max-old-space-size=${profile.heapLimitMB}`],
  });
  const env = { browser, link, profile, tipRoot, priorRoot };
  const fn = {
    s0: runS0,
    s1: runS1,
    s2: runS2,
    s3: runS3,
    s4: e => runFault(e, 'core'),
    s5: e => runFault(e, 'optional'),
    s6: runS6,
  }[scenario];
  if (!fn) throw new Error(`no scenario ${scenario}`);
  const results = [];
  const file = join(out, `${scenario}.${profileId}.json`);
  try {
    for (let i = 0; i < runs; i++) {
      link.clearFaults();
      link.state.log.length = 0;
      const started = Date.now();
      let rec;
      try {
        rec = await fn(env);
      } catch (e) {
        rec = {
          error: String(e.stack || e)
            .split('\n')
            .slice(0, 3)
            .join(' | '),
        };
      }
      rec.run = i + 1;
      rec.wallS = +((Date.now() - started) / 1000).toFixed(1);
      results.push(rec);
      writeFileSync(
        file,
        JSON.stringify(
          {
            scenario,
            profile: profileId,
            profileDef: {
              cpu: profile.cpu,
              link: profile.link,
              viewport: [profile.width, profile.height],
              quality: profile.quality,
            },
            tipVersion: link.manifests.tip.version,
            priorVersion: link.manifests.prior.version,
            runs: results,
          },
          null,
          1
        )
      );
      console.log(
        `${scenario} ${profileId} run ${i + 1}/${runs} ${rec.error ? 'ERROR ' + rec.error.slice(0, 160) : 'ok'} (${rec.wallS}s)`
      );
    }
  } finally {
    await browser.close();
    await link.close();
  }
  void median;
}

main().then(
  () => process.exit(0),
  e => {
    console.error(e);
    process.exit(1);
  }
);
