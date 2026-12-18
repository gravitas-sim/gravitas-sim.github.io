import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';

// =============================================================================
// The 2.0.0 readers, archived from the tag and run next to the current ones
// -----------------------------------------------------------------------------
// js/ at the commit v2.0.0 names, unpacked into a temporary tree, is "the old
// build": what a browser still holding 2.0.0's cached code, an older tab or a
// rolled-back deploy reads with. tests/compat/run.mjs runs one record kind's
// spec against a tree in a plain Node process, so the same file builds and
// reads records with the old code and with the new.
// =============================================================================

/** The commit the v2.0.0 tag names (RELEASING.md): main at the release. */
export const OLD_COMMIT = 'a71f73f50f30ec6a81d398d2cd54f474e87ddd85';
export const REPO = process.cwd();
export const KIND_DIR = path.join(REPO, 'tests', 'compat', 'kinds');

/**
 * The commit this harness calls 3.0: what a browser still holding 3.0's cached
 * code reads with.
 *
 * It is not the commit the v3.0 tag names. The tag names ce1d59561 ("Merge
 * #606 Set the release metadata to version 3.0.0"), which is 298 commits after
 * this one on the same branch (this one is its ancestor). Of the files the
 * archive below unpacks (js/ and sdk/), 28 differ between the two commits, and
 * every difference is wording or a constant: the scrub of names, prompt numbers
 * and chat dates from visible text (#604), the checksums and one byte count
 * that follow from rewording a data note, and a closing line in two README
 * files. No reader, record format or validator differs (read in the diff, not
 * run as a test), so the records this commit writes are the records the tagged
 * code writes. The commit is kept, not replaced, because
 * tests/fixtures/classroom-journey/records-3.0.json was written by it.
 */
export const V3_COMMIT = 'f9277ff8ed92efe1bc41d3d6c2fcf224f6989a70';

/** Unpack js/ and sdk/ of an old commit (2.0.0 by default); returns {tree, cleanup}. */
export function archiveOld(commit = OLD_COMMIT) {
  const tree = mkdtempSync(path.join(tmpdir(), 'gravitas-compat-'));
  const tar = path.join(tree, 'js.tar');
  execFileSync(
    'git',
    ['archive', '--format=tar', '-o', tar, commit, 'js', 'sdk'],
    {
      cwd: REPO,
    }
  );
  execFileSync('tar', ['-xf', tar, '-C', tree]);
  writeFileSync(path.join(tree, 'package.json'), '{"type":"module"}');
  return {
    tree,
    cleanup: () => rmSync(tree, { recursive: true, force: true }),
  };
}

/** Run one spec operation against a tree: {ok, value} or {ok: false, error}. */
export function run(tree, kind, op, input, dir = KIND_DIR) {
  const out = execFileSync(
    process.execPath,
    [
      path.join(REPO, 'tests', 'compat', 'run.mjs'),
      tree,
      path.join(dir, `${kind}.mjs`),
      op,
    ],
    {
      encoding: 'utf8',
      input: input === undefined ? '' : JSON.stringify(input),
      maxBuffer: 1 << 26,
    }
  );
  return JSON.parse(out.trim().split('\n').at(-1));
}
