// =============================================================================
// The instructor resources area
// -----------------------------------------------------------------------------
// Gravitas is a static site on GitHub Pages. There is no server to check a
// password against, so the materials are not gated by a check: they are
// encrypted, and the passphrase is the decryption key.
//
// So instructors/materials.enc.json is public ciphertext, the passphrase is
// never in this repository or in any response (it lives in the instructor's
// head and the build environment), and a wrong passphrase derives the wrong
// key, which AES-GCM refuses to authenticate. The honest limit: security is
// exactly the passphrase's strength against an offline attack, so the key
// derivation is deliberately slow.
//
// The whole authentication surface is this file plus the build script. Swapping
// it for a real server-side gate later means replacing unlock() and fetching
// the manifest from an authenticated endpoint instead; nothing else changes.
// =============================================================================

import { MANIFEST as INVESTIGATIONS } from './data/investigations/registry.js';
import { KEY_INSTRUCTOR_KEY } from './names.js';
import { renderDashboard } from './instructorPortalView.js';
import { t, loadLanguage } from './instructorPortalText.js';

/** Where the encrypted bundle lives. */
const PAYLOAD_URL = '/instructors/materials.enc.json';
/** Per-tab, cleared when the tab closes. Holds the derived key, not the phrase. */
const SESSION_KEY = KEY_INSTRUCTOR_KEY;

let manifest = null;
const objectUrls = [];

const $ = id => document.getElementById(id);
const b64ToBytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const bytesToB64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));

// --- Unlocking ----------------------------------------------------------------

/**
 * Derive the content key from a passphrase.
 * @param {string} phrase - The shared passphrase
 * @param {Object} kdf - Parameters from the payload
 * @param {Uint8Array} salt - Salt from the payload
 * @returns {Promise<CryptoKey>} An extractable AES-GCM key
 */
async function deriveKey(phrase, kdf, salt) {
  const base = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(phrase),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: kdf.iterations,
      hash: kdf.hash,
    },
    base,
    { name: 'AES-GCM', length: 256 },
    // Extractable so the session can hold the key rather than the passphrase:
    // a refresh then costs nothing instead of a second of key derivation.
    true,
    ['decrypt']
  );
}

/** Fetch and parse the encrypted payload. */
async function loadPayload() {
  const res = await fetch(PAYLOAD_URL, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`payload ${res.status}`);
  return res.json();
}

/**
 * Decrypt the bundle with a key, returning the manifest.
 * @param {Object} payload - The encrypted payload
 * @param {CryptoKey} key - Derived key
 * @returns {Promise<Object>} The manifest
 */
async function decrypt(payload, key) {
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: b64ToBytes(payload.iv) },
    key,
    b64ToBytes(payload.data)
  );
  // v2 bundles are gzipped before they are encrypted (Prompt 79).
  const bytes =
    payload.compress === 'gzip'
      ? await new Response(
          new Blob([plain])
            .stream()
            .pipeThrough(new DecompressionStream('gzip'))
        ).arrayBuffer()
      : plain;
  return JSON.parse(new TextDecoder().decode(bytes));
}

/**
 * Try a passphrase.
 * @param {string} phrase - What the instructor typed
 * @returns {Promise<Object>} The manifest
 * @throws When the passphrase is wrong, or the payload cannot be fetched
 */
async function unlock(phrase) {
  const payload = await loadPayload();
  const key = await deriveKey(phrase, payload.kdf, b64ToBytes(payload.salt));
  const data = await decrypt(payload, key);
  try {
    const raw = await crypto.subtle.exportKey('raw', key);
    sessionStorage.setItem(SESSION_KEY, bytesToB64(raw));
  } catch {
    /* session storage unavailable; the instructor re-enters on refresh */
  }
  return data;
}

