// The Spanish lesson of what-a-crater-diameter-is-worth: the loaders' path for it, a re-export from this directory's one shared file (D-R10-85).
export { WHAT_A_CRATER_DIAMETER_IS_WORTH as default } from './measurement-sequence.js';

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
