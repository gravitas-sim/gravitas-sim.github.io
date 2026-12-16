// What the lab and the playback share on their H-R diagrams: the line, its table, and two text helpers.

/** Lay samples (`teffK`, `luminositySun`, `count`) down as one line on the plot P; the caller strokes it. */
export function tracePath(g, P, s) {
  g.beginPath();
  for (let i = 0; i < s.count; i++)
    g[i ? 'lineTo' : 'moveTo'](P.x(s.teffK[i]), P.y(s.luminositySun[i]));
}

/** A table of those samples: temperature, then luminosity (`names` in that order). */
export const hrTable = (caption, names, s) => ({
  caption,
  columns: [
    { name: names[0], values: s.teffK },
    { name: names[1], values: s.luminositySun },
  ],
});

/** Text broken at spaces to fit a width (the context already styled). @returns {number} height used */
export function wrapText(g, text, x, top, maxWidth, lineHeight, maxLines = 99) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && g.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
      if (lines.length >= maxLines) break;
    } else {
      line = next;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  const base = g.textBaseline;
  g.textBaseline = 'top';
  lines.forEach((l, i) => g.fillText(l, x, top + i * lineHeight));
  g.textBaseline = base;
  return lines.length * lineHeight;
}

const SUPERSCRIPT = {
  '-': '⁻',
  0: '⁰',
  1: '¹',
  2: '²',
  3: '³',
  4: '⁴',
  5: '⁵',
  6: '⁶',
};

/** Unicode superscripts for the decade labels. */
export const superscript = n =>
  [...String(n)].map(c => SUPERSCRIPT[c] || c).join('');
