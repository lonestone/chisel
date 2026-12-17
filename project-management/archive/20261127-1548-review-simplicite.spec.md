# Judge the design, not only its conformity: the Architect as technical lead, and dry runs of a Simplicity reviewer

**Status:** done
**One shot:** the human settled the three questions on 12 December and asked for the five sentences alone; final review kept

---

> ✅ **SETTLED BY PIERRICK, 12 December 2026**, word for word:
>
> « 10 (simplicité) : Q1 : A, les cinq phrases, tu peux les livrer seules.
> Q2 : pas de troisième relecteur tant qu'il n'a rien montré. Fais d'abord
> les deux essais à blanc prévus, plus un troisième sur un diff sain pour
> compter les faux positifs, et reviens avec les constats bruts et le coût
> mesuré. A1 ne sert à rien, neuf PR sur onze ajoutent un fichier :
> retire-la. Q3 : cette tâche écrit sa ligne elle-même, elle n'attend pas la
> revue par experts. Vérifie aussi, sur une PR où j'ai dû répéter une règle,
> si le relecteur Standards l'aurait attrapée en lisant le boilerplate
> d'origine. »

| The question | His answer | What it changes here |
|---|---|---|
| **Q1** · how much we write for the Architect's judgement | A, the five sentences, alone | They are this task's pull request ("The five sentences"). |
| **Q2** · a third review axis, or Standards widened | No third reviewer until it has shown something | Nothing of the `code-review` skill changes, nor step 6's kept findings. The Simplicity brief stays here as the text of the dry runs. A third dry run, on a healthy diff, counts the false positives. |
| **A1** · run Simplicity only when the diff adds a file | « ne sert à rien » | Removed. Nine of the eleven pull requests of the cases add a file, so the condition filtered nothing. |
| **Q3** · where the repo's model is declared | This task writes the line itself | One line in §D of `.agents/project.md`, worded so that `chisel-revue-experts` can read the same one. |
| His last sentence | | A check of the Standards reviewer, with the original boilerplate to read as well. |

Two corrections to the version he read: the cost section called its
estimates « measured by the two dry runs », and nothing had been measured;
and Olympe #188 modifies three files, not one.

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

**Included, in the pull request:**
- The five sentences, in `workflow.md`, `reference.md` and the spec template.
- The line that declares the repo's model, in §D of the glue, with what makes
  it findable: its row in the glossary of `reference.md` and its default in
  the `chisel-setup` skill.
- `methodology.md`: why the Architect judges the design.
- The intention that ships them.

**Included, after the pull request, reported in the vault:**
- Three dry runs of the Simplicity reviewer: two diffs whose design Pierrick
  refused, one healthy diff.
- One check of the Standards reviewer, with the original boilerplate to read.

**Not Included:**
- Any change to the `code-review` skill: the third axis, the move of the
  smell baseline, the Standards line on files that change together.
- The sentence of step 6 on the findings a Mason keeps.
- The expert-review section of the glue (interval, experts): the task
  `chisel-revue-experts` owns it.
- A CI check of any kind (Pierrick, 28/11).
- The project-specific rule « a migration comes with its snapshot »: it
  lives in the project's standards (lonestone-boilerplate#229).
- The variants of the task-tool case by changed objectives: Crucible's.
- The simplified version of the task tool, which Olympe will bring.

## The five sentences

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

In sentence 2, the text that follows read « with no interview: from the spec
template … ». It becomes a sentence of its own, « Write the spec from the
template … », and says the same thing.

## The line that declares the repo's model

In §D · Documentation reference of the glue, the label is the words the
sentences use, so that an agent that meets « the repo's model » finds it:

> - **Repo's model:** _(none declared)_

| The project declares | The model is |
|---|---|
| `boilerplate` | The boilerplate the repo started from, at the version its `.boilerstone/boilerplate.json` records: its code, its example module and its documentation. |
| `standards: <paths>` | The documents and the example code named. |
| nothing | The repo's own documented standards; whoever judges says that no model is declared. |

The code in place is never the model by default: at `ecran-base` it was the
wrong one. The three values are those of the `chisel-revue-experts` spec; its
axis-1 reference reads this line instead of adding one of its own. Chisel's
own value is `standards:` with its charter, philosophy and contributing guide.

