# The full suite runs only in CI, on the pull request, once — work

Created by the Mason at the plan step, 2026-12-11. Spec:
`project-management/archive/20261211-1829-full-suite-in-ci.spec.md`.

**Plan:** approved by the Architect (crewmate chisel-tests-en-ci), 2026-12-11, resumed by the Mason's agent id in the Architect's session, with these rulings: question 1 — the recommended answer (`deno test -A test/integrity.test.ts` in `chisel-release` step 3); question 2 — "whoever opens the pull request runs it once, locally, just before" accepted; correction — the intention's gap 4 says "the human's word", never "his word".
<!-- Once approved: approved by <who>, <date>[, with the corrections below]. -->

**Depth:** chosen `full` (the spec's Review depth line); floor none, from
"no screen touched" (prose, one workflow file, one line of
`src/socle-files.ts`); at the floor.

## Program Design

The change is prose and one workflow file. The rule lives once, in §F of
the glue (template and this repo's copy); the discipline repeats it in one
sentence; every other page only stops asking for the suite. `workflow.md`
(both copies) is not touched. Each entry below gives the exact new text.

### Mirrors to keep identical

- `.agents/discipline.md` ↔ `socle/agents/discipline.md`
- `.agents/skills/slice-task/SKILL.md` ↔ `socle/agents/skills/slice-task/SKILL.md`
- `project-management/000-template.spec.md` ↔ `socle/templates/000-template.spec.md`

`.agents/project.md` is this repo's glue, not a mirror of
`socle/agents/project.md.tpl`: same comment text in §F and §I, its own
values. `.agents/skills/chisel-release/` has no socle copy.

### 1. `socle/agents/project.md.tpl` — §F and §I

§F, the comment and the lines become:

```markdown
## F · Gate commands

<!-- Questionnaire asks: lint / test / test-one-file / build /
browser-check commands, prefilled from repo exploration + package.json
where possible.

The gate commands are what a task's session runs: Lint, Build, the
Browser check when UI behaviour changed, and Test one file on each test
file the change touches. The Test line is the full suite: a session never
runs it; CI runs it on the pull request, once. A project with no CI says
so on its Test line, and whoever opens the pull request runs the suite
once, locally, just before. -->

- **Lint:** _(none configured — example: `npm run lint`)_
- **Test:** _(none configured — example: `npm test`)_
- **Test one file:** _(none configured — example: `npx vitest run <file>`)_
- **Build:** _(none configured — example: `npm run build`)_
- **Browser check:** _(none configured — example: `npm run dev` + manual check)_
```

§I, a line between Merge and Publish (the comment unchanged):

```markdown
- **Merge:** ask the human
- **Before merging:** the pull request is up to date with its base. Read
  `<base>` and `<head-sha>` with `gh pr view <number> --json
  baseRefName,headRefOid`, then `git fetch origin <base>
  pull/<number>/head`, then `git merge-base --is-ancestor origin/<base>
  <head-sha>`: exit 0 means up to date. A command holds the number, the
  hash and `<base>`, a branch of this repo, never the head branch's name:
  its author chose it. When it exits 1, merge `origin/<base>` into the
  branch, push, and wait for its CI to pass before merging.
- **Publish:** ask the human
```

The "Before merging" line acts on whoever merges (agent or human), and
says which way the check reads (exit 0 = up to date). It merges the base
in rather than rebasing: no forced push needed.

### 2. `.agents/project.md` — §F and §I

Same §F comment as the template, word for word. The lines:

```markdown
- **Lint:** `deno task check` (format, lint, type check)
- **Test:** `deno task test` — CI only, on the pull request
- **Test one file:** `deno test -A <file>`
- **Build:** _(none configured — example: `npm run build`)_
- **Browser check:** _(none configured — example: `npm run dev` + manual check)_
```

§I: the same "Before merging" line as the template, between Merge and
Publish. "Before publishing" unchanged ("then the gates of Section F"
stays true: the gate commands, the suite left out).

### 3. `discipline.md` rule 4 (both copies)

```markdown
4. **Verify before "done".** Run the project's gate commands declared in
   `.agents/project.md` §F (lint, the test files of the change, build; a
   browser check when UI behaviour changed). The full suite never runs in
   a task's session: it runs once, on the pull request, as §F says.
   Evidence first — red output is reported as red, never narrated as
   green.
```

"as §F says" carries the no-CI fallback without restating it.

### 4. The spec template (both copies)

`- [ ] **suite-green** — all tests pass` becomes:

```markdown
- [ ] **gates-green** — the gate commands of `.agents/project.md` §F pass;
  the full suite runs in the pull request's CI
```

### 5. `slice-task` skill (both copies)

Same replacement of its `suite-green` line, same new text as the template.

### 6. `.github/workflows/ci.yml`

- `on:` keeps only `pull_request:` (the `push: branches: [main]` block goes).
- The Test step copies the Release PR skip of `pr-lint.yml`'s "Lint every
  commit of the branch":

```yaml
      # The Release PR carries no code of its own: the suite ran on the
      # pull requests it releases.
      - name: Test
        env:
          LABELS: ${{ join(github.event.pull_request.labels.*.name, ',') }}
        run: |
          if [[ ",${LABELS}," == *",autorelease: pending,"* ]]; then
            echo "Release PR (autorelease: pending). Skipping."
            exit 0
          fi
          deno task test
```

The Check step is unchanged; the job name "Check and test" (a required
check in `scripts/github-repo-settings.md`) is unchanged, and a skipped
step still leaves the job green.

### 7. Maintainer docs

- `.agents/skills/chisel-release/SKILL.md`, step 3 "Gates": the block
  becomes

  ```sh
  deno task release-check promoted origin/main
  deno task check
  deno test -A test/integrity.test.ts
  ```

  and "Done when all three exit 0" stays true. One sentence after it:
  "The full suite does not run on the Release PR: CI skips it there, and
  `integrity` is the test file of what the promotion moves." (See the
  question below.)
- `CONTRIBUTING.md`, "Gates": "`deno task check` and `deno test -A` on the
  test files the change touches pass before any pull request is opened;
  `deno task test`, the full suite, runs in CI on the pull request. `deno
  fmt` covers …" (rest unchanged).
- `RELEASING.md`, the pieces table, `ci.yml` row: "\"Check and test\", on
  every pull request: `deno task check`, then `deno task test`, which the
  Release PR skips."
- `test/TESTS.md`: "Run it: `deno task test` (everything — CI runs it on the
  pull request), `deno test -A test/check.test.ts` (one file), …"; and
  "Both tasks are green before a commit." becomes "`deno task check` and
  the test files a change touches are green before a commit; the whole
  suite runs in CI."
