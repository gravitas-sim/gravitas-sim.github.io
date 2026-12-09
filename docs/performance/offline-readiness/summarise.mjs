#!/usr/bin/env node
// Prints the tables of docs/performance/offline-readiness.md from the raw files
// in raw/ and writes verdicts.json (every criterion, every run). Nothing is
// typed by hand: the page's figures are this script's output.
//
//   node docs/performance/offline-readiness/summarise.mjs [raw-dir]

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const RAW = resolve(process.argv[2] || join(HERE, 'raw'));
const REPO = resolve(HERE, '../../..');
const PERF = JSON.parse(
  readFileSync(join(REPO, 'tools/perf-thresholds.json'), 'utf8')
);
const BUDGET = JSON.parse(
  readFileSync(join(REPO, 'tools/data-budget.json'), 'utf8')
);
const CEILING =
  BUDGET.ceilings?.find?.(c => c.key === 'precacheFirstVisitGzipBytes')
    ?.ceiling ??
  BUDGET.items?.find?.(c => c.key === 'precacheFirstVisitGzipBytes')?.ceiling ??
  5655080;
const USABLE_BUDGET = {
  'low-end-laptop':
    PERF.deviceProfiles.budgets['low-end-laptop'].studentLesson.timeToUsableMs,
  'mid-range-phone':
    PERF.deviceProfiles.budgets['mid-range-phone'].studentLesson.timeToUsableMs,
};

const files = readdirSync(RAW)
  .filter(f => f.endsWith('.json'))
  .sort();
const data = files.map(f => JSON.parse(readFileSync(join(RAW, f), 'utf8')));

const num = v => typeof v === 'number' && Number.isFinite(v);
const med = a => {
  const v = a.filter(num).sort((x, y) => x - y);
  if (!v.length) return null;
  const m = v.length >> 1;
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
};
const lo = a => Math.min(...a.filter(num));
const hi = a => Math.max(...a.filter(num));
const s1 = v => (v == null ? 'n/a' : (v / 1000).toFixed(1));
const s2 = v => (v == null ? 'n/a' : (v / 1000).toFixed(2));
const kb = v => (v == null ? 'n/a' : Math.round(v / 1000).toLocaleString('en'));
const cell = (a, f = s1) => {
  const v = a.filter(num);
  if (!v.length) return 'n/a';
  return `${f(med(v))} (${f(lo(v))} to ${f(hi(v))})`;
};
const w = (r, key, field) => r.wire?.[key]?.[field] ?? null;
const sum = (r, field, keys) =>
  keys.reduce((n, k) => n + (r.wire?.[k]?.[field] ?? 0), 0);

// --- criteria ---------------------------------------------------------------

