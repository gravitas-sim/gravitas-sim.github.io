# Owner actions

Everything on this list needs a decision, a credential, or an account only the
project owner has. None of it can be done by a script or by a contributor, which
is why it is a separate file from [`RELEASING.md`](RELEASING.md) — that one is
the procedure, this one is the set of things the procedure waits on.

**v4.0 is released** (2026-12-19 by the release metadata; the GitHub release was published 2026-12-20 03:17 UTC): tag `v4.0` on commit `065d6a3615cb37ecde12d06adbc2a227d3f89b29`, GitHub release <https://github.com/gravitas-sim/gravitas-sim.github.io/releases/tag/v4.0>, Zenodo record <https://zenodo.org/records/25437190> (version `4.0.0`), version DOI [10.5281/zenodo.25437190](https://doi.org/10.5281/zenodo.25437190), under the same concept DOI. "What 4.0.0 produced" in [`RELEASING.md`](RELEASING.md) has the rest. The branch `v4` is still on `origin`; deleting it is step 7 of "Promotion of a train" in [`INTEGRATION.md`](INTEGRATION.md) and is yours.

**v3.0 is released** (2026-11-12): tag `v3.0` on commit `ce1d59561963338645b880aecb20e89ed899c396`, GitHub release <https://github.com/gravitas-sim/gravitas-sim.github.io/releases/tag/v3.0>, Zenodo record <https://zenodo.org/records/24181005> (version `3.0.0`), version DOI [10.5281/zenodo.24181005](https://doi.org/10.5281/zenodo.24181005), under the same concept DOI. "What 3.0 produced" in [`RELEASING.md`](RELEASING.md) has the rest, including a webhook delivery that returned `500`.

