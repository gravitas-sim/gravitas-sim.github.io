// The Spanish lesson of how-fast-does-it-spin: the loaders' path for it, a re-export from this directory's one shared file (D-R10-74).
export { HOW_FAST_DOES_IT_SPIN as default } from './satellite-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/satellite-sequence.js'),
        () => import('../messages/satellite-sequence.js'),
      ]),
    () => {}
  );
