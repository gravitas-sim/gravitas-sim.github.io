# Releasing Gravitas

Gravitas deploys continuously: `main` is what <https://gravitas-sim.online>
serves, and every merge is live. A *release* is a different thing — a tagged,
archived, citable point in that history — and this is the checklist for making
one.

**There have been four archived releases, `v1.0.0`** (2026-09-16)**,
`v2.0.0`** (2026-10-16)**, `v3.0`** (2026-11-12) **and `v4.0`** (2026-12-19):
each a tag, a GitHub release and a Zenodo archive with its version DOI, under
one concept DOI. "What 1.0.0 produced", "What 2.0.0 produced", "What 3.0
produced" and "What 4.0.0 produced" below have every identifier. (2.1.0 is a
git tag only and has no archive.) `CITATION.cff` and `.zenodo.json` name the
newest version, because it is the one a reader can check out.

**The second, `v2.0.0`,** was the release of `v2`, the integration branch of the next major
version. It is one release at the end, decided by Carl after Roadmap II's
Prompt 121 returns GO ([`INTEGRATION.md`](INTEGRATION.md)). Until then, `main`
and the live site stay at what was last deployed, and nothing merged into
`v2` is released.

## This document, and the other one

Two files describe two halves of one process, and neither is the whole of it.

- **This file** is the *release*: choosing a version, cutting a tag, publishing
  it, letting Zenodo archive it, recording the DOI it mints.
- **[`RELEASE.md`](RELEASE.md)** is the *deployment*: how a commit on `main`
  becomes the live site, what the gate refuses to publish, how to tell what is
  live, and how to roll back. It also owns the instructor-bundle rebuild.

They meet at step 5 below. A release is a tag on a commit that is already
deployed and already verified, so the deployment half happens first — pushing
is not the last step before tagging, it is several steps before it.

## Before you start: the decisions a tool cannot make

`npm run release:check` reports these and will not invent any of them.

| Decision | Where it goes | Notes |
| --- | --- | --- |
| **Version number** | `RELEASE.version` in `tools/project-metadata.mjs` | The first release is `1.0.0` only if you mean it. `0.x` is honest for software that expects breaking changes. |
| **Release date** | `RELEASE.dateReleased` | The date of the GitHub release, in `YYYY-MM-DD`. Not the day you edited the file. |
| **ORCID** | `AUTHORS[].orcid` in the same file | A real `https://orcid.org/…` URL or nothing. |
| **DOI** | `RELEASE.doi` and `RELEASE.conceptDoi` | Two of them, and they mean different things — see below. Minted by Zenodo *after* the GitHub release exists, and filled in afterwards in a follow-up commit. |
| **Content license** | `CONTENT_LICENSE` in the same file | `CC-BY-4.0`. Settled; [`LICENSES.md`](LICENSES.md) says what it covers. |

## Two DOIs, and they are not interchangeable

Zenodo mints two identifiers for an archived repository, and a paper that cites
the wrong one is making a different claim than its author intended.

| | What it identifies | Resolves to |
| --- | --- | --- |
| **Version DOI** | one immutable deposit — the files as they were at `v1.0.0`, and nothing else | that exact archive, forever |
| **Concept DOI** | Gravitas as a project, across every version | whichever version is newest at the moment someone clicks |

**For a paper describing v1.0, cite the version DOI, and give the version
number with it.** A paper is a fixed account of a fixed thing: the reader has to
be able to get the software the paper describes, and only the version DOI
promises that. A concept DOI in the same position quietly means "whatever this
has become since", which will eventually not be what was reviewed.

The concept DOI is worth giving *as well*, once, as the place to find the
current release — a sentence in the software-availability paragraph, not the
identifier in the reference list.

    Ziegler, C. (YYYY). Gravitas (version 1.0.0) [Software].
    Zenodo. https://doi.org/<version DOI>

    The latest release is archived at https://doi.org/<concept DOI>.

Both are filled into `RELEASE.doi` and `RELEASE.conceptDoi` in
`tools/project-metadata.mjs`. Neither has a placeholder anywhere in this
repository and neither should ever get one: a DOI-shaped string that does not
resolve is worse than a blank, because a blank is obviously unfinished and a
fake is not.

## Which Zenodo workflow

There are two, they differ in one respect that matters, and the choice has been
made for v1.0: **workflow A.**

### A. GitHub–Zenodo integration — *the one being used*

Zenodo watches the repository and archives each GitHub release automatically.

