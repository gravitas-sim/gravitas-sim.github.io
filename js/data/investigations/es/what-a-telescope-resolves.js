// The Spanish lesson of what-a-telescope-resolves: the loaders' path for it, a re-export from the one shared file (D-R10-208-02).
export { WHAT_A_TELESCOPE_RESOLVES_ES as default } from '../telescope-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/telescope-sequence.js')]),
    () => {}
  );
