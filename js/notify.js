// =============================================================================
// Notifications
// -----------------------------------------------------------------------------
// A toast and a screen-reader live region. Two functions with no dependency on
// anything in the application - they take a string and touch the DOM.
//
// They lived in js/controls.js, which is a large module full of button wiring,
// and js/share.js and js/exportDialog.js imported them from there. Since
// js/controls.js imports both of those modules back, a call to toast() was
// enough to close an import cycle. Nothing else about them has changed.
// =============================================================================

import { t } from './i18n/index.js';
import { DOM_TOAST } from './names.js';

// --- Screen-reader announcements ---------------------------------------------
// The canvas is opaque to assistive technology, so anything that only shows up
// visually gets mirrored into a polite live region.

/**
 * Announce a state change to screen readers. The same words again gain or drop
 * a trailing no-break space, so they are read again; `again` false drops a
 * repeat instead. An empty message clears. `region` (an element or id) is the
 * page's own live region, the shared #srStatus when omitted; one that is not
 * there says nothing.
 *
 * @param {string} message - Text to announce
 * @param {boolean} [again=true] - Say it even if it is what was said last
 * @param {Element|string} [region] - Where to say it
 */
export function announce(message, again = true, region) {
  const live =
    region === undefined
      ? document.getElementById('srStatus')
      : typeof region === 'string'
        ? document.getElementById(region)
        : region;
  if (!live) return;
  const said = live.textContent;
  if (!message) live.textContent = '';
  else if (again || said.trim() !== message)
    live.textContent = said === message ? `${message}\u00a0` : message;
}

// --- Toasts -------------------------------------------------------------------
let toastTimer = null;

/**
 * Show a brief status message, longer for a longer one (60 ms a character, at
 * most 9 s); with an action, wait ten seconds for it.
 * @param {string} message - Text to display
 * @param {{label: string, run: Function}} [action] - A button to offer
 */
export function toast(message, action) {
  let el = document.getElementById(DOM_TOAST);
  if (!el) {
    el = document.createElement('div');
    el.id = DOM_TOAST;
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  const hide = () => {
    el.classList.remove('is-visible');
    document.removeEventListener('keydown', onKey);
  };
  const onKey = e => e.key === 'Escape' && hide();
  el.textContent = message;
  el.classList.add('is-visible');
  if (action) {
    el.append(
      ' ',
      Object.assign(document.createElement('button'), {
        type: 'button',
        className: 'ui-button',
        textContent: action.label,
        onclick: () => (hide(), action.run()),
      })
    );
    document.addEventListener('keydown', onKey);
  }
  announce(message);
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(
    hide,
    action ? 10000 : Math.min(9000, Math.max(2200, message.length * 60))
  );
}

/** The first offline install has finished (js/offline.js asks, once, on that visit). */
export const offlineReady = () => toast(t('offline.ready'));

/** A link was refused: the dialog (js/assignments/linkNotice.js), or a toast without one. */
export const refuseLink = what =>
  import('./assignments/linkNotice.js')
    .then(m => m.refuseLink(what))
    .catch(() => false)
    .then(shown => shown || toast(what.why));

let failedAt = 0;

/**
 * A load failed: offer it again. A browser keeps a failed module for the life of
 * the page, so a second failure within 15 s offers a reload instead.
 * @param {Function} retry - Does the request again
 * @param {Error} [err] - What the request threw; only a TypeError (the
 *   browser's failed fetch or import) is a load failure
 */
export function loadFailed(retry, err) {
  // A refusal (a draft the panel rejects) is not a network failure, and a
  // Retry could not succeed: say so plainly.
  if (err && !(err instanceof TypeError)) {
    toast(t('inv.load.failed'));
    return;
  }
  const now = Date.now();
  const again = now - failedAt > 15000;
  failedAt = now;
  toast(t(again ? 'failure.load' : 'failure.reload'), {
    label: t(again ? 'failure.retry' : 'update.apply'),
    run: again ? retry : () => location.reload(),
  });
}