1. Finalize the v1.0 metadata (step 1 below).
2. Create and push the `v1.0.0` tag.
3. Create the GitHub release from that tag.
4. Zenodo archives it and mints both DOIs.
5. Update the Zenodo record's metadata if anything needs it — Zenodo reads
   `.zenodo.json` from the archive, so normally nothing does.
6. Record both identifiers in a follow-up commit (step 6 below).

**The thing to be plain about:** that follow-up commit is *not* in the archived
`v1.0.0`. The tag was created before the DOI existed, so the deposit Zenodo
holds contains `doi: null`. This is not a mistake and it is not fixable within
this workflow — it is the consequence of letting Zenodo mint the identifier from
the release. The repository will say what the DOI is; the archive of v1.0.0 will
not. Anyone comparing the two should know why. The same holds for every later
release: the 3.0 and 4.0 archives hold `doi: null` in `RELEASE`, by design, and
the DOI is recorded in the repository by a later commit.

Chosen anyway because it is the workflow with the fewest manual steps and the
fewest ways to publish the wrong bytes, and because the archive's *content* is
what a reader needs from it.

### B. Reserved DOI and manual deposit

The alternative, for a release where the DOI must be inside the archive — a
journal that requires it, for instance.

1. Create a Zenodo draft deposit.
2. Reserve the version DOI on that draft, without publishing.
3. Put the reserved DOI into `RELEASE.doi` and regenerate `CITATION.cff` and
   `.zenodo.json`.
4. Run `npm run release:check` and `npm run archive:check` against that tree.
5. Tag it, and create `git archive` of the exact tag.
6. Upload that archive to the draft.
7. Publish the record. The reserved DOI becomes live and the concept DOI
   appears alongside it.

Every step is manual and step 6 is the one to be careful with: the file uploaded
has to be the archive of the tag, not of a working tree that has moved on.
`npm run archive:check -- --commit v1.0.0` builds and checks exactly that.

## Version policy

**The version is chosen once, by Carl, at the final release** of the
integration branch ([`INTEGRATION.md`](INTEGRATION.md)). No feature pull
request picks or bumps it.

What a change means for the number, following semantic versioning from the
reader's side:

- **Major:**
  - a saved-state change that an older build cannot read (a stored record, a
    file or a link whose new version the old code refuses);
  - a public format whose previous version is no longer read;
  - anything that removes a page or a route a reader could have bookmarked.
- **Minor:**
  - a new page, lesson, guide, instrument, format or format version that keeps
    a reader for the previous one;
  - a new capability package.
- **Patch:** a fix that changes no stored state and no format.

**The release after 2.0.0 was 3.0.0 (Prompt 176).** The compatibility corpus
(`tests/compat/`) found changes that a 2.0.0 build refuses or misreads: the
course package's collection profile, term and outcomes, the result envelope's
extended states, an investigation pack's or question bank's criterion kinds,
depths and weights, and an Observatory workspace's image marks. By the major
rule above that is **3.0.0**, and the version this boundary asks for. It is
carried, not hidden: each format has a reader for every version it ever had, a
writer that writes the lowest version that carries the payload (so what needs
nothing new is the bytes 2.0.0 wrote), a refusal a 2.0.0 build gives in words
that name the version, link prefixes that follow the pack (`c3`, `i2`), and a
rollback rehearsal recorded per record in [FORMATS.md](FORMATS.md) (the section
"The 3.0.0 boundary", whose last list is the compatibility paragraph for the
release notes). The release edit sets it to 3.0.0 in `RELEASE` in
`tools/project-metadata.mjs` (see "What was released" below), and a later change
that needs no new refusal does not move it. Had the corpus found nothing, the next release
would have been 2.2.0 and this paragraph would say so.

**What was released.** The promotion of `v3` at `e0f4df4b` on 2026-10-24 was
released as **2.1.0**, on Carl's direction (chat, 2026-10-24: "Make it the new
v2.1"), although the boundary above asks for 3.0.0. The mismatch is recorded
here, in the changelog's 2.1.0 section and in the release pull request; no
format changed because of it, and the refusals the boundary lists are the same.
2.1.0 is a git tag only: no GitHub release, no Zenodo archive and no version DOI
(maintainer decision, 2026-10-24: wait for 3.0 to mint one).

