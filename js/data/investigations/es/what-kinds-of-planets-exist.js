// The Spanish shadow of what-kinds-of-planets-exist: the loaders' path for it, a re-export from the one shared file (D-R10-231-01).
export { WHAT_KINDS_OF_PLANETS_EXIST_ES as default } from '../exoplanet-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/campaign-sequence.js'),
        () => import('../messages/exoplanet-sequence.js'),
      ]),
    () => {}
  );
