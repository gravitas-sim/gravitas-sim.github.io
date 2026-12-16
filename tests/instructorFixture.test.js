// =============================================================================
// A stale instructor fixture is rebuilt, never served
// -----------------------------------------------------------------------------
// e2e/instructorPortal.spec.js rebuilt its fixture only when the file was
// missing, so a checkout kept the first one it ever built. These tests hold
// tools/instructor-fixture.mjs to the property that replaced that: every state
// other than "fresh, and stamped for exactly these sources" is a rebuild.
//
// Every fixture here is written to a temporary directory. The real
// .instructor-fixture/ belongs to whichever Playwright run is using it.
// A fixture build takes well under a second, so these run the real builder
// rather than a model of it.
// =============================================================================

import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  appendFileSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';

import * as real from '../tools/instructor-fixture.mjs';
import { DATA_INPUTS, sourcePathsFor } from '../tools/instructor-freshness.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scratch = [];
const sha = file =>
  createHash('sha256').update(readFileSync(file)).digest('hex');

function tempDir() {
  const dir = mkdtempSync(path.join(tmpdir(), 'gravitas-fixture-'));
  scratch.push(dir);
  return dir;
}

/**
 * A copy of just the files the builder's closure covers, at a new root, plus
 * what it takes to run them there: this module and package.json, which is
 * what makes a `.js` file an ES module.
 */
function copyOfClosure() {
  const root = tempDir();
  const files = [
    ...sourcePathsFor(REPO),
    ...DATA_INPUTS,
    'tools/instructor-fixture.mjs',
    'package.json',
  ];
  for (const file of files) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    copyFileSync(path.join(REPO, file), path.join(root, file));
  }
  return root;
}

// Every build and every verdict below happens in a private copy of the
// builder's sources, through a copy of this module that resolves its paths
// there. The real tree is shared with every other suite in the run, and two of
// those rewrite a lesson file for a moment to test a failure; a verdict taken
// against the real tree in that window is "stale", correctly, and a test that
// asked for "fresh" fails for a reason that has nothing to do with this code.
const SANDBOX = copyOfClosure();
const { ensureFixture, expectedStamp, fixtureState, stampPathFor } =
  await import(
    pathToFileURL(path.join(SANDBOX, 'tools', 'instructor-fixture.mjs')).href
  );

/** A fixture path in its own directory, not yet built. */
const freshPath = () => path.join(tempDir(), 'materials.enc.json');

// One real build, made on first use. A test that only needs a built, stamped
// fixture as its starting point gets a byte copy of it (the fixture and its
// stamp, which names the fixture's hash, so the pair is as valid as the
// original); every test that is about building still runs the builder itself.
let builtTemplate = null;

/** A fixture that has been built and stamped. */
function builtFixture() {
  if (!builtTemplate) {
    builtTemplate = freshPath();
    ensureFixture({ fixture: builtTemplate });
  }
  const fixture = freshPath();
  copyFileSync(builtTemplate, fixture);
  copyFileSync(stampPathFor(builtTemplate), stampPathFor(fixture));
  return fixture;
}

const execFileAsync = promisify(execFile);

// The loop that changes each covered file in turn is the slow part of this
// suite: a stamp walks the import closure and hashes it, about 55 ms in Node
// and about twice that under Jest's vm, for each of the 268 files. It runs
// here as the same loop, calling the same expectedStamp, in plain Node child
// processes that each own a private copy of the sources, two at a time. A child
// that fails (exit code or stderr) fails the test with its output.
const SHARD_SCRIPT = `
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const [moduleUrl, root, ...files] = process.argv.slice(1);
const { expectedStamp } = await import(moduleUrl);
const baseline = expectedStamp(root).sourceDigest;
const unnoticed = [];
for (const file of files) {
  const at = path.join(root, file);
  const original = readFileSync(at);
  appendFileSync(at, '\\n');
  if (expectedStamp(root).sourceDigest === baseline) unnoticed.push(file);
  writeFileSync(at, original);
}
process.stdout.write(JSON.stringify({ baseline, unnoticed }));
`;

/**
 * Change each of `files` by one byte, one at a time, in its own private copy of
 * the sources, and report the ones whose change the stamp did not notice.
 *
 * @param {string[]} files - Covered files, repo-relative
 * @param {number} shards - Child processes to share the loop between
 * @returns {Promise<{baselines: string[], unnoticed: string[]}>} The verdicts
 */
