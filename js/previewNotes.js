// =============================================================================
// What a launch preview's path assumes, in words beside it
// -----------------------------------------------------------------------------
// The horizon, which bodies pull, that the others move too; and, where the
// circular snap or the Orbit helper drew the path, the body it orbits and what
// its class and its perturbers mean. Split from js/render.js, which is held to a
// line ceiling (tools/module-size-ceilings.json).
// =============================================================================

import { t } from './i18n/index.js';
import { formatTime } from './units.js';
import { labelFont } from './bodyLabels.js';

/**
 * The lines of text drawn beside a launch preview's path.
 * @param {CanvasRenderingContext2D} ctx - The canvas
 * @param {object} preview - From getOrbitPreview
 * @param {function} world_to_screen - World to canvas pixels
 */
export function drawPreviewNotes(ctx, preview, world_to_screen) {
  const lines = [];
  if (preview.snapped && preview.snap) {
    lines.push({
      text: t('place.preview.snap', { primary: preview.snap.primaryName }),
      bold: true,
    });
    for (const label of preview.snap.labels || [])
      lines.push({
        text:
          label.code === 'halo'
            ? t('place.preview.label.halo')
            : t('place.preview.label.perturbed', {
                primary: preview.snap.primaryName,
              }),
      });
  }
  if (Number.isFinite(preview.horizon) && preview.groups) {
    lines.push({
      text: t('place.preview.line', { time: formatTime(preview.horizon) }),
    });
    lines.push({
      text: t('place.preview.rule', {
        sources: preview.groups
          .map(g => t(`place.preview.src.${g}`))
          .join(', '),
      }),
    });
    if (preview.shortened) lines.push({ text: t('place.preview.cut') });
  }
  if (lines.length === 0) return;
  const start = world_to_screen(preview.points[0]);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 4;
  let y = start.y + 24;
  const x = Math.max(8, Math.min(start.x - 20, ctx.canvas.width - 280));
  for (const line of lines) {
    ctx.font = labelFont(12, 'sans-serif', line.bold ? 'bold' : 'normal');
    ctx.fillStyle = preview.snapped
      ? 'rgba(150, 195, 255, 0.98)'
      : 'rgba(215, 215, 230, 0.95)';
    ctx.fillText(line.text, x, y);
    y += 16;
  }
  ctx.restore();
}
