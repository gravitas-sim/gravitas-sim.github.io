// =============================================================================
// Starting apart: no two bodies begin in contact
// -----------------------------------------------------------------------------
// Two helpers the scenario builder uses for the corrected Coma Cluster and
// Stellar Nursery (SCENARIO_REVISIONS.md). Neither draws from the seeded
// generator, so the draws that follow are the ones the uncorrected build made.
// =============================================================================

/**
 * Move `pos` out of every placed point closer than its reach: straight out of
 * the first one it overlaps, and if that does not settle, along its own ray from
 * the origin until it is clear. Mutates `pos`.
 * @param {{x: number, y: number}} pos - The new point (moved in place)
 * @param {Array<{x: number, y: number}>} placed - Points already placed
 * @param {function(number): number} reach - The least distance to placed[j]
 * @param {number} theta - A direction to use when a point lies on a placed one
 * @param {number} [step] - How far each step of the walk outward goes
 * @returns {{x: number, y: number}} A copy of the final point
 */
export function pushApart(pos, placed, reach, theta, step = 1) {
  const clear = () =>
    placed.every((o, j) => Math.hypot(pos.x - o.x, pos.y - o.y) >= reach(j));
  for (let pass = 0; pass < 50 && !clear(); pass++)
    placed.forEach((o, j) => {
      const d = Math.hypot(pos.x - o.x, pos.y - o.y);
      if (d >= reach(j)) return;
      const a = d > 1e-9 ? Math.atan2(pos.y - o.y, pos.x - o.x) : theta;
      pos.x = o.x + Math.cos(a) * reach(j);
      pos.y = o.y + Math.sin(a) * reach(j);
    });
  const r0 = Math.hypot(pos.x, pos.y) || 1;
  const [ux, uy] = [pos.x / r0, pos.y / r0];
  for (let r = r0; !clear(); r += step) [pos.x, pos.y] = [ux * r, uy * r];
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
  bodies.forEach((me, k) =>
    at.push(
      pushApart(
        { x: me.pos.x, y: me.pos.y },
        at,
        j => me.radius + bodies[j].radius + gap,
        k * 2.399963,
        gap + 1
      )
    )
  );
  return at;
}
