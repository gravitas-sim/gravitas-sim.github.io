// =============================================================================
// The words of the tables some instruments offer, in English
// -----------------------------------------------------------------------------
// Registered by js/binaryWidgets.js, js/energyWidgets.js, js/transitWidgets.js
// and js/stellarSpectraWidgets.js (binW.t.*, energyW.t.*, transitW.table.*,
// specW.table.*), so that the two rest catalogs, which are at their ceilings,
// do not grow.
// =============================================================================

export const EN_TABLES = {
  'binW.t.trails': 'Positions along the two trails, AU from the barycenter',
  'binW.t.col': '{name}, {axis} (AU)',
  'binW.t.a': 'Star A',
  'binW.t.b': 'Star B',
  'binW.t.star': 'Star',
  'binW.t.planet': 'Planet',
  'binW.t.companion': 'Companion',
  'binW.t.year': 'Year',
  'binW.t.sirius':
    'Positions of the faint companion relative to the bright star, AU',
  'energyW.t.path': 'The path drawn so far, km from the center of the planet',
  'energyW.t.time': 'Time since the launch (s)',
  'energyW.t.x': 'x (km)',
  'energyW.t.y': 'y (km)',
  'energyW.t.bars': 'The three bars (MJ per kg)',
  'energyW.t.pe': 'Energy of position',
  'energyW.t.history':
    'The three energies as drawn, oldest first, in the simulation’s own units',
  'energyW.t.sample': 'Sample',
  'energyW.t.escapes': 'Escape speed from each body at this starting distance',
  'energyW.t.escape': 'Escape speed from {body} (km/s)',
  // --- The evidence notebook ---------------------------------------------------
  // Every string a saved reading can print. The three `nb.kind.*` words separate
  // a number obtained from data, one a closed-form model predicts, and one read
  // from the simulation's own state, which is not a measurement at all.
  'transitW.table.flat': 'The level with no atmosphere (the dashed line)',
  'specW.table.from': 'wavelength from {from} Å (Å)',
  'specW.table.band': 'The shaded band of {feature}: its two edges',
};
