// The Spanish lesson of how-hot-is-the-day-side: the loaders' path for it, a re-export from this directory's one shared file (D-R10-202-01).
export { HOW_HOT_IS_THE_DAY_SIDE as default } from './atmosphere-sequence.js';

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
