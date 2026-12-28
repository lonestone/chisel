# Synthesis — a written rule holds

## What changed and why

A repo's taste lives in its own rules. Chisel does not write them; its method
must make sure that a written rule is followed, and that a remark of the human
ends up correcting the rule. It missed both. A rule forbade raw SQL except where
the ORM cannot do the job, with a comment. The reviewer asked only for the
missing comment, the fixer wrote it, and nobody tried the ORM, which could.

Three passages change that, eight added lines in two files of the socle:

- **The Standards reviewer** writes the version that follows the rule before it
  accepts an exception, and runs it when reading cannot settle it. A comment is
  a claim, not the proof.
- **Whoever closes such a finding** owes the same proof. Adding the comment does
  not close it.
- **A comment of the human review** that holds beyond its pull request adds a
  rule to the repo, corrects the one that contradicts it, or becomes a lint;
  when it gets none of the three, its answer says why.

**The proof is weaker than hoped.** On a small invented case, the new brief
refused the false exception and accepted the true one, running both versions.
The old brief gave the same verdicts by reading alone. So the trial shows that
the new brief works, does not refuse a true exception, and takes 35 to 45
seconds more; it does not show that it catches more. The failure above was not
reproduced, and the two other passages were not tried.

## Merge risk

**Merge risk:** medium

- **Impact if wrong:** medium — a rule every equipped repo follows: reviews could
  grow longer on code full of justified exceptions. Look first at the Standards
  brief in `socle/agents/skills/code-review/SKILL.md`.
- **Cost to revert:** medium — one revert commit, then a new release for the
  repos that updated.
- **New structure:**
  - *Created:* the intention `written-rules-hold`.
  - *Changed shape:* none.
  - *Rules touched:* when an exception to a standard is accepted; what closes a
    finding on it; what a comment of the human review leaves in the repo.

## Critical decisions

- **The rule a comment adds travels in the same pull request**, where the human
  is already reading. No stop was added.
- **The proof is run only when reading cannot settle it.** Always running it was
  left aside, for its cost.
- **Overlap with the draft spec `standards-reads-the-model`**, which rewrites the
  same brief: its sentence says what cannot excuse a departure, this one how an
  exception is proven. Whichever merges second keeps one passage. The open pull
  request on the Size reviewer (#17) also edits the skill's `changes:` line.

## Data schema, before → after

No schema change.

## Architecture change

None.
