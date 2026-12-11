// The Spanish words of tides-that-move-the-moon: a re-export of the shared file (Prompt 204 part 2).
export { TIDES_THAT_MOVE_THE_MOON as default } from './satellite-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/satellite-sequence.js'),
        () => import('../messages/satellite-sequence.js'),
      ]),
    () => {}
  );
