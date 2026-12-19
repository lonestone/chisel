---
id: unreleased/full-suite-in-ci
classification: migration
---

# The full suite runs once per pull request, in CI

## Goal

Section F of the glue, `.agents/project.md`, has a Test one file line, and
its comment says which tests run where: the full suite once per pull
request, in CI, and locally only to debug a CI failure, one task at a
time. Section I has a Before merging line. The human has answered whether the
project's CI follows.

## Why

Agents ran the whole suite in every session and CI ran it again, and
sessions stacked suites on one machine. The rule is written once, in §F's
comment; the discipline, the spec template and the `slice-task` skill point
to it. The update copies them, but the glue is the project's and the update
never writes it, so §F keeps naming the full suite as a gate command until
it changes.

With no CI run on the main branch after a merge, a pull request behind its
base merges code no CI ran with the base. The Before merging line checks
it, since a free forge cannot enforce it.

## Applies When

- §F has no Test one file line.
- §I has no Before merging line.
- A CI workflow runs the full suite on a push to the main branch, or not
  on pull requests.

## Do Not Apply When

- The repo has no `.agents/project.md`: the baseline intention writes one.

## Observable Gaps

1. **The command for one test file.** Signal: no Test one file line. Find
   the runner's one-file command (package.json, test config, README), write
   it after Test, and write §F's comment from the reference.
   Done when: the line names a command and the comment says where the Test
   line runs.
2. **A project with no CI.** Signal: no CI configuration runs the Test line
   on a pull request. Tell the human, and write on the Test line that no CI
   runs it.
   Done when: the Test line says CI runs it, or that none does.
3. **Before merging.** Signal: no Before merging line in §I. Copy it from
   the reference.
   Done when: §I has it.
4. **The project's CI.** Signal: a CI workflow runs the full suite on a
   push to the main branch, or not on pull requests. Put the question to
   the human, with chisel's own `ci.yml` as the example (every pull
   request, the Release PR included, and no push to the main branch). The
   CI is the project's: the human changes it, or asks for it as a task of
   its own.
   Done when: the human has answered.

## Out of Scope

- The commands already in §F: the intention adds a line, and every
  existing command keeps its value.
- The project's CI configuration: gap 4 asks the question, never edits it.
- The glue's other sections.
- The workflow and the discipline: managed files the update copies.
- A CI's other jobs (lint, build, release).

## Reference Paths

- `.agents/project.md` — **adapt**: §F and §I, with the project's
  commands.
- `.agents/discipline.md` — **copy**, by the update.
- `project-management/000-template.spec.md` — **copy**, by the update.
- `.agents/skills/slice-task/SKILL.md` — **copy**, by the update.

## Validation

- §F has a `Test one file` line.
- §F's comment says the Test line runs once per pull request, in CI, and
  locally only to debug a CI failure.
- §I has a `Before merging` line.
- The human has answered gap 4's question on the CI.

## Record Result

`chisel record unreleased/full-suite-in-ci --applied`, or
`--skipped "<reason>"` after the human's word.