- `README.md`: unchanged (it says how to run the suite by hand).

### 8. The intention — `socle/intentions/unreleased/full-suite-in-ci.md`

Listed in `src/socle-files.ts` after `intentions/baseline.md`, where the
unreleased ones went last time. Outline, full text to be typed from it:

- Frontmatter: `id: unreleased/full-suite-in-ci`, `classification: migration`.
- Title: "The full suite runs in CI, on the pull request, once".
- **Goal** — §F of the glue has a Test one file line and says the Test line
  (the full suite) is CI's, run on the pull request once; §I has a Before
  merging line; the human has answered whether the project's CI follows.
- **Why** — agents ran the whole suite in every session and CI ran it
  again, and sessions stacked suites on one machine. The discipline, the
  spec template and `slice-task` now say a session runs the test files of
  its change; the update copies them, but the glue is the project's and
  the update never writes it, so §F keeps naming the full suite as a gate
  command until it changes. With no CI run on the main branch after a
  merge, a pull request behind its base merges code no CI ran with the
  base: the Before merging line checks it, since a free forge cannot
  enforce it.
- **Applies When** — §F has no Test one file line; §I has no Before
  merging line; a CI workflow runs the full suite on a push to the main
  branch, or on a release-please Release PR.
- **Do Not Apply When** — the repo has no `.agents/project.md`: the
  baseline intention writes one.
