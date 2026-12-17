# Synthesis — the Architect judges the design

## What changed and why

Five times in a week, the workflow ran to the letter, the code review was
green, and the human found the design wrong. Nobody in the chain was asked to
judge it: the Architect wrote the spec without looking at the code it builds
on, and a design constraint written in a brief reached the spec as if the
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
  Left aside: more rules, which make the models follow rather than think.
- **The code in place is never the model by default.** At Olympe's
  `ecran-base` it was the wrong one.
- **No third reviewer.** Tried on three diffs, the Simplicity reviewer
  answered « no » every time, on a pull request the human had approved without
  a comment too. Nothing of it ships; the spec keeps its text and the results.
- **Open: which version of the boilerplate is the model.** The line says the
  version the project records. A test on Olympe #186 says the current version
  would serve better: the rule on raw SQL is only there. The wording waits for
  the human.

## Data schema, before → after

No schema change.

## Architecture change

None. No new file in the workflow, no new role, no new step.
