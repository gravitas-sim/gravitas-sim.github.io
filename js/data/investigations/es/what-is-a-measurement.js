// The Spanish lesson of what-is-a-measurement: the loaders' path for it, a re-export from this directory's one shared file (D-R10-67).
export { WHAT_IS_A_MEASUREMENT as default } from './measurement-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/measurement-images.js'),
        () => import('../messages/depth/measurement-sequence.js'),
        () => import('../messages/depth/measuring-the-moon.js'),
        () => import('../messages/measurement-images.js'),
        () => import('../messages/measurement-sequence.js'),
        () => import('../messages/measuring-the-moon.js'),
      ]),
    () => {}
  );