- **Observable Gaps** —
  1. *The command for one test file.* Signal: no Test one file line.
     Find the runner's one-file command (package.json, test config,
     README), write it after Test, and §F's comment from the reference.
     Done when the line names a command and the comment says the Test
     line is CI's.
  2. *A project with no CI.* Signal: no CI configuration runs the Test
     line on a pull request. Tell the human; write on the Test line that no
     CI runs it. Done when the Test line says CI runs it, or that none does.
  3. *Before merging.* Signal: no Before merging line in §I. Copy it from
     the reference. Done when §I has it.
  4. *The project's CI.* Signal: a CI workflow runs the full suite on a
     push to the main branch, or on the Release PR. Put the question to the
     human, with chisel's own `ci.yml` as the example (pull requests only,
     the Test step skipped on `autorelease: pending`); change it only on
     the human's word. Done when the human has answered and the CI
     matches the answer.
- **Out of Scope** — the glue's other sections; the workflow and the
  discipline (managed files the update copies); a CI's other jobs
  (lint, build, release).
- **Reference Paths** — `.agents/project.md` **adapt** (§F and §I, with the
  project's commands); `.agents/discipline.md`,
  `project-management/000-template.spec.md`,
  `.agents/skills/slice-task/SKILL.md` **copy**, by the update.
- **Validation** — §F has a `Test one file` line; §F's comment says the
  Test line runs in CI, on the pull request; §I has a `Before merging`
  line; the human's answer on the CI is in the session's notes.
- **Record Result** — `chisel record unreleased/full-suite-in-ci --applied`,
  or `--skipped "<reason>"` after the human's word.

### Order and gates

One pass, one Typist, one commit per group: (a) glue template + this
glue + discipline + spec template + slice-task; (b) `ci.yml` + maintainer
docs; (c) intention + `socle-files.ts`. Gate after each: `deno task check`,
then `deno test -A test/integrity.test.ts test/init.test.ts
test/check.test.ts` in the background; `diff` silent on each mirror pair.
Never `deno task test`.

### Decisions the spec left to the plan

- The new line is named **Test one file** and sits right after **Test**.
- The no-CI suite is run by "whoever opens the pull request", just before:
  in chisel that is the Architect, after the close, outside the Mason's
  session — so the discipline's "never in a task's session" holds.
- The renamed criterion is `gates-green`, the name this spec already uses.
- The out-of-date branch is updated by merging the base in, never by a
  rebase (a rebase needs a forced push).
- The `chisel-setup` skill is not touched: it writes §F from the
  reference, so the new line and its comment come with it; its "§I's two
  lines" sentence still names the two lines it answers.

## Worklog

- 2026-12-11 — Read the charter, discipline, workflow, spec and every file
  in scope; wrote this plan. No code.
- 2026-12-11 — Typist, group (a): glue template and this glue §F and §I,
  discipline rule 4, spec template and `slice-task` criterion; mirrors
  identical.
- 2026-12-11 — Typist, group (b): `ci.yml` (pull requests only, Test
  skipped on the Release PR), `chisel-release` step 3, `CONTRIBUTING.md`,
  `RELEASING.md`, `test/TESTS.md`.
- 2026-12-11 — Typist, group (c): the intention, listed in
  `src/socle-files.ts`.
- 2026-12-11 — Mason, after `code-review`: fixed the intention's gap 4,
  Out of Scope and Validation, and re-wrapped `test/TESTS.md`. The Mason
  typed these itself under the retouch exception: a few lines, each
  dictated by a finding.

## Implementation Checkboxes

- [x] Glue template §F and §I
- [x] This repo's glue §F and §I
- [x] Discipline rule 4, both copies
- [x] Spec template criterion, both copies
- [x] `slice-task` criterion, both copies
- [x] `ci.yml`: no push trigger, Test skipped on the Release PR
- [x] `chisel-release`, `CONTRIBUTING.md`, `RELEASING.md`, `test/TESTS.md`
- [x] The intention, listed in `src/socle-files.ts`
- [x] Gates green, mirrors identical

## Notes & Snippets

- Chisel-lead-ux's coming sentence "Push only once the gate commands of
  `.agents/project.md` pass locally" stays true and cheap: the gate
  commands are now the check plus the test files of the change.
- `grep -rn "deno task test"` outside `project-management/` and `.github/`
  after the change: `README.md`, `test/TESTS.md`, `CONTRIBUTING.md` (says
  CI runs it), `RELEASING.md` (the CI row), `.agents/project.md` (Test
  line, CI only). `deno.json` defines it as `"test": "deno test -A test/"`.

## Plan report (sent to the Architect)

Plan: §F of the glue (template and this repo) gets a **Test one file**
line after **Test**, and its comment says the gate commands run the test
files of the change, the Test line being CI's, once on the pull request,
or run once locally by whoever opens it in a project with no CI. §I gets a
**Before merging** line (`gh pr view` for the base and the head hash,
`git fetch`, `git merge-base --is-ancestor`, exit 0 = up to date; else merge
the base in, push, wait for CI). Rule 4 of the discipline says it in one
sentence; `suite-green` becomes
`gates-green` in the spec template and `slice-task`; `ci.yml` drops
`push: main` and skips Test on `autorelease: pending`; four maintainer docs
stop asking for the suite; a `migration` intention with four gaps. One
Typist on Sonnet, three commits.

Questions:

1. **The Release PR runs no test at all.** CI skips the suite there, and
   the promotion edits `src/socle-files.ts` and moves intention files,
   which `test/integrity.test.ts` guards. I propose the `chisel-release`
   skill run `deno test -A test/integrity.test.ts` in place of
   `deno task test` (the "test files of the change" rule applied). Or
   drop the test line there entirely and rely on `release-check promoted`.
2. **No-CI fallback, who runs it.** I write "whoever opens the pull
   request runs the suite once, locally, just before", so it stays out of
   a Mason's session. OK?

## Diff-Review Findings

`code-review` against `origin/main`, two fresh reviewers, 2026-12-11.

### Spec

- **The intention's gap 4 had the agent edit the project's CI.** The spec
  says "Another project's CI configuration: the intention puts the
  question to its human, it does not edit it", and the `chisel-update`
  skill's "What is never touched" list names CI. **Fixed:** gap 4 is done
  when the human has answered. The CI is the human's to change, or to ask
  for as a task of its own. Out of Scope now names the project's CI.
- **Gap 1 against "the project's own answers … gate commands" of
  `chisel-update`.** The spec asks for the new line. **Fixed:** Out of
  Scope says the intention adds a line and every existing command keeps
  its value.
- **Validation "in the session's notes" named no file.** **Fixed:** "The
  human has answered gap 4's question on the CI."
- **`chisel-setup` prefills §F only from `lint`, `test`, `typecheck` and
  `build`.** **Answered, no change:** setup writes §F from the reference,
  which carries the Test one file line and its example, and asks for the
  section's commands. The spec leaves setup out of scope.
- **Before merging: a fork's head is not on `origin`, and exit 128 (a bad
  ref) is not exit 1.** **Answered, no change:** the line says exit 0 means
  up to date, which is the direction that matters. An error exit is a
  failed command, which the discipline already has the agent report. Fork
  pull requests are not a case the glue describes today.
