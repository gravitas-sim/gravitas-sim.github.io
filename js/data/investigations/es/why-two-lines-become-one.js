// The Spanish lesson of why-two-lines-become-one: the loaders' path for it, a re-export from the one shared file (D-R10-213-02).
export { WHY_TWO_LINES_BECOME_ONE_ES as default } from '../spectrograph-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/spectrograph-sequence.js')]),
    () => {}
  );
