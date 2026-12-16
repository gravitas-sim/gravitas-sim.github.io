// Three plain canvas drawings of the tides panels, with no palette of their own.

/** A horizontal arrow of a signed length, drawn from (x, y). */
export function arrow(ctx, x, y, length, color, width = 2.4) {
  const dir = length >= 0 ? 1 : -1;
  const len = Math.abs(length);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  if (len < 1.5) {
    // A residual of zero is a real answer and has to look like one, or the
    // center row reads as a drawing mistake.
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, 2 * Math.PI);
    ctx.fill();
    return;
  }
  const head = Math.min(8, Math.max(4, len * 0.35));
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + dir * (len - head * 0.6), y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + dir * len, y);
  ctx.lineTo(x + dir * (len - head), y - head * 0.55);
  ctx.lineTo(x + dir * (len - head), y + head * 0.55);
  ctx.closePath();
  ctx.fill();
}

/** A filled bar with a rounded end. */
export function bar(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, Math.max(1, w), h, Math.min(h / 2, 4));
  ctx.fill();
}

/** A disc with a soft limb, standing in for a world. */
export function world(ctx, cx, cy, r, color) {
  const g = ctx.createRadialGradient(
    cx - r * 0.35,
    cy - r * 0.35,
    r * 0.1,
    cx,
    cy,
    r
  );
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0.75)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, 2 * Math.PI);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.5;
  ctx.stroke();
  ctx.globalAlpha = 1;
}
