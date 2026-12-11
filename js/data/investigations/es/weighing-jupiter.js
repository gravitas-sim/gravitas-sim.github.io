// The Spanish lesson of weighing-jupiter: the loaders' path for it, a re-export from this directory's one shared file (D-R10-74).
export { WEIGHING_JUPITER as default } from './satellite-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/satellite-sequence.js'),
        () => import('../messages/satellite-sequence.js'),
      ]),
    () => {}
  );
