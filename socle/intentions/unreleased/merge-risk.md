---
id: unreleased/merge-risk
classification: informational
---

# The synthesis carries a merge risk; the close checks the criteria one by one

## Goal

The human knows that the synthesis now carries a merge risk, a level and
two verdicts that tell the reviewer where to look first, then the new
structure as facts, and that the close checks the spec's acceptance
criteria one by one, each with its proof.

## Why

The human review is the bottleneck of the workflow, and its first reading,
the synthesis, did not say where the change could hurt. The synthesis
template now has a "Merge risk" section. It opens on a level, the higher
of two verdicts: the impact if the change is wrong and the cost of
reverting it, each `low`, `medium` or `high` with a one-sentence reason.
The template's comment gives each verdict a scale in prose; a sensitive
path is `high` whatever the size of the diff, and a revert is judged on
what going back takes. It is a judgement, not a score. Then "New
structure" states facts rather than a verdict, in three sub-lines: what is
created, what changes shape, and the rules touched, each "none" when
empty. Step 7 also said to tick the criteria without saying how, so a box
could be ticked with no proof and an unmet criterion could go unsaid.
Without knowing it, a reviewer skips the lines meant to guide the
reading.

## Applies When

- The repo is updated from a version whose `.agents/synthesis.md.tpl` has
  no "Merge risk" section.

## Do Not Apply When

- Never: there is nothing to apply. `workflow.md` and the synthesis
  template are managed files and the copy `chisel update` makes carries the
  change; the session only reads it to the human.

## Observable Gaps

1. **What the human knows.** Signal: none in the repo. Say it to the
   human in two sentences: each synthesis now carries, after "What
   changed and why", a merge risk: a level, the higher of two verdicts,
   the impact if the change is wrong and the cost of reverting it, each
   `low`, `medium` or `high` on the template's scale with a reason that
   says where to look first, then what the change creates, what changes
   shape and the rules it touches, or "none"; and the close checks the
   spec's acceptance criteria one by one, a ticked box naming its proof,
   an unmet one left open with why. A team whose own steps say otherwise reconciles them
   itself.
   Done when: the human has read it.

## Out of Scope

- Syntheses already written: they keep their form.
- The project's own instructions outside the chisel markers of
  `AGENTS.md`.

## Reference Paths

- `.agents/workflow.md` — **copy**, by the update.
- `.agents/synthesis.md.tpl` — **copy**, by the update.

## Validation

- Nothing to check in the repo: the closing update carries the change.

## Record Result

The closing `chisel update` records it, with the other informational
intentions.
