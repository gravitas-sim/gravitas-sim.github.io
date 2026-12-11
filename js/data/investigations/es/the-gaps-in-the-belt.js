// The Spanish lesson of the-gaps-in-the-belt: the loaders' path for it, a re-export from this directory's one shared file (D-R10-74).
export { THE_GAPS_IN_THE_BELT as default } from './satellite-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/satellite-sequence.js'),
        () => import('../messages/satellite-sequence.js'),
      ]),
    () => {}
  );
