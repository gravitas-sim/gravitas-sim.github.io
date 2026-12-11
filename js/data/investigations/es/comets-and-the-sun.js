// The Spanish lesson of comets-and-the-sun: the loaders' path for it, a re-export from the shared file (D-R10-206-02).
export { COMETS_AND_THE_SUN_ES as default } from '../planets-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/planets-sequence.js')]),
    () => {}
  );
