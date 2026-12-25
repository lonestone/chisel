# Charter

What chisel is, what it is for, and who does the work. Set by the Owner on
2026-10-29; the Mason is on request since 2026-12-25. Where any older
decision, doctrine file or task in this repo disagrees with this page, this
page wins.

## What chisel is

**Chisel processes one task.** It takes a task from its plan to its commit,
and writes or sharpens the spec first when the intent is not yet clear.
Along the way it reads and updates the task where it lives, and it can open
the pull request. Whether the agent may also merge or publish on its own is
the project's choice, declared in `.agents/project.md`. By default, merging
and publishing wait for the human's explicit word on that very action.

**Chisel works with any tracker.** A task can be an issue in Plane, a line
in beads, a file in the repo, or a message in the prompt. The agent needs
one skill or tool that reads and updates the task in that tracker. Once it
has the task, it follows chisel's method to ship it.

**Chisel does not orchestrate.** Watching a tracker to launch agents,
scheduling tasks, deciding on its own which task runs next: that belongs to
the layer above. That layer can be a human, a harness, a long-lived
orchestrator thread, or a script. Inside a conversation, the Architect
running Masons on the tasks it was given is part of processing tasks, not
orchestration.

**The workflow is prose.** One page describes the steps of a task, who does
each, and where it stops for a reading. No workflow engine and no machine
format: the first version ran in production on prose alone.

**Why.** Current frontier models are good enough that heavy guidance costs
more than it returns. The second version of chisel added sub-agents, five
presets, a Foreman role and a thirteen-status ladder. It costs more to run
than the first version, and the extra context engineering did not pay. The
field facts behind this page are in the decisions record,
`project-management/review-360-decisions.md`, Addendum 15.

## Objectives

1. **One task, from intent to commit, with the fewest roles that hold the
   quality.** No step, role or file exists only to make chisel chain work.
2. **Less load on the human.** The Architect leads the task and settles what
   it can. Only the key questions reach the human.
3. **No sub-agent without a reason.** Each one costs tokens and a brief to
   engineer. A sub-agent is launched only for a context that must stay
   clean, for work that runs in parallel, or for a cheaper model. Anthropic
   makes the same case in "When to fold subagents into your main agent
   loop":
   https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop
4. **Fresh eyes where they matter.** The code review runs in sub-agents that
   never saw the session that wrote the code. It is one of the few moments
   where a change of context is essential.

## The roles

| Role | Who plays it | What it does |
|---|---|---|
| **Architect** | The agent the user, or an orchestrator, talks to: the project lead. This is its default role; nobody launches an Architect. | Scopes the task, asks the questions, clarifies the spec. Writes the plan, has a Typist code it, runs the `code-review` skill, fixes what it finds and closes. Brings the key questions up to the human. |
| **Typist** | A sub-agent launched once the plan is approved. | Types code from the approved plan, decides nothing, on a cheaper model than the plan's author, who types itself only a retouch of a few lines, or while the plan is not settled. |
| **Reviewers** | Sub-agents launched by the `code-review` skill. | Read the diff with no context from the coding session. |
| **Mason**, on request | A sub-agent launched by the Architect, when the human asks for one or when several tasks or slices must move at the same time. | Leads one task in the Architect's place, from the plan to the close. It stops after the plan, which the Architect reads and corrects. |

**The Architect's thread** is best kept long: one thread that compacts and
serves as the entry point to a project, holding the context of several
tasks. The article above recommends the same shape for a main agent loop. It
can also be one thread per piece of work.

**The fixes after a review belong to whoever led the task**, the Architect
or its Mason: it holds the context.

**A role is a paragraph of the workflow, not a file.** The Architect writes
each brief from the workflow page. Chisel ships no role contract files and
generates no agent definitions.

**The human's part.** The human owns the intent and the decisions that
shape the task. The Architect approves the plan. A plan that departs from a
decision the human made goes back to the human, with the question stated.
