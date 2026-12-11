// The Spanish words of ios-fire: a re-export of the shared file (Prompt 204 part 2).
export { IOS_FIRE as default } from './satellite-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/satellite-sequence.js')]),
    () => {}
  );
