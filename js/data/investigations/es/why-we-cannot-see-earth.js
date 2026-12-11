// The Spanish shadow of why-we-cannot-see-earth: the loaders' path for it, a re-export from the one shared file (D-R10-230-05).
export { WHY_NOT_EARTH_ES as default } from '../imaging-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/imaging-sequence.js')]),
    () => {}
  );
