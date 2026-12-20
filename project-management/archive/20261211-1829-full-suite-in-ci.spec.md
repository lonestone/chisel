# The full suite runs only in CI, on the pull request, once

**Status:** done
**Review depth:** full
**One shot:** the human asked for it; final review kept

---

> 🧑 **REVIEW CAREFULLY** — human decision surface. Read it all before code.

## Context

On 2026-12-11 the Owner ruled, after a night where agents of another
project stacked full test suites on one machine: "Les suites complètes ne
tournent qu'en CI, sur la PR, une fois." In his words: the agents went
from "I run the tests that concern me" to "I run the full suite", and the
CI duplicated it. Three points, and nothing else:

- In a task's session: the type check and the test files of the change,
  never a full suite. CI runs the suite on the pull request, once.
- No CI run on `main` after a merge. Before merging, whoever merges checks
  that the pull request is up to date with `main`: on a free GitHub
  account, the forge cannot enforce it.
- The Release PR (release-please) skips the heavy suites.

Today chisel never says "suite": it says "the gate commands" of
`.agents/project.md` §F, whose **Test** line is the full suite. Every
"run the gate commands" — the discipline's "Verify before done", the
workflow's Code step, the Mason and Typist briefs, the human review's fixes
— therefore runs the full suite in the session. The spec template's
`suite-green` criterion ("all tests pass") and this repo's release skill
(`deno task test` on the Release PR) do too. And `ci.yml` runs on every
pull request and again on each push to `main`.

## Scope

**Included:**

- **What a gate command is** — §F of the glue template and of this repo's
  glue: the gate commands are what a session runs; the full suite is CI's.
  A new line names the command that runs one test file.
- **The discipline's "Verify before done"** says the same in one sentence.
- **The spec template and the `slice-task` skill**: their `suite-green`
  criterion becomes a criterion the close can tick.
- **The merge**: §I of the glue template and of this repo's glue says that
  the pull request is up to date with its base before it is merged, and how
  to check it.
- **This repo's CI**: `ci.yml` no longer runs on `push: main`, and its
  Test step is skipped on the Release PR.
- **This repo's maintainer docs**: the `chisel-release` skill, `CONTRIBUTING.md`,
  `RELEASING.md`, `test/TESTS.md` stop asking for `deno task test` in a
  session.
- **An intention** for the repos already equipped, since the glue is theirs
  and `chisel update` never writes it.

**Not Included:**

- `.agents/workflow.md`: it says "the gate commands" and resolves them
  through §F; redefining them in §F is enough. Four open branches edit that
  page (`chisel-lead-ux`, `chisel-risque-merge`, `chisel-workflow`,
  `chisel-review-simplicite`).
- Point 1 of the ruling (one crewmate per repo): it is for the harness, not
  for chisel.
- `release.yml`: it is release-please and the publish, not a suite. It keeps
  its `push: main`.
- Another project's CI configuration: the intention puts the question to
  its human, it does not edit it.

## Acceptance Criteria

- [x] **glue-template-splits-the-tests** — `socle/agents/project.md.tpl`
  §F has a line for the command that runs one test file, and says in its
  comment that a session runs the gate commands with that line on the test
  files its change touches, never the full **Test** line, which CI runs on
  the pull request, once; a project with no CI says so on its Test line and
  runs the suite once, locally, just before the pull request.
- [x] **this-glue-splits-the-tests** — `.agents/project.md` §F says the same
  for this repo: `deno test -A <file>` for one file, `deno task test` in CI
  only.
- [x] **discipline-says-it** — `discipline.md` rule 4 ("Verify before
  done"), identical in `.agents/` and `socle/agents/`, names the test files
  of the change instead of "tests", and says the full suite never runs in
  a task's session.
- [x] **template-criterion-can-be-ticked** — the spec template (both
  copies) and the `slice-task` skill (both copies) no longer carry
  "suite-green — all tests pass"; their criterion is ticked from the gate
  commands, the full suite left to the pull request's CI.
- [x] **merge-checks-up-to-date** — §I of the glue template and of this
  repo's glue has a "Before merging" line: the pull request is up to date
  with its base, checked with a git command any forge allows, and brought up
  to date (then its CI waited for) when it is not.
- [x] **ci-only-on-pull-requests** — `.github/workflows/ci.yml` has no
  `push:` trigger, and its Test step carries the same `autorelease: pending`
  skip as `pr-lint.yml`; the Check step still runs.
- [x] **no-local-suite-in-this-repo** — `grep -rn "deno task test"` outside
  `project-management/` and `.github/` finds only the places that say the
  suite is CI's, or how to run it by hand on purpose (`test/TESTS.md`,
  `README.md`, `deno.json`).
- [x] **intention-ships** — `socle/intentions/unreleased/full-suite-in-ci.md`
  exists, classified `migration`, follows `socle/intentions/TEMPLATE.md`,
  and is listed in `src/socle-files.ts`.
- [x] **mirrors-identical** — every changed file under `.agents/` that has
  a `socle/` copy is byte-identical to it (`diff` silent), and the two spec
  templates too.
- [x] **gates-green** — `deno task check` passes, and the test files the
  change touches pass (`deno test -A` on `test/integrity.test.ts`,
  `test/init.test.ts`, `test/check.test.ts`); the full suite runs in the
  pull request's CI.

## Seams

- The glue's §F — every "gate commands" of the socle resolves through it,
  so this is the one place the rule lives; the discipline repeats it in
  one sentence because it applies with no task.
- The glue's §I — the merge, already the only place merging is described.

## Architecture

**System design:** no new mechanism. "Gate commands" keeps its name and
its pointer; what it means changes in §F. `workflow.md` is untouched.

```
discipline rule 4 ─┐
workflow steps 5,8 ├─► "the gate commands" ─► §F: Lint · Test one file · Build · Browser check
Mason/Typist brief ┘                              Test (full suite) ─► CI, on the PR, once
merge ("After the close") ─► §I: Before merging — PR up to date with its base
```

---

> 🧑 **REVIEW IF RELEVANT** — decisions, testing, slicing.

## Implementation Decisions

- **Keep the "Test" line and the "Gate commands" heading.** Tests and the
  `check` command read the §F heading; renaming the line would break every
  equipped glue for nothing. The new line sits beside it.
- **The up-to-date check is a git command on the head's hash.** `git fetch
  origin <base> pull/<number>/head` then `git merge-base --is-ancestor
  origin/<base> <head-sha>`, exit 0 when up to date. No branch name of the
  PR's author goes in a command (amended 2026-12-17).
- **The Release PR skips only the Test step.** `deno task check` is cheap
  and checks the version bump of `deno.json`.
- **The no-CI fallback** is one clause in §F's comment: without it, a
  project with no CI would never run its suite.
- **Writing.** Pages an agent reads follow the `writing-for-agents` skill:
  the fewest lines that carry the rule, one source of truth (§F).

## Testing Strategy

- No new test: the change is prose and a workflow file. `integrity` already
  checks the intention parses and that `src/socle-files.ts` lists exactly the
  socle's files, and that internal pointers resolve.

## Slices & Dependencies

- **Slices:** one pass.

## Deliverables

- [x] The changed pages, the intention, `ci.yml`, the synthesis.

## References

- The Owner's ruling: vault note "2026-12-11 - Tests et tâches en
  parallèle, décision", point 2, relayed by the harness (message
  257195707705573376).
- `.github/workflows/pr-lint.yml`, step "Lint every commit of the branch":
  the Release PR skip this task copies.
- `socle/intentions/TEMPLATE.md`: how an intention is written.

## Notes

## Retrospective
