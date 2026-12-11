// The Spanish shadow of planet-or-not: the loaders' path for it, a re-export from the one shared file (D-R10-228-05).
export { PLANET_OR_NOT_ES as default } from '../vetting-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/vetting-sequence.js')]),
    () => {}
  );
