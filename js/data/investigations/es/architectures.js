// The Spanish shadow of architectures: the loaders' path for it, a re-export from the one shared file (D-R10-230-05).
export { ARCHITECTURES_ES as default } from '../imaging-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/imaging-sequence.js')]),
    () => {}
  );
