// The Spanish lesson of counts-to-magnitudes: the loaders' path for it, a re-export from the one shared file (Prompt 212).
export { COUNTS_TO_MAGNITUDES_ES as default } from '../photometric-calibration-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/photometric-calibration-sequence.js'),
      ]),
    () => {}
  );