/** Restore a session from the key held for this tab, if there is one. */
async function resume() {
  let stored = null;
  try {
    stored = sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
  if (!stored) return null;
  try {
    const payload = await loadPayload();
    const key = await crypto.subtle.importKey(
      'raw',
      b64ToBytes(stored),
      'AES-GCM',
      true,
      ['decrypt']
    );
    return await decrypt(payload, key);
  } catch {
    // A rebuilt payload invalidates the stored key. Ask again rather than
    // leaving the page in a half-open state.
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
    return null;
  }
}

// --- Files --------------------------------------------------------------------

/** A blob URL for one decrypted document, made once and reused. */
function fileUrl(file) {
  if (!file._url) {
    const blob = new Blob([b64ToBytes(file.bytes)], {
      type: 'application/pdf',
    });
    file._url = URL.createObjectURL(blob);
    objectUrls.push(file._url);
  }
  return file._url;
}

/** Hand a decrypted document to the browser. */
function download(file) {
  const a = document.createElement('a');
  a.href = fileUrl(file);
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  announce(t('ipo.status.downloaded', { name: file.name }));
}

// --- Download all, as a ZIP ---------------------------------------------------

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

const crc32 = bytes => {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++)
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

/**
 * A stored (uncompressed) ZIP.
 *
 * Written by hand rather than pulled in as a dependency: the whole archive is
 * a dozen already-compact PDFs, and store-only ZIP is a format simple enough
 * that adding a library would cost more than it saves.
 *
 * @param {Array<{path:string, bytes:Uint8Array}>} entries - Files to archive
 * @returns {Blob} The archive
 */
function makeZip(entries) {
  const chunks = [];
  const central = [];
  let offset = 0;
  const enc = new TextEncoder();

  const push = arr => {
    chunks.push(arr);
    offset += arr.length;
  };
  const u16 = v => [v & 0xff, (v >> 8) & 0xff];
  const u32 = v => [
    v & 0xff,
    (v >> 8) & 0xff,
    (v >> 16) & 0xff,
    (v >>> 24) & 0xff,
  ];

  for (const e of entries) {
    const name = enc.encode(e.path);
    const crc = crc32(e.bytes);
    const local = new Uint8Array([
      ...u32(0x04034b50),
      ...u16(20), // version needed
      ...u16(0x0800), // UTF-8 names
      ...u16(0), // stored
      ...u16(0), // time
      ...u16(0x21), // date: a fixed stamp, so archives are reproducible
      ...u32(crc),
      ...u32(e.bytes.length),
      ...u32(e.bytes.length),
      ...u16(name.length),
      ...u16(0),
      ...name,
    ]);
    const localOffset = offset;
    push(local);
    push(e.bytes);
    central.push(
      new Uint8Array([
        ...u32(0x02014b50),
        ...u16(20),
        ...u16(20),
        ...u16(0x0800),
        ...u16(0),
        ...u16(0),
        ...u16(0x21),
        ...u32(crc),
        ...u32(e.bytes.length),
        ...u32(e.bytes.length),
        ...u16(name.length),
        ...u16(0),
        ...u16(0),
        ...u16(0),
        ...u16(0),
        ...u32(0),
        ...u32(localOffset),
        ...name,
      ])
    );
  }

  const centralStart = offset;
  for (const c of central) push(c);
  push(
    new Uint8Array([
      ...u32(0x06054b50),
      ...u16(0),
      ...u16(0),
      ...u16(central.length),
      ...u16(central.length),
      ...u32(offset - centralStart),
      ...u32(centralStart),
      ...u16(0),
    ])
  );
  return new Blob(chunks, { type: 'application/zip' });
}

/** Folder name for an investigation's materials inside the archive. */
const folderFor = id =>
  (INVESTIGATIONS.find(i => i.id === id)?.title ?? id).replace(
    /[/\\:*?"<>|]/g,
    ''
  );

function downloadAll() {
  // Building the archive is several seconds of synchronous work on a slow
  // machine, and a button that does nothing visible for that long reads as
  // broken. Said out loud as well as shown, because the person most likely to
  // be unsure is the one who cannot see the cursor change.
  announce(t('ipo.status.preparing', { n: manifest.files.length }));
  const entries = manifest.files.map(f => ({
    path: f.investigation ? `${folderFor(f.investigation)}/${f.name}` : f.name,
    bytes: b64ToBytes(f.bytes),
  }));
  const url = URL.createObjectURL(makeZip(entries));
  objectUrls.push(url);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Gravitas Instructor Materials (${manifest.version}).zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  announce(t('ipo.status.zipDone', { n: manifest.files.length }));
}

// --- Status -------------------------------------------------------------------

/** A message for the polite status line, or '' to clear it. */
function announce(message) {
  const el = $('downloadStatus');
  if (el) el.textContent = message;
}

// --- Screens ------------------------------------------------------------------

function showDashboard(data) {
  manifest = data;
  $('loginScreen').hidden = true;
  $('dashboard').hidden = false;
  renderDashboard({ manifest, download, downloadAll });
  $('logoutBtn').hidden = false;
  document.title = t('ipo.doc.title');
}

function showLogin(message) {
  $('loginScreen').hidden = false;
  $('dashboard').hidden = true;
  $('logoutBtn').hidden = true;
  const err = $('loginError');
  err.textContent = message || '';
  err.hidden = !message;
  if (message) $('passwordInput').focus();
}

function logout() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
  for (const u of objectUrls) URL.revokeObjectURL(u);
  objectUrls.length = 0;
  manifest = null;
  $('passwordInput').value = '';
  showLogin('');
  $('passwordInput').focus();
}

async function submitPassword(event) {
  event?.preventDefault();
  const input = $('passwordInput');
  // Trimmed to match the build script, which trims what it is given. A
  // passphrase pasted with a trailing space is the commonest way to be
  // locked out of something you have the key to.
  const phrase = input.value.trim();
  const button = $('loginSubmit');
  if (!phrase.trim()) {
    showLogin(t('ipo.login.empty'));
    return;
  }
  button.disabled = true;
  const previous = button.textContent;
  // Key derivation is deliberately slow, so the button has to say something.
  button.textContent = t('ipo.login.busy');
  $('loginError').hidden = true;
  try {
    const data = await unlock(phrase);
    showDashboard(data);
  } catch (err) {
    const network = String(err?.message || '').startsWith('payload');
    showLogin(network ? t('ipo.login.network') : t('ipo.login.wrong'));
    input.select();
  } finally {
    button.disabled = false;
    button.textContent = previous;
  }
}

/** Wire the page up. */
export async function initInstructorPortal() {
  await loadLanguage();
  $('loginForm').addEventListener('submit', submitPassword);
  $('logoutBtn').addEventListener('click', logout);

  const toggle = $('togglePassword');
  toggle.addEventListener('click', () => {
    const input = $('passwordInput');
    const showing = input.type === 'text';
    input.type = showing ? 'password' : 'text';
    toggle.setAttribute('aria-pressed', String(!showing));
    for (const e of toggle.children)
      e.hidden = (e.dataset.s === 'h') !== showing;
    input.focus();
  });

  const resumed = await resume();
  if (resumed) showDashboard(resumed);
  else showLogin('');
  $('portalLoading').hidden = true;
}
