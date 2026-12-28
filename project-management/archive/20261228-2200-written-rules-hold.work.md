# A written rule holds — work

Created by the Architect at the plan step, 2026-12-28. Spec:
`project-management/archive/20261228-2200-written-rules-hold.spec.md`.

**Plan:** approved by the Architect, its author, 2026-12-28.

**Depth:** chosen `full` (§J's default, the spec has no depth line); floor
none, from "no screen touched"; at the floor.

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

- 2026-12-28 — No Typist: the changes to the two socle files are a retouch of a
  few lines, the exception of step 5, "Code — a Typist", in
  `.agents/workflow.md`. The intention, a page of prose, is longer than a
  retouch: a departure, the task asking that the Architect type it all.
- 2026-12-28 — The review reworded the three passages. The text shipped is the
  socle's, not the one in "Program Design" above.

## Implementation Checkboxes

- [x] The two socle files and their copies
- [x] The intention and its line in `src/socle-files.ts`
- [x] The proof, old brief then new
- [x] `code-review`, its findings fixed or answered
- [x] The close

## Notes & Snippets

### The proof, old brief against new

**The case**, invented, two methods added to a small library API on MikroORM.
Its rule: no raw SQL, except a query the ORM cannot express, with a comment
that says why.

- `loansToRemind`, a false exception. Its comment: « the ORM cannot filter in
  one query on the copy's branch and on the member's suspension while ordering
  by the loan's due date ». One `em.find` does it.
- `booksUnderCategory`, a true one: a recursive query over a category tree.

One fresh reviewer per run, same prompt but for the added sentences, all on
`claude-opus-5-6`. The new brief ran twice: as first written, then as shipped,
after the review reworded it.

| | Old brief | New, first text | New, as shipped |
|---|---|---|---|
| False exception | refused, hard violation, gives the `em.find` | the same | the same |
| True exception | accepted | accepted | accepted, naming what the ORM version fails at |
| What it rests on | reading: « I read the code but ran nothing » | both versions run on an in-process Postgres: same loans, same order | the same |
| Duration | 18 s | 65 s | 52 s |
| Context at the end | 28,990 tokens | 33,071 tokens | 33,136 tokens |
| Output | 1,910 tokens | 4,414 tokens | 4,827 tokens |

**What it shows.** The new brief does what it asks, does not refuse a true
exception, and costs about 35 to 45 s more. **What it does not show:** a better
verdict. The old brief already refused the false exception here, so the failure
that started this task was not reproduced. The case also differs from it: here
the comment was present, there it was missing. The fixer's half and the
workflow's sentence were not tried.

## Diff-Review Findings

Two fresh reviewers on `origin/main...ed2d16c`, 2026-12-28.

**Standards**

- *The worklog calls the whole change a retouch* — fixed: the intention is
  named as a departure.
- *References without a title or a file* — fixed, three places.
- *« write, or run » lets an unrun version settle what only a run can show* —
  fixed: written always, run when reading cannot settle it.
- *An accepted exception leaves no trace in the report* — fixed: the report
  names it and what the other version fails at.
- *« otherwise » is ambiguous in step 8, "Human review"* — fixed there and in
  the intention.
- *"the version that follows the rule" is said twice in the skill* — kept: the
  sub-agent sees only its brief.

**Spec**

- *The brief sets the severity, « a hard violation », which nobody asked for* —
  fixed: removed, the brief already says how to tell the two apart.
- *A Typist that types the fix never sees "Aggregate"* — fixed: the duty is on
  whoever closes the finding, who briefs the Typist.
