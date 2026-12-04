# Judge the design, not only its conformity: the Architect as technical lead, and a Simplicity axis in the review

**Status:** draft — waits on Pierrick's answers to the three questions below

---

> ❓ **QUESTIONS FOR PIERRICK** — the Architect cannot settle these alone.
> Each comes with its options and a recommendation. The rest of the spec is
> the Architect's proposal; the answers may move it.

**Q1 · How much do we write for the Architect's judgement?** The analysis
below ("Why Chisel stacks instead of judging") finds that nothing in the
workflow asks the Architect to judge the code it builds on, and that two
sentences turn a brief's wording into a decision of the human.

- **A (recommended).** Give the Architect its role back, and rewrite the
  sentences that push to conformity; add almost nothing. Five sentences
  change, shown here as they read today and as they would read:

  **1. Who the Architect is** — the roles table at the top of
  `workflow.md`, the Architect's row.

  > **Today:** Reads the task, writes or sharpens the spec, launches a
  > Mason and talks with it, reads and corrects the plan, rules on what
  > the Mason reports, brings the key questions to the human.
  >
  > **Proposed:** The technical lead. Reads the task and the code it
  > builds on, judges both against the repo's model, and proposes a
  > refactor when the request would build on code that should change.
  > Writes or sharpens the spec, launches a Mason and talks with it, reads
  > and corrects the plan, rules on what the Mason reports, brings the key
  > questions to the human.

  **2. Writing the spec of a clear task** — `workflow.md`, the step where
  the Architect writes the spec ("2. Write or sharpen the spec").

  > **Today:** When the task arrives clear — a well-written issue, a clear
  > request — write the spec document from it, with no interview: […]
  >
  > **Proposed:** When the task arrives clear — a well-written issue, a
  > clear request — write the spec document from it, with no interview
  > but not without judgement: read first the code the task builds on and
  > the repo's model. A refactor you find needed goes into the spec as a
  > decision for the human, with its size, its risk and what the task
  > costs without it. A transitional path (two implementations, a kept
  > port) says what ends it. […]

  **3. Whose decisions a spec carries** — `reference.md`, "Zone
  ownership".

  > **Today:** the Architect approves one written from a clear task, and
  > then the zones carry the task's own decisions, which are the human's.
  >
  > **Proposed:** the Architect approves one written from a clear task,
  > and then the zones carry the task's own decisions, which are the
  > human's: the human's words, not the wording of a brief that relays
  > them. A design constraint the human did not state is the Architect's
  > to judge.

  **4. What the spec shows the human** — the spec template, section
  Architecture.

  > **Today:** **System design:** <how pieces relate>. […]
  >
  > **Proposed:** **System design:** <how pieces relate>. What the task
  > keeps of the code in place, and why; where it departs from the repo's
  > model, and why. […]

  **5. The rule every sub-agent brief carries** — `workflow.md`,
  "Sub-agents".

  > **Today:** reuse existing code rather than copy it;
  >
  > **Proposed:** copy no code: reuse what follows the repo's model;

  Replaces draft PR lonestone/chisel#12, whose one line is sentence 1.

  > **Pierrick, 4/12, in crit, on these five sentences:** « C'est pas
  > mal. » Read as leaning to A; still to confirm.
- **B.** The role line alone, PR #12 as it stands. Cheapest, but nothing
  removes the two sentences that turn a brief into law, and nothing in the
  spec shows the human what was kept and why.
- **C.** A checklist for the Architect before it writes (read the model,
  list the ports, count the paths…). Rejected by the analysis itself: it is
  one more directive, the kind Pierrick says makes the models dumber.

**Q2 · The review: a third axis, or Standards widened?**

> **Pierrick, 4/12, in crit:** « trois axes n'est pas con. […] Le problème
> c'est que si c'est dans les règles du repo […] ce troisième axe, il se
> retrouve un peu à répéter standards, parce que standards, il est déjà un
> peu en lecture du repository. […] donc effectivement pourquoi pas. Mais
> ça a un cout ! »
>
> Read as: a third axis, if it does not repeat Standards and its cost is
> held. Option A below now answers both; still to confirm.

