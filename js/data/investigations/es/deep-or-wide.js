// The Spanish shadow of deep-or-wide: the loaders' path for it, a re-export from the one shared file (D-R10-215-02).
export { DEEP_OR_WIDE_ES as default } from '../survey-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/survey-propose.js'),
        () => import('../messages/survey-sequence.js'),
      ]),
    () => {}
  );
