// The Spanish lesson of a-binary-stars-orbit: the loaders' path for it, a re-export from this directory's shared file of the three image lessons (D-R10-67).
export { A_BINARY_STARS_ORBIT as default } from './measurement-images.js';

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
