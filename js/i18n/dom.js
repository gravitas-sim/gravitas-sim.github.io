// =============================================================================
// Translating the static markup
// -----------------------------------------------------------------------------
// index.html carries its own English, so it reads with JavaScript off: each
// element names its message and keeps its authored text as the default.
//
//   <span data-i18n="rail.group.tools">Tools</span>
//   <button data-i18n-title="rail.action.screenshot.hint" title="Take a ...">
//   <div data-i18n-aria-label="gallery.dialog.label" aria-label="Scenarios">
//
// On boot and on every language change the sweep below overwrites it from the
// catalog, and an id that drifted from the markup visibly shows as itself.
// Except an id in a deferred namespace whose catalog has not arrived: it keeps
// its authored text until the sweep runs again.
// =============================================================================

import { t, mayBeDeferred, missingMessages, onLocaleChange } from './index.js';

/** Attribute name -> the element property or attribute it sets. */
const ATTRS = [
  ['data-i18n-title', 'title'],
  ['data-i18n-aria-label', 'aria-label'],
  ['data-i18n-placeholder', 'placeholder'],
  ['data-i18n-alt', 'alt'],
];

/** Set text or an attribute from the catalog; t() always runs, so ids stay held or reported. */
function setSlot(el, slot, id) {
  const was = (el._i18n ??= {}); // the markup's own words
  if (!(slot in was))
    was[slot] = slot === 'text' ? el.textContent : el.getAttribute(slot);
  const text = t(id);
  // On its way, not missing: keep the authored words (also after a switch).
  const pending =
    text === id && mayBeDeferred(id) && !missingMessages().includes(id);
  const v = pending ? was[slot] : text;
  if (slot !== 'text')
    v == null ? el.removeAttribute(slot) : el.setAttribute(slot, v);
  else el.textContent = v ?? '';
}

/**
 * Apply the catalog to a subtree.
 *
 * Idempotent: the message id is the source, never the current contents, so a
 * second language does not translate a translation. An id a deferred catalog
 * has yet to supply keeps its authored words; one not coming is written as itself.
 *
 * @param {ParentNode} [root] - Subtree to sweep; defaults to the document
 */
export function applyTranslations(root = document) {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    const id = el.getAttribute('data-i18n');
    if (!id) continue;
    // textContent, not innerHTML: a catalog is data, and a translator must
    // not be able to inject markup by writing a tag in a message.
    setSlot(el, 'text', id);
  }
  for (const [dataAttr, target] of ATTRS) {
    for (const el of root.querySelectorAll(`[${dataAttr}]`)) {
      const id = el.getAttribute(dataAttr);
      if (!id) continue;
      setSlot(el, target, id);
    }
  }
}

/**
 * Sweep now, and again whenever the language changes.
 * @returns {Function} Unsubscribe (for tests)
 */
export function initI18nDom() {
  applyTranslations();
  return onLocaleChange(() => applyTranslations());
}

// =============================================================================
// Panel markup that ships with its family (INDEX_DECOMPOSITION.md)
// -----------------------------------------------------------------------------
// A js/fragments/ file or start-up template, inserted after its empty
// `<template data-host>` in index.html and translated before it is seen.
// =============================================================================

/** Host name -> {nodes, controller} for every fragment in the document. */
const mounted = new Map();

/**
 * Fetch js/fragments/<name>.html - against the document, not this module,
 * which a build moves.
 * @param {string} name - Fragment name
 * @returns {Promise<string>} Its markup
 */
export async function loadFragment(name) {
  const url = new URL(`js/fragments/${name}.html`, document.baseURI);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url.pathname}: ${res.status}`);
  return res.text();
}

/**
 * Insert markup at its host, translated, once. Declines (null) without the
 * host or when an id is already in the page: never a duplicate.
 * @param {string} host - The host's data-host
 * @param {string} html - The markup
 * @returns {?AbortSignal} Aborted on unmount, for the family's other listeners
 */
export function mountFragment(host, html) {
  if (mounted.has(host)) return null;
  const marker = document.querySelector(`template[data-host="${host}"]`);
  if (!marker) return null;
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  // Every node, so unmounting leaves the page exactly as it was.
  const nodes = [...tpl.content.childNodes];
  if (nodes.some(n => n.id && document.getElementById(n.id))) return null;
  applyTranslations(tpl.content);
  marker.after(tpl.content);
  const controller = new AbortController();
  mounted.set(host, { nodes, controller });
  return controller.signal;
}

/**
 * Remove a host's markup and abort its signal.
 * @param {string} host - The host's data-host
 * @returns {boolean} Whether it was mounted
 */
export function unmountFragment(host) {
  const entry = mounted.get(host);
  if (!entry) return false;
  mounted.delete(host);
  entry.controller.abort();
  for (const node of entry.nodes) node.remove();
  return true;
}

/** @returns {boolean} Whether a host's markup is in the page */
export const fragmentMounted = host => mounted.has(host);
