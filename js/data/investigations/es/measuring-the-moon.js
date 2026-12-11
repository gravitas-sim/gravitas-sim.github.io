// The Spanish lesson of measuring-the-moon: the loaders' path for it, a re-export from this directory's one shared file (D-R10-67).
export { MEASURING_THE_MOON as default } from './measurement-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/measuring-the-moon.js'),
        () => import('../messages/measuring-the-moon.js'),
      ]),
    () => {}
  );