**v2.0.0 is released** (2026-10-16): tag `v2.0.0` on commit `a71f73f50f30ec6a81d398d2cd54f474e87ddd85`, version DOI [10.5281/zenodo.23425533](https://doi.org/10.5281/zenodo.23425533), under the same concept DOI. "What 2.0.0 produced" in [`RELEASING.md`](RELEASING.md) has the rest.

**v1.0.0 is released.** Tagged, published and archived on 2026-09-16:

| | |
| --- | --- |
| Tag | `v1.0.0` → commit `9148f9e4296f6010293056303e7c6b10d87add1f` |
| Release | <https://github.com/gravitas-sim/gravitas-sim.github.io/releases/tag/v1.0.0> |
| Zenodo record | <https://zenodo.org/records/22800610> |
| Version DOI | [10.5281/zenodo.22800610](https://doi.org/10.5281/zenodo.22800610) |
| Concept DOI | [10.5281/zenodo.22800609](https://doi.org/10.5281/zenodo.22800609) |

What remains below is the work the release did *not* do: the papers, the
repository settings, and how the instructor passphrase is distributed. A ticked
box here means the thing is done and verified, not merely decided.

## Decisions

- [x] **Confirm the version number is `1.0.0`.** Confirmed, and it is the claim
      it looks like: the interfaces are stable enough that breaking them would
      be a major version. In `RELEASE.version`, and `package.json` agrees —
      `release:check` verifies that they do.
- [x] **Choose the release date.** `2026-09-16`, the day the GitHub release was
      actually published rather than the day the metadata was written. In
      `RELEASE.dateReleased`, and carried into `CITATION.cff` and
      `.zenodo.json` by the generators.
- [x] **Confirm the content license.** CC BY 4.0 for the original educational
      text and graphics, MIT for the software — decided, and implemented in
      [`LICENSES.md`](LICENSES.md), [`NOTICE`](NOTICE) and
      [`LICENSE-CC-BY-4.0.md`](LICENSE-CC-BY-4.0.md).
- [x] **Choose the Zenodo workflow.** Workflow A, the GitHub–Zenodo integration.
      Documented in [`RELEASING.md`](RELEASING.md), including the consequence:
      the commit that records the DOI is not inside the archived tag.

- [x] **A non-commercial test fixture in the archive.** One CC BY-NC 3.0 IGO
      Gaia answer, `tests/fixtures/archive/gaia-epphot-su-dra.vot`, is in the
      repository and so in every release archive, under its own license and
      credited (LICENSES.md, NOTICE). It is no longer on the site. Decided
      2026-10-17: keep it, as now. It is test evidence, and the 1.0.0 and
      2.0.0 archives already contain it. A synthetic replacement would only
      change later archives.

## Zenodo

- [x] **Verify the GitHub–Zenodo integration is live.** Confirmed on Zenodo's
      GitHub settings page before the release was published, and the webhook
      then delivered: `release/released` returned `202 Accepted` and the record
      existed four seconds later.

      One correction for next time. This said *before tagging*, and tagging is
      the wrong deadline — a tag triggers nothing. Only publishing a release
      does, so the check has to be green before the publish, which is also the
      last moment it is still free to fix.
- [x] **After the release: record both DOIs.** In `RELEASE.doi` and
      `RELEASE.conceptDoi`, with `CITATION.cff`, `manual/facts.tex` and the
      README badge and citation section regenerated from them. `.zenodo.json`
      is deliberately unchanged: it is Zenodo's *input*, so a DOI in it would
      be circular.

      The command is `npm run docs:sync -- --full`. The `--full` is required —
      a cheap sync neither writes nor judges the citation pair, so it will
      leave a new DOI out of `CITATION.cff` while reporting success. This file
      used to say plain `docs:sync`, and it was wrong.
- [ ] **Check the Zenodo record's metadata with your own eyes.** Machine-checked
      already, and all of it agrees with `.zenodo.json`: title, version `1.0.0`,
      publication date `2026-09-16`, resource type Software, license
      `mit-license`, creator *Ziegler, Carl*, ORCID `0000-0002-0619-7639`, the
      SFA affiliation string, and one archived file whose checksum matches
      GitHub's zipball for the tag byte for byte.

      Still worth your own look. A string can be well-formed, present and
      wrong — the affiliation and the ORCID especially, because nothing
      downstream will ever contradict them.

## GitHub repository settings

- [ ] **Description.** Still empty. Something a person scanning search
      results can act on.
      Suggested: *An interactive astrophysics sandbox with guided
      investigations for introductory astronomy. Runs in a browser, no install.*
      (No count: a number pasted into a repository setting is one nothing can
      regenerate.)
- [x] **Homepage.** Set to `https://gravitas-sim.online/`.
- [ ] **Topics.** Still empty. Suggested: `astronomy`, `astronomy-education`,
      `physics-education`, `science-education`, `simulation`,
      `nbody-simulation`, `orbital-mechanics`, `exoplanets`,
      `open-educational-resources`, `oer`, `javascript`, `webgl`.
- [ ] **Branch protection on `main`.** Require the CI checks to pass before
      merge. The repository deploys continuously from `main`, so an unprotected
      default branch means any push is a publication. Still unprotected: the
      API reports `Branch not protected`.
- [ ] **Enable private vulnerability reporting.** [`SECURITY.md`](SECURITY.md)
      points at it, and the link is inert until it is switched on in
      Settings → Security. Still off. Secret scanning and push protection are
      on; Dependabot security updates are not.
- [ ] **Decide whether to enable Discussions.** [`SUPPORT.md`](SUPPORT.md) says
      "if discussions are enabled"; either enable them or edit that sentence.
      They are off, so that sentence currently describes nothing.

### The settings plan for the integration model (Prompt 46)

For Carl, and not done by any session: a repository setting is a governance
change, made by hand. The boxes above that are still unchecked stay as they
are, and each is given here with its exact path.

- [ ] **Protect `main` behind the aggregate check.** Settings → Rules →
      Rulesets → New ruleset → New branch ruleset.
      - Name it `main`, set Enforcement status to Active, and under Target
        branches choose Add target → Include default branch.
      - Tick **Require a pull request before merging**.
      - Tick **Require status checks to pass**, then Add checks → `CI`. This is
        the aggregate job, which fails if any job it needs fails.
      - Tick **Block force pushes**, then Create.
      - Leave `v2` unprotected: the merge-queue session merges into it by pull
        request, and `v2` requires no checks. (A required check on `v2` would
        make GitHub refuse auto-merge as "unstable", which the queue already
        works around.)
- [ ] **Keep the `github-pages` environment restricted to `main`.** It already
      is: the one deployment branch policy names `main`. To confirm:
      Settings → Environments → `github-pages` → Deployment branches and tags
      → Selected branches and tags → only `main` is listed. Do not add `v2`.
- [ ] **Turn on private vulnerability reporting.** Settings → Advanced Security
      (Code security) → Private vulnerability reporting → Enable.
- [ ] **Discussions, or SUPPORT.md's sentence.** Either Settings → General →
      Features → tick Discussions, or edit SUPPORT.md so it does not say "if
      discussions are enabled". Discussions are off.
- [ ] **Description and topics.** On the repository's main page, the gear
      beside **About** → Description (the suggested text above) and Topics (the
      suggested list above) → Save changes.

### Settings for Roadmap III (Prompt 122)

Each is Carl's, by hand, and none is done by a session. `v2` no longer exists,
so the plan above reads without its `v2` clauses.

- [ ] **Create the four labels the class check reads.** Issues → Labels → New
      label, for each of `invisible`, `visible`, `instructional` and `hotfix`.
      Without them a pull request cannot be classified and the `Pull-request
      class` job fails it (INTEGRATION.md, "Enforcement").
- [ ] **Require the checks on `main`.** In the `main` ruleset above, Require
      status checks → Add checks → `CI` (it now includes the `Pull-request
      class` job). Branch protection is what turns the class check from advice
      into a gate; the repository reports `Branch not protected` until it is set.
- [ ] **Private vulnerability reporting.** Settings → Advanced Security (Code
      security) → Private vulnerability reporting → Enable. Still off.
- [ ] **Description and topics.** On the repository's main page, the gear beside
      **About**. Both are still empty; the suggested text and list are above.
- [ ] **When a train exists:** restrict nothing new, but keep the `github-pages`
      environment's deployment branches to `main` only, so a train can never
      publish before promotion.

### Settings status, read from the API (Prompt 111, 2026-10-06)

Read-only `gh api` calls against the repository, restated here so the plan
above is judged against what is true today. Nothing was changed. Re-read it
before acting: a setting can move between this line and your click.

| Setting | Status | Read with | Plan above |
| --- | --- | --- | --- |
| Description | empty | `repos/{repo}` `.description` | Description and topics |
| Homepage | `https://gravitas-sim.online/` | `repos/{repo}` `.homepage` | done |
| Topics | none | `repos/{repo}` `.topics` | Description and topics |
| Branch protection on `main` | none (`Branch not protected`) | `repos/{repo}/branches/main/protection` | Protect `main` |
| Repository rulesets | none | `repos/{repo}/rulesets` | Protect `main` |
| Branch protection on `v2` | none, as intended | `repos/{repo}/branches/v2` `.protected` | leave unprotected |
| `github-pages` environment | custom branch policies; one policy, `main` | `repos/{repo}/environments`, `.../deployment-branch-policies` | already as planned |
| Private vulnerability reporting | disabled | `repos/{repo}/private-vulnerability-reporting` | Turn it on |
| Discussions | disabled | `repos/{repo}` `.has_discussions` | Discussions, or edit SUPPORT.md |
| Secret scanning, push protection | enabled | `repos/{repo}` `.security_and_analysis` | nothing to do |
| Dependabot security updates | disabled | `repos/{repo}` `.security_and_analysis` | not in the plan; worth enabling beside the monthly version updates |
| Pages | served from `main`, `/`; custom domain `gravitas-sim.online`; HTTPS enforced | `repos/{repo}/pages` | nothing to do |
| Collaborators | 1 | `repos/{repo}/collaborators` | see the bus-factor checklist |
| Actions secrets | none stored in the repository | `repos/{repo}/actions/secrets` (names only) | nothing to do |

## Bus factor: what only Carl holds

For [`CONTINUITY.md`](CONTINUITY.md). A checklist, documentation only: each
line names a thing and what to arrange, **never the thing itself**. No
password, passphrase, recovery code or token belongs in this file, in the
repository, or in a session's conversation. Tick a box when the arrangement
exists and Carl has confirmed it, not when it is planned and not because a
read of an API suggests it.

**State as of 2026-11-12 (Prompt 293, register rows D-R10-293-01 to 03).** Each
item below is recorded as exactly one of two things. **Owner-confirmed** means
Carl said it, in the words quoted. **UNKNOWN** means Carl has not said, and
nothing here is inferred from what the repository, the public Zenodo record or
the GitHub API happens to show; where such a fact was read, it is labelled
*observed* and is evidence, not confirmation. What is recorded is who could act
and what would be handed over first, never what the credential is. Carl
updates a line by saying so in chat or in a pull request; the session that
records it cites the date.

| Item | Recorded state | Basis |
| --- | --- | --- |
| Repository owner account | UNKNOWN who besides the owner could act | observed: the owner `gravitas-sim` is a personal account, not an organization |
| GitHub account recovery | UNKNOWN | never stated |
| Domain `gravitas-sim.online` (registrar, DNS, renewal) | UNKNOWN | never stated |
| Instructor passphrase, second holder | **Owner-confirmed: none, Carl is the only holder** | Carl, chat 2026-10-21, D-R10-43 |
| Instructor passphrase, where it is kept; the support email | UNKNOWN | never stated |
| Zenodo login that owns records 23425533, 24181005 and 25437190 and the integration | UNKNOWN | observed 2026-11-12 and 2026-12-20: the 3.0.0 and 4.0.0 public records list the same single owner by numeric id (the 2.0.0 record was read 2026-11-12); which login, and whether anyone else can administer them, not stated |
| GitHub release and Zenodo archive of `v3.0` | **Published 2026-11-12** | observed: the GitHub release and Zenodo record 24181005 exist (maintainer decision, 2026-11-12) |
| GitHub release and Zenodo archive of `v4.0` | **Published 2026-12-20** | observed: the GitHub release and Zenodo record 25437190 exist (maintainer decision, 2026-12-19) |
| ORCID and who could correct a record | UNKNOWN | never stated |
| Repository secrets | UNKNOWN (none observed) | observed: 0 Actions secrets by the API, 2026-11-12; not owner-confirmed |
| `gravitas-compute` organization (the Compute frame's origin) | UNKNOWN who besides the owner could act | observed: one member and one admin, `gravitas-sim` |
| A named contact | UNKNOWN: nobody is recorded as told this file exists | never stated |

- [ ] **Repository owner account.** The repository
      `gravitas-sim/gravitas-sim.github.io` belongs to a **personal** GitHub
      account named `gravitas-sim` (the API says type `User`, not
      `Organization`; read 2026-11-12), and that account is the repository's
      only collaborator, with admin rights. Earlier versions of this file and
      of CONTINUITY.md said "the GitHub organization `gravitas-sim`"; that was
      wrong. Consequence, stated from third-party summaries of GitHub's rules
      and **not verified against GitHub's own pages**: a personal account's
      repository has an owner and collaborators, and a collaborator pushes and
      merges but does not hold the repository's settings. If that is right,
      "add a second owner" is not possible on this repository as it is; the
      options are a successor arrangement on the personal account (check
      whether GitHub offers one and on what terms) or moving the repository
      to an organization with two owners (a transfer; its effect on Pages, the
      custom domain, the Zenodo integration and every link has not been
      examined). Neither is decided or tried. **Recorded: UNKNOWN who besides
      the owner could act today.**
- [ ] **GitHub account recovery.** The owner account's two-factor recovery
      codes and a recovery email that is not only the work address (the
      university can close it). Store them where a named person can reach them
      if you cannot (a password manager's emergency access, or a sealed copy).
      **Recorded: UNKNOWN.**
- [ ] **The domain `gravitas-sim.online`.** The registrar account, its renewal
      date and whether auto-renew is on, and who holds the DNS. If the domain
      lapses the site still serves at `gravitas-sim.github.io` once the
      `CNAME` is removed, and every link that uses the domain breaks: renewal is
      the single date that hurts most. It is also the one origin the Compute
      page's frame answers (CONTINUITY.md, "If the domain goes away").
      **Recorded: UNKNOWN** (registrar, DNS holder, renewal date, auto-renew).
- [x] **The instructor passphrase.** Owner-confirmed on 2026-10-21 (D-R10-43),
      in Carl's words, "my decision is having no second passphrase holder":
      **the arrangement is that there is none, and Carl is the only holder.**
      The box is ticked because that arrangement is confirmed, not because the
      risk is covered: if Carl is unavailable nobody can issue or rotate the
      passphrase, and a department builds a bundle under its own
      (INSTRUCTOR_MATERIALS.md, "The second holder"). Where the passphrase is
      kept (the git-ignored `.instructor-password` file on one machine, and
      whatever else) and what happens to the maintainer's email, which is where
      [`SUPPORT.md`](SUPPORT.md) sends passphrase requests, are **UNKNOWN**.
- [ ] **Zenodo.** The account that holds the integration and the record's
      ownership, and a second person added as an owner of the record if
      Zenodo's settings allow. Without it nobody else can publish a version to
      the concept DOI. State on 2026-11-12 (Prompt 291, read from the public
      API): the 2.0.0 record lists one owner by numeric user id and nothing
      else, and the 3.0.0 record (2026-11-12) and the 4.0.0 record
      (2026-12-20) list the same id; which login
      that is, and whether anyone else can administer the records, is
      **UNKNOWN** until you confirm it. The repository's webhook list
      (read 2026-11-12 with the owner's GitHub login, no Zenodo credential
      used) holds one active webhook to Zenodo's GitHub receiver for `release`
      events, which is what archives a GitHub release (Workflow A). `v3.0` was
      published on 2026-11-12 from the tag at the `main` commit that carries
      the 3.0.0 release metadata (the first tag declared 2.1.0 and was moved
      once; D-R10-291-03), and Zenodo archived it as record 24181005. Its
      webhook deliveries on that day were `202`, `409` and `500`; the record
      exists regardless ("What 3.0 produced" in `RELEASING.md`). `v4.0` was
      published on 2026-12-20 and Zenodo archived it as record 25437190
      ("What 4.0.0 produced"); its webhook deliveries were not read.
- [ ] **ORCID and the citation identity.** The ORCID in `CITATION.cff` and
      `.zenodo.json` is yours; note who could correct a record if it needed
      correcting. **Recorded: UNKNOWN.**
- [ ] **Repository secrets.** None are stored today (the Actions secrets
      endpoint reported a total of 0 on 2026-11-12, read by count only). If one
      is ever added, add it here by name, with what it is for and where the
      value can be regenerated. Nothing to arrange now; **recorded: UNKNOWN**
      and left unticked because the count is an observation, not a
      confirmation.
- [ ] **The `gravitas-compute` organization.** The Compute page's sandboxed
      frame is served from `https://gravitas-compute.github.io/`, the
      repository of an organization of that name (D-COMPUTE-ORIGIN-01). On
      2026-11-12 the API showed one member, who is also its one admin
      (`gravitas-sim`), and no organization-wide two-factor requirement. This
      item was missing from the checklist. **Recorded: UNKNOWN** who else
      could act. If the organization were lost, the Compute page would lose its
      frame; nothing else depends on it.
- [ ] **A named contact.** One person who is told this file exists and what it
      is for. Everything above is only useful if someone knows to look.
      **Recorded: UNKNOWN**; nobody is recorded as having been told. This is
      the first thing the second-maintainer opportunity (Roadmap III, Appendix
      A) would settle, and it needs a person the project does not yet have.

## Contributed content (Prompt 80)

The rules for accepting a package someone else wrote. They are
recommendations adopted by delegation (D-CONTRIB-01) and stay yours to change.
The author-facing side is [`CONTRIBUTING_CONTENT.md`](CONTRIBUTING_CONTENT.md).

- [ ] **Who may accept.** You, and one named co-maintainer you appoint. One
      maintainer accepts by adding the entry to `catalog/curation.json`. A
      second maintainer must accept when the first is the author, or is
      affiliated with the author, or has any other interest in the package.
      Until you name a second person, such a package waits for you.
- [ ] **How long review takes.** Published, so contributors can plan: an
      acknowledgment within 7 days, a decision within 30. A package that needs
      changes starts the 30 days again. A package unanswered after 30 days may
      be closed with a note, and resubmitted.
- [ ] **Conflict of interest.** The reviewer states it in the acceptance
      record (`review.interest`: `none` or what it is). Affiliation, a
      collaboration in the last three years, a financial tie, or a
      supervisory relationship each count. Stating one does not bar a package;
      it moves the decision to the second maintainer.
- [ ] **Attribution.** Printed as the author wrote it, in the catalog, the
      archive's manifest and the archive's README. A name or an organization
      only; no email or phone number is ever published. An author may change
      their attribution by a new version, and may ask for it to be removed
      from the page (the package then lists as "Anonymous" in the author's
      words); the archived copy cannot change.
- [ ] **The archival consequence.** An accepted package is part of the
      repository at the next release, so the Zenodo archive (Workflow A) holds
      it, with its attribution, permanently. Withdrawal removes it from the
      site, not from an archived release. Before accepting, confirm the author
      has read that paragraph of CONTRIBUTING_CONTENT.md ("What acceptance
      means") and agreed in the pull request.
- [ ] **A withdrawal request** is handled as in CONTRIBUTING_CONTENT.md; a
      withdrawal for a license or privacy reason is done the same day.

## The release itself

- [x] **Create the tag and the GitHub release.** Done for v1.0.0. The annotated
      tag was cut against the exact commit a clean 35-check gate had passed —
      `9148f9e`, pinned by full SHA rather than by `HEAD` — and the release was
      created as a draft, reviewed, then published and marked latest.
      [`RELEASING.md`](RELEASING.md) records what it produced.

## The papers

- [ ] **Fill the marked placeholders in [`paper.md`](paper.md).** Each is an
      HTML comment beginning `OWNER:`. They are: the submission date, the
      classroom-evaluation sentence, the funding award number if one exists, the
      optional development history, and the archive DOI.
- [ ] **State the classroom-evaluation position honestly.** The paper currently
      says no formal classroom deployment has taken place and no learning gains
      have been measured, which is true. If that changes before submission,
      change the paper — but do not describe a planned evaluation as a completed
      one.
- [ ] **Verify [`paper.bib`](paper.bib) against ADS.** The entries were written
      from standard citations rather than exported. Re-export each one and
      replace the file. A DOI that resolves to the wrong paper is not the kind
      of error a reader catches.
- [ ] **Insert the version DOI into the papers.** It is minted and waiting:
      `10.5281/zenodo.22800610`, the *version* DOI, with the version number —
      not the concept DOI. The reason is in [`RELEASING.md`](RELEASING.md).
      `paper.md` still carries the `OWNER:` placeholder for it.
- [ ] **Decide the arXiv/JOSE split.** [`paper.md`](paper.md) is the short JOSE
      paper: need, design, functionality, adoption. The longer arXiv manuscript
      is a separate document and is not in this repository.

## Instructor materials

- [ ] **Decide who gets the instructor passphrase, and how.** A policy is
      written (Prompt 170, D-R10-43, delegated and unreviewed): the request route
      from an institutional address and its form of words, what you verify, the
      reply, the turnaround, rotation on a suspected leak, and a department's own
      passphrase and bundle, all in [`INSTRUCTOR_MATERIALS.md`](INSTRUCTOR_MATERIALS.md)
      ("Who gets the passphrase, and how"); [`SUPPORT.md`](SUPPORT.md) points to it.
      Review it, or replace it, before the paper is published. It changes nothing
      about how the bundle is encrypted.
- [x] **Say who the second passphrase holder is, or that there is none.** None:
      Carl is the only holder, decided by him in chat on 2026-10-21 and recorded in
      the same document ("The second holder"), with what it means if he is
      unavailable. If that changes, record who (a name and a role), never the
      passphrase and never where it is kept.
Standing, not a box to tick: **rebuild and commit the instructor bundle**
whenever instructional content changes. `npm run instructors:check` says
whether it is current and needs no passphrase; rebuilding needs the real one.
The gate runs that check, `tools/verify-release.mjs` runs it again on the tree
about to be published, and CI runs it on a release ref - so a stale bundle
fails the release rather than shipping quietly.

Not on a pull request into `v2`, though, and that is deliberate: see
[`RELEASE.md`](RELEASE.md). Asking it of every parallel lesson branch would
make each of them red until you rebuilt, and each rebuild conflicts with the
last. If the check says stale after a change that moved no instructional
content, `npm run instructors:restamp` re-states the record without the
passphrase and without touching the ciphertext - it proves the documents are
unchanged first, and refuses if they are not.

<!-- Listed in DOCUMENTS.md. -->
