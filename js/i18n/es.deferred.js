// The deferred catalog as one object: ./es.opening.js and ./es.rest.js together. The page loads the two apart (js/i18n/deferredMessages.js); tests and tools that want every deferred message import this.
import { ES_OPENING } from './es.opening.js';
import { ES_REST } from './es.rest.js';

export const ES_DEFERRED = { ...ES_OPENING, ...ES_REST };
