# Synthesis — the Architect judges the design

## What changed and why

Five times in a week, the workflow ran to the letter, the code review was
green, and the human found the design wrong. Nobody in the chain was asked to
judge it. The Architect read the code, since the spec template has it name
the files to modify, but to find where to build, never to judge what it
builds on: its role and step 2 asked only that it write the spec from the
task. And a design constraint written in a brief reached the spec as if the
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
  It judges before the code, where a refactor is still a question; the two
  reviewers read the diff after it, Standards against the written rules,
  Spec against the spec, and a file that should have changed has no line in
  a diff. Left aside: more rules, which make the models follow rather than
  think.
- **The code in place is never the model by default.** At Olympe's
  `ecran-base` it was the wrong one.
- **No third reviewer, for now.** A third reviewer, « Simplicity », would ask
  of each diff whether it is the simplest code that follows the repo's model.
  It was tried before anything was shipped, on three Olympe pull requests:
  two whose design the human refused, one the human approved without a
  comment. It found two of the four drifts on the first, the raw SQL but not
  the double store on the second, and it called all three « not the
  simplest », the approved one included. It costs about one and a half times
  the Standards reviewer, on every pull request. So the `code-review` skill
  does not change. The reviewer's text and the results stay in this task's
  spec, for whoever reopens the question.
- **Open: which version of the boilerplate is the model.** The line says the
  version the project records. A test on Olympe #186 says the current version
  would serve better: the rule on raw SQL is only there. The wording waits for
  the human.

## Data schema, before → after

No schema change.

## Architecture change

None. No new file in the workflow, no new role, no new step.
