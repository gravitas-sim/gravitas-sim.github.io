// The deferred catalog as one object: ./en.opening.js and ./en.rest.js together. The page loads the two apart (js/i18n/deferredMessages.js); tests and tools that want every deferred message import this.
import { EN_OPENING } from './en.opening.js';
import { EN_REST } from './en.rest.js';

export const EN_DEFERRED = { ...EN_OPENING, ...EN_REST };
