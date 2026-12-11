// The Spanish lesson of the-scale-of-the-solar-system: the loaders' path for it, a re-export from the shared file (D-R10-206-02).
export { THE_SCALE_OF_THE_SOLAR_SYSTEM_ES as default } from '../planets-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/planets-sequence.js')]),
    () => {}
  );
