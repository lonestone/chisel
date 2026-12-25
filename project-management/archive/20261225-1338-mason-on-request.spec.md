# The Mason works on request; by default the Architect leads the task

**Status:** done
**Review depth:** full

---

> 🧑 **REVIEW CAREFULLY** — human decision surface. Read it all before code.

## Context

Today every task goes through a Mason: a sub-agent that writes the plan,
launches the Typist, runs the review and closes. The Owner, on 2026-12-25:
« Pour le moment je pense qu'on peut tester Chisel sans macon oui. »

What was measured, on two pull requests of a private project:

| Pull request | With a Mason | Without |
|---|---|---|
| Short, three trials each | $10.97 on average | $6.99 on average |
| Longer, one trial each | not finished after 4 hours, over $39 | finished in 70 minutes, $15.96 |

All tests passed on both sides of the short one. No advantage of the Mason
was measured, but these trials see quality poorly: they say what it costs,
not that the result is as good.

It is a trial, so it must be easy to undo: the role and its brief stay.

## Scope

**Included:**

- The Architect leads the task by default: plan, launch of the Typist,
  `code-review`, close, fixes after the human review.
- The Mason becomes optional, with one sentence that says when to launch one.
- Every text that assumes a Mason follows, in `socle/`, its copy `.agents/`,
  the templates, `CHARTER.md`, `README.md`, `PHILOSOPHY.md` and `AGENTS.md`.
- One intention for the repos that use chisel.

**Not Included:**

- The Typist, the fresh reviewers, the order of the steps, the stops for the
  human, the human review: unchanged.
- History: the journal's past entries, the archive, released intentions, the
  human-review task's documents.
- Pull requests #16 (release) and #17 (Size reviewer).
- A new setting in `.agents/project.md`.

## The decisions to approve

1. **When to launch a Mason.** "The Architect launches a Mason when the human
   asks for one, or when several tasks or slices must move at the same time."
   Size alone is not a sign: a task too big for one session is cut into
   slices already, and the longer trial is the one where the Mason cost most.
2. **Who reads the plan when the Architect wrote it.** Nobody else. The
   Architect checks it against the spec, criterion by criterion, before any
   code, and the `**Plan:**` line says that its author approved it. A plan
   that departs from a decision of the human still goes to the human. What is
   lost: a second pair of eyes before the code. The first fresh eyes are then
   the reviewers', on the diff. A human who wants the plan read by someone
   other than its author asks for a Mason.
3. **Who fixes the comments of the human review.** Whoever led the task: the
   Architect by default, the Mason when there was one. The Owner had said
   « toujours le maçon qui a bossé ! Toujours. », because it holds the whole
   context. The reason stands; the one who holds the context changes.
4. **The charter changes too.** Its roles table and its sentence "The fixes
   after a review belong to the Mason […] not to the Architect" say the
   opposite of this task, and the charter wins over every other page.
5. **How to go back.** For one task, the human asks for a Mason. For a whole
   repo, one line in the project's own part of `AGENTS.md`: "Launch a Mason
   for every task." It counts as the human asking. For chisel itself, revert
   the pull request.

## Acceptance Criteria

- [x] **architect-leads-by-default** — in `workflow.md`, steps 3 to 7 and
  "Who fixes the comments" name the Architect; followed as written with no
  Mason, no step waits for one.
  Proof: a fresh reader with no Mason line gave steps 1 to 4, 6, 7 and the comments to the Architect, the code to a Typist.
- [x] **mason-still-works** — one section of `workflow.md` holds all that is
  particular to a Mason: when to launch one, the steps it takes over, where
  it stops, its brief, the Architect's reading of its plan, its session kept
  for the comments.
  Proof: "With a Mason" in `workflow.md`; a fresh reader with the line wrote a correct Mason brief from it.
- [x] **one-sentence-says-when** — the sentence of decision 1 is written once,
  in that section; other files point to it or stay silent.
  Proof: `git grep "must move"` finds it in `workflow.md` and its mirror only.
- [x] **no-text-assumes-a-mason** — every remaining "Mason" outside history
  reads as optional, checked one by one by a search of the repo, and by a
  fresh reader who looks for the idea without the word.
  Proof: every "Mason" read one by one; the fresh reader found the idea without the word in `visual-proof`, `slice-task` and `retro`, now fixed.
- [x] **stops-unchanged** — the rows of "Where the work stops" whose stop is
  for the human are identical to `main`.
  Proof: the diff of the table touches the Mason and Typist rows only.
- [x] **no-quality-claim** — no text says that the quality is the same; where
  the figures appear, their limit appears beside them.
  Proof: the figures are in `methodology.md`, the intention and the journal, each with their limit.
- [x] **nothing-private** — the diff names no private project, server or tool.
  Proof: the diff searched for the names; the one found was removed.
