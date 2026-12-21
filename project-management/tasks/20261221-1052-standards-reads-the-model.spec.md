# The Standards reviewer judges the diff against the repo's model, and nothing excuses a departure

**Status:** draft

---

> 🧑 **REVIEW CAREFULLY** — human decision surface. Read it all before code.

## Context

Pierrick, in his crit review of chisel#15, 19 December, on why the reviews let
the refused designs of Olympe through:

> « Standard devrait repérer les erreurs, il ne les repère pas parce qu'ils
> s'ancrent trop dans la spec. […] He devrait faire ses retours en dehors de
> toute spec. He regard le code avant, regard le code after, he said that
> respect pas les standards of repo. […] Et après c'est à l'architecte de
> trancher, mais du coup ça éviterait que standard lui-même se bride avant même
> que ça arrive aux oreilles de l'architecte. »

On 20 December, asked when: « Après la #15 ». #15 is merged (4a817b6): §D of
`.agents/project.md` now has a `Repo's model` line, and the Architect judges the
design against it before the spec.

**What the Standards reviewer is given today** (the `code-review` skill, "Spawn
both sub-agents in parallel"): the diff command, the repo's documented standards
files, and the twelve Fowler smells. Not the spec: the spec reaches it only
through one smell, Speculative Generality, « needs the spec doesn't have ». So
it judges added lines against written rules, and it misses:

- **what the model says and the repo's own rules do not.** On Olympe #186 the
  raw SQL came out as its first hard violation once it read the boilerplate's
  backend guide, and not at all with Olympe's rules alone (dry runs of 17
  December, vault report « 2026-12-17 - Relecteur Simplicity, essais à blanc »);
- **how the repo already does the same thing.** It reads hunks, never the files
  around them nor the model's example module. On Olympe `ecran-base` it found
  none of the four drifts Pierrick refused, among them free functions where the
  model puts a service;
- **what it cuts itself.** « Under 400 words », and a brief that never says a
  departure decided elsewhere is still a finding. The Simplicity reviewer of the
  same dry runs, which did read the spec, saw the double store of #186 and set
  it aside: « The split into two stores is sound ».

## Scope

**Included:**

- The Standards part of the `code-review` skill: what it reads, its brief, the
  Speculative Generality smell.
- One sentence of step 6 of `workflow.md`: who rules on a departure from the
  model that the Mason does not fix.
- The intention that tells equipped repos, and the journal entry.
- The proof, before the close: old brief against new, on real diffs, with the
  tokens of each run.

**Not Included:**

- A third reviewer (Pierrick, 12 December, kept in #15).
- The Spec reviewer and its brief.
- Which version of the boilerplate is the model: #15 settled it (the version the
  project records) and this task reads it that way.