const ok = x => x === true;
function checks(scenario, profile, r, mode = 'strict') {
  // `strict` counts every request that reached the server while a page was
  // reopened offline (minus the browser's own update checks of sw.js and
  // sw-manifest.js, which the probe logs apart); `page` counts only the ones the
  // reopened page itself made, leaving out the worker's idle-tier fetches that
  // were already in flight when the network was cut.
  const reached = o =>
    mode === 'page' ? (o.reachedPage ?? o.reachedServer) : o.reachedServer;
  const c = {};
  const t = r.times || {};
  if (r.error) return { error: r.error };
  if (scenario === 's1' || scenario === 's2') {
    c['C1.1'] = ok(num(t.activated) && num(t.ready));
  }
  if (scenario === 's1') {
    const man = r.cache && Object.values(r.cache)[0];
    c['C1.2'] =
      ok(r.install?.uniquePaths === 1072 && r.install?.outsideManifest === 0) &&
      ok(man?.coreHeld === 939) &&
      ok(r.status?.cachedCount >= 1072);
    c['C1.3'] = r.install?.non200 === 0;
    c['C1.4'] = r.install?.compressedBodyBytes <= CEILING;
    if (USABLE_BUDGET[profile] != null)
      c['C1.5'] = t.usable <= USABLE_BUDGET[profile];
    c['C2.2'] = ok(r.warmOffline?.opened) && reached(r.warmOffline || {}) === 0;
  }
  if (scenario === 's2') {
    c['C2.1'] = ok(r.offline?.opened) && reached(r.offline || {}) === 0;
  }
  if (scenario === 's3') {
    const names = Object.keys(r.cacheWaiting || {});
    c['C3.1'] =
      num(r.installed) &&
      r.install?.coreRequests === 939 &&
      r.install?.optionalRequests === 133 &&
      r.install?.non200 === 0 &&
      names.length === 2 &&
      names.every(n => r.cacheWaiting[n].coreHeld === 939) &&
      // the probe's own flag counts the first install's worker too when the page
      // was not reloaded before the update (the updateViaCache runs); the states
      // name the update worker by its tag
      !(r.states || []).some(x => /^activated@\d+:update$/.test(x)) &&
      (r.states ? true : r.activatedBeforeAccept === false);
    c['C3.2'] =
      r.revisionWaiting === r.priorRevision &&
      ok(r.offlineWhileWaiting?.opened) &&
      r.offlineWhileWaiting?.revision === r.priorRevision &&
      reached(r.offlineWhileWaiting || {}) === 0 &&
      r.statusWaiting?.version === r.priorVersion;
    const after = Object.keys(r.cacheAfterSwap || {});
    c['C3.3'] =
      r.navigationsAfterAccept === 1 &&
      r.revisionAfterSwap === r.tipRevision &&
      after.length === 1 &&
      after[0] !== r.priorVersion &&
      num(r.acceptToUsableMs);
    c['C3.4'] =
      ok(r.offlineAfterSwap?.opened) &&
      r.offlineAfterSwap?.revision === r.tipRevision &&
      reached(r.offlineAfterSwap || {}) === 0;
    c['C3.5'] =
      Object.values(r.cacheWaiting || {}).every(x => x.coreHeld === 939) &&
      Object.values(r.cacheAfterSwap || {}).every(x => x.coreHeld === 939);
  }
  if (scenario === 's4') {
    const v1 = r.visit1 || {};
    const v2 = r.visit2 || {};
    c['C4.1'] = v1.faultFired === 1;
    c['C4.2'] =
      v1.states?.includes('redundant') &&
      !v1.states?.includes('activated') &&
      v1.controller === false;
    c['C4.3'] = Object.keys(v1.cache || {}).length === 0;
    c['C4.4'] = num(v1.times?.usable);
    c['C4.5'] =
      num(v2.times?.ready) &&
      Object.values(v2.cache || {}).some(
        x => x.entries >= 1072 && x.coreHeld === 939
      ) &&
      ok(v2.offline?.opened) &&
      reached(v2.offline || {}) === 0;
  }
  if (scenario === 's5') {
    const v1 = r.visit1 || {};
    c['C5.1'] = v1.faultFired === 1;
    const held = Object.values(v1.cache || {})[0];
    c['C5.2'] =
      num(v1.times?.activated) &&
      num(v1.times?.ready) &&
      held?.coreHeld === 939 &&
      v1.missingOptional?.length === 1 &&
      v1.status?.coreComplete === true;
    c['C5.3'] = ok(v1.offline?.opened) && reached(v1.offline || {}) === 0;
    // C5.4 is a finding, not a pass line: recorded as the list still missing
    c['C5.4'] = true;
  }
  if (scenario === 's6') {
    c['C6.1'] = r.faultFired === 1;
    const after = r.cacheAfterFault || {};
    c['C6.2'] =
      r.states?.includes('redundant') &&
      !r.states?.includes('activated') &&
      r.statusAfterFault?.version === r.priorVersion &&
      Object.keys(after).length === 1 &&
      after[r.priorVersion]?.coreHeld === 939;
    c['C6.3'] =
      r.revisionAfterFault === r.priorRevision &&
      ok(r.offlineAfterFault?.opened) &&
      r.offlineAfterFault?.revision === r.priorRevision &&
      reached(r.offlineAfterFault || {}) === 0;
    const rec = r.recovery || {};
    const names = Object.keys(rec.cache || {});
    c['C6.4'] =
      num(rec.installedAt) &&
      names.length === 2 &&
      names.every(n => rec.cache[n].coreHeld === 939) &&
      rec.status?.version === r.priorVersion &&
      rec.revision === r.priorRevision;
  }
  return c;
}

