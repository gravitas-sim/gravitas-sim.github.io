// The Spanish shadow of from-star-to-remnant: the loaders' path for it, a re-export from the one shared file (D-R10-222-05).
export { FROM_STAR_TO_REMNANT_ES as default } from '../remnants-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/remnants-sequence.js')]),
    () => {}
  );
