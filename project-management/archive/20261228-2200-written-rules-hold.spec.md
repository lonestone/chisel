# A written rule holds: an exception is proven, a review comment corrects its source

**Status:** done
**One shot:** the task is small; final review kept

---

> 🧑 **REVIEW CAREFULLY** — human decision surface. Read it all before code.

## Context

A repo's taste lives in the repo: its rules, its model, its lints. Chisel does
not write it. Its method must make sure that a written rule is followed, and
that a remark of the human ends up correcting the rule. Today it misses both.

- **An exception is taken at its word.** A project's rule forbade raw SQL,
  except where the ORM cannot do the job, with a comment saying so. The
  Standards reviewer saw raw SQL and asked only for the missing comment. The
  fixer wrote that the ORM could not do it, and the finding was closed. One
  ordinary ORM call was enough. Nobody had tried it; the human found it.
- **A remark is fixed once.** Step 8 of `workflow.md`, "Human review", fixes a comment in the
  code it points at. Nothing asks whether the rule that let it through is
  missing or wrong, so the same remark comes back on the next pull request.

## Scope

**Included:**

- The Standards brief of the `code-review` skill, and what closes its finding.
- "Who fixes the comments", in step 8 of `workflow.md`.
- The intention, the journal entry, and this repo's own copy in `.agents/`.

**Not Included:**

- Any rule of taste in chisel (SQL, enums, method length).
- A third reviewer, or what the Standards reviewer reads: the repo's model is
  the task `standards-reads-the-model`.

## Acceptance Criteria

- [x] **exception-proven-by-reviewer** — the Standards brief has the reviewer
      write or run the version that follows the rule before it accepts an
      exception, and says that a comment is not the proof.
      Proof: « Where the code departs from a rule that allows an exception… » in
      the brief; both runs of the new brief did it.
- [x] **exception-proven-by-fixer** — the skill says that whoever fixes such a
      finding owes the same proof, and that adding the comment does not close it.
      Proof: the paragraph « A finding on an exception closes on the same proof »
      in "Aggregate". Read, not tried.
- [x] **comment-corrects-its-source** — "Who fixes the comments" says that a
      comment that holds beyond the pull request adds a rule, corrects the one
      that contradicts it, or becomes a lint; otherwise the answer says why not.
      Proof: « also corrects its source » in that paragraph. Read, not tried.
- [x] **few-sentences** — at most 15 lines added to the two socle files, no
      new section.
      Proof: `git diff --numstat origin/main -- socle/agents` gives 4 lines added
      to each.
- [x] **intention-shipped** — one file under `socle/intentions/unreleased/`,
      listed in `src/socle-files.ts`; `.agents/` matches `socle/agents/`.
      Proof: the `integrity` and `intentions` tests; `diff -r socle/agents
      .agents` shows no differing file.
- [x] **proof-old-against-new** — on one small invented case, one fresh
      Standards reviewer per brief, same model. The case holds a false exception
      and a true one, each with its comment. Expected of the new brief: it
      refuses the false one with the version that follows the rule, and accepts
      the true one. Both results are reported as they come, even when the old
      brief does as well.
      Proof: the table of the work document. The new brief did what was expected;
      so did the old one, so no better verdict is shown.
- [x] **gates-green** — the gate commands of `.agents/project.md` §F pass; the
      full suite passes in the pull request's CI.
      Proof: `deno task check` locally; the checks of pull request #20.

## Seams

- **The Standards brief** — the text the sub-agent receives, and its report.
- **Step 8, "Who fixes the comments"** — what the fixer leaves in the repo.

## Architecture

**System design.** The reviewer sees only its brief, so its duty goes inside the
brief. Whoever closes a finding reads the skill, so its duty goes in
"Aggregate", where the findings are handed over; a Typist that types the fix
sees only its brief, so the closer passes it on. The rule a comment adds goes where `code-review` looks
for its standards, so that the next review enforces it.

---

> 🧑 **REVIEW IF RELEVANT** — decisions, testing, slicing.

## Implementation Decisions

- **How this joins `standards-reads-the-model`** (a draft spec,
  `20261221-1052-standards-reads-the-model.spec.md`, on the branch
  `chisel-standards-lit-modele`). Its criterion `spec-excuses-nothing` rewrites the same brief: no
  reason written elsewhere excuses a departure, except a condition the rule
  itself sets « and the code meets ». This task says how one knows the code
  meets it. Whichever merges second keeps one passage: first its sentence on
  what cannot excuse, then this one on the proof.
- **One intention, `informational`**: both files are copied by the update, and
  a repo has nothing to do but know it.
- **No new stop.** The rule a comment adds travels in the pull request the
  human is already reading.

## Testing Strategy

- `integrity` and `intentions` tests; `deno task check`. The behaviour is a
  prompt: **proof-old-against-new** proves it, on one run per brief, so a
  difference can be partly chance.

## Slices & Dependencies

- **Slices:** one pass (blocked by: none).

## Deliverables

- [x] The pull request to `main`, with the proof's result: #20.

## References

- `socle/agents/skills/code-review/SKILL.md`, "Spawn both sub-agents in
  parallel" and "Aggregate": the text that changes.
- `socle/agents/workflow.md`, step 8, "Who fixes the comments": the same.

## Notes

## Retrospective

Proposals of 2026-12-28. None is applied; the human accepts each. Sources: the
session, and the reports of its five sub-agents.

1. **Reproduce the failure before changing a prompt.** `CONTRIBUTING.md`,
   "Content written for agents". The old brief was run beside the new one, after
   the text was written, and did not fail. Proposal: a change to a brief first
   runs the old brief on the case; when it does not fail, the case is changed or
   the pull request says so.
2. **The commit hook finds Deno by itself.** The hook that `deno task hooks`
   installs calls `deno` from the PATH, which an agent's shell may lack, and the
   commit fails. Proposal: fall back on `~/.deno/bin/deno`.
