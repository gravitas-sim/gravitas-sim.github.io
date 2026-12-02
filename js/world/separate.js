// =============================================================================
// Starting apart: no two bodies begin in contact
// -----------------------------------------------------------------------------
// Two helpers the scenario builder uses for the corrected Coma Cluster and
// Stellar Nursery (SCENARIO_REVISIONS.md). Neither draws from the seeded
// generator, so the draws that follow are the ones the uncorrected build made.
// =============================================================================

/**
 * Move `pos` out of every placed point closer than `apart`: straight out of the
 * first one it overlaps, and if that does not settle, along its own ray from
 * the origin until it is clear. Mutates and returns the point it records.
 * @param {{x: number, y: number}} pos - The new point (moved in place)
 * @param {Array<{x: number, y: number}>} placed - Points already placed
 * @param {number} apart - The least distance to any placed point
 * @param {number} theta - A direction to use when a point lies on a placed one
 * @returns {{x: number, y: number}} A copy of the final point
 */
export function pushApart(pos, placed, apart, theta) {
  const clear = () =>
    placed.every(o => Math.hypot(pos.x - o.x, pos.y - o.y) >= apart);
  for (let pass = 0; pass < 50 && !clear(); pass++)
    for (const o of placed) {
      const d = Math.hypot(pos.x - o.x, pos.y - o.y);
      if (d >= apart) continue;
      const a = d > 1e-9 ? Math.atan2(pos.y - o.y, pos.x - o.x) : theta;
      pos.x = o.x + Math.cos(a) * apart;
      pos.y = o.y + Math.sin(a) * apart;
    }
  const r0 = Math.hypot(pos.x, pos.y) || 1;
  const ux = pos.x / r0;
  const uy = pos.y / r0;
  for (let r = r0; !clear(); r += 1) {
    pos.x = ux * r;
    pos.y = uy * r;
  }
  return { x: pos.x, y: pos.y };
}

/**
 * Places for a list of bodies, in order, with `gap` units between collision
 * radii: each body that overlaps an earlier one is moved out of it as above.
 * @param {Array<{pos: {x: number, y: number}, radius: number}>} bodies - In drawn order
 * @param {number} gap - Clear space wanted between collision radii
 * @returns {Array<{x: number, y: number}>} A place for each body
 */
export function separateAll(bodies, gap) {
  const at = [];
  for (let k = 0; k < bodies.length; k++) {
    const me = bodies[k];
    const pos = { x: me.pos.x, y: me.pos.y };
    const clear = () =>
      at.every(
        (o, j) =>
          Math.hypot(pos.x - o.x, pos.y - o.y) >=
          me.radius + bodies[j].radius + gap
      );
    for (let pass = 0; pass < 50 && !clear(); pass++)
      for (let j = 0; j < k; j++) {
        const reach = me.radius + bodies[j].radius + gap;
        const dx = pos.x - at[j].x;
        const dy = pos.y - at[j].y;
        const d = Math.hypot(dx, dy);
        if (d >= reach) continue;
        const a = d > 1e-9 ? Math.atan2(dy, dx) : k * 2.399963;
        pos.x = at[j].x + Math.cos(a) * reach;
        pos.y = at[j].y + Math.sin(a) * reach;
      }
    const r0 = Math.hypot(pos.x, pos.y) || 1;
    const ux = pos.x / r0;
    const uy = pos.y / r0;
    for (let r = r0; !clear(); r += gap + 1) {
      pos.x = ux * r;
      pos.y = uy * r;
    }
    at.push({ x: pos.x, y: pos.y });
  }
  return at;
}
