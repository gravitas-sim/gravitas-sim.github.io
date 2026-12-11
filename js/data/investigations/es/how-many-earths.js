// How Many Earths?, in Spanish: the loaders' path, a re-export from the one shared file (D-R10-229-05).
export { HOW_MANY_EARTHS_ES as default } from '../occurrence-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/occurrence-sequence.js')]),
    () => {}
  );
