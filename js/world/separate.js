// =============================================================================
// Starting apart: no two bodies begin in contact
// -----------------------------------------------------------------------------
// Two helpers the scenario builder uses for the corrected Coma Cluster and
// Stellar Nursery (SCENARIO_REVISIONS.md), the declaration that gives other
// generated scenes the same step, and the geometry applied once the bodies
// exist. None draws from the seeded generator, so the draws that follow are the
// ones the uncorrected build made.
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

/**
 * The declarations of the generated scenes that start with nothing in contact:
 * the Stellar Nursery and the four black-hole populations whose draws overlapped
 * (revision 2 in js/shareState.js). Each is one place step, `separate-overlaps`
 * with 10 units clear; the scene's other settings are its row's.
 */
const startApart = () => ({
  place: [{ rule: { name: 'separate-overlaps', params: { gap: 10 } } }],
});
export const START_APART = Object.freeze({
  'stellar-nursery': startApart(),
  'supermassive-bh': startApart(),
  'stellar-graveyard': startApart(),
  'compact-object-zoo': startApart(),
  'micro-bh-swarm': startApart(),
});

/**
 * Apply geometry that can only be set once the objects exist.
 * Called by initialize_simulation after the scenario has been populated.
 * @param {Object} SETTINGS - Live settings object
 * @param {Array} bh_list - The simulation's black holes
 */
export function applyPresetLayout(SETTINGS, bh_list) {
  if (SETTINGS.bh_layout !== 'parabolic-flyby') return;
  if (bh_list.length < 2) return;

  const sep = 700;
  const v = 120;
  bh_list[0].pos.x = -sep;
  bh_list[0].pos.y = 0;
  bh_list[1].pos.x = sep;
  bh_list[1].pos.y = 0;
  bh_list[0].vel.x = 0;
  bh_list[0].vel.y = v;
  bh_list[1].vel.x = 0;
  bh_list[1].vel.y = -v;
  // Jets point along the orbital axis: one up, one down
  bh_list[0].jet_orientation = Math.PI / 2;
  bh_list[1].jet_orientation = -Math.PI / 2;
}
