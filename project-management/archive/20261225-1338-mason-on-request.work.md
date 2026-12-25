# The Mason works on request — work

Created by the Architect at the plan step, 2026-12-25. Spec:
`project-management/archive/20261225-1338-mason-on-request.spec.md`.

**Plan:** approved by the Architect, its author, 2026-12-25, after a check
against the spec, criterion by criterion. No Mason: that is what the task tries.

**Depth:** chosen `full` (the spec's Review depth line); floor none, from "no
screen touched"; at the floor.

## Program Design

Prose only; every new text is given in full below. "Replace X" names the
passage by its first words; what is not named does not change. Lines are
reflowed to the width of the file around them. Test order: none to write
first; `integrity` and `intentions` run at the end of the step that touches
what they read.

### Step 1 — `socle/agents/workflow.md`, then copied to `.agents/workflow.md`

**The roles.** The table becomes, in this order (the Reviewers row is
unchanged):

| Role | Who plays it | What it does |
|---|---|---|
| **Architect** | The agent a human, or an orchestrator, talks to. This is its default role. | The technical lead. Reads the task and the code it builds on, judges both against the repo's model, and proposes a refactor when the request would build on code that should change. Writes or sharpens the spec, writes the plan, launches a Typist to code it, runs `code-review`, closes the task, fixes the human review's comments, brings the key questions to the human. |
| **Typist** | A sub-agent launched once the plan is approved. | Types code from the approved plan and decides nothing, at a cheaper tier than the Architect's (`.agents/reference.md`, "Model tiers"). |
| **Reviewers** | unchanged | unchanged |
| **Mason**, on request | A sub-agent launched by the Architect ("With a Mason", below). | Leads one task in the Architect's place, from the plan to the close. |

In "The Architect's thread can be", delete the last sentence ("In a long
thread the Architect can run several Masons…").

**Step 3**, whole paragraph:

> **3. Plan — Architect.** Create the work document beside the spec, from the
> work template, and persist the program design there: files, seam signatures,
> test order, the decisions the spec left to the implementation, and, when the
> task touches a screen, the screens and the proofs the `visual-proof` skill
> asks for. No code before the plan is approved. Status: `in-progress`.

**Step 4**, whole paragraph:

> **4. Read the plan — Architect.** Check the plan against the spec, criterion
> by criterion, and correct it. Then write the approval on the work document's
> `**Plan:**` line: who, when, and whether the approver is the plan's author. A
> plan that departs from a decision the human made goes to the human first,
> except in one shot.

**Step 5**, its first two sentences:

> **5. Code — a Typist.** Once the plan is approved, the Architect launches a
> Typist with the brief below. It types itself only a retouch of a few lines, or
> while the plan is not settled, and writes which exception applies and why in
> the work document's worklog.

**Step 6**: the title becomes "6. Review — Architect."

**Step 7**: the title becomes "7. Close — Architect." "Run the `retro` skill
and put its proposals in the report." becomes "Run the `retro` skill; its
proposals go to the human with the pull request." Delete the sentence "This does
not end the Mason itself: …". The last two sentences become "Commit and update
the tracker. Status: `done`."

**After the close**: "Read the close report and rule on anything left." becomes
"Rule on anything the close leaves open."

**Who fixes the comments**, whole paragraph:

> **Who fixes the comments.** Whoever led the task, because it holds the whole
> context: the Architect, or the Mason when there was one. When that session is
> lost, a fresh one starts from the spec, work and synthesis documents, where
> step 7 archived them. A comment that changes a decision of the spec: the
> Architect writes the new decision into the spec first. A comment is fixed as a
> review finding is: through a Typist unless the fix is a retouch of a few
> lines, the gate commands, `code-review` on the fix's diff, each comment
> written in the work document with its fix or its answer, the synthesis amended
> when a critical decision moved. The fix is committed on the pull request's
> branch; the Architect answers the comment in crit and waits again. The status
> stays `done`: the review is of a pull request, not a status.

**The one shot**: "the plan and the Architect's reading of it" becomes "the
plan and its approval".

**Where the work stops**: the first cell of the Mason row becomes "Mason, when
there is one"; the second cell of the Typist row becomes "Whoever launched it".
Every row for the human stays as it is.

**Statuses**: the meaning of `in-progress` becomes "The task is being planned,
coded, reviewed or closed".

**Sub-agents**: "Three earn it:" becomes "Two earn it by default:"; delete the
Mason bullet; "than the Mason's" becomes "than the plan's author". The two
paragraphs "A brief is artifacts…" and "When a usage limit…" become:

> A brief is artifacts and paths, never the conversation: whatever the
> sub-agent needs must already be in the repo. Reviewers are always fresh.
>
> When a usage limit stops a Typist or a Mason, the tier may drop, the roles
> may not: a fresh one starts one tier down, from the work document and the
> branch. The Architect never types in the Typist's place. It may take over a
> stopped Mason's task; otherwise it still reads the fresh Mason's plan before
> any code. The pull request says which tier did the work, and why. With no tier
> left, the task is `blocked`, with the reason and when the limit lifts.

**The Mason brief**: delete the section. After "The Typist brief", whose
"What the Mason writes when it launches a Typist:" becomes "What the Architect,
or the Mason that leads the task, writes when it launches a Typist:", add:

> ## With a Mason
>
> The Architect launches a Mason when the human asks for one, or when several
> tasks or slices must move at the same time. The human asks for one task, or
> for every task by a line in the project's own part of `AGENTS.md`: "Launch a
> Mason for every task."
>
> The Mason does steps 3, 5, 6 and 7 in the Architect's place: there, read
> "Mason" for "Architect". The rest stays the Architect's, and three things
> change:
>
> - **The plan has a second reader.** The Mason stops after its plan. At step 4
>   the Architect reads the spec and the work document, nothing else, corrects
>   the plan with the Mason and approves it. The `**Plan:**` line also carries
>   the id the Mason's harness resumes it by.
> - **The close ends on a report** to the Architect: the commits, the criteria
>   met or not, what is left, the `retro` proposals.
> - **The Mason is kept for its whole task.** The close does not end its
>   session: the Architect wakes it to fix the human review's comments, however
>   long ago it closed, and it reports how each was fixed or answered.
>
> What the Architect writes in its brief:
>
> - the spec document's path, and the work template's;
> - the branch to work on, and how to commit (explicit paths, no push);
> - the gate commands;
> - the steps it owns and where it stops, as above;
> - the model tiers, resolved to concrete models (`.agents/reference.md`,
>   "Model tiers"): the Mason's own, which the Architect **names explicitly
>   when it launches the Mason**, and the Typist's, for the Mason to name at
>   launch;
> - the plan report, a few lines and its questions, is written in the work
>   document before it is sent, so that it is not lost.

### Step 2 — the other files of the socle, each copied to its mirror

`socle/agents/methodology.md` (mirror `.agents/`):

- "The roles are the fewest…": its second sentence becomes "The Architect leads
  the task and settles what it can, so only the key questions reach the human."
- "Every role below the spec…": "the Mason stops outside the approved plan"
  becomes "the plan follows the spec".
- "The Mason writes it at the plan step, with the real code in view, and
  **persists it in the work document** before any code; the Architect reads and
  approves it there." becomes "It is written at the plan step, with the real
  code in view, and **persisted in the work document**, where it is approved
  before any code."
- "below it the *how*, designed and typed by the session that implements. A
  Mason asked to "figure out" something the *what* left open is a specification
  failure, and it goes back to the spec." becomes "below it the *how*, settled
  in the plan. A plan that must "figure out" something the *what* left open
  shows a specification failure, and it goes back to the spec."
- "So the Mason hands the typing to a Typist by default. A Mason that types its
  own plan pays" becomes "So the typing goes to a Typist by default. An author
  who types its own plan pays".
- After the section "The two designs…", add:

> ## Why the Mason is on request
>
> A Mason, a sub-agent that plans and closes in the Architect's place, used to
> lead every task. On a short pull request of a private project, three trials
> each, a task cost $10.97 on average with one and $6.99 without. On a longer
> one, one trial each, the Mason's was not finished after 4 hours and $39; the
> other took 70 minutes and $15.96. These trials measure the cost and see
> quality poorly: they do not say that the results are equal. What is lost by
> default is a second reader of the plan before the code. So the role stays,
> for work that runs in parallel and for a human who wants that reader, and the
> default is on trial.

`socle/agents/reference.md` (mirror `.agents/`):

- Work document: "The Mason's companion file, created at the plan step beside
  the spec document." becomes "The spec document's companion, created at the
  plan step beside it."
- "The roles — Architect, Mason, Typist, reviewers — are" becomes "The roles —
  Architect, Typist, reviewers, and the Mason on request — are".
- "it belongs to the Mason that wrote it" becomes "it belongs to whoever leads
  the task".

`socle/agents/synthesis.md.tpl` (mirror `.agents/`): "Written by the Mason at
the close" becomes "Written at the close".

`socle/agents/skills/retro/SKILL.md` (mirror `.agents/`): "(the Mason writing
its program design at the plan step, then typing it)" becomes "(the program
design at the plan step, then the typing)".

`socle/agents/skills/slice-task/SKILL.md` (mirror `.agents/`): "The Mason that
implements a slice creates" becomes "Whoever leads a slice creates"; "at its
`plan` step" stays. "Not the Mason's working space: its notes, snippets and
worklog live in the work document." becomes "Not a working space: notes,
snippets and worklog live in the work document."

`socle/templates/000-template.spec.md` (mirror `project-management/`):

- "created at the plan step by the Mason" becomes "created at the plan step".
- "The Mason's working space is the work document, a different file." becomes
  "The working space is the work document, a different file."
- "The Mason's notes, snippets and worklog belong" becomes "Working notes,
  snippets and the worklog belong".
- "The Mason creates the work document at the plan step, never before." becomes
  "Create the work document at the plan step, never before."

`socle/templates/000-template.work.md` (mirror `project-management/`):

- "The work document is the Mason's own file: its program design and the line
  that records its approval, its worklog, its implementation checkboxes, its
  Notes & Snippets" becomes "The work document is the working file of whoever
  leads the task, the Architect or its Mason: the program design and the line
  that records its approval, the worklog, the implementation checkboxes, the
  Notes & Snippets".
- "The Mason creates it at the plan step, never earlier." becomes "Whoever leads
  the task creates it at the plan step, never earlier."
- The paragraph "The Architect reads it and approves the plan." becomes:
  "**The Architect approves the plan**, its own or a Mason's, on the
  `**Plan:**` line. Plan approval is that line, not a status."
- "At the close the Mason writes the `**Depth:**` line" becomes "The close
  writes the `**Depth:**` line".
- "and the Mason records each one in the Diff-Review Findings section with its
  fix or its answer" becomes "and each one goes in the Diff-Review Findings
  section with its fix or its answer".
- "Created by the Mason at the plan step, <date>." becomes "Created by <role>
  at the plan step, <date>."
- "**Plan:** waiting for the Architect's reading." becomes "**Plan:** not
  approved yet."; in the comment under it, "approved by <who>, <date>" becomes
  "approved by <who>[, its author], <date>".
- "When Creating a Work Document (the Mason)" loses "(the Mason)"; "and stop for
  the Architect's reading before any code" becomes "and have it approved before
  any code".
- "The Architect reads the Program Design at the plan step, corrects it with the
  Mason, and records the approval" becomes "The Architect checks the Program
  Design against the spec, corrects it, and records the approval".

`socle/templates/AGENTS-block.md`, and the same lines of `AGENTS.md`:

> - By default you are the **Architect**: you read the task, write or sharpen
>   the spec, plan it, launch a Typist, run the review, close the task, and
>   bring the key questions to the human.
> - Launched as a **Typist** or a **Mason**, follow the brief you were
>   given and the matching steps of `.agents/workflow.md`.

`socle/intentions/unreleased/mason-on-request.md`, new, and its line in
`src/socle-files.ts` after `merge-risk.md`'s neighbours, in alphabetical order:

> ---
> id: unreleased/mason-on-request
> classification: migration
> ---
>
> # The Mason works on request; by default the Architect leads the task
>
> ## Goal
>
> The project's own instructions agree with the new default: the Architect
> plans, launches the Typist, runs the review, closes and fixes the human
> review's comments. A project that wants a Mason for every task says so in
> one line.
>
> ## Why
>
> Every task used to go through a Mason, a sub-agent between the Architect
> and the Typist. In a few trials it cost more, and no advantage was measured:
> "Why the Mason is on request" in `.agents/methodology.md` gives the figures
> and their limit, which is that they see quality poorly. The default is
> therefore on trial, and the role stays. The update copies the managed files,
> but not the project's own instructions: one that still says to launch a
> Mason counts as the human asking for it, on every task. This replaces what
> `0.5.0/mason-fixes-the-comments` says of who fixes the comments.
>
> ## Applies When
>
> - The repo is updated from a version whose `.agents/workflow.md` has no
>   "With a Mason" section.
>
> ## Do Not Apply When
>
> None beyond the human's decision.
>
> ## Observable Gaps
>
> 1. **What the human knows.** Signal: none in the repo. Say it to the human:
>    by default no one but its author reads the plan before the code, and the
>    fresh reviewers read the diff; a Mason is launched when the human asks
>    for one, or when several tasks or slices must move at the same time. Ask
>    whether this project follows the new default, or keeps a Mason for every
>    task.
>    Done when: the human has answered.
> 2. **The project keeps a Mason.** Signal: the human answered so. Write
>    "Launch a Mason for every task." in `AGENTS.md`, outside the chisel
>    markers.
>    Done when: the line is there, or the human follows the default.
> 3. **The project's own instructions.** Signal: a rule, a skill or a doc of
>    the project, outside chisel's files and the archive, says that a Mason
>    plans, codes, closes or fixes the comments. Show each to the human, and
>    make it agree with the answer to gap 1.
>    Done when: none contradicts that answer.
>
> ## Out of Scope
>
> - A task a Mason already leads: it ends with that Mason.
> - Work documents already written, and the archive.
>
> ## Reference Paths
>
> - `.agents/workflow.md` — **copy**, by the update.
> - `.agents/methodology.md` — **copy**, by the update.
> - `.agents/reference.md` — **copy**, by the update.
> - `project-management/000-template.spec.md` — **copy**, by the update.
> - `project-management/000-template.work.md` — **copy**, by the update.
> - `AGENTS.md` — the chisel block: **copy**, by the update; the rest:
>   **adapt**.
>
> ## Validation
>
> - The human has answered gap 1's question.
> - The line "Launch a Mason for every task." is in `AGENTS.md` if, and only
>   if, the human keeps a Mason.
> - A search for "Mason" in the project's own instructions, outside chisel's
>   files and the archive, finds nothing that contradicts the answer.
>
> ## Record Result
>
> `chisel record unreleased/mason-on-request --applied`, or
> `--skipped "<reason>"` after the human's word.

### Step 3 — the pages of the repo

`AGENTS.md`, the end of the "Anything worth remembering" bullet, from
"reviewers fresh":

> reviewers fresh; whoever led the task, the Architect or its Mason (named the
> Crewmate in the record), fixes the human review's comments; a fresh session
> only when that one is lost.

`CHARTER.md`:

- "Set by the Owner on 2026-10-29." becomes "Set by the Owner on 2026-10-29;
  the Mason is on request since 2026-12-25."
- "the Architect running the Masons of the tasks" becomes "the Architect running
  Masons on the tasks".
- Objective 2: "The Architect reads the plan and settles what it can." becomes
  "The Architect leads the task and settles what it can."
- The roles table (Reviewers unchanged):

| Role | Who plays it | What it does |
|---|---|---|
| **Architect** | unchanged | Scopes the task, asks the questions, clarifies the spec. Writes the plan, has a Typist code it, runs the `code-review` skill, fixes what it finds and closes. Brings the key questions up to the human. |
| **Typist** | A sub-agent launched once the plan is approved. | Types code from the approved plan, decides nothing, on a cheaper model than the plan's author, who types itself only a retouch of a few lines, or while the plan is not settled. |
| **Reviewers** | unchanged | unchanged |
| **Mason**, on request | A sub-agent launched by the Architect, when the human asks for one or when several tasks or slices must move at the same time. | Leads one task in the Architect's place, from the plan to the close. It stops after the plan, which the Architect reads and corrects. |

- "In a long thread the Architect runs several Masons, one per task or slice."
  is deleted.
- "The fixes after a review belong to the Mason…" becomes "**The fixes after a
  review belong to whoever led the task**, the Architect or its Mason: it holds
  the context."

`README.md`:

- The four role bullets become three plus one, in this order:

> - **The Architect** is the agent you talk to: the project lead. It scopes
>   the task, writes the plan, has it coded and reviewed, closes the task, and
>   brings only the key questions to you.
> - **The Typist** types the approved plan, test first, on a cheaper model. The
>   Architect types itself only a retouch of a few lines, or while the plan is
>   not settled.
> - **The reviewers** (unchanged)
> - **The Mason**, on request, leads a task in the Architect's place, from the
>   plan to the close, and the Architect reads its plan. Ask for one when you
>   want that second reading; the Architect launches several, each in its own
>   worktree, when tasks must move at the same time.

- "the Mason commits but does not push, and merging" becomes "merging"; "the
  Mason ticks the acceptance criteria" becomes "the Architect ticks the
  acceptance criteria".
- "An Architect runs a handful of Masons." becomes "An Architect runs a handful
  of tasks at once."
- "What happens when you give it a task", items 2 to 6, become:

> 2. **It writes the plan**, checks it against the spec and approves it. Only
>    the questions that touch your decisions come back to you.
> 3. **A Typist codes the plan**, test first, on a cheaper model; the
>    Architect then runs the `code-review` skill on the whole diff, with two
>    fresh reviewers.
> 4. **The Architect fixes what they found and closes the task**: criteria
>    ticked, docs updated, an entry in the project journal, a commit, the
>    tracker updated.
> 5. **It opens the pull request.** Merging and publishing wait for your word,
>    unless your project told chisel otherwise.

`PHILOSOPHY.md`:

- "The Architect scopes the task and reads the plan; a Mason plans and closes, a
  Typist types; fresh reviewers read the diff." becomes "The Architect scopes,
  plans and closes the task, a Typist types, fresh reviewers read the diff; a
  Mason leads the task in its place only on request."
- "the program design and the typing belong to the session that implements"
  becomes "the program design is settled in the plan".
- "A Mason plans against the real code, persists the plan in the work document
  and stops; the Architect reads and approves it; a Typist codes it; the Mason
  runs the two-axis review and closes" becomes "It plans against the real code,
  persists the plan in the work document and approves it; a Typist codes it;
  the Architect runs the two-axis review and closes".
- "each with its own Mason and work document" becomes "each with its own work
  document, and its own Mason when several move at once".

## Worklog

- 2026-12-25 — Plan written and approved by the same session. Checked against
  the spec: each criterion has a step, except `gates-green` and the fresh
  reader, which are the review's.
- 2026-12-25 — A Typist on the mid tier typed steps 1 to 3 (three commits).
- 2026-12-25 — Review: two fresh frontier reviewers, and two fresh readers of
  the pages, one of them with "Launch a Mason for every task." in `AGENTS.md`.
  The Architect typed the fixes itself, each a retouch of a few lines. They
  depart from the texts of the design above; the files are what counts.

## Implementation Checkboxes

- [x] Step 1: `workflow.md` and its mirror
- [x] Step 2: the rest of the socle, the mirrors, the intention
- [x] Step 3: the pages of the repo

## Notes & Snippets

## Diff-Review Findings

**Fixed**

- The when-sentence was repeated in `CHARTER.md`, `README.md`, `PHILOSOPHY.md`
  and the intention, against `one-sentence-says-when`. The plan itself had
  asked for the repeats. They now point to "With a Mason" or stay silent.
- 51 words over the limit of `not-longer`. The author had not counted its own
  plan.
- `visual-proof` spoke twice of a close report, which only a Mason writes. The
  plan had missed both: the word "Mason" is not in them.
- `slice-task` and `retro` spoke of one implementing session, though planning
  and typing are two.
- "The Architect never types in the Typist's place" contradicted the exceptions
  of step 5: it now sets them aside.
- `CHARTER.md`, objective 3, left no room for a Mason the human asks for.
- `methodology.md` said "$39" for "over $39", and called a plan a role.
- `AGENTS.md` rested on the decision this task replaces: it cites Addendum 20.
- The intention: figures added, two gaps that depended on each other merged,
  no more bare gap numbers.
- The Mason's report after the comments had lost "the commits".
- The spec's Notes named a private agent.

**Answered**

- Bare step numbers in "With a Mason": the page names its steps so throughout.
- The reason to name the Mason's model is no longer in its brief: the Typist's
  brief, just above, gives it.
- `in-progress` is now written by the Mason, not at its launch: it is the
  status step 3 writes, whoever leads.
- "Read the plan" as the title of step 4: `discipline.md` cites it.
- The `AGENTS.md` block gives the steps to the Architect beside a project line
  that asks for a Mason: it says "by default", and the reader got every step
  right.
- Who pushes, whether a quick fix gets a Mason, a one shot with a Mason, a
  runtime where a Mason cannot launch sub-agents: open on `main` too, left for
  the retro.

**Fresh readers.** Without the line: the Architect does steps 1 to 4, 6 and 7,
a Typist codes, no Mason. With the line: the Mason does the plan, the launch of
the Typist, the review, the close and the comments; the Architect the spec, the
reading of the plan, the pull request and the merge after the human's word. The
line is enough.
