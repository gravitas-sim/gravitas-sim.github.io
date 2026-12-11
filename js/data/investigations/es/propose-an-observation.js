// The Spanish shadow of propose-an-observation: the loaders' path for it, a re-export from the one shared file (D-R10-215-02).
export { PROPOSE_AN_OBSERVATION_ES as default } from '../survey-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/survey-propose.js'),
        () => import('../messages/survey-sequence.js'),
      ]),
    () => {}
  );
