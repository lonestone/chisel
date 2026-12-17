---
id: unreleased/architect-judges
classification: migration
---

# The Architect judges the design, against the model the glue declares

## Goal

§D · Documentation reference of the glue, `.agents/project.md`, has a `Repo's model` line that
says what new code follows. The human knows that the Architect now judges
the design before it writes a spec.

## Why

Tasks ran to the letter, their code reviews were green, and the human found
the design wrong: the new code had taken the shape of the code it replaced,
or kept a second path because a brief asked for few changes. Nothing asked
the Architect to judge the code the task builds on, and the zone ownership
rule turned a brief's wording into the human's decision. The update copies
the new sentences, but they judge against « the repo's model », and only
the project can say what that is.

## Applies When

- §D · Documentation reference of `.agents/project.md` has no `Repo's model` line.

## Do Not Apply When

- The repo has no `.agents/project.md`: the baseline intention writes one.

## Observable Gaps

1. **The line.** Signal: no `Repo's model` line in §D. Find the candidates:
   a `.boilerstone/boilerplate.json` (the value is `boilerplate`), else a
   coding guide, an architecture page or an example module (the value is
   `standards: <paths>`). Propose one to the human, saying that the code in
   place is the model only if they name it. Write the line and §D's comment
   from the reference, with the human's answer.
   Done when: the line carries `boilerplate`, `standards:` with paths that
   exist, or _(none declared)_ on the human's word.
2. **What the human knows.** Signal: none in the repo. Say it to the human
   in a few sentences: the Architect is the technical lead; it reads the
   code a task builds on and the repo's model, even when the task is clear;
   a refactor it finds needed comes to the human as a decision, with its
   size, its risk and the cost of doing without; a design constraint the
   human did not state, such as a brief's « change as little as possible »,
   is the Architect's to judge; the spec says what it keeps of the code in
   place, and why.
   Done when: the human has read it.

## Out of Scope

- The other lines of §D, and the glue's other sections.
- Refactoring the repo towards its model.
- The project's own instructions outside the chisel markers of `AGENTS.md`:
  a line there that asks for the smallest change is the project's to
  reconcile.

## Reference Paths

- `.agents/project.md` — **adapt**: §D, with the project's model.
- `.agents/skills/chisel-setup/SKILL.md` — **copy**, by the update.
- `.agents/workflow.md` — **copy**, by the update.
- `.agents/reference.md` — **copy**, by the update.
- `.agents/methodology.md` — **copy**, by the update.
- `project-management/000-template.spec.md` — **copy**, by the update.

## Validation

- §D of `.agents/project.md` has a `Repo's model` line with one of the three
  values of the section's comment.
- Every path the line names exists.

## Record Result

`chisel record unreleased/architect-judges --applied`, or
`--skipped "<reason>"` after the human's word.
