---
id: unreleased/mason-on-request
classification: migration
---

# The Mason works on request; by default the Architect leads the task

## Goal

The project's own instructions agree with the new default: the Architect
plans, launches the Typist, runs the review, closes and fixes the human
review's comments. A project that wants a Mason for every task says so in
one line.

## Why

Every task used to go through a Mason, a sub-agent between the Architect
and the Typist. On a short pull request, three trials each, a task cost
$10.97 on average with a Mason and $6.99 without. These trials see quality
poorly: they do not say that the results are equal. "Why the Mason is on
request" in `.agents/methodology.md` gives the rest. The default is
therefore on trial, and the role stays. The update copies the managed files,
but not the project's own instructions: one that still says to launch a
Mason counts as the human asking for it, on every task. This replaces what
`0.5.0/mason-fixes-the-comments` says of who fixes the comments.

## Applies When

- The repo is updated from a version whose `.agents/workflow.md` has no
  "With a Mason" section.

## Do Not Apply When

None beyond the human's decision.

## Observable Gaps

1. **The human's choice of default.** Signal: no line in `AGENTS.md` asks for
   a Mason on every task, and the human was not asked. Say it to the human:
   by default no one but its author reads the plan before the code, and the
   fresh reviewers read the diff; "With a Mason" in `.agents/workflow.md`
   says when a Mason is launched. Ask whether this project follows the new
   default, or keeps a Mason for every task. To keep it, write "Launch a
   Mason for every task." in `AGENTS.md`, outside the chisel markers.
   Done when: the human has answered, and the line is there if they keep it.
2. **The project's own instructions.** Signal: a rule, a skill or a doc of
   the project, outside chisel's files and the archive, says that a Mason
   plans, codes, closes or fixes the comments. Show each to the human, and
   make it agree with the human's choice of default.
   Done when: none contradicts that choice.

## Out of Scope

- A task a Mason already leads: it ends with that Mason.
- Work documents already written, and the archive.

## Reference Paths

- `.agents/workflow.md` — **copy**, by the update.
- `.agents/methodology.md` — **copy**, by the update.
- `.agents/reference.md` — **copy**, by the update.
- `project-management/000-template.spec.md` — **copy**, by the update.
- `project-management/000-template.work.md` — **copy**, by the update.
- `AGENTS.md` — the chisel block: **copy**, by the update; the rest:
  **adapt**.

## Validation

- The human has chosen the default.
- The line "Launch a Mason for every task." is in `AGENTS.md` if, and only
  if, the human keeps a Mason.
- A search for "Mason" in the project's own instructions, outside chisel's
  files and the archive, finds nothing that contradicts that choice.

## Record Result

`chisel record unreleased/mason-on-request --applied`, or
`--skipped "<reason>"` after the human's word.
