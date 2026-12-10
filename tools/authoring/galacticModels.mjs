// =============================================================================
// The galactic investigations' expected values, from the galactic kernel
// -----------------------------------------------------------------------------
// Each is the value a lesson writes as a literal, recomputed from the model the
// instrument draws (js/galactic/model.js over js/kernels/galactic, and the
// three Gaia / rotation-curve packs), in the unit the step asks for.
// tools/authoring/modelChecked.mjs spreads GALACTIC_MODELS into MODELS;
// tests/galacticInvestigations.test.js also reads GALACTIC_VALUES. Node only.
// =============================================================================

import { galacticPack } from './galacticPacks.mjs';
import {
  solarStars,
  clusterRows,
  rotationPoints,
  solarFacts,
  oortFacts,
  massFacts,
  clusterFacts,
  memberMeans,
} from '../../js/galactic/model.js';
import { curveAt } from '../../js/kernels/galactic/index.js';

const stars = solarStars(galacticPack('solar'));
const rows = clusterRows(galacticPack('cluster'));
const points = rotationPoints(galacticPack('rotation'));

const R0 = 8.3;
const members = () => {
  const f = clusterFacts(rows, 3, 0.5);
  return { f, m: memberMeans(rows, f.p, 0.5) };
};

/** The values behind the lessons' literals and validators. */
export const GALACTIC_VALUES = {
  sun100: frame => solarFacts(stars, { maxPc: 100, frame }),
  sun1000: () => solarFacts(stars, { maxPc: 1000 }),
  oort: () => oortFacts(stars, 'distance'),
  oortFlat: () => oortFacts(stars, 'none'),
  fitHalo: () => massFacts(points, null, 'halo'),
  fitStars: () => massFacts(points, null, 'stars'),
  atSun: model => curveAt(R0, model),
  cluster: (dims = 3, threshold = 0.5) => {
    const f = clusterFacts(rows, dims, threshold);
    return { ...f, means: memberMeans(rows, f.p, threshold) };
  },
};

export const GALACTIC_MODELS = {
  'cluster-membership/internal-velocity': {
    via: 'the fit’s cluster spread in proper motion × 4.74047 × the members’ distance, km/s',
    value: () => 4.74047 * members().f.sigmaPm * (1 / members().m.mean[2]),
  },
  'cluster-membership/expected-field': {
    via: 'js/kernels/galactic/membership.js: stars in the table less the expected members (sum of probabilities)',
    value: () => rows.length - members().f.expected,
  },
};
