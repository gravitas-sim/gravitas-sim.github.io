// The Spanish shadow of the-metallicity-term: the loaders' path for it, a re-export from the one shared file of Prompt 223.
export { THE_METALLICITY_TERM_ES as default } from '../variables-ii-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/variables-ii-sequence.js')]),
    () => {}
  );
