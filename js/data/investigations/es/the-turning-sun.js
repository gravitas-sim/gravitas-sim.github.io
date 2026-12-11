// The Spanish words of the-turning-sun: the loaders' path for it, a re-export from the shared file (D-R10-92).
export { THE_TURNING_SUN as default } from './atmosphere-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/atmosphere-sequence.js'),
        () => import('../messages/depth/atmosphere-sequence.js'),
        () => import('../messages/depth/two-greenhouse-models.js'),
        () => import('../messages/depth/why-venus-is-hot.js'),
        () => import('../messages/two-greenhouse-models.js'),
        () => import('../messages/why-venus-is-hot.js'),
      ]),
    () => {}
  );