- [x] **not-longer** — `wc -w` over `socle/agents/*.md`, `socle/templates/*.md`,
  `CHARTER.md`, `README.md`, `PHILOSOPHY.md` and `AGENTS.md` gives at most
  the 14,489 words of `main` (cca4a20).
  Proof: 14,488 words.
- [x] **intention-ships** — `unreleased/mason-on-request` follows
  `socle/intentions/TEMPLATE.md` and is listed in `src/socle-files.ts`.
  Proof: `test/intentions.test.ts`, 11 passed.
- [x] **mirrors-identical** — `diff -r socle/agents .agents` shows only what it
  shows on `main`; the same for the templates and the `AGENTS.md` block.
  Proof: `diff -r` shows the four entries of `main`; the templates are identical.
- [ ] **gates-green** — the gate commands of `.agents/project.md` §F pass; the
  full suite passes in the pull request's CI.
  Open: `check`, `integrity` and `intentions` pass locally; the full suite runs
  in the pull request's CI.

## Seams

- The prose an agent follows: a fresh reader given only `workflow.md` says
  who does each step, with and without a Mason.
- The installer's `integrity` and `intentions` tests, on the shipped files.

## Architecture

**System design:** the steps name the Architect, and one section, "With a
Mason", says what changes when there is one. The other form, "the Architect
or its Mason" at each step, would spread the choice over the whole page and
make it longer. Gathered in one place, the default is changed by one sentence.

Kept from the code in place: the Mason's brief and its rules, moved but not
rewritten. Taken from the `workflow.md` of the trials without a Mason: the
wording of steps 3 to 7, not its removal of the role.

---

> 🧑 **REVIEW IF RELEVANT** — decisions, testing, slicing.

## Implementation Decisions

- **The usage limit.** The rule stays "the tier may drop, the roles may not",
  for the Typist and the Mason. Its end, "it never plans and codes in the
  Mason's place", becomes false. It is replaced by: the Architect does not
  type in the Typist's place, and may take over a stopped Mason's task from
  the work document.
- **A lost Architect session** resumes from the spec and work documents, as a
  lost Mason's does today.
- **The Architect's context fills faster**, since it now plans and closes. No
  new rule: rule 7 of `discipline.md` (hand off past 120k tokens) applies.
- **The figures** go in `methodology.md`, the journal and the intention, with
  their limit. Not in the README, whose "Not benchmarked yet" stays true: the
  trials compare costs, not results.
- **The intention is a `migration`.** The update copies the managed files, but
  a repo's own instructions may tell its agents to launch a Mason, or to keep
  one for the comments. The agent shows each to the human, who adapts it or
  keeps the Mason with the line of decision 5. Tasks already led by a Mason
  end with it.
- **The record.** The ruling and the Owner's words go in a new addendum of
  `project-management/review-360-decisions.md`. Addendum 17 had left open
  whether a Mason pays on a single task.

## Testing Strategy

- `deno task check`, then `test/integrity.test.ts` and
  `test/intentions.test.ts`, one at a time.
- The fresh reader of "Seams", at the review.

## Slices & Dependencies

- **Slices:** one pass. The texts must change together or contradict each
  other.
- **Files to modify:** `workflow.md`, `methodology.md`, `reference.md`,
  `synthesis.md.tpl`, the skills `retro` and `slice-task`, each in `socle/agents/` and
  `.agents/`; the two task templates and their copies; `AGENTS-block.md` and
  `AGENTS.md`; `CHARTER.md`, `README.md`, `PHILOSOPHY.md`;
  `src/socle-files.ts`; the intention; the journal and the decisions record.
- **Files to avoid:** the `code-review` skill and both `project.md`, which #17
  changes. `chisel-beads` keeps `mason` among its actors.
- **Conflict to expect:** #17 also edits `workflow.md` (steps 6 and 7, the
  table of stops), `methodology.md`, `README.md`, `synthesis.md.tpl` and
  `src/socle-files.ts`, and gives the Mason a new stop. The second of the two
  to merge must be reworded, not only merged.

## Deliverables

- [ ] One pull request, whose description opens with what changes for the
  human and how to go back.

## References

- `CHARTER.md`, "Objectives": no sub-agent without a reason.
- `project-management/review-360-decisions.md`, Addendum 17: the question left
  open.
- Commit 5562a43, branch `crucible-sans-mason`: the `workflow.md` of the
  trials without a Mason.

## Notes

- 2026-12-25, 12:39 UTC: spec approved by the agent that launched the task,
  the five decisions included. It is not the word for the merge. Its
  conditions: the pull request's description opens with decisions 3 and 4 (the
  Owner's earlier sentence, what replaces it, the diff of `CHARTER.md`), says
  that the parallel case of decision 1 is ours and not the Owner's words, and
  says what decision 2 loses. The fresh reader also gets the line "Launch a
  Mason for every task." in an `AGENTS.md`, and says who does each step. #17
  is not waited for: it will be the one reworded.
