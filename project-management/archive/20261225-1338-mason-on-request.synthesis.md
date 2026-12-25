# Synthesis — the Mason works on request

## What changed and why

Until now every task went through a Mason: a sub-agent that wrote the plan,
launched the Typist, ran the review and closed. By default the Architect, the
agent you talk to, now does this itself. The Typist, the fresh reviewers, the
steps, the stops for the human and the human review do not change.

A few trials on a private project led here. On a short pull request, three
trials each, a task cost $10.97 on average with a Mason and $6.99 without. On a
longer one, one trial each, the one with a Mason was not finished after 4 hours
and over $39; the one without took 70 minutes and $15.96. These trials see
quality poorly: they say what a Mason costs, not that the result is as good
without one.

So it is a trial, and the role stays, in one section of `workflow.md`: "With a
Mason". To go back for one task, ask for a Mason. For a whole repo, write
"Launch a Mason for every task." in its `AGENTS.md`, outside the chisel
markers. For chisel, revert the pull request.

## Merge risk

**Merge risk:** medium

- **Impact if wrong:** medium — a rule every equipped repo follows: a flaw in a
  plan nobody else read would show at the review, once the code is written.
  Look first at step 4 and "With a Mason" in `socle/agents/workflow.md`.
- **Cost to revert:** medium — one revert commit, then a new release for the
  repos that updated.
- **New structure:**
  - *Created:* the intention `mason-on-request`, and the "With a Mason" section.
  - *Changed shape:* none.
  - *Rules touched:* who plans, reviews, closes and fixes the comments; who
    reads the plan; when a Mason is launched.

## Critical decisions

- **Whoever led the task fixes the human review's comments**, so the Architect
  by default. The Owner had said « toujours le maçon qui a bossé ! Toujours. »,
  because the Mason holds the context. The reason stays; the holder changes.
- **The charter changes**, since it said the opposite and wins over every page.
- **Nobody but its author reads the plan before the code.** This is what the
  default loses. The first fresh eyes are the reviewers', on the diff.
- **A Mason is launched when the human asks, or when several tasks or slices
  must move at the same time.** The second case is ours, not the Owner's words.
  Left aside: the size of the task, since the longer trial is the one where the
  Mason cost most.
- **No setting.** One line in `AGENTS.md` is enough; a fresh reader who got it
  gave every step to the right role.

## Data schema, before → after

No schema change.

## Architecture change

None.
