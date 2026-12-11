// The Spanish shadow of planning-a-transit-campaign: the loaders' path for it, a re-export from the one shared file (D-R10-231-01).
export { PLANNING_A_TRANSIT_CAMPAIGN_ES as default } from '../exoplanet-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/campaign-sequence.js'),
        () => import('../messages/exoplanet-sequence.js'),
      ]),
    () => {}
  );
