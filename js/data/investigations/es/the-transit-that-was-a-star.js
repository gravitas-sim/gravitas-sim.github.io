// The Spanish shadow of the-transit-that-was-a-star: the loaders' path for it, a re-export from the one shared file (D-R10-231-01).
export { THE_TRANSIT_THAT_WAS_A_STAR_ES as default } from '../exoplanet-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/campaign-sequence.js'),
        () => import('../messages/exoplanet-sequence.js'),
      ]),
    () => {}
  );