## The dry runs

One fresh sub-agent per diff, frontier tier, one after the other, read only.
It gets the brief below and the diff, and never what Pierrick reproached. A
run that fails is a result: the brief is not touched up. `<the declared
reference>` is replaced by the boilerplate and the repo's guides, and the
baseline is the smell list of the `code-review` skill.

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

What each run is measured against, written before running them:

| Diff | Expected |
|---|---|
| Olympe `ecran-base`, as Pierrick refused it in round 1 | At least two of the four drifts (interfaces for contracts, the batch without an entity, free functions for services, the kept ports), each with a simpler version; source `spec` for the kept ports. |
| Olympe #186, the task stores | The double store and the raw SQL; source `spec` for the first. |
| A merged pull request Pierrick reviewed with no design reproach | Verdict « yes »; every finding counted, true or false positive. |

The cost of each run, in tokens and duration, is set against a Standards
reviewer's on the same diff.

## Acceptance Criteria

In the pull request:

- [x] **five-sentences** — the five sentences stand in `workflow.md`,
  `reference.md` and the spec template, word for word as Pierrick read them.
- [x] **model-line** — §D of `.agents/project.md` and of
  `socle/agents/project.md.tpl` has the `Repo's model` line, with its three
  values in the section's comment.
- [x] **why-written** — `methodology.md` says why the Architect judges the
  design, and why the code in place is not the model.
- [x] **pr-12-named** — the pull request says it replaces
  lonestone/chisel#12, which stays open for the human to close.
- [x] **nothing-of-the-reviewer** — the diff touches no file of the
  `code-review` skill, and step 6 of `workflow.md` is unchanged.
- [x] **copies-identical** — `diff -r .agents socle/agents` lists only the
  files that already differ on `main`, and the two spec templates are equal.
- [x] **intention** — `socle/intentions/unreleased/architect-judges.md`
  exists and is listed in `src/socle-files.ts`.
- [x] **suite-green** — `deno task check` and the test files the change
  touches pass locally; the full suite passes once, in the pull request's CI.

Proof: the Spec reviewer compared the five sentences word for word; the diff
of the pull request lists no file of `code-review` and no hunk in step 6;
integrity, intentions and init tests, 22 passed; every check of
lonestone/chisel#15 is green.

After it, in the vault's report:

- [x] **dry-runs** — the three runs are reported raw, then counted (found,
  missed, false positive), with the measured cost of each against a
  Standards reviewer's.
- [x] **standards-check** — on a pull request where Pierrick had to repeat a
  rule, the report says whether Standards, reading the original boilerplate,
  finds it, with the raw finding.
- [x] **recommendation** — the report opens on a recommendation on the third
  reviewer, and what founds it.

Proof: the report, whose annex holds the eight raw reports.

## Seams

- **The Architect's spec**: its Architecture says what it keeps and against
  which model; the human reads it there.
- **The `Repo's model` line** of `.agents/project.md`: written by the
  project, read by the Architect, and later by the expert review.

## Architecture

```
the repo's model (project.md, §D)
   │
   └──► Architect, step 2 ── reads the code the task builds on, judges it,
            writes "what we keep, why" ── proposes a refactor → human
```

**System design.** No new file, script, role or step. The Architect's
judgement is a change of role and the removal of the wording that turned a
brief into law, not a procedure.

**Files to modify:** `socle/agents/{workflow,reference,methodology}.md`,
`socle/agents/project.md.tpl`,
`socle/agents/skills/chisel-setup/SKILL.md`, `socle/templates/000-template.spec.md`, their
copies, `.agents/project.md`, the intention, `src/socle-files.ts`.
**Files to avoid:** the `code-review` skill, the `chisel-lead-ux` files.

---

> 🧑 **REVIEW IF RELEVANT** — decisions, testing, slicing.

## Implementation Decisions

1. **The line lives in §D**, not in a section of its own: a section would
   add a letter to the setup walk for one line, and §D is already where the
   glue says what the project refers to. The open pull requests #13 and #14
   touch other sections.
2. **No step-4 rule.** The Architect's judgement as technical lead applies to
   the plan it reads; no sentence of its own. At `ecran-base` the plan
   already showed the interfaces, the text batch column and the ported
   functions.