**3.0.0.** The release edit for 3.0.0 (2026-11-12) sets `RELEASE.version` to
`3.0.0`, `RELEASE.dateReleased` to `2026-11-12` and `RELEASE.doi` to null in
`tools/project-metadata.mjs`, with `package.json` and `package-lock.json`, the
generated `CITATION.cff`, `.zenodo.json`, `manual/facts.tex`, the README
citation block and `ACCESSIBILITY_CONFORMANCE.md`, and `validation/data.json`
regenerated, and `CHANGELOG.md`'s `[Unreleased]` entries cut into `[3.0.0]`.
The version fields are semantic (`3.0.0`): npm and `release:check` compare them
as strings, and `release:check` looks for a tag named `v3.0.0` or `3.0.0`, so
with the tag named `v3.0` it prints a note that no matching tag exists and does
not fail. The release is called v3.0 in prose and its tag is `v3.0`. If the release date slips, change
`RELEASE.dateReleased` and regenerate before tagging.

**4.0.0.** The release edit for 4.0.0 (2026-12-19) is the same edit. The
maintainer decided (chat, 2026-12-19) that the release is named v4.0: the git
tag is `v4.0` and the semantic version is `4.0.0`, as for v3.0 and 3.0.0. The
edit sets `RELEASE.version` to `4.0.0` and `RELEASE.dateReleased` to
`2026-12-19` and puts `RELEASE.doi` back to null in `tools/project-metadata.mjs`
(the concept DOI is stable across versions and is kept), with `package.json` and
`package-lock.json`, the rebuilt `CITATION.cff`, `.zenodo.json`,
`manual/facts.tex`, the README citation block, `ACCESSIBILITY_CONFORMANCE.md`
and `validation/data.json`, and `CHANGELOG.md`'s `[Unreleased]` entries cut into
`[4.0.0]`. The 4.0 archive holds `doi: null` by design, like 3.0's: the
version DOI was recorded afterwards by a later commit ("What 4.0.0 produced"). `release:check` looks for
a tag named `v4.0.0` or `4.0.0`, so with the tag named `v4.0` it prints a note
and does not fail. The release is called v4.0 in prose. If the release date
slips past 2026-12-19, change `RELEASE.dateReleased` and rebuild before tagging.
What a 3.0.0 build refuses of what 4.0.0 writes is the compatibility paragraph
of the `[4.0.0]` changelog section, read from [FORMATS.md](FORMATS.md): a link
to a corrected scenario (world share link version 3) and the packs that name a
scenario revision.

**The changelog.** `CHANGELOG.md`'s `[Unreleased]` section collects entries as
pull requests land. It is cut into a dated, versioned section **by the release,
not by feature pull requests**. A feature pull request adds its entry under
`[Unreleased]` and nothing else.

## The checklist

### 1. Decide the version, and say so in one place

Edit `tools/project-metadata.mjs`:

```js
export const RELEASE = {
  version: '1.0.0',
  dateReleased: '2026-09-12',
  doi: null,        // filled in after Zenodo mints it
  conceptDoi: null,
};
```

Nothing else needs editing. `CITATION.cff` and `.zenodo.json` are generated
from that file, and `package.json`'s `version` is checked against it.

### 2. Regenerate everything derived

```bash
npm run docs:sync -- --full     # counts, facts.tex, CITATION.cff, .zenodo.json
npm run manifest                # lesson-card manifests and filter metadata
npm run vendor                  # only if a vendored dependency moved
npm run manual                  # the user manual's generated tables
```

### 3. Write the changelog entry

Move everything under `## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md) into a
new `## [x.y.z] - YYYY-MM-DD` section, leave `Unreleased` empty, and add the
comparison link at the bottom.

### 4. Run the check

```bash
npm run release:check
```

It runs every validation, confirms the metadata files agree with each other and
with `package.json`, and confirms nothing generated is stale. It does **not**
create a tag, a release or a DOI.

### 5. Push, and wait for the deployment

A tag names a commit. Tag one that has not been through CI and you have an
archived release nobody has verified, so the push and the deploy come first:

```bash
git push origin main
```

Then, in order:

1. **Every required CI job passes.** Actions → the run for your commit. The
   aggregate `CI` job is the one that matters; `Deploy to Pages` runs only if
   it is green.
2. **The site is serving that commit.**

   ```bash
   curl -s https://gravitas-sim.online/deployed-revision.json
   ```

   `commit` must be the SHA you are about to tag. If it names an earlier one,
   the deploy has not finished or has not run — [`RELEASE.md`](RELEASE.md) has
   the failure modes.
