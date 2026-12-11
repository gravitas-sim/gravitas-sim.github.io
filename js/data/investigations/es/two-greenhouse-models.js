// The Spanish lesson of two-greenhouse-models: the loaders' path for it, a re-export from this directory's one shared file (D-R10-81).
export { TWO_GREENHOUSE_MODELS as default } from './atmosphere-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/two-greenhouse-models.js'),
        () => import('../messages/two-greenhouse-models.js'),
      ]),
    () => {}
  );