- **A (recommended).** A third axis, **Simplicity**, a third fresh
  sub-agent, and a clean split with Standards so that neither repeats the
  other:
  - **Standards judges the written rules, and only them**: each finding
    quotes a rule of the repo. Plus the line on files that change together.
  - **Simplicity judges the design against the model's code**, and quotes
    no rule: each finding names a model file and gives the simpler
    version. A finding a written rule already covers is Standards', and
    Simplicity leaves it out.
  - **The smell baseline moves from Standards to Simplicity.** Today
    Standards carries a fixed list of Fowler smells (Middle Man, Repeated
    Switches, Duplicated Code…) that has nothing to do with the repo's
    rules: it is already a simplicity judgement, lodged in the wrong axis.
    At the task tool, those were the findings the Mason kept.

  The cost (section "Cost"): Simplicity reads the diff plus three model
  files, about 30,000 tokens fixed plus the diff, at its peak; Standards
  sheds the baseline, a small saving. A review that runs Simplicity costs
  a little under two thirds more than today. To hold it lower, a choice:
  - **A1 (recommended).** Simplicity runs when the diff adds a file. A diff
    that only edits files in place lives in shapes already chosen; a new
    file is where a pattern gets picked. All five cases of the Context
    added files.

    *Checked, 4/12, on the pull requests themselves* (doubt raised by
    Prométhée: the stacking happened in files already there). The task
    tool's code PRs all add files: #183 (the entities, `item-lookup`),
    #184 (`beads-import.ts`), #185 (the five files of `attention/`), #186
    (`task-store.ts`, `beads-task.store.ts`, `table-task.store.ts`); #187
    is docs, #188 82 lines in one file. Beads and the table side by side
    for seven slices was written in the rollout plan of
    `taches-simplifier-1` (#189, a spec and a plan, no code), then carried
    by #190, which adds seven files (a migration, `work.module.ts`…).
    `ecran-base` (#170) and music-downloader #100 add theirs too. A schema
    change always adds one: its migration. A1 would have run on every one
    of them. The Repeated Switches of #186 sat in files already there
    (`journal.service.ts`, `question.service.ts`), but Simplicity reads the
    whole diff once it runs, not only the new files.

    What A1 misses: a diff that only grows files in place, a second path
    added inside an existing service. The task-tool case shows the stacking
    is decided earlier, in the spec or its plan: there the Architect's
    judgement (Q1, sentence 2: a transitional path says what ends it)
    catches it, not a review of one slice.
  - **A2.** Simplicity runs on every review.
- **B.** Standards widened with the two questions. No extra sub-agent, but
  read against the written rules again, which is where the hole came from:
  at Olympe's `ecran-base`, the Standards axis pushed the wrong way.

**Q3 · Where the repo's model is declared.** The review and the Architect
both need "the way the repo does it". The neighbouring code is not it: at
`ecran-base` the code in place was the wrong model.

- **A (recommended).** The reference line the task `chisel-revue-experts`
  adds to `.agents/project.md` (`boilerplate`, `standards: <paths>`, or
  nothing), one line read by three readers: the Architect, the Simplicity
  axis, the expert review. This task then waits on that one, or ships the
  line itself if it lands first.
- **B.** A line of this task's own. Independent, but two lines for one fact.
- **C.** No line: the reviewer reads `AGENTS.md` and the docs and guesses
  the model. No dependency, but the model is guessed at each review.

---

> 🧑 **REVIEW CAREFULLY** — human decision surface. Read it all before code.

## Context

The same hole, seen five times in a week. Each time the workflow ran to the
letter, the code review was green, and the human found the design wrong.

- **Olympe, API step 2** (27/11). 19,227 lines, pull requests closed
  without merge. Standards judged the written rules, Spec judged conformity
  to a spec that carried the complexity. Pierrick, in crit on Olympe #143:
  « T'as plein de types et tout, ça me paraît tellement compliqué », « tu
  as écrit un million de tests ». Then: « les reviews doivent poser la
  question de : est-ce que c'est simple, et est-ce que ça respecte la façon
  de faire de la codebase existante. […] peut-être moins ancré dans les
  specs, parce que là c'est un trou dans la raquette. »
- **music-downloader #100** (27/11). A doc listing states, endpoints and
  screens line by line; Pierrick saw it, the review did not: « elle doit
  expliquer comment ça se passe, comment ça marche, avec peut-être des
  diagrammes de flow pour les choses compliquées, but it doesn't
  re-explicate the code ».
- **music-downloader #102** (28/11). The MikroORM snapshot had not moved
  since 05/08 while fifty migrations were written by hand. A file that does
  not change is not in a diff, so no review saw it: « comment les agents de
  review ont pu lasiser passer ça ? » He wants no CI check: « il devrait
  voir qu'il y a une migration and migration sort of snapshot modified,
  it's not normal. […] It's not the point to de faire aussio
  complicated. »
- **Olympe, `ecran-base`, PR #170** (29/11). The code took the old code's
  shape instead of the boilerplate's: TypeScript interfaces beside the
  service instead of Zod schemas in `contracts/`, a batch id as a free
  string copied in three places, free-function modules instead of
  injectable services, ports kept from the vault's old CLI, rules ported
  « presque ligne à ligne » from the vault's scripts. The spec said « Keep
  the screen's ports. Swapping the two book implementations is the
  smallest change that leaves the page […] untouched », and named neither
  the repo's example module (`example/posts/`) nor its backend guide; the
  task ran in one shot and the plan was approved on its migrations alone.
  Standards saw a duplication and had it fixed by one more free-function
  module, licensed by a line of the repo's general guide (« avoid
  classes ») that contradicts its backend guide; Spec confirmed the spec.
  Pierrick, in crit: « J'espère que tu ne t'aies pas trop basé sur
  l'existant — p-e loin d'être propre — et que tu as bien pensé
  l'architecture », then in the pane: « On avait réussi à ne pas retomber
  dans ce piège. Et clairement la review ne gère pas ça bien (le drift). »
  The rework that was merged says: « Designed fresh from
  `apps/api/src/modules/example/posts/` and the backend guidelines, not
  from the existing code. »
- **Olympe, task tool, PRs #183 to #188** (3/12). A precise spec asked for
  two task stores (Beads and the table) to keep a way back; reviews saw the
  raw SQL, the façade service, the triple naming, and the Masons kept each
  « on purpose », with a reason nobody judged. Pierrick: « une spec quand
  même assez précise, des règles qui ont été respectées mais qui n'auraient
  peut-être pas dû l'être. » The case file is in the vault, « 2026-12-03 -
  Outil de tâches, cas d'étude de complexité ».
- **Olympe, 4/12.** A brief said to change as few lines as possible; Beads and the
  table ran side by side for seven slices. Pierrick: « T'es pas là pour
  maintenir du code de merde, t'es là pour refactor le code de merde »,
  « [les architects] devraient lutter contre ton brief s'ils considèrent
  que ce n'est pas bien », and, on how: « j'ai jamais dit que je voulais
  une seule ligne. Je voulais que tu réfléchisses », « Plus notre harness
  est directif, plus on peut avoir ce genre de frustration, parce que ça
  rend les modèles plus débiles. »

## Why Chisel stacks instead of judging

Read in `workflow.md`, `reference.md` and `discipline.md` as they are on
`main`. Each sentence below is right for what it was written for; together
they leave one gap.

1. **Nobody in the chain is asked to judge the design.** The Architect's
   row "reads the task, writes or sharpens the spec"; step 2 says that when
   the task arrives clear, the Architect writes the spec « with no
   interview ». Nothing asks it to look at the code the task builds on, or
   at the repo's model, before writing. The charter calls it « the project
   lead »; the workflow gives it a clerk's verbs.
2. **A brief's wording becomes the human's decision.** `reference.md`,
   "Zone ownership": the Architect approves a spec written from a clear
   task, « and then the zones carry the task's own decisions, which are the
   human's ». `discipline.md`, rule 3: « 🧑 zones are law ». So a design
   constraint a secondmate wrote in a brief (change as few lines as possible,
   keep the ports) reaches the spec as a human decision, and every role
   below is bound to it.
3. **Every role below the spec is built for fidelity.** The Mason stops when
   « pushed outside the approved plan »; the Typist « decides nothing »;
   « reality that contradicts the spec is reported ». That is right: the
   cheap tiers must not redesign. But it means the design is exactly as
   good as the spec, and nothing judges the spec but the human.
4. **The code in place is the default model.** The common brief rule
   « reuse existing code rather than copy it » is about duplication, but
   read by a model it says: build on what is there. A refactor appears only
   as an incident « met while coding », reported while « the work goes on ».
5. **The review judges conformity, twice.** Standards judges the written
   rules one by one, Spec judges the spec. When the spec carries the
   complexity, both are green. Rules read one by one also contradict each
   other (at `ecran-base`, the general guide's « avoid classes » against
   the backend guide's service per feature), and the reviewer picks one; an example module, read whole,
   does not. A finding the Mason keeps, « on purpose », is answered in the
   work document, and no one rules on the answer: at `ecran-base`, « the
   idempotency key is the identity » dismissed the rule on UUIDs and audit
   fields.
6. **Files that should have changed are invisible.** A reviewer reads a
   diff; a missing change has no hunk.

**What this says to change.** Not more rules: points 1 to 4 are fixed by
giving the Architect its role back and removing the two sentences that
turn a wording into law. Points 5 and 6 need the review to ask a question it
does not ask today. Pierrick's « réfléchis » applies to the Architect; the
reviewers get a short brief, as their peers have.

**Where the judgement stops.** An Architect that refactors everything, or
never delivers, fails the other way. The limit:

- it judges what the task builds on, not the whole repo; the rest it notes
  for a task of its own, or for the expert review;
- it proposes, the human decides: a refactor goes in the spec with its size,
  its risk and what the task costs without it, as a question for the human;
- the request's intent stays; contesting is not leaving the scope, nor
  overriding a go;
- a transitional path (two implementations, a kept port, « the time to
  switch ») is written with what ends it: a date, a task, a condition.

**Smallest is not simplest.** The smallest change is judged on the diff;
the simplest on the code after it: what the next reader must hold in mind.
A small diff that leaves two ways of doing one thing is not simple. The
Architect and the reviewers judge the code after.

## Scope

**Included:**
- `workflow.md`: the Architect's row, step 2, the common brief rule on
  reusing code, step 6's kept findings, step 2's spec line (see "The
  changes").
- `reference.md`, "Zone ownership": a design constraint the human did not
  state is not the human's decision.
- The spec template: one line in Architecture.
- The `code-review` skill: a third axis, Simplicity, run when the diff
  adds a file (Q2 A1); the smell baseline moved from Standards to it; one
  line in Standards on what should have changed with the diff.
- `methodology.md`: why the Architect judges, and why three axes.
- The intentions that ship these changes.

**Not Included:**
- The repo's model line itself (Q3): the task `chisel-revue-experts` owns
  it.
- A CI check of any kind (Pierrick, 28/11).
- The project-specific rule « a migration comes with its snapshot »: it is
  MikroORM's, and lives in the project's standards (for the boilerplate,
  lonestone-boilerplate#229).
- The variants of the task-tool case by changed objectives: Crucible's.
- The simplified version of the task tool, which Olympe will bring to
  compare: not anticipated here.
- The rules the task `chisel-workflow` is changing in the same files (the
  close step, the commit rule, the docs growth).

## The changes

**The Architect (workflow.md, reference.md, the spec template).**

- The five sentences of Q1 A, before and after.
- *The findings the Mason keeps* — `workflow.md`, "6. Review — Mason".

  > **Today:** Write the findings in the work document; fix each one or
  > answer it there.
  >
  > **Proposed:** Write the findings in the work document; fix each one or
  > answer it there. A finding you keep, and one whose source is the spec,
  > go to the Architect in your close report, with your reason; the
  > Architect rules, or brings it to the human. Never simplify against the
  > spec on your own.

**The review (the `code-review` skill).**

- *Standards gains one line*: « When a standard says two files change
  together (a migration and its snapshot, a schema and its generated
  client), and the diff changes one, check the other is in it; its absence
  is a finding. »
- *Standards loses the smell baseline*, which moves, unchanged with its two
  rules (the repo overrides; always a judgement call), into the Simplicity
  brief. Standards' brief keeps (a), the documented rules, and drops (b),
  the baseline smells.
- *A third axis, Simplicity*, run in parallel with the other two, fresh,
  frontier tier. Its brief:

  > Two questions on this diff: is it the simplest code that does the job,
  > judged on the code after the change, not on the size of the diff? Does
  > it follow the repo's model? The model is `<the declared reference>`;
  > the code the diff replaces is not the model.
  >
  > Read the diff, then at most three files that show the model (its
  > example module, or the neighbour that follows it, at the fixed point),
  > then the spec, last: only to say, for each finding, whether its source
  > is the code or the spec.
  >
  > Things to look for, not a gate: a pattern other than the model's for
  > a thing the model does (contracts, entities, services, data access,
  > errors, tests); a helper or type that exists already; types beyond the
  > model's need; files or layers that only pass through; more tests than
  > the model has for the same weight; a doc that retells the code instead
  > of explaining how it works; a second way of doing one thing, with
  > nothing that ends the first; the smells of the baseline below.
  >
  > The written rules are the Standards reviewer's: a finding a rule of
  > the repo already covers, leave it out.
  >
  > At most seven findings, heaviest first. Each says where, what it costs
  > the next reader, the model file it compares with, the simpler version
  > (a sketch of ten lines at most, or the exact moves) and its source,
  > `code` or `spec` with the spec line quoted. « This is complicated »
  > with no simpler version is not a finding. End with: simplest that does
  > the job, yes or no.

The two questions are Pierrick's, the list is the reviewer's memory aid,
and the article he cited the same day, « Cognitive load is what matters »
(https://github.com/zakirullin/cognitive-load), is the reasoning:
« familiarity is not the same as simplicity », « a little copying is
better than a little dependency », and a newcomer's confusion as the
measure. A fresh reviewer is that newcomer.

## Acceptance Criteria

- [ ] **architect-is-lead** — the Architect's row in the roles table of
  `workflow.md` says it is the technical lead, judges the request and the
  code it builds on against the repo's model, and may propose a refactor.
- [ ] **clear-is-not-unjudged** — step 2 no longer lets a clear task skip
  the reading of the code it builds on and of the repo's model.
- [ ] **refactor-is-a-decision** — step 2 says a needed refactor goes into
  the spec as a decision for the human, with size, risk and the cost of
  doing without; and a transitional path carries what ends it.
- [ ] **brief-is-not-law** — "Zone ownership" in `reference.md` says a
  design constraint the human did not state is the Architect's to judge.
- [ ] **spec-says-what-it-keeps** — the spec template's Architecture asks
  what the task keeps of the code in place, and where it departs from the
  model, each with why.
- [ ] **reuse-follows-model** — the common brief rule on reusing code names
  the repo's model, not the code in place.
- [ ] **kept-findings-ruled** — step 6 sends a kept finding, and a finding
  whose source is the spec, to the Architect.
- [ ] **absence-is-a-finding** — the Standards brief carries the line on
  files that change together.
- [ ] **three-axes** — the `code-review` skill describes and spawns three
  axes; its description and `x-upstream.changes` say so; the aggregate keeps
  three sections, never merged or reranked.
- [ ] **simplicity-brief** — the skill carries the Simplicity brief of "The
  changes", spec read last, the model named, the finding format.
- [ ] **no-repeat** — the smell baseline lives in the Simplicity brief
  only; Standards' findings each quote a written rule; Simplicity's quote
  none. At the two dry runs, no finding appears in both axes.
- [ ] **simplicity-when** — the skill runs Simplicity when the diff adds a
  file, and says so in its report when it skips it.
- [ ] **why-written** — `methodology.md` says why the Architect judges and
  why Simplicity is an axis of its own.
- [ ] **pr-12-replaced** — lonestone/chisel#12 is closed by the human or
  folded into this task's pull request.
- [ ] **copies-identical** — `.agents/` holds the same text as
  `socle/agents/` for every file touched.
- [ ] **intention** — the intentions are under `socle/intentions/unreleased/`
  and listed in `src/socle-files.ts`.
- [ ] **dry-run-ecran-base** — the new Simplicity brief, run by hand on the
  diff Pierrick refused at round 1 of his crit review of Olympe's
  `ecran-base` (before the rework `20261129-2051-ecran-base-boilerplate`),
  names at least two of the four drifts (interfaces for contracts, the
  batch without entity, free functions for services, the kept ports), with
  their simpler version and source `spec` for the kept ports; the report
  and its real token count go in the work document.
- [ ] **dry-run-task-tool** — the same on the diff of Olympe PR #186 names
  the double store and the raw SQL, with source `spec` for the first.
- [ ] **suite-green** — `deno task check` and `deno task test` pass.

## Seams

- **The Architect's spec**: its Architecture now says what it keeps and
  against which model; the human reads it there.
- **The `code-review` skill**: same input; output gains `## Simplicity`.
- **The Mason's close report**: gains the findings it kept, with reasons.
- **The repo's model line** in `.agents/project.md`: read, not owned (Q3).

## Architecture

```
the repo's model (project.md, Q3)
   │
   ├──► Architect, step 2 ── reads the code it builds on, judges it,
   │        writes "what we keep, why" ── proposes a refactor → human
   │
   └──► code-review ─┬─ Standards  (written rules only + "what should
                     │               have changed with it")
                     ├─ Spec       (the spec, unchanged)
                     └─ Simplicity (diff → model files → spec, last;
                                    smell baseline; when the diff adds a file)
                                      │
                     Mason: fixes code-source findings; kept or
                     spec-source findings → Architect → human
```

**System design.** No new file, script, role or step. The Architect's
judgement is a change of role and the removal of two sentences, not a
procedure. The review gains one sub-agent with the same shape as the other
two.

**Files to modify:** `socle/agents/workflow.md`, `socle/agents/reference.md`,
`socle/agents/methodology.md`, `socle/agents/skills/code-review/SKILL.md`,
`socle/templates/000-template.spec.md`, their copies (`.agents/`,
`project-management/000-template.spec.md`), `socle/intentions/unreleased/`,
`src/socle-files.ts`, `PHILOSOPHY.md` (its "two-axis review").
**Files to avoid:** the `chisel-lead-ux` task's files.

---

> 🧑 **REVIEW IF RELEVANT** — decisions, testing, slicing.

## Implementation Decisions

1. **The spec is read last by the Simplicity reviewer.** Read first, its
   complexity looks like a requirement (« moins ancré dans les specs »).
2. **The model is not the code in place.** The `ecran-base` case: the old
   code was the wrong model. When the repo declares none (Q3, C), the
   reviewer compares with the neighbours and says so in its report.
3. **The model wins over the neighbours; simplicity works inside the
   model.** A simpler way than the model's is a lesson for the model's
   owner, not a finding against the task: the expert review's « Lessons for
   the reference » takes it.
4. **Frontier tier for the new axis**, as the other two.
5. **Seven findings at most**: a flood of nitpicks is load too.
6. **No step-4 rule.** The Architect's judgement as technical lead applies
   to the plan it reads; no sentence of its own. At `ecran-base` the plan
   already showed the interfaces, the text batch column and the ported
   functions: a lead that judges would have stopped it there, in one shot
   as in the full lane.
7. **The doc that retells the code** is one item of the Simplicity list.
   The rule it rests on, « never a text version of the code », is the
   `chisel-workflow` task's (`discipline.md`, "Docs present and point");
   the item cites it once that lands.
8. **Writing**: the skill, the workflow text and the intentions go through
   the `writing-for-agents` skill.

## Overlaps with other tasks

- **`chisel-workflow`** changes `workflow.md` (the close step, the brief's
  commit rule) and the Standards brief of `code-review` (docs growth). No
  rule of the two overlaps; the same paragraphs do. Whichever lands second
  rebases on the first.
- **`chisel-revue-experts`** adds the model line (Q3) and an expert review
  whose axis 1 judges drift from the model on the whole repo, at an
  interval. This task judges one task's diff and its spec. Same reference,
  two moments; neither repeats the other's brief.
- **PR lonestone/chisel#12** (draft): its line is the Architect's row here,
  reworded. Close it, or fold it in.

## Cost

Estimates, measured by the two dry runs.

- **The Simplicity axis.** One sub-agent holds about 15,000 tokens of
  runtime and tools, 2,000 of brief, the diff (about 13 tokens a line:
  7,000 to 20,000 for a usual 500-to-1,500-line task), about 13,000 for
  three model files, 3,000 of searches: 40,000 to 55,000 at its peak, over
  a dozen calls, most of the input read from the cache. About 40 % more
  than the Standards sub-agent, which reads no model files; about two
  thirds more on the whole review.
- **What brings it down.** Standards sheds the smell baseline: a shorter
  brief, and fewer findings to write; Simplicity, run only when the diff
  adds a file (Q2 A1), is skipped on the small fixes. On a review that
  runs it: a little under two thirds more than today, the baseline's few
  thousand tokens saved. On one that skips it: a little less than today.
  The dry runs measure both.
- **The Architect's reading at step 2.** The code the task builds on and
  the model's example: 20,000 to 40,000 tokens once per task, on the
  Architect's thread. Against the cost it saves: the task tool's six pull
  requests cost 76 $ and are being redone.
- **The Standards line**: nothing measurable.

## Testing Strategy

- The gates: socle files list, identical copies, intentions.
- The two dry runs, read-only on Olympe's repo: two diffs whose reviews
  missed what Pierrick saw.

## Slices & Dependencies

- One pass, blocked by the answers to Q1 to Q3, and, under Q3 A, by the
  model line of `chisel-revue-experts`.

## Deliverables

- [ ] The workflow, reference, template, skill and methodology changes.
- [ ] The intentions.
- [ ] The two dry runs' reports and token counts, in the work document.

## References

- `.agents/workflow.md`, "The roles", step 2, step 6 and "Sub-agents": the
  sentences the analysis quotes.
- `.agents/reference.md`, "Zone ownership": where a task's decisions
  become the human's.
- `.agents/skills/code-review/SKILL.md`, "Why two axes": why axes stay
  apart.
- `project-management/tasks/20261128-1809-revue-experts.spec.md`, on the
  branch `chisel-revue-experts`, "Architecture": the model line and axis 1.
- The vault, « 2026-12-03 - Outil de tâches, cas d'étude de complexité »:
  the task-tool case.
- Olympe, `project-management/archive/20261129-1757-ecran-base.*` (the
  refused version) and `20261129-2051-ecran-base-boilerplate.*` (the
  rework), and the crit review `~/.crit/reviews/37e6263ba7ea/review.json`:
  the `ecran-base` case.

## Notes

- Architect, 27/11 15:48: first version, from Pierrick's words of 27/11.
- Architect, 4/12: rewritten on the brief's additions of 27/11 (doc), 28/11
  (snapshot), 29/11 (drift), 3/12 (task tool) and 4/12 (contesting the
  brief, « réfléchis »). The four questions of the first version: the form
  is Q2; « existing or simplest » is settled by decision 3; the plan
  reading by decision 6; the reference by Q3.

## Retrospective

Added at the close.