3. **The site works.** The smoke list, in order:
   1. the sandbox loads and its canvas is drawn;
   2. an investigation opens (`/#investigation=transit-photometry` shows step 1);
   3. the service worker activates (a second load works offline);
   4. the instructor portal (`/instructors/`) asks for its passphrase, refuses a
      wrong one and accepts the right one.

   Against an unpacked archive served locally, item 3 depends on the browser and
   `deployed-revision.json` is absent (the deploy writes it); say so rather than
   counting either as a failure.

Only once all three hold does the commit deserve a tag.

### 6. Tag and release

```bash
git tag -a v1.0.0 -m "Gravitas 1.0.0"
git push origin v1.0.0
```

Then create the GitHub release from that tag. The repository is connected to
Zenodo (workflow A), so the release triggers the deposit and Zenodo mints both
DOIs. Check that the connection is actually live before tagging — it is on the
owner-actions checklist in [`OWNER_ACTIONS.md`](OWNER_ACTIONS.md) for that
reason, because a tag
pushed to a repository Zenodo is not watching archives nothing and the fix is
another release.

### 7. Record the DOIs

Put both into `RELEASE` in `tools/project-metadata.mjs`:

```js
doi: '10.5281/zenodo.XXXXXXX',        // the version DOI for this release
conceptDoi: '10.5281/zenodo.YYYYYYY', // the concept DOI for Gravitas
```

Run `npm run docs:sync -- --full`, and commit. The `--full` is required, not a
nicety: `CITATION.cff` and `.zenodo.json` quote a fact that only a full run
measures, so a cheap sync neither writes nor judges them and will leave the new
DOI out of both files while reporting success.

**That commit is not part of the archived `v1.0.0`** — see "Which Zenodo
workflow" above for why, and say so rather than letting a reader discover it.

Then put the *version* DOI into the papers, not the concept DOI. See the two
DOIs section for the reason and for the form of the citation.

## Traps that have caught a release

- **`docs:sync` without `--full`** leaves the counts that cost a test run, the
  manual's facts, `CITATION.cff` and `.zenodo.json` stale, and the gate fails
  at the end. Always `npm run docs:sync -- --full`.
- **Sizes differ by Node version.** The gzip budgets and the "initial download"
  fact are measured on CI's Node 22; a Mac on a later Node writes a different
  number (791 where CI says 792). After a local `docs:sync`, put the CI value
  back before committing.
- **`social-card.png` is rewritten by the build** on some Node versions: restore
  it with `git checkout social-card.png`; never commit the changed bytes.
- **Order matters for the service worker.** `sw-manifest.js` hashes every
  precached file, so it is regenerated after everything else that writes one
  (`node tools/build-service-worker.mjs`), and a file written after it makes the
  manifest stale.
- **The instructor ciphertext conflicts when both sides encrypted it.** Each
  encryption takes a fresh salt and IV; take either side whole and have the
  passphrase holder rebuild. The rebuild leaves it alone if it already holds the
  documents the merged tree renders.

## Rehearsing recovery from an archive

To prove a release can be rebuilt without the repository: read the file's size and
md5 from the Zenodo API for the version's record, download it, check the md5,
unpack it, serve it, walk the smoke list above, then `npm ci`, `node build.js`,
`npm run budget:check`, `npm run budget:routes` and `npm run release:check -- --fast`.
A tag that has no Zenodo record is taken as in "Recovering from `v3.0`" below.
Three things differ from a checkout, and none is a defect in the archive:

- An archive is not a git repository. On the `v3.0` tree the merge tripwire says
  "Not a git checkout; there is no merge to check." and passes, so nothing needs
  `git init` (rehearsed 2026-11-12: 41 passed, 0 failed, 23 skipped, with and
  without git). The 2.0.0 archive's own tool throws there; that archive also
  fails the dependency audit today, because two advisories were published
  after it was cut.
- Only CI's Node version (22) is authoritative for the gzip budgets. On Node 24.4
  the `v3.0` deferred figure was 3124.5 KB against 3124.6 on Node 22 and a
  ceiling of 3125.5, so it passed; with under a kilobyte of headroom, a later
  Node can still report an overrun that is the gzip difference alone.
- `npm run build:instructors` needs a passphrase; for a rehearsal, set
  `GRAVITAS_INSTRUCTOR_PASSWORD` to a throwaway one for that command only. Never
  use the real one. `node tools/build-instructor-materials.js --rehearse` takes a
  second and is enough to prove the portal opens under a passphrase of your own.

Also met on a fresh machine: `release:check --fast` includes a check that needs a
Playwright browser and reports "unable to launch" until `npx playwright install
chromium` has run (11 seconds, 600 MB); and `npm run build` leaves the tracked
`social-card.png` and the two instructor files modified, which is expected and is
not committed.

