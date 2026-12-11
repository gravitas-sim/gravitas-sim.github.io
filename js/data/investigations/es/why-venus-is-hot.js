// The Spanish lesson of why-venus-is-hot: the loaders' path for it, a re-export from this directory's one shared file (D-R10-81).
export { WHY_VENUS_IS_HOT as default } from './atmosphere-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/why-venus-is-hot.js'),
        () => import('../messages/why-venus-is-hot.js'),
      ]),
    () => {}
  );
