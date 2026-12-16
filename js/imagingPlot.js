// =============================================================================
// The image instruments' plots and the tables of what they draw
// -----------------------------------------------------------------------------
// The position plot of the star and the binary (js/imagingWidgets.js), the
// tables of both position plots and of the completeness curve. Each takes the
// arrays the instrument draws, so the picture and the table cannot drift.
// =============================================================================

import { t } from './i18n/index.js';
import {
  surface,
  responsiveHeight,
  palette,
  TYPE,
  typeAt,
} from './widgetCanvas.js';

/** Axes for a set of points: equal scale, east to the right, north up, with room around them. */
function frameOf(points, w, h, pad) {
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  const spanX = Math.max(x1 - x0, 1e-9);
  const spanY = Math.max(y1 - y0, 1e-9);
  const k = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return {
    X: x => w / 2 + (x - cx) * k,
    Y: y => h / 2 - (y - cy) * k,
    k,
  };
}

export function drawPlot(canvas, rows, curve, legend, closed = false) {
  const colors = palette();
  const height = responsiveHeight(300, 220);
  const { ctx: g, w, h } = surface(canvas, height);
  g.fillStyle = '#0b0e16';
  g.fillRect(0, 0, w, h);
  g.font = typeAt(TYPE.TICK);
  g.textBaseline = 'top';
  g.textAlign = 'left';
  g.fillStyle = colors.warn;
  g.fillText(legend, 8, 6);
  if (!rows.length) return;
  const f = frameOf([...rows, ...curve], w, h - 16, 28);
  const Y = y => f.Y(y) + 16;
  if (curve.length) {
    g.strokeStyle = colors.good;
    g.lineWidth = 2;
    g.beginPath();
    curve.forEach((p, i) =>
      i ? g.lineTo(f.X(p.x), Y(p.y)) : g.moveTo(f.X(p.x), Y(p.y))
    );
    if (closed) g.closePath();
    g.stroke();
  }
  g.strokeStyle = colors.accent;
  g.fillStyle = colors.accent;
  g.lineWidth = 1.5;
  rows.forEach((p, i) => {
    const x = f.X(p.x);
    const y = Y(p.y);
    g.beginPath();
    g.moveTo(x - 4, y);
    g.lineTo(x + 4, y);
    g.moveTo(x, y - 4);
    g.lineTo(x, y + 4);
    g.stroke();
    if (rows.length <= 14) g.fillText(String(i + 1), x + 6, y - 14);
  });
}

/** What a position plot draws, as tables: the numbered positions, then the fitted track when it is a track of its own. */
export function positionTables(rows, curve, legend, unit) {
  const [pos] = t(legend).split(' · ');
  const col = (key, pts, k) => ({
    name: t(key, { unit }),
    values: pts.map(p => p[k]),
  });
  return [
    {
      caption: pos,
      columns: [
        { name: t('imgW.table.epoch'), values: rows.map((p, i) => i + 1) },
        col('imgW.table.east', rows, 'x'),
        col('imgW.table.north', rows, 'y'),
      ],
    },
    ...(curve.length
      ? [
          {
            caption: t('imgW.table.fit'),
            columns: [
              col('imgW.table.east', curve, 'x'),
              col('imgW.table.north', curve, 'y'),
            ],
          },
        ]
      : []),
  ];
}

/** What the completeness plot draws, as a table: each magnitude bin that has injections, the share found and the interval drawn on it. */
export function completenessTable(f) {
  if (!f.ok) return [];
  const live = f.curve.bins.filter(b => b.n);
  const [share] = t('imgW.c.legend').split(' · ');
  const col = (name, pick) => ({ name, values: live.map(pick) });
  return [
    {
      caption: share,
      columns: [
        col(t('imgW.c.axis'), b => b.center),
        col(share, b => b.p),
        col(t('imgW.table.lo'), b => b.interval.lo),
        col(t('imgW.table.hi'), b => b.interval.hi),
      ],
    },
  ];
}
