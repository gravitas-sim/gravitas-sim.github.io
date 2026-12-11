// The Spanish shadow of how-old-is-this-white-dwarf: the loaders' path for it, a re-export from the one shared file (D-R10-222-05).
export { HOW_OLD_IS_THIS_WHITE_DWARF_ES as default } from '../remnants-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/remnants-sequence.js')]),
    () => {}
  );
