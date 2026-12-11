// The Spanish lesson of moons-of-the-giants: the loaders' path for it, a re-export from the shared file (D-R10-206-02).
export { MOONS_OF_THE_GIANTS_ES as default } from '../planets-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/planets-sequence.js')]),
    () => {}
  );
