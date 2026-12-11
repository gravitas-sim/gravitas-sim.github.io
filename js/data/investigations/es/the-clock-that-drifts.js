// The Spanish shadow of the-clock-that-drifts: the loaders' path for it, a re-export from the one shared file (D-R10-226-05).
export { THE_CLOCK_THAT_DRIFTS_ES as default } from '../ttv-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/ttv-sequence.js')]),
    () => {}
  );
