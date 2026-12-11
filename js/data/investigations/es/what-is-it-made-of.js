// The Spanish shadow of what-is-it-made-of: the loaders' path for it, a re-export from the one shared file (D-R10-227-05).
export { WHAT_IS_IT_MADE_OF_ES as default } from '../joint-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/joint-sequence.js')]),
    () => {}
  );
