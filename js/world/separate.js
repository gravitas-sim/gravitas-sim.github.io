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
 * With `order` 'heaviest-first' the heavier body is placed first and stays
 * where it is, so a light body that starts inside a black hole is the one
 * that moves; the places are still returned in the bodies' own order.
 * @param {Array<{pos: {x: number, y: number}, radius: number, mass?: number}>} bodies - In drawn order
 * @param {number} gap - Clear space wanted between collision radii
 * @param {string} [order] - 'heaviest-first', or the drawn order when absent
 * @returns {Array<{x: number, y: number}>} A place for each body
 */
export function separateAll(bodies, gap, order) {
  const seq = bodies.map((_, k) => k);
  if (order === 'heaviest-first')
    seq.sort((a, b) => bodies[b].mass - bodies[a].mass || a - b);
  const at = [];
  const done = [];
  for (const k of seq) {
    const me = bodies[k];
    at[k] = pushApart(
      { x: me.pos.x, y: me.pos.y },
      done.map(j => at[j]),
      i => me.radius + bodies[done[i]].radius + gap,
      k * 2.399963,
      gap + 1
    );
    done.push(k);
  }
  return at;
}

/**
 * The declarations of the generated scenes that start with nothing in contact:
 * the Stellar Nursery and the seven black-hole populations whose draws overlapped
 * (revision 2 in js/shareState.js). Each is one place step, `separate-overlaps`
 * with 10 units clear; the scene's other settings are its row's.
 */
const startApart = order => ({
  place: [
    {
      rule: {
        name: 'separate-overlaps',
        params: order ? { gap: 10, order } : { gap: 10 },
      },
    },
  ],
});
export const START_APART = Object.freeze({
  'stellar-nursery': startApart(),
  'supermassive-bh': startApart(),
  'stellar-graveyard': startApart(),
  'compact-object-zoo': startApart(),
  'micro-bh-swarm': startApart(),
  'intermediate-mass-bh': startApart(),
  'galactic-center': startApart(),
  'galactic-collision': startApart('heaviest-first'),
});

/**
 * Apply geometry that can only be set once the objects exist: the
 * `bh_layout` setting names it (js/platform/scenario.js lists the values).
 * Called by initialize_simulation after the scenario has been populated. Each
 * layout draws nothing from the seeded generator.
 *
 * - `parabolic-flyby`: two holes 1,400 units apart passing each other.
 * - `square-corners`: four holes at the corners of a square of side 600 units,
 *   the stars in a cluster at its centre (Vogel's spiral, 18 units to the
 *   square root of the star's rank), every body then moved out of contact.
 * - `expanding-shell`: the planets, giants and asteroids on an annulus 60 to
 *   240 units about the first neutron star, each moving straight out with a
 *   speed in proportion to its distance (`init_velocity` at 180 units: the
 *   homologous expansion of ejecta), the neutron star where it was built.
 * @param {Object} SETTINGS - Live settings object
 * @param {Array} bh_list - The simulation's black holes
 * @param {Object} [lists] - The other lists (stars, planets, gas_giants,
 *   asteroids, neutron_stars) the square and the shell place
 */
export function applyPresetLayout(SETTINGS, bh_list, lists = {}) {
  const layout = SETTINGS.bh_layout;
  if (layout === 'square-corners' && bh_list.length === 4) {
    const S = 300;
    bh_list.forEach((h, i) => {
      h.pos.x = i % 3 === 0 ? -S : S;
      h.pos.y = i < 2 ? -S : S;
      h.vel.x = h.vel.y = 0;
    });
    const stars = lists.stars ?? [];
    stars.forEach((b, k) => {
      const r = 18 * Math.sqrt(k + 0.5);
      b.pos.x = r * Math.cos(k * 2.399963);
      b.pos.y = r * Math.sin(k * 2.399963);
    });
    const all = [...bh_list, ...stars, ...Object.values(lists).flat()];
    const fixed = [...new Set(all)];
    const at = separateAll(fixed, 4);
    fixed.forEach((b, k) => ([b.pos.x, b.pos.y] = [at[k].x, at[k].y]));
    return;
  }
  if (layout === 'expanding-shell' && lists.neutron_stars?.length) {
    const [core] = lists.neutron_stars;
    const shell = [lists.planets, lists.gas_giants, lists.asteroids].flatMap(
      l => l ?? []
    );
    shell.forEach((b, k) => {
      const r = Math.sqrt(3600 + (57600 - 3600) * ((k + 0.5) / shell.length));
      const a = k * 2.399963;
      const v = (SETTINGS.init_velocity * r) / 180;
      b.pos.x = core.pos.x + r * Math.cos(a);
      b.pos.y = core.pos.y + r * Math.sin(a);
      b.vel.x = core.vel.x + v * Math.cos(a);
      b.vel.y = core.vel.y + v * Math.sin(a);
    });
    const kept = [core, ...shell];
    const at = separateAll(kept, 4);
    kept.forEach((b, k) => ([b.pos.x, b.pos.y] = [at[k].x, at[k].y]));
    return;
  }
  if (layout !== 'parabolic-flyby') return;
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
