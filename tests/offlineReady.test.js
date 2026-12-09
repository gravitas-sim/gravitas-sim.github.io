// =============================================================================
// Offline readiness, said once, and a first-install failure said truthfully
// -----------------------------------------------------------------------------
// The page's half of the service worker (js/offline.js) is driven here with a
// fake worker and a fake registration, the way tests/offlineTiers.test.js
// drives the worker's half with a fake cache. Two things are held:
//
//   1. When the FIRST-EVER install has finished (the worker has activated, has
//      taken the page, and its own status reply says coreComplete) the student
//      is told once, in their language, that the app can be opened without a
//      connection. It is not said on an upgrade, not again after a reload, not
//      while the install is incomplete, and not where there is no worker.
//   2. When an install is rejected the console says what is true: for a first
//      install there is no current version to be "still complete", and the
//      next visit tries again; for an upgrade the old wording stands.
// =============================================================================
import {
  describe,
  test,
  expect,
  beforeEach,
  afterEach,
  jest,
} from '@jest/globals';

import { readFileSync } from 'node:fs';
import { initOffline } from '../js/offline.js';
import { offlineReady } from '../js/notify.js';
import { setLocale } from '../js/i18n/index.js';
import { EN } from '../js/i18n/en.js';
import { ES } from '../js/i18n/es.js';

const READY = 'offline.ready';

/** A MessageChannel that answers in the same tick; jsdom has none of its own. */
class FakeChannel {
  constructor() {
    this.port1 = { onmessage: null };
    this.port2 = {
      postMessage: data => {
        queueMicrotask(() => this.port1.onmessage?.({ data }));
      },
    };
  }
}

/** A worker whose status reply is `reply` (null: never answers). */
function fakeWorker(reply) {
  const worker = new EventTarget();
  worker.state = 'installing';
  worker.postMessage = (message, ports) => {
    if (message.type === 'status' && reply && ports?.[0]) {
      ports[0].postMessage(reply);
    }
  };
  return worker;
}

/**
 * The page's navigator.serviceWorker and the registration register() returns.
 * `active` is a worker that already existed, `controller` whether this page
 * was opened under one.
 */
function fakeBrowser({ active = null, controlled = false, reply } = {}) {
  const container = new EventTarget();
  const installing = fakeWorker(reply);
  const previous = active ? fakeWorker({ coreComplete: true }) : null;
  const registration = Object.assign(new EventTarget(), {
    installing,
    waiting: null,
    active: previous,
  });
  container.controller = controlled ? previous : null;
  container.register = jest.fn(async () => registration);
  return { container, registration, installing, previous };
}

/** The install finishes: the worker activates and claims the page. */
function activate({ container, installing }) {
  installing.state = 'activated';
  container.controller = installing;
  container.dispatchEvent(new Event('controllerchange'));
}

/** The install is rejected. */
function reject({ registration, installing }) {
  registration.dispatchEvent(new Event('updatefound'));
  installing.state = 'redundant';
  installing.dispatchEvent(new Event('statechange'));
}

const settle = async () => {
  for (let i = 0; i < 20; i += 1) await new Promise(r => setTimeout(r, 0));
};

const spoken = () => document.getElementById('srStatus').textContent.trim();
const toastText = () =>
  document.querySelector('.toast.is-visible')?.textContent ?? '';

let realServiceWorker;
let warn;

beforeEach(async () => {
  document.body.innerHTML =
    '<p id="srStatus" role="status" aria-live="polite"></p>' +
    '<div id="updateBadge" hidden></div>';
  global.MessageChannel = FakeChannel;
  window.requestIdleCallback = () => 0;
  realServiceWorker = Object.getOwnPropertyDescriptor(
    Navigator.prototype,
    'serviceWorker'
  );
  warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  await setLocale('en', { persist: false });
});

afterEach(() => {
  delete navigator.serviceWorker;
  if (realServiceWorker) {
    Object.defineProperty(
      Navigator.prototype,
      'serviceWorker',
      realServiceWorker
    );
  }
  warn.mockRestore();
  jest.restoreAllMocks();
});

const withBrowser = browser =>
  Object.defineProperty(navigator, 'serviceWorker', {
    value: browser.container,
    configurable: true,
  });

describe('the strings', () => {
  test('the signal is worded in both languages, briefly, with no placeholder', () => {
    for (const dict of [EN, ES]) {
      expect(typeof dict[READY]).toBe('string');
      expect(dict[READY].length).toBeGreaterThan(10);
      expect(dict[READY].length).toBeLessThan(90);
      expect(dict[READY]).not.toMatch(/[{}]/);
    }
    expect(ES[READY]).not.toBe(EN[READY]);
  });
});

describe('the wiring', () => {
  test("the coordinator passes the application's own voice to the worker registration", () => {
    const main = readFileSync(
      new URL('../js/main.js', import.meta.url),
      'utf8'
    );
    expect(main).toMatch(/initOffline\(\{ ready: offlineReady \}\)/);
    expect(main).toMatch(
      /import \{[^}]*offlineReady[^}]*\} from '\.\/notify\.js'/
    );
  });

  test('the offline module imports nothing: the voice comes in, so it stays a services module', () => {
    const src = readFileSync(
      new URL('../js/offline.js', import.meta.url),
      'utf8'
    );
    expect(src).not.toMatch(/^\s*import\s/m);
    expect(src).not.toMatch(/import\(/);
  });

  test('asked for nothing, it says nothing and does not throw', async () => {
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    withBrowser(browser);
    await initOffline();
    activate(browser);
    await settle();
    expect(spoken()).toBe('');
  });
});

