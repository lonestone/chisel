# Synthesis — the full suite runs only in CI, on the pull request, once

## What changed and why

On 2026-12-11 you ruled that full suites run only in CI, on the pull
request, once. Until now chisel never said "suite". It said "the gate
commands", and the **Test** line of §F was the full suite, so every
"run the gate commands" ran it: the discipline's "Verify before done", the
Code step, the Mason and Typist briefs, the human review's fixes. The
spec template's `suite-green` criterion and the release skill did too, and
this repo's CI ran the suite again after each merge into `main`.

The rule now lives in one place: §F of the glue (the template and this
repo's copy). The gate commands are what a task's session runs: Lint,
Build, the Browser check when it applies, and a new **Test one file**
line on each test file the change touches. The **Test** line stays: it is
the full suite, which CI runs on the pull request. Discipline rule 4 says
it in one sentence. `suite-green — all tests pass` becomes `gates-green`
in the spec template and `slice-task`. §I gains a **Before merging** line,
since nothing runs on `main` after the merge any more. `ci.yml` runs on
pull requests only and skips its Test step on the Release PR. Four
maintainer pages stop asking for the suite in a session. A `migration`
intention carries the change to repos already equipped, whose glue
`chisel update` never writes.

`workflow.md` is untouched. It resolves "the gate commands" through §F,
so redefining them there is enough. It also leaves alone the four open
branches that edit that page.

## Critical decisions

- **The "Test" line and the "Gate commands" heading keep their names.**
  The new line sits beside them. Renaming would break every equipped glue
  for no gain.
- **A project with no CI** says so on its Test line. Whoever opens the pull
  request runs the suite once, locally, just before. In chisel that is the
  Architect, after the close, so the suite stays out of the Mason's session.
  The alternative was to leave such a project's suite never run. The
  Architect accepted this wording at the plan reading.
- **Up to date before merging** is checked with git, not `gh`, so any forge
  works: `git fetch origin <base> <head>`, then `git merge-base
  --is-ancestor origin/<base> origin/<head>`, where exit 0 means up to
  date. Otherwise the base is merged into the branch, the branch is pushed,
  and its CI is awaited. Merging the base in avoids a rebase, which would
  need a forced push.
- **The Release PR is not tested in full.** CI skips the suite there, and
  `deno task check` still runs. The `chisel-release` skill replaces
  `deno task test` with `deno test -A test/integrity.test.ts`, the test file
  that guards what the promotion moves. This is the Architect's ruling on
  the plan's first question.
- **The intention never edits a project's CI.** Its last gap puts the
  question to the human, with chisel's `ci.yml` as the example, and closes
  once the human has answered. The first draft had the agent edit the CI;
  the spec review caught it and the Mason fixed it.

## Data schema, before → after

The glue (`.agents/project.md`):

```
§F  Lint · Test · Build · Browser check
§I  Merge · Publish
```
→
```
§F  Lint · Test (full suite, CI's) · Test one file · Build · Browser check
§I  Merge · Before merging · Publish
```

## Architecture change

None.
