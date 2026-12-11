// The Spanish shadow of why-the-period-is-wrong: the loaders' path for it, a re-export from the one shared file (D-R10-214-02).
export { WHY_THE_PERIOD_IS_WRONG_ES as default } from '../strategy-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/strategy-sequence.js')]),
    () => {}
  );
