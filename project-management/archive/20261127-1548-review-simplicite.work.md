# Judge the design, not only its conformity — work

Created at the plan step, 17 December 2026. Spec:
`project-management/archive/20261127-1548-review-simplicite.spec.md`.

**Plan:** approved by the Architect, 17 December 2026; typed by the Architect
(the spec's decision « The Architect types this one itself »).

**Depth:** chosen full, the default of §J; floor none, from no screen touched;
at the floor.

## Program Design

- The five sentences replace their « Today » text in `workflow.md`,
  `reference.md` and the spec template, in `socle/` and in this repo's copies.
- The `Repo's model` line closes §D; its three values are explained once, in
  the section's comment.
- What makes the line findable: a row for « The repo's model » in the glossary
  of `reference.md`, a default in the list of the `chisel-setup` skill.
- One intention, a migration: the line needs the human's answer, and the same
  page tells them what the Architect now does.
- `methodology.md` gains one section, after the one on the spec's length.

## Worklog

- 17/12: spec cut to the answers of 12/12; sentences, line, why, intention
  written; `deno task check` green; integrity, intentions and init tests: 22
  passed.
- 17/12: three Simplicity runs, three Standards runs on the same diffs, two
  Standards runs with the boilerplate (1.3.0, then 1.6.0), one after the
  other, all on Opus; findings checked in the code at each diff's head;
  report written in the vault.

## Implementation Checkboxes

- [x] Sentences, line, why, copies, intention
- [x] Code review
- [x] Pull request, CI green
- [x] Dry runs and Standards check, reported in the vault

## Diff-Review Findings

**Standards** (fresh reviewer, frontier tier):

- §D cited without its title in `methodology.md` and the intention; a decision
  cited by its number here: fixed. The spec's points and steps keep their
  numbers where the sentence says what they are.
- The sentences say « the repo's model » without saying where it is declared:
  fixed beside them, by a row in the glossary of `reference.md`; their wording
  is approved and stays.
- The setup skill did not know the new line: fixed, its default in the list of
  defaults.
- « Read first the code the task builds on » stands in the clear-task branch
  only; kept, approved wording. The roles table applies it to every task.
- In one shot, a refactor is « a decision for the human » while the lane
  removes that stop: kept, approved wording, put to the human in the pull
  request.
- « Technical lead » here, « project lead » in `CHARTER.md`: kept, approved
  wording, and the charter speaks of the whole role.
- « The code in place is not the model » is said in §D, in the methodology and
  in the intention: kept, each page is read without the others.

**Spec** (fresh reviewer, frontier tier): no requirement missing, no scope
creep, the five sentences identical word for word.

- The setup skill proposed « none declared » to a repo with a good guide,
  where the intention proposes `standards:`: fixed, both say the same.
- The glossary row and the setup default were not in the Program Design:
  added.

