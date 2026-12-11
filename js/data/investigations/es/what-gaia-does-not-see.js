// The Spanish shadow of what-gaia-does-not-see: the loaders' path for it, a re-export from the one shared file (D-R10-233-08).
export { WHAT_GAIA_DOES_NOT_SEE_ES as default } from '../gaia-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/gaia-sequence.js')]),
    () => {}
  );
