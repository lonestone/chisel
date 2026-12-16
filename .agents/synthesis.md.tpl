# Synthesis — <what the PR delivers>

<!-- The first reading of the human review (workflow step 8). Written by the
Mason at the close (step 7), on the frontier tier, for the human who reviews
the pull request. Copy this template beside the spec of what the PR delivers,
named by replacing `.spec.md` with `.synthesis.md`, then delete this comment.
It is one article page at most, never one sentence, and it carries only the
critical decisions. No proofs and no file-by-file account: those are the two
other readings. -->

## What changed and why

<!-- Two or three paragraphs of prose: what the PR delivers, and the problem
it answers. -->

## Merge risk

<!-- Two verdicts, each with its reason in one sentence. The reasons point
the reviewer to where to look first. A judgement, not a score. Then one
line of fact, not a verdict: what the change creates and the rules it
touches. -->

- **Impact if wrong:** <low | medium | high> — <what breaks, and for whom,
  if the change is wrong>.
- **Cost to revert:** <low | medium | high> — <what going back takes>.
- **New structure:** <the entities, modules and services created, and the
  business rules touched; or "none">.

## Critical decisions

<!-- Each decision, with its reason and the alternative left aside. -->

## Data schema, before → after

<!-- A before and after pair, or "No schema change." on one line. -->

## Architecture change

<!-- The large change, or "None." on one line. -->
