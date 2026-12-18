// =============================================================================
// The power-law gravity instruments' words, in English
// -----------------------------------------------------------------------------
// Registered by js/powerLawLab.js when the family loads, so no other page
// carries them. plW.* ids. The same keys are in es.powerLaw.js. The numbers in
// a row keep the digits the lab prints (toFixed): the catalog carries the
// words around them.
// =============================================================================

export const EN_POWERLAW = {
  // The four instruments
  'plW.precession.title': 'Does the ellipse close?',
  'plW.precession.note':
    'One planet on a mildly eccentric orbit, started at the same place every time. The reference radius is {r0}, and at that radius the pull is exactly Newtonian no matter what n is — so moving n changes the shape of the field, not its strength.',
  'plW.refinement.title': 'Is the turning real, or is it the computer?',
  'plW.refinement.note':
    'The same orbit, integrated four times at four different timesteps. Integration error depends on the timestep. A property of the force law does not.',
  'plW.kepler.title': 'How period depends on distance',
  'plW.kepler.note':
    'Six circular orbits, each launched at the correct circular speed for the law that is switched on — not at the Newtonian one, which would not be a circle. Their periods are timed, not calculated.',
  'plW.conservation.title': 'What has not changed',
  'plW.conservation.note':
    'Three unequal masses, all of them free to move, run under whatever law is selected. Two of these numbers do not care what n is, and that is the result.',
  // The exponent control and its presets
  'plW.control.n': 'Force-law exponent n',
  'plW.preset.newton':
    'Newton. The control: a closed ellipse that does not turn.',
  'plW.preset.shallow': 'Shallower than Newton. The orbit turns backwards.',
  'plW.preset.near':
    'Two and a half percent steeper than Newton, and already visible.',
  'plW.preset.steeper':
    'Steeper. The ellipse turns about forty degrees every time round.',
  'plW.preset.steep':
    'Steep enough that the orbit never looks like it is closing.',
  // The reference radius, as a phrase
  'plW.r0.text': '{au} AU ({sim} simulation length units)',
  // The rows
  'plW.row.n': 'Force-law exponent n',
  'plW.row.r0': 'Reference radius r₀',
  'plW.row.pull': 'At r₀ the pull is',
  'plW.value.pull': 'exactly Newtonian, for every n',
  'plW.row.precession': 'Measured precession',
  'plW.unit.perPeriod': '° per radial period',
  'plW.value.missing': 'not measured — too few passages in this run',
  'plW.value.notMeasured': 'not measured',
  'plW.row.estimate': 'Near-circular estimate (approximation)',
  'plW.row.diff': 'Measurement minus estimate',
  'plW.value.share': '{pct}% of it',
  'plW.row.ecc': 'Orbit eccentricity',
  'plW.value.ecc': '{e} — the estimate is only exact for a circle',
  'plW.row.slope': 'Measured slope of log P against log r',
  'plW.row.expected': 'Predicted slope (n+1)/2',
  'plW.row.residual': 'Worst fit residual',
  'plW.row.orbit': '  orbit at {r} AU',
  'plW.value.period': 'period {p} simulation seconds',
  'plW.row.momentum': 'Linear momentum drift',
  'plW.value.ofTotal': '{v} of total |p|',
  'plW.row.angular': 'Angular momentum drift',
  'plW.value.relative': '{v} relative',
  'plW.row.energy': 'Energy drift, correct potential',
  'plW.row.energyFrom': 'Energy is computed from',
  'plW.value.energyFrom': 'Φ(r) = −GM r₀^(n−2) / ((n−1) r^(n−1)), not −GM/r',
  'plW.row.timestep': '  timestep {dt}',
  'plW.row.spread': 'Spread across all four',
  // The drawings and their tables
  'plW.canvas.precessionNone': 'precession not measured',
  'plW.canvas.perPeriod': '{deg}° per radial period',
  'plW.canvas.noPrecession': 'no precession measured at this exponent',
  'plW.canvas.noOrbits': 'no orbits completed at this exponent',
  'plW.canvas.slopeNone': 'slope not measured',
  'plW.canvas.slope': 'slope {slope}',
  'plW.canvas.roundoff': 'round-off',
  'plW.bar.momentum': 'momentum',
  'plW.bar.angular': 'angular momentum',
  'plW.bar.energy': 'energy',
  'plW.table.refinement.caption': 'Force-law exponent n = {n}',
  'plW.table.refinement.dt': 'Timestep dt',
  'plW.table.refinement.deg': 'Measured precession (°)',
  'plW.table.conservation.caption': 'Bars from the top: {list}',
  'plW.table.conservation.bar': 'Bar, from the top',
  'plW.table.conservation.drift': 'Drift',
};
