// The Spanish lesson of plan-an-exposure: the loaders' path for it, a re-export from the one shared file (D-R10-210-02).
export { PLAN_AN_EXPOSURE_ES as default } from '../exposure-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/exposure-sequence.js')]),
    () => {}
  );
