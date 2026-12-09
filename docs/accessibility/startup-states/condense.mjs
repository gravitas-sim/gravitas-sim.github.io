// Condenses a probe output (probe.mjs) to the small file the record keeps.
//
//   node docs/accessibility/startup-states/condense.mjs matrix <probe-out.json> > raw/matrix-axe.json
//   node docs/accessibility/startup-states/condense.mjs frames <probe-out.json> > raw/frames-root.json
//
// `matrix` keeps, per case, each distinct finding: rule, node, the number of axe
// runs that reported it, the first start and last end (ms from navigation) and,
// for contrast, the worst reading. `frames` keeps, per case, the load events,
// the first frame the shell was visible, and each control's unnamed window.
import { readFileSync } from 'node:fs';
import process from 'node:process';

const [kind, file] = process.argv.slice(2);
const d = JSON.parse(readFileSync(file, 'utf8'));

function matrix(r) {
  const p = r.probe;
  const ax = (p.axe || []).filter(a => !a.err);
  const f = {};
  for (const a of ax)
    for (const v of a.v)
      for (const n of v.nodes) {
        const k = `${v.id}|${n.target.slice(0, 70)}`;
        const s = (f[k] ||= {
          rule: v.id,
          node: n.target.slice(0, 70),
          runs: 0,
          first: a.t0,
          last: a.t1,
        });
        s.runs++;
        s.last = a.t1;
        const x = n.data;
        if (
          x &&
          x.contrastRatio !== undefined &&
          (!s.min || x.contrastRatio < s.min[2])
        )
          s.min = [
            x.fgColor,
            x.bgColor,
            x.contrastRatio,
            x.expectedContrastRatio,
            x.fontSize,
          ];
      }
  const shown = (p.samples || []).find(s => s.brand && s.brand.visible);
  return {
    id: r.case.id,
    axeRuns: ax.length,
    span: [ax[0]?.t0 ?? null, ax.at(-1)?.t1 ?? null],
    shellVisibleAt: shown ? shown.t : null,
    findings: Object.values(f),
  };
}

function frames(r) {
  const sm = r.probe.samples || [];
  const ev = Object.fromEntries(r.probe.events || []);
  const watch = r.case.watch;
  const specs = watch
    ? Object.entries(watch).map(([k, sel]) => [k, s => s.w && s.w[k], sel])
    : [
        ['brand', s => s.brand],
        ['language', s => s.langSel],
        ['theme', s => s.themeSel],
      ];
  const windows = {};
  for (const [k, get, sel] of specs) {
    const i = sm.findIndex(s => get(s) && get(s).visible && get(s).name === '');
    if (i < 0) continue;
    const j = sm.findIndex(
      (s, n) => n > i && get(s) && get(s).visible && get(s).name !== ''
    );
    const w = {
      from: sm[i].t,
      to: j < 0 ? null : sm[j].t,
      tabbable: !!get(sm[i]).tab,
    };
    if (r.keys.length && sel)
      w.tabLandedInside = r.keys.filter(
        x =>
          x.t >= w.from &&
          (w.to === null || x.t <= w.to) &&
          x.id &&
          sel === `#${x.id}`
      ).length;
    windows[k] = w;
  }
  const shown = sm.find(s => s.brand && s.brand.visible);
  const out = {
    id: r.case.id,
    dcl: ev.DOMContentLoaded ?? null,
    load: ev.load ?? null,
    startup: r.probe.finalStartup ?? null,
    shellVisibleAt: shown ? shown.t : null,
    windows,
  };
  if (r.keys.length && !watch)
    out.tabOrder = r.keys.map(
      k => `${k.t}:${k.data || k.id || k.cls || k.tag}`
    );
  if (r.snaps.length)
    out.snapshots = r.snaps.map(s => ({
      at: s.at,
      tree: s.snap.slice(0, 1400),
    }));
  const last = sm.at(-1);
  if (last && !watch)
    out.finalNames = [
      last.brand?.name,
      last.langSel?.name,
      last.themeSel?.name,
    ];
  return out;
}

const rows = d.results.map(kind === 'matrix' ? matrix : frames);
process.stdout.write(
  JSON.stringify({ chromium: d.chromium, axeCore: '4.14.0', cases: rows }) +
    '\n'
);
