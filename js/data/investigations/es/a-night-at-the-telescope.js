// The Spanish shadow of a-night-at-the-telescope: the loaders' path for it, a re-export from the one shared file (D-R10-216-01).
export { A_NIGHT_AT_THE_TELESCOPE_ES as default } from '../observing-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/from-photons-sequence.js'),
        () => import('../messages/observing-sequence.js'),
      ]),
    () => {}
  );