3. **The Architect types this one itself**: the sentences are the human's
   approved wording, and there is no code for a Typist. `code-review` still
   runs, with fresh reviewers.

## Overlaps with other tasks

- **#11** (`chisel-risque-merge`) and **#14** (`chisel-preuves-hors-repo`)
  change steps 7 and 8 of `workflow.md`; this task changes the roles table,
  step 2 and "Sub-agents".
- **#13** (`chisel-tests-en-ci`) changes §F and §I of the glue and the
  criterion line of the spec template; this task, §D and Architecture.
- All four add a line to `src/socle-files.ts` and an entry on top of the
  journal: whichever lands second resolves those two.
- **`chisel-revue-experts`** reads the `Repo's model` line for its axis 1, and
  keeps its interval and its experts in a section of its own.

## Cost

- **The five sentences.** The Architect reads the code the task builds on and
  the model's example: an estimate of 20,000 to 40,000 tokens once per task,
  not measured.
- **A third reviewer.** Measured on three diffs: 419,917 tokens and 395 s,
  against 408,124 tokens and 173 s for Standards. Weighted by the usual price
  ratios of cache and output, about one and a half times a Standards reviewer.

## Testing Strategy

- `deno task check`; the integrity, intentions and init tests, which read the
  shipped files; the full suite in CI.

## Slices & Dependencies

- One pass: the pull request, then the dry runs. Blocked by nothing.

## Deliverables

- [x] The pull request of the five sentences: lonestone/chisel#15.
- [x] The report of the dry runs, in the vault: « 2026-12-17 - Relecteur
  Simplicity, essais à blanc ».

## References

- `.agents/workflow.md`, "The roles", step 2 and "Sub-agents": the sentences
  the analysis quotes.
- `.agents/reference.md`, "Zone ownership": where a task's decisions become
  the human's.
- `project-management/tasks/20261128-1809-revue-experts.spec.md`, on the
  branch `chisel-revue-experts`, "Architecture": the three values of the line.
- Olympe, `project-management/archive/20261129-1757-ecran-base.*` (the
  refused version) and `20261129-2051-ecran-base-boilerplate.*` (the rework).

## Notes

- Architect, 27/11 to 4/12: the spec covered the Architect's sentences and a
  third review axis, with three questions. The version Pierrick answered is
  commit `ebb72d9`.
- Architect, 17/12: cut down to his answers of 12/12.
- To watch, not changed here: in one shot the Architect approves its own
  spec, so a refactor it finds needed, which is a decision for the human,
  takes the task out of the one shot or waits for a task of its own.
- Architect, 17/12, the dry runs. The Simplicity reviewer answered « no »
  three times out of three, the healthy diff included, with seven findings
  each time. It found two of the four drifts of `ecran-base` and the raw SQL
  of #186; it saw the double store and set it aside because the spec chose it.
  Standards had 8 of its 21 findings. Recommendation: no third reviewer.
- Architect, 17/12, the Standards check, on Olympe #186. The raw SQL comes out
  as the first hard violation when Standards reads the boilerplate of that day
  (1.6.0), as a judgement call on one write with the version Olympe started
  from (1.3.0), and not at all with Olympe's own rules. The rule was written in
  the boilerplate on 9 November. Interfaces instead of Zod contracts come out
  in none of the three: no document forbids them. The 1.6.0 run was added to
  the plan.
- **Open, for the human:** the `boilerplate` value of the `Repo's model` line
  reads the version the project records. The check says the current version
  would serve better. Not changed: the human read the other wording.

## Retrospective

17/12. Proposals, none applied; each waits for the human.

1. **Standards reads the declared model** (`code-review` skill). Without the
   boilerplate it missed a rule the human had written three weeks earlier.
2. **A new reviewer is tried on a healthy diff before it ships**
   (`methodology.md`). The two refused diffs alone made the Simplicity
   reviewer look useful; the healthy one showed that its verdict never
   changes.
3. **Interfaces instead of Zod contracts** (the boilerplate's backend guide,
   not this repo): written nowhere, so no reviewer can hold a diff to it.

Depth: full by the default of §J, floor none; the change has no screen.