// --- output -----------------------------------------------------------------

const verdicts = {};
const out = [];
const P = (...a) => out.push(a.join(''));

const byScenario = {};
for (const d of data) (byScenario[d.scenario] ||= []).push(d);

function verdictRow(d) {
  const per = d.runs.map(r => checks(d.scenario, d.profile, r, 'strict'));
  const perPage = d.runs.map(r => checks(d.scenario, d.profile, r, 'page'));
  const missed = list => {
    const ids = [...new Set(list.flatMap(p => Object.keys(p)))].sort();
    return ids.filter(id => list.some(p => p[id] !== true));
  };
  const runsWith = list =>
    list
      .map((p, i) => (Object.values(p).some(v => v !== true) ? i + 1 : null))
      .filter(Boolean);
  const failing = missed(per);
  const failingPage = missed(perPage);
  verdicts[`${d.scenario}.${d.profile}`] = {
    n: d.runs.length,
    asCommitted: {
      verdict: failing.length ? 'FAIL' : 'PASS',
      failing,
      runs: runsWith(per),
      perRun: per,
    },
    pageRequestsOnly: {
      verdict: failingPage.length ? 'FAIL' : 'PASS',
      failing: failingPage,
      runs: runsWith(perPage),
    },
  };
  return {
    failing,
    failedRuns: runsWith(per),
    verdict: failing.length ? 'FAIL' : 'PASS',
    failingPage,
    failedRunsPage: runsWith(perPage),
    verdictPage: failingPage.length ? 'FAIL' : 'PASS',
  };
}

const order = ['s0', 's1', 's2', 's3', 's4', 's5', 's6'];
const profs = ['healthy', 'low-end-laptop', 'mid-range-phone', 'classroom-80'];
const sorted = [];
for (const sc of order)
  for (const p of profs) {
    const d = (byScenario[sc] || []).find(x => x.profile === p);
    if (d) sorted.push(d);
  }

// S0 / S1 timings
P(
  '### Times (seconds from the start of the navigation; median, lowest to highest)\n'
);
P(
  '| Scenario | Profile | N | Usable | Installed | Activated | Ready offline | Ready minus usable | Idle complete |'
);
P('| --- | --- | ---: | --- | --- | --- | --- | --- | --- |');
for (const d of sorted.filter(
  x => x.scenario === 's0' || x.scenario === 's1' || x.scenario === 's2'
)) {
  const t = k =>
    d.runs.map(r =>
      k === 'usable' && d.scenario === 's0' ? r.usable : r.times?.[k]
    );
  P(
    `| ${d.scenario.toUpperCase()} | ${d.profile} | ${d.runs.length} | ${cell(t('usable'))} | ${cell(t('installed'))} | ${cell(t('activated'))} | ${cell(t('ready'))} | ${d.scenario === 's0' ? 'n/a' : cell(d.runs.map(r => (num(r.times?.ready) && num(r.times?.usable) ? r.times.ready - r.times.usable : null)))} | ${cell(t('idleComplete'))} |`
  );
}

