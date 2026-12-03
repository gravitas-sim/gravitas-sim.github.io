// =============================================================================
// The slingshot test star
// -----------------------------------------------------------------------------
// Moved out of js/world/build.js unchanged, to keep that module under its size
// ceiling (tools/module-size-ceilings.json) while scenario corrections land.
// =============================================================================

/**
 * Fire the first star across the field of holes, and put every other body on a
 * circular orbit about them (Slingshot Gauntlet's `test_star_slingshot`).
 * @param {object} SETTINGS - The settings the scenario was built with
 * @param {object} lists - The engine's lists: stars, bh_list, neutron_stars,
 *   white_dwarfs, planets, gas_giants, asteroids
 */
export function fireSlingshotStar(
  SETTINGS,
  {
    stars,
    bh_list,
    neutron_stars,
    white_dwarfs,
    planets,
    gas_giants,
    asteroids,
  }
) {
  // The slingshot test star.
  //
  // Slingshot Gauntlet sets init_velocity and velocity_stddev to zero and asks
  // for one star, so every body in it - the star, fifteen planets, two gas
  // giants and ten asteroids - was placed at rest and fell straight into the
  // nearest of the five holes. Its card promises "a fast-moving star fired
  // through a black hole obstacle course"; what it built was a scenario in
  // which nothing was fired and nothing slingshotted.
  //
  // `test_star_slingshot` has been in DEFAULT_SETTINGS and set by that preset
  // all along, next to a comment saying it was "handled in initialization".
  // This is that handling.

  if (SETTINGS.test_star_slingshot && stars.length > 0) {
    const holes = [...bh_list, ...neutron_stars, ...white_dwarfs];
    const totalMass = holes.reduce((sum, h) => sum + (h.mass || 0), 0);
    const field = Math.max(
      120,
      ...holes.map(h => Math.hypot(h.pos.x, h.pos.y) + (h.radius || 0))
    );
    // Enter from beyond the field, aimed across it and offset from dead center
    // so the first hole deflects rather than swallows.
    const entry = field * 1.5;
    const star = stars[0];
    star.pos.x = -entry;
    // Offset from dead center so the holes deflect it rather than eat it.
    star.pos.y = field * 0.35;
    // Fast enough to cross rather than fall in, slow enough to be turned hard.
    // Measured against the engine over a grid of speeds and impact parameters:
    // at 1.15x the circular speed of the whole cluster the star is swallowed on
    // the first pass, and at 2.8x it barely bends, turning nine to twenty-one
    // degrees. 1.6x threads it - closest approach 49 units, a 95 degree
    // deflection, and it leaves the field after about seventy-five simulated
    // seconds.
    const v =
      totalMass > 0
        ? 1.6 * Math.sqrt((SETTINGS.gravitational_constant * totalMass) / field)
        : 20;
    star.vel.x = v;
    star.vel.y = 0;
    // Nothing else in the scene is meant to be stationary either: a field of
    // motionless targets is not an obstacle course, it is a queue.
    for (const body of [...planets, ...gas_giants, ...asteroids]) {
      const r = Math.hypot(body.pos.x, body.pos.y);
      if (!(r > 0) || totalMass <= 0) continue;
      const vCirc = Math.sqrt(
        (SETTINGS.gravitational_constant * totalMass) / r
      );
      body.vel.x = (-body.pos.y / r) * vCirc;
      body.vel.y = (body.pos.x / r) * vCirc;
    }
  }
}
