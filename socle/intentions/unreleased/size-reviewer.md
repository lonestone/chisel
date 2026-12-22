---
id: unreleased/size-reviewer
classification: migration
---

# A third reviewer asks whether a large change is over-built

## Goal

§J · Review of the glue, `.agents/project.md`, has a `Refused as too big` line
that holds the human's past refusals, and the Size reviewer of the
`code-review` skill is the repo's only rule on the size of a change against
its need.

## Why

A change could follow the standards and its spec to the letter, pass its
review, and be refused by the human as far too big, because the spec itself
asked for too much. The `code-review` skill now has a reviewer for that
question. It judges better when it knows what this human has already refused,
and only the project can say it. A second rule on size beside it would give
two answers to one question.

## Applies When

- §J · Review of `.agents/project.md` has no `Refused as too big` line.
- The repo has a rule of its own on the size of a change against its need.

## Do Not Apply When

- The repo has no `.agents/project.md`: the baseline intention writes one.

## Observable Gaps

1. **The line.** Signal: no `Refused as too big` line in §J. Copy the line and
   the section's comment from the reference. Then look for refusals the human
   already voiced and the repo records: the journal, the archived tasks, the
   pull requests closed without a merge. Propose them to the human, each with
   the human's words, what was refused, and both sizes when known.
   Done when: the line holds the refusals the human confirmed, or
   _(none yet)_.
2. **The project's own rule.** Signal: a rule or a reviewer that weighs the
   size of a change against its need, in §J, in the project's own
   instructions, in its coding guide or in a skill of its own. A lint limit on
   a file or a function is not one. Show it to the human, move each refusal it
   quotes to the line, and remove it.
   Done when: no such rule is left, or the human said to keep it.
3. **What the human knows.** Signal: none in the repo. Say it to the human in
   a few sentences: a large change now gets a third reviewer, which costs one
   more sub-agent on the strongest model; it answers PASS AS IS, CUT or
   RETHINK, and it asks for a cut often, on a healthy change too; the
   Architect rules on the verdict; the synthesis gives it in one line, which
   opens the page when the Architect kept the work against a RETHINK; and when
   the human refuses work as too big, the refusal is added to the line.
   Done when: the human has read it.

## Out of Scope

- The other lines of §J, and the glue's other sections.
- Changes already merged: nothing is reviewed again.

## Reference Paths

- `.agents/project.md` — **adapt**: §J, with the project's refusals.
- `.agents/skills/code-review/SKILL.md` — **copy**, by the update.
- `.agents/workflow.md` — **copy**, by the update.
- `.agents/synthesis.md.tpl` — **copy**, by the update.
- `.agents/methodology.md` — **copy**, by the update.

## Validation

- §J of `.agents/project.md` has a `Refused as too big` line, with refusals
  the human confirmed or _(none yet)_.
- No other rule of the project weighs a change's size against its need, unless
  the human said to keep it.

## Record Result

`chisel record unreleased/size-reviewer --applied`, or
`--skipped "<reason>"` after the human's word.
