---
id: unreleased/written-rules-hold
classification: informational
---

# A written rule holds: an exception is proven, a review comment corrects its source

## Goal

The human knows that `code-review` no longer takes an exception to a rule at
its word, and that a comment of the human review that holds beyond its pull
request ends up in the repo's rules.

## Why

A rule allowed raw SQL only where the ORM could not do the job, with a comment.
The reviewer asked for the missing comment, the fixer wrote it, and nobody
tried the ORM, which could. A rule whose exceptions are not checked does not
hold. And a comment fixed only in the code it points at comes back on the next
pull request. Chisel does not write a repo's rules; it makes sure that the
written ones are followed, and that the human's remarks correct them.

## Applies When

- The repo is updated from a version whose `code-review` skill does not ask
  the Standards reviewer to write the version that follows the rule.

## Do Not Apply When

- Never: there is nothing to apply. Both files are managed files and the copy
  `chisel update` makes carries the change; the session only reads it to the
  human.

## Observable Gaps

1. **What the human knows.** Signal: none in the repo. Say it to the human in
   a few sentences: when code departs from a rule by an exception the rule
   allows, the Standards reviewer writes the version that follows the rule
   before accepting it, and runs it when reading cannot settle it; closing the
   finding takes the same proof, and a comment in the code is not enough. A comment of the human review that
   holds beyond the pull request adds a rule to the repo's standards, corrects
   the one that contradicts it, or becomes a lint, in the same pull request;
   when it gets none of the three, the answer says why. So expect changes to the repo's rules in
   the pull requests you comment on.
   Done when: the human has read it.

## Out of Scope

- The repo's own rules: this change writes none.
- Exceptions accepted in earlier reviews.

## Reference Paths

- `.agents/skills/code-review/SKILL.md` — **copy**, by the update.
- `.agents/workflow.md` — **copy**, by the update.

## Validation

- Nothing to check in the repo: the closing update carries the change.

## Record Result

The closing `chisel update` records it, with the other informational
intentions.
