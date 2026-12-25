---
id: unreleased/captures-floor-switch
classification: informational
---

# The captures floor has a switch

## Goal

The human knows that one line of the glue turns off the captures a touched
screen brings, and that a sentence of their own saying so gives way to it.

## Why

A task that touches a screen takes captures even when its spec asks for
none. A project with no use for them had no switch: it wrote its own
sentence, which the skill and `workflow.md` contradicted.

## Applies When

- §J · Review of `.agents/project.md` has no `Captures floor` line.

## Do Not Apply When

- Never: there is nothing to apply. Without the line the floor stays `on`,
  as before.

## Observable Gaps

1. **What the human knows.** Signal: none in the repo. Say it to the human:
   `- **Captures floor:** off`, under *Default depth* in §J of
   `.agents/project.md`, stops the captures a touched screen brings; a
   proof a spec asks for is still taken. If a rule of the project already
   says so in its own words, name it: this line replaces it.
   Done when: the human has read it.

## Out of Scope

- The proofs a spec's `**Review depth:**` line asks for.

## Reference Paths

- `.agents/skills/visual-proof/SKILL.md` — **copy**, by the update.
- `.agents/workflow.md` — **copy**, by the update.

## Validation

- Nothing to check in the repo: the closing update carries the change.

## Record Result

The closing `chisel update` records it, with the other informational
intentions.
