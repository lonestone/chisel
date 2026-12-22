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

<!-- Under the Size reviewer's floor: "not run", with the count. When the
Architect kept the work against a RETHINK, move this line to the top. -->

**Size:** <PASS AS IS | CUT | RETHINK> — <lines added> against <lines of the
shortest way>; cut: <what, or "nothing">; kept: <what, and why>.

## Merge risk

<!-- A level, two verdicts, then the new structure. The level is the
higher of the two verdicts: a judgement, not a score. Each verdict is `low`,
`medium` or `high`, with its reason in one sentence that says where to look
first, naming the file when it helps. A verdict that sits between two
levels takes the higher.

Impact if wrong:
- `low`: contained, few readers or callers, away from the sensitive
  paths, and an error shows quickly.
- `medium`: a shared behaviour, a contract between modules, or a rule
  others follow.
- `high`: a sensitive path, whatever the size of the diff: auth,
  permissions, payments, personal data, secrets, data migrations,
  dependency bumps, infra or config. Also `high`: a change that widens an
  access, weakens a validation, or breaks consumers outside the repo.

Cost to revert, judged on what going back takes, not on the number of
files:
- `low`: one revert commit is enough; nothing has left the repo.
- `medium`: one more step outside the diff, small and safe, such as an
  intention that removes a line or two in each equipped repo, a new
  published version, or a config to restore.
- `high`: a one-way door: data migrated or destroyed, a published contract
  others already depend on, an external action that cannot be recalled.

The new structure is a fact, not a verdict: each sub-line lists what
applies, or "none". -->

**Merge risk:** <low | medium | high>

- **Impact if wrong:** <low | medium | high> — <what breaks, and for whom,
  if the change is wrong; where to look first>.
- **Cost to revert:** <low | medium | high> — <what going back takes;
  where to look first>.
- **New structure:**
  - *Created:* <the entities, modules, services, commands, skills or files
    that carry a new concept; or "none">.
  - *Changed shape:* <the schemas, interfaces, public contracts and file
    formats whose shape changes; or "none">.
  - *Rules touched:* <the business rules, or the workflow's rules, that
    change; or "none">.

## Critical decisions

<!-- Each decision, with its reason and the alternative left aside. -->

## Data schema, before → after

<!-- A before and after pair, or "No schema change." on one line. -->

## Architecture change

<!-- The large change, or "None." on one line. -->
