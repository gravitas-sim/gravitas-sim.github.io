// The Spanish shadow of how-far-and-how-sure: the loaders' path for it, a re-export from the one shared file (D-R10-233-08).
export { HOW_FAR_AND_HOW_SURE_ES as default } from '../gaia-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/gaia-sequence.js')]),
    () => {}
  );
