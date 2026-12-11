// The Spanish shadow of when-a-star-explodes: the loaders' path for it, a re-export from the one shared file (D-R10-224-01).
export { WHEN_A_STAR_EXPLODES_ES as default } from '../stellar-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/stellar-sequence.js')]),
    () => {}
  );
