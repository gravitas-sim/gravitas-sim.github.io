// The Spanish shadow of two-clusters-two-ages: the loaders' path for it, a re-export from the one shared file (D-R10-219-01).
export { TWO_CLUSTERS_TWO_AGES_ES as default } from '../cluster-sequence.js';

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/cluster-sequence.js')]),
    () => {}
  );