- The ten acceptance criteria hold against the tree, per the reviewer's own
  run of the grep and the `diff`s.

### Standards

- **`test/TESTS.md` had a line of about 115 characters.** **Fixed:**
  re-wrapped.
- **"Once" while `pull_request` re-runs on every push.** **Answered, no
  change:** "once" is the Owner's ruling ("une fois"), copied by the spec's
  criteria. It means one run per pull request in CI, not one per session
  plus one in CI. A re-run after a push is that same pull request's CI.
- **The rule is repeated in rule 4, `gates-green`, `CONTRIBUTING.md`,
  `test/TESTS.md` and `chisel-release`.** **Answered, no change:** the spec
  makes §F the source and asks rule 4 to repeat it in one sentence, since
  the discipline applies with no task ("Seams"). `gates-green` is the
  criterion the spec asks the template to carry. The maintainer pages are
  in scope because they used to ask for the suite. Each one says only what
  its reader does.
- **"Change it only on the human's word" was a no-op next to
  `chisel-update`.** **Fixed:** the sentence went with the gap 4 fix.
- **`release-please` named in a socle intention.** **Answered:** it is a
  signal ("Applies When"). A repo without it never matches that bullet,
  which is harmless.
- **`README.md` still says `deno task test` runs the suite.** **Answered:**
  the `no-local-suite-in-this-repo` criterion allows it. It says how to run
  the suite by hand.