P(
  "\n### The first-visit install on the wire (S1; compressed body bytes of the worker's own requests)\n"
);
P(
  '| Profile | N | Core requests / body kB | Optional requests / body kB | Install body kB (core + optional) | Response headers kB | Idle tier requests / body kB | Requests the page itself made (first visit, all tiers) |'
);
P('| --- | ---: | --- | --- | --- | --- | --- | --- |');
for (const d of sorted.filter(x => x.scenario === 's1')) {
  const R = d.runs.filter(r => !r.error);
  const f = fn => R.map(fn);
  P(
    `| ${d.profile} | ${R.length} | ${med(f(r => w(r, 'core.install', 'requests')))} / ${kb(med(f(r => w(r, 'core.install', 'bodyBytes'))))} | ${med(f(r => w(r, 'optional.install', 'requests')))} / ${kb(med(f(r => w(r, 'optional.install', 'bodyBytes'))))} | ${cell(
      f(r => r.install?.compressedBodyBytes),
      kb
    )} | ${kb(med(f(r => r.install?.compressedHeaderBytes)))} | ${med(f(r => w(r, 'idle.install', 'requests')))} / ${kb(med(f(r => w(r, 'idle.install', 'bodyBytes'))))} | ${cell(
      f(r =>
        sum(r, 'requests', [
          'core.page',
          'optional.page',
          'idle.page',
          'other.page',
          'script.page',
        ])
      ),
      v => String(Math.round(v))
    )} |`
  );
}

P(
  '\n### Request rate of the install, by tier (S1; requests per second, median over runs)\n'
);
P(
  '| Profile | Tier | Requests | Span (s) | Mean req/s | Peak req/s in any 1 s | Peak concurrent |'
);
P('| --- | --- | ---: | ---: | ---: | ---: | ---: |');
for (const d of sorted.filter(x => x.scenario === 's1')) {
  const R = d.runs.filter(r => !r.error);
  for (const tier of ['core', 'optional', 'idle']) {
    const k = `${tier}.install`;
    const g = field => med(R.map(r => w(r, k, field)));
    const span = med(
      R.map(r => (w(r, k, 'lastS') ?? 0) - (w(r, k, 'firstS') ?? 0))
    );
    P(
      `| ${d.profile} | ${tier} | ${g('requests')} | ${span == null ? 'n/a' : span.toFixed(1)} | ${g('meanReqPerS')} | ${g('peakReqPerS')} | ${g('peakConcurrent')} |`
    );
  }
}

P('\n### Warm revisit and warm offline reopen (S1)\n');
P(
  '| Profile | Online revisit: requests to the server (median) | Online revisit usable (s) | Offline reopen usable (s), HTTP cache off | Requests that reached the server offline |'
);
P('| --- | ---: | --- | --- | ---: |');
for (const d of sorted.filter(x => x.scenario === 's1')) {
  const R = d.runs.filter(r => !r.error);
  P(
    `| ${d.profile} | ${med(R.map(r => r.warmRevisit?.requests))} | ${cell(R.map(r => r.warmRevisit?.usable))} | ${cell(R.map(r => r.warmOffline?.usable))} | ${R.map(r => r.warmOffline?.reachedServer).join(', ')} |`
  );
}

P('\n### Offline at the first instant `ready` holds (S2)\n');
P(
  '| Profile | N | Opened offline | Reopen usable (s) | Cut after `ready` (ms) | Requests that reached the server |'
);
P('| --- | ---: | ---: | --- | --- | --- |');
for (const d of sorted.filter(x => x.scenario === 's2')) {
  const R = d.runs.filter(r => !r.error);
  P(
    `| ${d.profile} | ${R.length} | ${R.filter(r => r.offline?.opened).length} of ${R.length} | ${cell(R.map(r => r.offline?.usable))} | ${cell(
      R.map(r => r.cutAfterReadyMs),
      v => String(Math.round(v))
    )} | ${R.map(r => r.offline?.reachedServer).join(', ')} |`
  );
}

P('\n### Upgrade from the prior worker (S3)\n');
P(
  '| Profile | N | Update found with the manifest fresh in the HTTP cache | Check to `installed` (s) | Core / optional requests | Install body kB | Conditional requests | Accept to usable on the new version (s) | Page loads after accept |'
);
P('| --- | ---: | --- | --- | --- | --- | ---: | --- | --- |');
for (const d of sorted.filter(x => x.scenario === 's3')) {
  const R = d.runs.filter(r => !r.error);
  P(
    `| ${d.profile}${process.env.UVC ? '' : ''} | ${R.length} | ${R.map(r => r.how?.foundWithManifestFresh ?? (r.how?.clearedHttpCache ? 'n/a' : num(r.installed))).join(', ')} | ${cell(R.map(r => r.installFromCheckMs))} | ${med(R.map(r => r.install?.coreRequests))} / ${med(R.map(r => r.install?.optionalRequests))} | ${cell(
      R.map(r => r.install?.compressedBodyBytes),
      kb
    )} | ${med(R.map(r => r.install?.conditional))} | ${cell(R.map(r => r.acceptToUsableMs))} | ${R.map(r => r.navigationsAfterAccept).join(', ')} |`
  );
}

