// The shell's behaviour; its markup is in the page (tools/shell.mjs), and the
// navigation works without this. Short on purpose: every route counts it.

import { EV_THEME_CHANGED, KEY_LOCALE, KEY_THEME } from './names.js';

const root = document.documentElement;
const store = (k, v) => {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch {
    /* storage blocked: the choice lasts until the page closes */
  }
  return null;
};

/** Apply a theme as js/theme.js does, without its catalog. */
export function applyTheme(id) {
  if (id === 'midnight') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', id);
  root.style.colorScheme = id === 'daylight' ? 'light' : 'dark';
}

/**
 * Wire the shell up.
 * @param {object} [o]
 * @param {string} [o.lang] - The language the page is in, where that is not
 *   the stored choice (its catalog could not be loaded)
 * @param {(lang: string) => void} [o.onLanguage] - Re-translate in place;
 *   without it the page reloads, and reads the stored choice as it opens
 * @param {(id: string) => void} [o.onTheme] - Apply a theme; the default
 *   sets the attribute and remembers it
 */
export function mountShell({ lang: shown, onLanguage, onTheme } = {}) {
  const head = document.querySelector('.gs-shell');
  if (!head) return;
  head.classList.add('gs-js');
  const toggle = head.querySelector('.gs-toggle');
  const controls = head.querySelector('.gs-controls');
  toggle.hidden = controls.hidden = false;

  // A lesson is Learn.
  if (head.classList.contains('gs-app')) {
    const sync = () => {
      const l = document.body.classList.contains('investigation-open');
      for (const a of head.querySelectorAll('.gs-nav a')) {
        if (a.dataset.dest === (l ? 'learn' : 'explore'))
          a.setAttribute('aria-current', l ? 'true' : 'page');
        else a.removeAttribute('aria-current');
      }
    };
    new MutationObserver(sync).observe(document.body, {
      attributeFilter: ['class'],
    });
  }

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    head.classList.toggle('is-open', open);
  });

  const lang = head.querySelector('[data-gs-lang]');
  // The stored choice, which an English-only page cannot follow.
  const want = shown || store(KEY_LOCALE) || root.lang;
  lang.value = want.startsWith('es') ? 'es' : 'en';
  lang.addEventListener('change', () => {
    store(KEY_LOCALE, lang.value);
    if (!onLanguage) return location.reload();
    const before = root.lang;
    root.lang = lang.value;
    // A language that could not be loaded leaves the page in the one it was
    // in, and the select says so.
    Promise.resolve(onLanguage(lang.value)).catch(() => {
      root.lang = before;
      lang.value = before.startsWith('es') ? 'es' : 'en';
    });
  });

  const theme = head.querySelector('[data-gs-theme]');
  const names = () => {
    for (const o of theme.options) {
      o.dataset.en ??= o.textContent;
      o.textContent = root.lang.startsWith('es') ? o.dataset.es : o.dataset.en;
    }
  };
  names();
  new MutationObserver(names).observe(root, { attributeFilter: ['lang'] });
  const saved = store(KEY_THEME);
  theme.value = saved || 'midnight';
  if (!theme.value) theme.value = 'midnight';
  if (!onTheme) applyTheme(theme.value);
  theme.addEventListener('change', () => {
    if (onTheme) return onTheme(theme.value);
    store(KEY_THEME, theme.value);
    applyTheme(theme.value);
  });
  window.addEventListener(EV_THEME_CHANGED, e => {
    theme.value = e.detail.theme;
  });
}
