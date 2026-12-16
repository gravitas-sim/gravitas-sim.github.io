// =============================================================================
// The instructor bundle is encrypted again only when it has to be
// -----------------------------------------------------------------------------
// Each encryption takes a fresh salt and IV, so encrypting unchanged documents
// produces a file with nothing in common with the last one, and the repository
// keeps a whole copy of both. writeBundle() therefore opens the file it is
// about to replace. These tests hold both sides: what must leave the file
// byte for byte alone, and everything that must not.
// =============================================================================

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { writeBundle } from '../tools/build-instructor-materials.js';

const SECRET = 'a test passphrase, not a secret';
const VERSION = 'December 2026';
const FILES = [
  {
    id: 'tides-guide',
    name: 'Tides - Instructor Guide.pdf',
    kind: 'guide',
    investigation: 'tides',
    locale: 'en',
    size: 4,
    bytes: 'JVBERg==',
  },
  {
    id: 'tides-key',
    name: 'Tides - Answer Key.pdf',
    kind: 'key',
    investigation: 'tides',
    locale: 'en',
    size: 4,
    bytes: 'JVBERi==',
  },
];

let dir;
let outFile;
const build = (over = {}) =>
  writeBundle({
    outFile,
    version: VERSION,
    files: FILES,
    secret: SECRET,
    ...over,
  });
const onDisk = () => readFileSync(outFile, 'utf8');

beforeEach(async () => {
  dir = mkdtempSync(path.join(tmpdir(), 'gravitas-rebuild-'));
  outFile = path.join(dir, 'instructors', 'materials.enc.json');
  expect((await build()).kept).toBe(false);
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('a rebuild of documents that have not changed', () => {
  test('leaves the ciphertext byte for byte alone', async () => {
    const before = onDisk();
    const again = await build({ files: JSON.parse(JSON.stringify(FILES)) });
    expect(again.kept).toBe(true);
    expect(again.generated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(again.size).toBe(before.length);
    expect(onDisk()).toBe(before);
  });

  test('encrypts them again when asked to, with a fresh salt and IV', async () => {
    const before = JSON.parse(onDisk());
    expect((await build({ reencrypt: true })).kept).toBe(false);
    const after = JSON.parse(onDisk());
    expect(after.salt).not.toBe(before.salt);
    expect(after.iv).not.toBe(before.iv);
    expect((await build()).kept).toBe(true);
  });
});

describe('a rebuild that has something to write', () => {
  const changed = patch => [FILES[0], { ...FILES[1], ...patch }];

  test.each([
    ['a document changed', { files: changed({ bytes: 'JVBERj==' }) }],
    // The manifest's contentDigest covers neither of these two.
    ['only a name changed', { files: changed({ name: 'Renamed.pdf' }) }],
    ['only a language changed', { files: changed({ locale: 'es' }) }],
    ['a document was removed', { files: [FILES[0]] }],
    ['the version stamp moved', { version: 'January 2027' }],
    ['the passphrase was rotated', { secret: 'the next passphrase' }],
  ])('encrypts again when %s', async (_, over) => {
    const before = onDisk();
    expect((await build(over)).kept).toBe(false);
    expect(onDisk()).not.toBe(before);
    expect((await build(over)).kept).toBe(true);
  });

  test.each([
    ['is not JSON', () => '<<<<<<< HEAD'],
    ['is marked unpublishable', p => ({ ...p, unpublishable: true })],
    ['is in an older format', p => ({ ...p, v: 1 })],
    [
      'was made with a weaker key',
      p => ({ ...p, kdf: { ...p.kdf, iterations: 1000 } }),
    ],
    ['has been damaged', p => ({ ...p, data: `AAAA${p.data.slice(4)}` })],
  ])('replaces a file that %s', async (_, spoil) => {
    const spoiled = spoil(JSON.parse(onDisk()));
    const text =
      typeof spoiled === 'string' ? spoiled : JSON.stringify(spoiled);
    writeFileSync(outFile, text);
    expect((await build()).kept).toBe(false);
    expect((await build()).kept).toBe(true);
  });

  test('a throwaway build always writes, and says what it is', async () => {
    expect((await build({ throwaway: true })).kept).toBe(false);
    expect(JSON.parse(onDisk()).unpublishable).toBe(true);
    expect((await build({ throwaway: true })).kept).toBe(false);
  });
});
