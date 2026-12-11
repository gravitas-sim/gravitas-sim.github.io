// The Spanish shadow of weighing-the-stars-for-real: the loaders' path for it, a re-export from the one shared file (D-R10-218-02).
export { WEIGHING_THE_STARS_ES as default } from '../binary-masses-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/binary-masses-sequence.js')]),
    () => {}
  );