describe('a first install that completes', () => {
  test('says once, politely, that the app can be opened offline', async () => {
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    expect(spoken()).toBe('');

    activate(browser);
    await settle();

    expect(spoken()).toBe(EN[READY]);
    expect(toastText()).toBe(EN[READY]);
    // Nothing took the reader's place: the signal never moves focus.
    expect(document.activeElement).toBe(document.body);
    // And it is not an update: that badge stays hidden.
    expect(document.getElementById('updateBadge').hidden).toBe(true);
  });

  test('speaks Spanish when the interface is in Spanish', async () => {
    await setLocale('es', { persist: false });
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    activate(browser);
    await settle();
    expect(spoken()).toBe(ES[READY]);
    expect(toastText()).toBe(ES[READY]);
  });

  test('is not said again: a reload is a controlled page with nothing to claim', async () => {
    const first = fakeBrowser({ reply: { coreComplete: true } });
    withBrowser(first);
    await initOffline({ ready: offlineReady });
    activate(first);
    await settle();
    expect(spoken()).toBe(EN[READY]);

    // The next visit: the worker is active and controls the page from the
    // start, so no controllerchange follows and nothing is remembered or needed.
    document.getElementById('srStatus').textContent = '';
    document.querySelector('.toast')?.classList.remove('is-visible');
    const second = fakeBrowser({
      active: true,
      controlled: true,
      reply: { coreComplete: true },
    });
    withBrowser(second);
    await initOffline({ ready: offlineReady });
    await settle();
    expect(spoken()).toBe('');
    expect(toastText()).toBe('');
  });

  test('is said once even if the worker claims the page twice', async () => {
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    activate(browser);
    await settle();
    document.getElementById('srStatus').textContent = '';
    browser.container.dispatchEvent(new Event('controllerchange'));
    await settle();
    expect(spoken()).toBe('');
  });
});

describe('what is not a first install that has completed', () => {
  test('an upgrade, with a complete version already there, says nothing', async () => {
    const browser = fakeBrowser({
      active: true,
      controlled: true,
      reply: { coreComplete: true },
    });
    withBrowser(browser);
    // The swap reloads the page, which jsdom cannot do and says so.
    jest.spyOn(console, 'error').mockImplementation(() => {});
    await initOffline({ ready: offlineReady });
    activate(browser);
    await settle();
    expect(spoken()).toBe('');
    expect(toastText()).toBe('');
  });

  test('a page opened past its worker (a forced reload) that is claimed again says nothing', async () => {
    const browser = fakeBrowser({
      active: true,
      controlled: false,
      reply: { coreComplete: true },
    });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    activate(browser);
    await settle();
    expect(spoken()).toBe('');
    expect(toastText()).toBe('');
  });

  test('a worker that does not say its core is complete says nothing', async () => {
    for (const reply of [{ coreComplete: false }, {}, null]) {
      document.getElementById('srStatus').textContent = '';
      const browser = fakeBrowser({ reply });
      withBrowser(browser);
      await initOffline({ ready: offlineReady });
      // A worker that never answers is given its three seconds in the module;
      // the fake clock is the test's, so the answer is simply absent.
      const waiting = settle();
      activate(browser);
      await waiting;
      expect(spoken()).toBe('');
    }
  });

  test('an install that never finishes says nothing', async () => {
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    reject(browser);
    await settle();
    expect(spoken()).toBe('');
    expect(toastText()).toBe('');
  });
});

describe('where there is no worker', () => {
  test('a browser without service workers says nothing, and nothing throws', async () => {
    delete navigator.serviceWorker;
    await expect(initOffline({ ready: offlineReady })).resolves.toBeUndefined();
    await settle();
    expect(spoken()).toBe('');
    expect(toastText()).toBe('');
    expect(warn).not.toHaveBeenCalled();
  });

  test('a registration that resolves with nothing (workers blocked) says nothing', async () => {
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    browser.container.register = jest.fn(async () => undefined);
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    activate(browser);
    await settle();
    expect(spoken()).toBe('');
  });

  test('a registration that is refused keeps the existing "unavailable" path', async () => {
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    browser.container.register = jest.fn(async () => {
      throw new Error('blocked');
    });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    activate(browser);
    await settle();
    expect(spoken()).toBe('');
    expect(warn).toHaveBeenCalledWith(
      '[gravitas] offline support unavailable:',
      'blocked'
    );
  });
});

describe('an install that is rejected', () => {
  test('a first install is not said to have a complete version, and is retried', async () => {
    const browser = fakeBrowser({ reply: { coreComplete: true } });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    reject(browser);

    expect(warn).toHaveBeenCalledTimes(1);
    const said = warn.mock.calls[0].join(' ');
    expect(said).toMatch(/offline copy could not be completed/);
    expect(said).toMatch(/next visit/);
    expect(said).not.toMatch(/current one is still complete/);
    expect(said).not.toMatch(/new version/);
  });

  test('an upgrade keeps the old wording: the current version is still complete', async () => {
    const browser = fakeBrowser({
      active: true,
      controlled: true,
      reply: { coreComplete: true },
    });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    reject(browser);

    expect(warn).toHaveBeenCalledTimes(1);
    const said = warn.mock.calls[0].join(' ');
    expect(said).toMatch(/a new version failed to install and was discarded/);
    expect(said).toMatch(/the current one is still complete/);
  });

  test('a rejected upgrade seen from a page the worker does not control still keeps the old wording', async () => {
    const browser = fakeBrowser({
      active: true,
      controlled: false,
      reply: { coreComplete: true },
    });
    withBrowser(browser);
    await initOffline({ ready: offlineReady });
    reject(browser);
    expect(warn.mock.calls[0].join(' ')).toMatch(
      /the current one is still complete/
    );
  });
});
