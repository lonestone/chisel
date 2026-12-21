# Synthesis — the Architect judges the design

## What changed and why

Five times in a week, the workflow ran to the letter, the code review was
green, and the human found the design wrong. Nobody in the chain was asked to
judge it. The spec template has the Architect name the files to modify, so
it reads code, but to find where to build: the roles table and step 2,
« Write or sharpen the spec », of `.agents/workflow.md` never asked it to
judge the code the task builds on. And a design constraint written in a brief reached the spec as if the
human had decided it.

Five sentences give the Architect that judgement. It is the technical lead: it
reads the code the task builds on, judges it against the repo's model, and
proposes a refactor to the human when the request would build on code that
should change. The spec says what it keeps of the code in place, and why.

« The repo's model » needs an address. A new line in §D of
`.agents/project.md` declares it: the boilerplate the repo started from, the
documents and example code named, or nothing.

## Critical decisions

- **The Architect judges, the human decides.** A refactor goes into the spec
  as a question, with its size, its risk and what the task costs without it.
  It judges before any code is written; the two reviewers read the diff
  after, Standards against the written rules, Spec against the spec, and a
  file that should have changed has no line in a diff. Left aside: more
  rules, which make the models follow rather than think.
- **The code in place is never the model by default.** At Olympe's
  `ecran-base` it was the wrong one.
- **No third reviewer, for now.** A third reviewer, « Simplicity », would ask
  of each diff whether it is the simplest code that follows the repo's model.
  It was not shipped: it was tried, read only, on three Olympe pull requests,
  two whose design the human refused and one the human approved without a
  comment. On the refused ones it found part of what the human had reproached,
  and missed or set aside the rest; on the approved one it still answered
  « no », as on the other two. It costs about one and a half times the
  Standards reviewer, on every pull request. So the `code-review` skill does
  not change. The reviewer's text stays in this task's spec; the findings and
  the costs are in the vault report « 2026-12-17 - Relecteur Simplicity,
  essais à blanc ».
- **Open: which version of the boilerplate is the model.** The line says the
  version the project records. A test on Olympe #186 says the current version
  would serve better: the rule on raw SQL is only there. The wording waits for
  the human.

## Data schema, before → after

No schema change.

## Architecture change

None. No new file in the workflow, no new role, no new step.
