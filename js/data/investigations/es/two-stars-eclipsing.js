// The Spanish shadow of two-stars-eclipsing: the loaders' path for it, a re-export from the one shared file (D-R10-217-02).
export { TWO_STARS_ECLIPSING_ES as default } from '../binaries-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/binaries-sequence.js')]),
    () => {}
  );
