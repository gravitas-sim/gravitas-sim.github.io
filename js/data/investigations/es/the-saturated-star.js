// The Spanish lesson of the-saturated-star: the loaders' path for it, a re-export from the one shared file (D-R10-211-01).
export { THE_SATURATED_STAR_ES as default } from '../saturated-star-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/saturated-star-sequence.js')]),
    () => {}
  );