- Writing missing rules into the boilerplate (interfaces instead of Zod
  contracts, written nowhere, stays unfound: that is the boilerplate's to write,
  not the reviewer's to guess).

## Acceptance Criteria

- [ ] **reads-the-declared-model** — the skill resolves §D's `Repo's model` line
      before launching the reviewers and gives the Standards reviewer what it
      names: `boilerplate` → the boilerplate's documentation and example module
      at the version `.boilerstone/boilerplate.json` records at the reviewed
      `HEAD`; `standards: <paths>` → those paths; none declared → the repo's
      documented standards, and the report's first line says no model is
      declared.
- [ ] **reads-before-and-after** — the Standards brief has it read each touched
      file whole, at the fixed point and at `HEAD`, and the code of the repo
      that does the same kind of thing, not the hunks alone.
- [ ] **spec-excuses-nothing** — the Standards reviewer is never given the spec,
      the work document or the plan, and the skill says so; its brief says that
      no reason written elsewhere (a spec, a plan, a commit message, a code
      comment) excuses a departure from the model, except a condition the
      model's own rule sets and the code meets.
- [ ] **smell-without-spec** — Speculative Generality no longer names the spec:
      it is judged against the callers in the code after the change.
- [ ] **no-self-cut** — the word cap of the Standards brief is gone; the report
      has one short entry per finding, departures from the model first.
- [ ] **architect-rules-departures** — step 6 of `workflow.md` says that a
      departure from the model the Mason does not fix goes to the Architect, who
      rules; the Mason does not answer it with the spec.
- [ ] **intention-shipped** — `socle/intentions/unreleased/<slug>.md` exists,
      follows `TEMPLATE.md`, and `src/socle-files.ts` lists any new shipped
      file.
- [ ] **proof-on-real-diffs** — on Olympe `ecran-base` (`8ae4ac5c..832e061b`)
      and #186 (`1cc8b2bb..5b29e5d8`), one fresh Standards reviewer with the new
      brief, on Opus, per diff: it reports at least one departure from the model
      that the old brief missed. The old brief's runs are not redone: those of
      17 December, « Olympe's rules alone », are the baseline (see "Cost" for
      why they still hold). The table gives tokens and duration of each run,
      measured the same way (context size at the end of the run, as Claude Code
      shows it). The raw findings go in the work document.
- [ ] **gates-green** — `deno task check` and the tests of the touched files
      pass locally; the full suite passes in the pull request's CI.

## Seams

- **The Standards brief** (`code-review` skill) — its inputs and its
  instructions; the only interface the change has. Observable in the prompt the
  skill writes, and in the report it brings back.
- **§D's `Repo's model` line** — read, never written, by the skill.
- **Step 6 of `workflow.md`** — where a finding goes after the report.

## Architecture

**System design.**

```
code-review skill
  step 3, standards sources ── reads §D "Repo's model" ──┐
                                                          ├─ boilerplate: docs + example module
                                                          │   at tag v<currentVersion>, read
                                                          │   outside the repo, removed after
                                                          ├─ standards: <paths>
                                                          └─ none declared: repo docs + "no model"
  step 4, Standards reviewer ◄─ diff, touched files before/after,
                                model sources, repo docs, smells
                                (never the spec, the work doc, the plan)
        │ report: one entry per finding, model departures first,
        │         each "introduced" or "inherited", hard or judgement
        ▼
  workflow step 6: Mason fixes, or hands the departure to the Architect,
                   who rules (fix, keep with its reason written, or to the
                   human as a refactor decision)
```

**What it reads, and against what.** The model is what §D declares, and the code
in place is never the model (§D's own comment). So the reviewer reads the code
before and after to see what the diff changed and how the repo already does the
same thing, and it judges both against the model:

- a departure from the model that the diff **introduces** is a finding: hard
  when a written rule of the model says it, a judgement call otherwise;
- a diff that does a thing **differently from the code around it** is a
  judgement call (two ways of doing one thing), even when both follow a rule;
- a departure the touched files **inherit** from before is named, marked
  inherited, at the end: it is a refactor candidate for the Architect, not a
  defect of this diff;
- where the repo's own rules and the model disagree, the disagreement is the
  finding; the reviewer does not pick.

**The boilerplate's version.** The one `.boilerstone/boilerplate.json` records
at the reviewed `HEAD` (#15). It is read by its tag, `v<currentVersion>`, not by
the `commit` field: Olympe moved to 1.6.0 on 19 December and its `commit` still
points at 1.3.0's. The skill fetches the boilerplate at that tag from the
`remote` the same file names, into a temporary folder outside the repo; the
reviewer reads its documentation and example module there; the skill deletes the
folder once the review is done.

**What the task keeps.** The two axes, their parallel launch, the frontier tier,
the smell baseline and « the repo overrides » for smells, the aggregation
unranked, the Spec reviewer whole.

**Who rules.** Pierrick's « c'est à l'architecte de trancher »: today step 6
lets the Mason « fix each one or answer it », and a spec decision is an answer.
After: a departure from the model is fixed or goes up; the Architect rules and
writes its ruling in the work document. A refactor it finds needed goes to the
human, as step 2 already says.

---

> 🧑 **REVIEW IF RELEVANT** — decisions, testing, slicing.

## Implementation Decisions

- **The skill is a fork** of `mattpocock/skills` `code-review`: its `x-upstream`
  `changes:` line grows by one clause; `upstream.lock.json` and the `sha` stay.
- **Reading the boilerplate** is the skill's job, once, before the launch: the
  reviewer gets paths, not a fetch to run.
- **The intention** is `informational`: the update copies the skill and the
  workflow; the human learns that Standards now reads the model, that a repo
  with no `Repo's model` line gets « no model declared », and that its reviews
  will be longer. The line itself is `architect-judges`'s gap.
- **Chisel's own copy** (`.agents/`) follows `socle/` the way the repo already
  keeps them in step.

## Cost

- **Measured once, 17 December, on #186:** reading the boilerplate took a
  Standards run from 56 s to 118 s and about 40 % more tokens (139,356 tokens of
  context without it).
- **Expected per review:** +40 to +60 % on the Standards reviewer, about 60,000
  to 80,000 tokens, more on a diff that touches large files, since they are read
  whole twice. Dropping the cap adds output, the dearest tokens. The Spec
  reviewer does not change. Not measured yet: the proof measures it.
- **The proof itself:** two reviewer runs, the new brief on each diff, about
  300,000 to 400,000 tokens. The old brief is not run again: its runs of 17
  December on the same two diffs stand, because the Standards brief has not
  changed since (its last commit is of 10 September, and Olympe's copy is the
  same text), and they ran on Opus, fresh, as the new runs will. The limit: one
  run per brief and per diff, so a difference can be partly chance.

## Testing Strategy

- The tests that read the shipped files (integrity, intentions);
  `deno task
  check`. The behaviour change is a prompt: it is proved by the
  real runs of **proof-on-real-diffs**, not by a unit test.

## Slices & Dependencies

- One pass. Blocked by nothing: #15 is merged.

## Deliverables

- [ ] The pull request on `lonestone/chisel`, from
      `chisel-standards-lit-modele`.
- [ ] The proof's table and raw findings, in the work document.

## References

- `socle/agents/skills/code-review/SKILL.md`, "Identify the standards sources"
  and "Spawn both sub-agents in parallel": the text that changes.
- `.agents/project.md`, §D · Documentation reference: the line and its three
  values.
- `project-management/archive/20261127-1548-review-simplicite.spec.md`, Notes
  and Retrospective: the Standards check on #186, proposal 1.
- Vault, « 2026-12-17 - Relecteur Simplicity, essais à blanc »: the costs and
  the raw findings of the old brief on the same diffs.

## Notes

- Architect, 21/12: Olympe's `.boilerstone/boilerplate.json` says 1.6.0 with the
  commit of 1.3.0. Not this task's: to tell the boilerplate's owner.

## Retrospective