P(
  '\n### One transient 503 (S4 core, S5 optional, S6 core during an upgrade)\n'
);
P(
  '| Scenario | Profile | N | Fault fired | Worker after the fault | Cache after the fault | Route usable that visit (s) | Recovery: clean visit reaches ready / waiting (s) | Recovery body kB | Failed attempt body kB | Failed attempt gave up at (s) |'
);
P('| --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const d of sorted.filter(x => ['s4', 's5', 's6'].includes(x.scenario))) {
  const R = d.runs.filter(r => !r.error);
  const v1 = r => r.visit1 || {};
  if (d.scenario === 's6') {
    P(
      `| S6 | ${d.profile} | ${R.length} | ${R.map(r => r.faultFired).join(', ')} | old kept: ${R.filter(r => r.statusAfterFault?.version === r.priorVersion).length} of ${R.length} | ${R.map(r => Object.keys(r.cacheAfterFault || {}).length).join(', ')} cache(s) | n/a | ${cell(R.map(r => r.recovery?.installFromCheckMs))} | ${cell(
        R.map(r =>
          sum({ wire: r.recovery?.wire }, 'bodyBytes', [
            'core.install',
            'optional.install',
          ])
        ),
        kb
      )} | ${cell(
        R.map(r =>
          sum({ wire: r.wireFault }, 'bodyBytes', [
            'core.install',
            'optional.install',
          ])
        ),
        kb
      )} | not recorded |`
    );
  } else {
    P(
      `| ${d.scenario.toUpperCase()} | ${d.profile} | ${R.length} | ${R.map(r => v1(r).faultFired).join(', ')} | ${R.filter(r => (v1(r).states || []).includes('redundant')).length} redundant, ${R.filter(r => (v1(r).states || []).includes('activated')).length} activated | ${R.map(r => Object.keys(v1(r).cache || {}).length).join(', ')} cache(s) | ${cell(R.map(r => v1(r).times?.usable))} | ${cell(R.map(r => r.visit2?.times?.ready))} | ${cell(
        R.map(r =>
          sum({ wire: r.visit2?.wire }, 'bodyBytes', [
            'core.install',
            'optional.install',
          ])
        ),
        kb
      )} | ${cell(
        R.map(r =>
          sum({ wire: v1(r).wire }, 'bodyBytes', [
            'core.install',
            'optional.install',
          ])
        ),
        kb
      )} | ${cell(R.map(r => v1(r).times?.redundant))} |`
    );
  }
}

P('\n### Verdicts (every criterion, every run)\n');
P(
  '| Scenario | Profile | N | Verdict as committed | Criteria missed in at least one run | Runs with a miss | Verdict counting only requests the reopened page made | Still missed |'
);
P('| --- | --- | ---: | --- | --- | --- | --- | --- |');
for (const d of sorted) {
  const v = verdictRow(d);
  if (d.scenario === 's0') continue;
  P(
    `| ${d.scenario.toUpperCase()} | ${d.profile} | ${d.runs.length} | **${v.verdict}** | ${v.failing.join(', ') || 'none'} | ${v.failedRuns.join(', ') || 'none'} | **${v.verdictPage}** | ${v.failingPage.join(', ') || 'none'} |`
  );
}

writeFileSync(
  join(HERE, 'verdicts.json'),
  JSON.stringify(
    { ceiling: CEILING, usableBudget: USABLE_BUDGET, verdicts },
    null,
    1
  )
);
console.log(out.join('\n'));
