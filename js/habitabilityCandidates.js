// The three candidate planets of the closing habitable-zone instrument: data only.
import { t } from './i18n/index.js';

export const CANDIDATES = [
  {
    key: 'A',
    get name() {
      return t('hzW.planetA');
    },
    insolation: 1.05,
    radius: 1.0,
    facts: [
      'Rocky, about Earth’s size',
      'No atmosphere detected at current sensitivity',
      'Host star is quiet',
      'Nearly circular orbit',
    ],
    verdict:
      'Without an atmosphere there is nothing to hold heat or pressure, and liquid water on the surface would not be stable. The non-detection is not proof of no atmosphere, but it makes this the weakest of the three on the evidence available.',
  },
  {
    key: 'B',
    get name() {
      return t('hzW.planetB');
    },
    insolation: 0.95,
    radius: 1.1,
    facts: [
      'Rocky, slightly larger than Earth',
      'Atmosphere detected, composition not yet measured',
      'Host star is quiet',
      'Nearly circular orbit',
    ],
    verdict:
      'An atmosphere of unknown composition around a rocky planet receiving nearly Earth’s starlight, orbiting a star that is not stripping it. Nothing here shows the planet is habitable, but everything here is worth a spectrum.',
  },
  {
    key: 'C',
    get name() {
      return t('hzW.planetC');
    },
    insolation: 1.1,
    radius: 1.6,
    facts: [
      '1.6 Earth radii, likely a thick hydrogen envelope',
      'Atmosphere detected, very extended',
      'Host star flares frequently',
      'Nearly circular orbit',
    ],
    verdict:
      'At 1.6 Earth radii this is more likely to be a small gas-rich world than a rocky one, and a thick hydrogen envelope over a deep interior is not a surface where liquid water sits. The flaring star is a further complication. Interesting, but not the best first target.',
  },
];
