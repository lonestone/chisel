# A written rule holds — work

Created by the Architect at the plan step, 2026-12-28. Spec:
`project-management/tasks/20261228-2200-written-rules-hold.spec.md`.

**Plan:** approved by the Architect, its author, 2026-12-28.

**Depth:** written at the close.

## Program Design

Prose only, given in full. No test to write first.

**1. `code-review` skill, Standards brief**, after "Skip anything tooling
enforces.":

> Where the code departs from a rule that allows an exception, write the
> version that follows the rule, or run it outside the working tree, before you
> accept the exception: it holds only if that version cannot do the job, and a
> comment that says so is a claim, not the proof. When that version does the
> job, the finding is the departure itself, a hard violation, and gives that
> version.

**2. `code-review` skill, "Aggregate"**, a paragraph before the summary line:

> A finding on an exception closes on the same proof: whoever fixes it writes
> the version that follows the rule and keeps the departure only if that version
> fails, saying how it failed. Adding the comment the rule asks for does not
> close it.

The `changes:` line of `x-upstream` grows by one clause.

**3. `workflow.md`, step 8, "Who fixes the comments"**, before "The fix is
committed on the pull request's branch":

> A comment that holds beyond this pull request also corrects its source: add
> the rule to the standards `code-review` reads, correct the rule that
> contradicts it, or make it a lint; otherwise its answer says why not.

**4.** Copy both files to `.agents/`; the intention
`unreleased/written-rules-hold`; its line in `src/socle-files.ts`.

**5.** The proof: a small invented repo in the scratchpad, never committed here.

## Worklog

- 2026-12-28 — No Typist: every change is a retouch of a few lines (step 5's
  exception).

## Implementation Checkboxes

- [ ] The two socle files and their copies
- [ ] The intention and its line in `src/socle-files.ts`
- [ ] The proof, old brief then new
- [ ] `code-review`, its findings fixed or answered
- [ ] The close

## Notes & Snippets

## Diff-Review Findings
