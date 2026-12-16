// The strain and frequency series the gravitational-wave panels draw, and the tables of them (instrument access).
import { fixed } from './format.js';
import { t } from './i18n/index.js';
import { noiseAt, observedAt } from './gwLab.js';

/** The strain trace across the modeled span: envelope, noisy samples, pinned envelope. */
export function fullStrain(state, n) {
  const tl = state.timeline;
  const p = state.pinned?.timeline;
  return {
    env: tl.envelope(tl.tStart, tl.tEnd, n),
    obs: state.noiseOn
      ? Array.from({ length: n }, (_, i) =>
          observedAt(state, tl.tStart + ((i + 0.5) / n) * tl.duration)
        )
      : null,
    pin: p ? p.envelope(p.tStart, p.tEnd, n) : null,
  };
}

/** A short window around the playhead, a few cycles across, n samples of it. */
export function localStrain(state, n) {
  const tl = state.timeline;
  const f = tl.frequencyAtTime(state.cursorT) || 40;
  const span = Math.min(tl.duration, Math.max(6 / f, tl.duration / 40));
  let a = state.cursorT - span / 2;
  let b = state.cursorT + span / 2;
  if (a < tl.tStart) {
    b += tl.tStart - a;
    a = tl.tStart;
  }
  if (b > tl.tEnd) {
    a -= b - tl.tEnd;
    b = tl.tEnd;
  }
  a = Math.max(a, tl.tStart);
  const time = Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
  const sig = time.map(x => tl.strainAtTime(x));
  const obs = sig.map((s, i) =>
    state.noiseOn ? s + noiseAt(state, time[i]) : s
  );
  return { a, b, span, time, sig, obs };
}

/** One table from columns of equal length; a row with a missing number is left out. */
export function seriesTable(caption, cols) {
  const keep = cols[0].values.map((_, i) =>
    cols.every(c => Number.isFinite(c.values[i]))
  );
  return {
    caption,
    columns: cols.map(c => ({
      name: c.name,
      values: c.values.filter((_, i) => keep[i]),
    })),
  };
}

const N = 240;
const H = () => t('gwW.axis.strain');
const col = (name, values) => ({ name, values: Array.from(values) });

/** What gw-lab's plots draw for this step: nothing for the source view, whose numbers the readout has. */
export function labTables(state, spec = {}) {
  const view = spec.view || 'signal';
  if (view === 'source') return [];
  const tl = state.timeline;
  const at = (i, n) => tl.tStart + ((i + 0.5) / n) * tl.duration;
  const times = Array.from({ length: N }, (_, i) => at(i, N));
  const time = col(`${t('gwW.axis.merger')} (s)`, times);
  const h = a => Array.from(a, x => x * 1e21);
  const s = fullStrain(state, N);
  const bounds = (env, tag = '') => [
    col(`${H()} max${tag}`, h(env.max)),
    col(`${H()} min${tag}`, h(env.min)),
  ];
  const noisy = `${H()} + ${t('gwW.row.noise')}`;
  const list = [
    seriesTable(t('gwW.panel.strain'), [
      time,
      ...bounds(s.env),
      ...(s.obs ? [col(noisy, h(s.obs))] : []),
      ...(s.pin ? bounds(s.pin, ` · ${t('gwW.row.comparison')}`) : []),
    ]),
  ];
  if (view === 'signal') {
    const l = localStrain(state, N);
    list.push(
      seriesTable(t('gwW.panel.local'), [
        col(time.name, l.time),
        col(H(), h(l.sig)),
        ...(state.noiseOn ? [col(noisy, h(l.obs))] : []),
      ])
    );
  }
  list.push(
    seriesTable(t('gwW.panel.frequency'), [
      time,
      col(
        `${t('gwW.axis.frequency')}`,
        tl.frequencyTrack(tl.tStart, tl.tEnd, N)
      ),
    ])
  );
  return list;
}

export const REAL_WINDOW = [0.29, 0.45];

/** The strips gw-real draws in each mode: trace id, label key, palette colour. */
export const REAL_ROWS = {
  detectors: [
    ['observed-H1', 'obsH', 'accent'],
    ['observed-L1', 'obsL', 'warn'],
  ],
  reconstruction: [
    ['observed-H1', 'obsH', 'accent'],
    ['reconstruction-H1', 'recH', 'good'],
    ['residual-H1', 'resH', 'warn'],
  ],
};

/** A trace as drawn: strain at a time, shifted and flipped as the controls say. */
export const stripAt =
  (tl, shiftS = 0, invert = false) =>
  time =>
    (invert ? -1 : 1) * tl.strainAtTime(time + shiftS);

/** The table of gw-real's strips, over one time grid. */
export function realTable(spec, v, timelineOf) {
  const win = spec.window || REAL_WINDOW;
  const time = Array.from(
    { length: N },
    (_, i) => win[0] + ((win[1] - win[0]) * i) / (N - 1)
  );
  const strips = (REAL_ROWS[spec.mode] || REAL_ROWS.detectors).map(
    ([id, key]) => {
      const isL = id.endsWith('L1');
      const at = stripAt(
        timelineOf(id),
        isL ? -(v.shift || 0) / 1000 : 0,
        isL && (v.invert || 0) >= 0.5
      );
      return col(
        t(`gwW.real.trace.${key}`),
        time.map(x => at(x) * 1e21)
      );
    }
  );
  const axis = t('gwW.real.axis', {
    a: fixed(win[0], 2),
    b: fixed(win[1], 2),
  });
  return [seriesTable(t('gwW.real.title'), [col(axis, time), ...strips])];
}