async function unnoticedChanges(files, shards) {
  const moduleUrl = pathToFileURL(
    path.join(SANDBOX, 'tools', 'instructor-fixture.mjs')
  ).href;
  const runs = Array.from({ length: shards }, (_, k) =>
    execFileAsync(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        SHARD_SCRIPT,
        moduleUrl,
        copyOfClosure(),
        ...files.filter((_file, i) => i % shards === k),
      ],
      { maxBuffer: 1 << 24, encoding: 'utf8' }
    ).then(
      ({ stdout }) => JSON.parse(stdout),
      error => {
        throw new Error(
          `A shard of the one-byte-change loop failed: ${error.message}\n${
            error.stderr ?? ''
          }`
        );
      }
    )
  );
  const results = await Promise.all(runs);
  return {
    baselines: results.map(r => r.baseline),
    unnoticed: results.flatMap(r => r.unnoticed).sort(),
  };
}

/** Rewrite a stamp's fields. */
function editStamp(fixture, change) {
  const at = stampPathFor(fixture);
  const stamp = JSON.parse(readFileSync(at, 'utf8'));
  writeFileSync(at, JSON.stringify({ ...stamp, ...change(stamp) }));
}

afterAll(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

describe('each state', () => {
  test('missing: built, stamped, and then fresh', () => {
    const fixture = freshPath();
    expect(fixtureState({ fixture }).state).toBe('missing');
    const result = ensureFixture({ fixture });
    expect(result).toMatchObject({ state: 'missing', rebuilt: true });
    expect(existsSync(stampPathFor(fixture))).toBe(true);
    expect(result.bytes).toBe(readFileSync(fixture, 'utf8'));
    expect(fixtureState({ fixture }).state).toBe('fresh');
  });

  test('fresh: served as it is, not rebuilt', () => {
    const fixture = builtFixture();
    const before = sha(fixture);
    const result = ensureFixture({ fixture });
    expect(result).toMatchObject({ state: 'fresh', rebuilt: false });
    // Ciphertext has a fresh salt every build, so equal bytes prove no rebuild.
    expect(sha(fixture)).toBe(before);
    expect(result.bytes).toBe(readFileSync(fixture, 'utf8'));
  });

  test('stale: rebuilt, and the file that moved is named', () => {
    const fixture = builtFixture();
    const input = 'js/data/instructorContent.js';
    editStamp(fixture, s => ({
      sourceDigest: 'not-the-digest',
      sources: { ...s.sources, [input]: 'an-older-hash' },
    }));
    const found = fixtureState({ fixture });
    expect(found.state).toBe('stale');
    expect(found.reasons.join('\n')).toContain(`changed     ${input}`);
    const before = sha(fixture);
    expect(ensureFixture({ fixture })).toMatchObject({ rebuilt: true });
    expect(sha(fixture)).not.toBe(before);
    expect(fixtureState({ fixture }).state).toBe('fresh');
  });

  test('stale when the stamping rules themselves changed', () => {
    const fixture = builtFixture();
    editStamp(fixture, () => ({ stamper: 'an-older-rule' }));
    expect(fixtureState({ fixture }).state).toBe('stale');
  });

  test('unstamped: a fixture from before stamping is rebuilt, not trusted', () => {
    const fixture = builtFixture();
    rmSync(stampPathFor(fixture));
    expect(fixtureState({ fixture }).state).toBe('unstamped');
    expect(ensureFixture({ fixture })).toMatchObject({ rebuilt: true });
    expect(fixtureState({ fixture }).state).toBe('fresh');
  });

  test('corrupt fixture: a truncated file is rebuilt', () => {
    const fixture = builtFixture();
    const text = readFileSync(fixture, 'utf8');
    writeFileSync(fixture, text.slice(0, text.length / 2));
    expect(fixtureState({ fixture }).state).toBe('corrupt');
    expect(ensureFixture({ fixture })).toMatchObject({ rebuilt: true });
    expect(fixtureState({ fixture }).state).toBe('fresh');
  });

  test('corrupt fixture: well-formed JSON that is not a bundle is rebuilt', () => {
    const fixture = builtFixture();
    writeFileSync(fixture, '{"hello":"world"}');
    // Re-stamp the bytes so only the shape is wrong.
    editStamp(fixture, () => ({ fixtureSha256: sha(fixture) }));
    const found = fixtureState({ fixture });
    expect(found.state).toBe('corrupt');
    expect(found.reasons.join('\n')).toMatch(/has no v, cipher/);
  });

  test('corrupt stamp: unreadable or incomplete is a rebuild, not a pass', () => {
    const garbage = builtFixture();
    writeFileSync(stampPathFor(garbage), 'not json');
    expect(fixtureState({ fixture: garbage }).state).toBe('corrupt');

    const partial = builtFixture();
    writeFileSync(stampPathFor(partial), JSON.stringify({ sourceDigest: 'x' }));
    expect(fixtureState({ fixture: partial }).state).toBe('corrupt');
    expect(ensureFixture({ fixture: partial })).toMatchObject({
      rebuilt: true,
    });
  });
});

describe('the digest the stamp records', () => {
  test('covers exactly the closure the release digest covers', () => {
    // tests/instructorDigest.test.js proves that closure equals what Node
    // loads during a --fixture build, so equality here is completeness.
    expect(Object.keys(real.expectedStamp().sources).sort()).toEqual(
      [...sourcePathsFor(REPO), ...DATA_INPUTS].sort()
    );
    // And the private copy every other test builds in is that closure.
    expect(sourcePathsFor(SANDBOX)).toEqual(sourcePathsFor(REPO));
  });

  test('is stable: the same tree gives the same stamp from anywhere', () => {
    const a = expectedStamp();
    const b = expectedStamp();
    const copy = real.expectedStamp(copyOfClosure());
    expect(b).toEqual(a);
    expect(copy.sourceDigest).toBe(a.sourceDigest);
    expect(copy.sources).toEqual(a.sources);
  });

  test('omits no input: changing any covered file makes the fixture stale', async () => {
    const fixture = builtFixture();
    const root = copyOfClosure();
    // Judged against an identical copy of the sources, it is fresh...
    expect(fixtureState({ root, fixture }).state).toBe('fresh');
    // ...and a one-byte change to any one of them, each in turn, is noticed.
    const baseline = expectedStamp(root).sourceDigest;
    const { baselines, unnoticed } = await unnoticedChanges(
      [...sourcePathsFor(REPO), ...DATA_INPUTS],
      2
    );
    // Every shard measured against the same digest the verdict above used.
    expect(baselines).toEqual([baseline, baseline]);
    expect(unnoticed).toEqual([]);
    appendFileSync(path.join(root, 'js/data/instructorContent.js'), '\n');
    const found = fixtureState({ root, fixture });
    expect(found.state).toBe('stale');
    expect(found.reasons.join('\n')).toContain('js/data/instructorContent.js');
  }, 120000);
});

describe('the boundary with the real bundle', () => {
  const published = path.join(REPO, 'instructors', 'materials.enc.json');
  const manifest = path.join(REPO, 'instructors', 'materials.manifest.json');

  test('ensuring a fixture never touches the published bundle or its record', () => {
    const before = [sha(published), sha(manifest)];
    ensureFixture({ fixture: freshPath() });
    expect([sha(published), sha(manifest)]).toEqual(before);
  });

  test('a fixture path inside instructors/ is refused before anything is built', () => {
    // The real module, against the real directory: it refuses before it
    // builds, so nothing here can write there.
    const before = sha(published);
    expect(() => real.ensureFixture({ fixture: published })).toThrow(
      /Refusing/
    );
    expect(() =>
      real.ensureFixture({
        fixture: path.join(REPO, 'instructors', 'x', 'f.json'),
      })
    ).toThrow(/Refusing/);
    expect(sha(published)).toBe(before);
    // And the copy guards its own instructors/ the same way.
    const own = path.join(SANDBOX, 'instructors', 'materials.enc.json');
    expect(() => ensureFixture({ fixture: own })).toThrow(/Refusing/);
    expect(existsSync(own)).toBe(false);
  });

  test('a path through a symlink does not get round the refusal', () => {
    // The guard compares real paths. A link to the copy's root names its
    // instructors/ with a different string, and must still be refused.
    const link = path.join(tempDir(), 'link');
    symlinkSync(SANDBOX, link, 'dir');
    const via = path.join(link, 'instructors', 'materials.enc.json');
    expect(() => ensureFixture({ fixture: via })).toThrow(/Refusing/);
    expect(existsSync(path.join(SANDBOX, 'instructors'))).toBe(false);
  });

  test('the stamp names no secret: only digests and paths', () => {
    const fixture = builtFixture();
    const stamp = readFileSync(stampPathFor(fixture), 'utf8');
    expect(stamp).not.toMatch(/gravitas-fixture-not-a-secret/);
    expect(Object.keys(JSON.parse(stamp)).sort()).toEqual(
      [
        'fixtureSha256',
        'note',
        'sourceDigest',
        'sourceFiles',
        'sources',
        'stamper',
      ].sort()
    );
  });
});