The two rehearsals (2026-10-17 and 2026-11-12, both the original agent alone, on
one machine) are recorded outside the repository; they are not evidence that
someone else could do this unaided. The second is Prompt 291's.

## Recovering from `v3.0`

`v3.0` is an annotated tag on commit `ce1d59561963338645b880aecb20e89ed899c396`
of `main` (tag object `f622234e39eed643baeefde682a7340be0c7254e`; "What 3.0
produced" says how it came to replace the first tag, `af32ab21` on `f9277ff8`).
It has a GitHub release and a Zenodo archive, version DOI 10.5281/zenodo.24181005;
the newest Zenodo archive is now 4.0.0's ("What 4.0.0 produced"), and `v4.0` is
recovered the same way. To recover 3.0, from the archive or from the tag:

1. Take GitHub's zipball of the tag,
   `https://github.com/gravitas-sim/gravitas-sim.github.io/archive/refs/tags/v3.0.zip`
   (about 49 MB; the folder inside is `gravitas-sim.github.io-3.0`), or clone and
   `git archive v3.0`. No checksum is recorded for the zipball, because GitHub
   does not promise its bytes are stable; the check is that the tree equals
   `git archive v3.0` from a clone (`diff -r` finds nothing: true on 2026-11-12).
2. Then follow the section above, and CONTINUITY.md for hosting and for a
   department's own instructor bundle.

The tag, as first made at `f9277ff8`, has a tree that declares itself as
version 2.1.0, not 3.0.0: `package.json`, `CITATION.cff` (released 2026-10-24),
`.zenodo.json` and `RELEASE` in `tools/project-metadata.mjs` were not changed for
it, and `CHANGELOG.md` still has its `[Unreleased]` section. A GitHub release
made from that commit would have Zenodo read `.zenodo.json` from the archive and
record 2.1.0 and 2026-10-24. The release edit for 3.0.0 (the paragraph "3.0.0"
under "What was released" above) was therefore made on a later commit of `main`,
and the tag is moved, once, to the `main` commit that carries it (maintainer
decision, 2026-11-12), so the tag's tree declares 3.0.0. Anyone who unpacked
`v3.0` before the move has the 2.1.0-declaring tree at `f9277ff8`; "What 3.0
produced" below records the commit the tag finally names.

## What 3.0 produced

| | |
| --- | --- |
| Tag | `v3.0`, annotated (tag object `f622234e39eed643baeefde682a7340be0c7254e`), on commit `ce1d59561963338645b880aecb20e89ed899c396`, the merge commit of the release-metadata pull request on `main`; it replaced the first tag, which named `f9277ff8` (maintainer decision, 2026-11-12) |
| GitHub release | <https://github.com/gravitas-sim/gravitas-sim.github.io/releases/tag/v3.0>, "Gravitas 3.0", published 2026-11-12 (23:49:58 UTC), no attached assets |
| Zenodo record | <https://zenodo.org/records/24181005>, version `3.0.0`, publication date 2026-11-12, creator *Ziegler, Carl* |
| Version DOI | 10.5281/zenodo.24181005 |
| Concept DOI | 10.5281/zenodo.22800609 (unchanged) |
| Archived file | `gravitas-sim/gravitas-sim.github.io-v3.0.zip`, 49,355,798 bytes, md5 `b4a2998cb7f3b37143cfc05c6d696347` (from the Zenodo API, 2026-11-12) |

The archive holds `doi: null` in `RELEASE`, by design: the DOI did not exist
when the tag was made, so it is recorded in the repository by the commit that
follows the release (this section is part of it) and is not inside the archived
`v3.0`.

The record's metadata agrees with `.zenodo.json`: title, version, publication
date, creator with ORCID and affiliation, keywords, notes and related
identifiers are identical. Two differences are Zenodo's own handling and not
drift: it shows the licence as `mit-license` where `.zenodo.json` says `mit`, and
it stores the apostrophe in "adopter's guide" as a plain `'` where
`.zenodo.json` has `’`.

One anomaly, for the next release. GitHub's delivery list for the Zenodo webhook
(read 2026-11-12, status and action only) shows three `release` deliveries for
this one release: `created`, `202`; `released`, `409`; `published`, `500`.
Version 1.0.0's pair ended `202` then `409`, and the second of the pair was the
expected deduplication. Here the `published` delivery was answered `500`, not
`409`. The record exists and is correct regardless, so the `202` was the one that
mattered. The cause on Zenodo's side is not known from the repository; if a
future release shows no record after a `500`, redeliver from the webhook's page
before assuming the release failed.

## What 4.0.0 produced

| | |
| --- | --- |
| Tag | `v4.0`, annotated (tag object `7e029812f4fcfe94e03eb30ff45fa5fc55084398`), on commit `065d6a3615cb37ecde12d06adbc2a227d3f89b29`, where `main` and `v4` held the same commit |
| GitHub release | <https://github.com/gravitas-sim/gravitas-sim.github.io/releases/tag/v4.0>, "Gravitas 4.0", published 2026-12-20 (03:17:52 UTC), no attached assets |
| Zenodo record | <https://zenodo.org/records/25437190>, version `4.0.0`, publication date 2026-12-19, creator *Ziegler, Carl* |
| Version DOI | 10.5281/zenodo.25437190 |
| Concept DOI | 10.5281/zenodo.22800609 (unchanged) |
| Archived file | `gravitas-sim/gravitas-sim.github.io-v4.0.zip`, 87,950,267 bytes, md5 `61ec66f18cb8b3c9cafebb703e69e684` (from the Zenodo API, 2026-12-20) |

The archive holds `doi: null` in `RELEASE`, by design: the DOI did not exist
when the tag was made, so it is recorded in the repository by the commit that
follows the release (this section is part of it) and is not inside the archived
`v4.0`. That commit is not in the archive either.

The live site served `065d6a3615cb37ecde12d06adbc2a227d3f89b29` from its
deployment of 2026-12-20 01:42 UTC, before the release was published, so the tag
names the commit that was live. The release date in `RELEASE` is 2026-12-19, as
the maintainer chose; GitHub's release time is 2026-12-20 in UTC, and Zenodo's
publication date is 2026-12-19.

## What 2.0.0 produced

| | |
| --- | --- |
| Tag | `v2.0.0`, annotated, on commit `a71f73f50f30ec6a81d398d2cd54f474e87ddd85`, the merge commit of the release pull request (`git revert -m 1` is the rollback) |
| GitHub release | <https://github.com/gravitas-sim/gravitas-sim.github.io/releases/tag/v2.0.0>, published 2026-10-16 |
| Zenodo record | <https://zenodo.org/records/23425533> |
| Version DOI | 10.5281/zenodo.23425533 |
| Archived file | `gravitas-sim/gravitas-sim.github.io-v2.0.0.zip`, 18,752,641 bytes, md5 `efb6b47c0355afb2d30219e0ae5be842` (from the Zenodo API, 2026-10-17; the unpacked folder is named for the tag object, `940db1d`, not for the commit) |

## What 1.0.0 produced

The first release, as a worked example of the above.

| | |
| --- | --- |
| Tag | `v1.0.0`, annotated, on commit `9148f9e4296f6010293056303e7c6b10d87add1f` |
| GitHub release | <https://github.com/gravitas-sim/gravitas-sim.github.io/releases/tag/v1.0.0>, published 2026-09-16 |
| Zenodo record | <https://zenodo.org/records/22800610> |
| Version DOI | 10.5281/zenodo.22800610 |
| Concept DOI | <!--fact:conceptDoi-->10.5281/zenodo.22800609<!--/fact--> |
| Archived file | `gravitas-sim/gravitas-sim.github.io-v1.0.0.zip`, byte-identical to GitHub's zipball for the tag |

Two details worth keeping for next time. GitHub sends Zenodo both a
`release/released` and a `release/published` webhook for the same release; the
second returns `409 The release has already been received`, which is Zenodo
deduplicating rather than a failure — the `202` on the first is the one that
matters. And the DOIs landed in the repository one commit *after* the tag, so
the archived `v1.0.0` does not contain them. That is the workflow behaving
correctly, not an omission.

## Why the two metadata files are generated

Zenodo reads `.zenodo.json` in preference to `CITATION.cff` when both are
present. A repository whose CFF is correct and whose Zenodo file is stale will
therefore archive the stale metadata, and nothing will report it — the DOI is
minted, the record looks fine, and the abstract is a year out of date.

Both are generated from `tools/project-metadata.mjs`, and
`tools/validate-citation.mjs` checks that they still say the same things.

## What is deliberately *not* automated

- **Minting a DOI.** It is not reversible and it is not a script's decision.
- **Choosing the version number.** Semantic versioning is a claim about
  compatibility, which only a person can make.
- **The release date.** It is a fact about the world, not about the repository.

<!-- Listed in DOCUMENTS.md. -->
