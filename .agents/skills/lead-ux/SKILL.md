---
name: lead-ux
description: Lead a UX research in short rounds before any code, when a task touches what a person sees or does — a new screen, a new flow, a redesign, a small request on a screen. Not for a light change — a colour, a label, a value. Use at step 2 of `.agents/workflow.md` ("Write or sharpen the spec"), or when the user asks what a screen should look like or wants UX directions.
---

# lead-ux — usage before technique

The Architect runs it at step 2 of `.agents/workflow.md` ("Write or sharpen
the spec"), before the spec leaves `draft`. It leaves its deliverables
beside the spec, and those files are the memory: a round restarts from
them, never from the session.

When `.agents/project.md` declares a screenshot command, it replaces the
capture script; when it declares how to show a page to the human, that
replaces giving the path. What the declared command does not capture or
report — a local page, a direction on its own, the keyboard — the skill's
script still does.

The capture script runs with `deno run -A --no-config --no-lock
.agents/skills/lead-ux/scripts/capture.ts …`. When `deno` is not found, run
`~/.deno/bin/deno`; with neither, install Deno (https://deno.com). A screen
behind a sign-in is captured with `--storage-state <file>`, a Playwright
browser state the project provides. The file holds a live session: the
skill points to it where the project keeps it and never copies it under
`ux/`. A declared screenshot command that signs in still comes first.

The look of a direction is Impeccable's to judge (the Claude Code plugin
`impeccable:impeccable`): this skill names its commands and the files they
write, and restates none of its criteria. Impeccable is present when the
session can load the skill `impeccable` and `<impeccable> context` exits 0
from the project's root; `<impeccable>` is `scripts/impeccable` in the
folder of Impeccable's `SKILL.md`. A session that uses it loads the skill
and runs `<impeccable> context` once. When that reports `NO_PRODUCT_MD`,
the round goes on with the project as it is, and the Architect offers
`/impeccable init` to the human once, in the round's message. None of
Impeccable's own design flow runs here — no `init`, `concept-seed`,
`surface-brief`, `live` or `generate`: the directions page and the round
are this skill's.

Without Impeccable — it is not installed, or the screen is one it cannot
read, as a native one — every other step runs. The Architect says once, in
the round's message, that no critique ran and that Impeccable installs from
https://impeccable.style/docs/. The page's known limits carry the line
"Look (hierarchy, density): not checked, no critique ran". No checklist of
this skill takes the critique's place.

## Size first

The Architect names the size in one line to the human, who can overrule it.

- **A light change** — a colour, a label, a spacing, an icon, one value.
  No `lead-ux`: the spec gets its journey in one line.
- **A small request** — one part of an existing screen laid out or used
  differently. This is a **quick round**:
  - one line, "I understand: …", heads the page, and the round goes on
    without a yes;
  - no survey, no researcher, no round 0;
  - the Architect builds two or three proposals itself, on the real screen
    and its data, beside "As it is", one of them preferred;
  - it runs the capture script and reads its report; the eye runs only
    when the report flags something; with Impeccable, the detector runs
    too, and a critique on what it flags;
  - then step 5.

  When the answer shows that the request is bigger, the next round is a
  full one.
- **A new screen, a new flow, a redesign** — the full rounds, steps 1 to 6.

**In one shot** (`.agents/workflow.md`, "The one shot"), the skill runs when
the task needs it and stops for no one. The restatement goes into the
spec's Context without waiting. Round 0 is skipped, and *To keep* is filled
from the audit, marked as the agent's reading. The preferred direction of
the first round counts as chosen and is cited as step 6 says. The page
stays for the human to read afterwards.

## The deliverables

They live in a folder beside the spec: `<Tasks>/<task-id>/ux/`, where
`<Tasks>` is the task workspace of `.agents/project.md` and `<task-id>` is
the spec's file name without `.spec.md`.

```
<Tasks>/<task-id>/ux/
  survey.md                    the survey
  survey-captures/             the screen as it is, at scale 1
  round-0/directions.html      the state of the place, for an existing screen
  round-0/critique/as-it-is.md Impeccable's critique of the screen as it is
  round-<n>/directions.html    the directions page of round n
  round-<n>/directions/        each direction as its own page, unless it is an app route
  round-<n>/captures/<slug>/   each direction on its own, at its own width, scale 1,
                               with its report.md and <slug>.detector.json
  round-<n>/critique/<slug>.md Impeccable's critique of each direction,
                               and <slug>.after-fix.md after a fix
  round-<n>/feedback.md        the verbatim feedback of round n
  round-<n>/eye/               the eye's set; hd/, the page at scale 2
  scripts/                     the generators and the capture runs
  data/                        the real data
  data/private/                the personal records
```

| Deliverable | What it holds |
|---|---|
| **The survey** — `survey.md` | what the real data says, the screen as it is, *Asked for or placed*, *To keep*, what other products do; written before any direction is drawn, completed between rounds |
| **The directions page** — `round-<n>/directions.html` | two to six directions side by side, four at most per part of the screen when Impeccable critiques them, on the same real data, each its screen first, then one line with its name and idea, the rest folded — on a narrow screen, its name, then its phone picture alone; a field under each and one for the whole page, a copy button |
| **The critiques** — `round-<n>/critique/<slug>.md` | Impeccable's critique of each direction, when Impeccable is present; its questions are carried to the page |
| **The verbatim feedback** — `round-<n>/feedback.md` | the human's words as said, the agent's reading beside each, then what the next round changes |

The formats of the survey and the feedback are in
[SURVEY.md](./SURVEY.md).

In git:

- in: the survey, each feedback, each directions page and
  `round-<n>/directions/`, the generators, the anonymised data,
  `survey-captures/` and `round-<n>/captures/`, all captures at scale 1,
  and the critiques;
- out: `data/private/`, a record that names a person or holds a client's
  data, `round-<n>/eye/`, and any capture at scale 2. Each of those two
  folders holds a `.gitignore` of two lines, `*` then `!.gitignore`, so the
  file keeps itself. Steps 2 and 4 write those two files and touch no other
  ignore file.

## Who does what

- **The Architect** runs steps 1, 4, 5 and 6 at its own tier, and the
  critiques, at the tiers step 4 gives.
- **A researcher sub-agent** runs steps 2 and 3, at the Architect's tier,
  from [BRIEF.md](./BRIEF.md). It keeps the research out of the Architect's
  context. When its context grows, the drawing runs in a fresh session that
  reads the files.
- **The eye** is a fresh sub-agent at *mid* (`.agents/reference.md`, "Model
  tiers"), launched from [EYE.md](./EYE.md).
- The Architect sends fixes back to the researcher that built the
  directions, while it lives. When it is gone, a fresh one starts from the
  files and the next-round brief.

## Taste

Taste comes from the project: read what it keeps, such as its design
notes, and every earlier `feedback.md`, before drawing. Whoever draws loads
Impeccable first, as step 3 says.

## The steps

### 1. Restate and frame — Architect

Five lines to the human: "I understand: … It is not: …". With them:

- the **scope**: which screens — these, the flow, the whole section;
- the **kinds of question** the human will answer: a quick choice, a
  visual comparison, free text;
- when it matters, the **usage**: the keyboard, the phone, touch, the
  mouse. Only a screen whose usage says so is built and checked for the
  keyboard.

A quote attributed to the human is checked at its source before it is
written. No research before the yes.

For an existing screen, **round 0** follows the yes. The Architect captures
the screen as it is (`.agents/skills/lead-ux/scripts/capture.ts`, `--scale 1`,
into `ux/survey-captures/`) and fills the template's round-0 form into
`round-0/directions.html`. That page has one column, "As it is":

- the captures;
- its content block by block, as a table;
- the usage problems, ranked blocking, major, minor;
- the question *what must not move*.

With Impeccable, the Architect also runs `/impeccable critique <the
screen's URL or file>` as step 4 says, and keeps the report in
`round-0/critique/as-it-is.md`, beside `round-0/feedback.md`.

The page goes to the human as step 5 says, and the answer goes verbatim
into `round-0/feedback.md`, per [SURVEY.md](./SURVEY.md).

*Done when:*

- the human said yes to a restatement that names the scope, the kinds of
  question and, when it matters, the usage;
- the spec's Context quotes the human's words as said, with a "What it is
  not" line;
- for an existing screen, `round-0/feedback.md` is committed with the *To
  keep* answer;
- no direction exists yet.

### 2. Real data and the survey — researcher

The Architect launches the researcher with the first-round brief of
[BRIEF.md](./BRIEF.md). The researcher:

- gathers the real records the screen will show, from a demo or an
  anonymised copy, never written to production;
- writes `ux/data/private/.gitignore`, `*` then `!.gitignore`, before any
  record goes there;
- finds prior art the way `.agents/skills/research/SKILL.md` says;
- writes `survey.md` from [SURVEY.md](./SURVEY.md), *To keep* carried over
  from round 0.

*Done when:*

- `ux/data/` holds the real records, the personal ones under
  `ux/data/private/`;
- `survey.md` has every section that applies — the data table, the screen
  as it is, *Asked for or placed*, *To keep*, the prior-art table — and is
  committed before any direction file exists.

### 3. Directions — researcher

- Whoever draws loads Impeccable, when present, runs `<impeccable>
  context`, and reads `reference/craft-floor.md` and the mode file
  `context` names, in Impeccable's folder, before any markup.
- Two to six directions, four at most per part of the screen when
  Impeccable critiques them (step 4), that differ on named axes — the
  grouping, how much shows at once, how the supporting content shows, how
  one acts — never in colour alone.
- Each is named in two or three words, never a letter. Under each go its
  idea, what it sacrifices, and "answers: …", the human's request it
  answers and the gesture that follows it, or the mark "proposal" when no
  request names it.
- *Asked for or placed* is re-read for each direction before it removes,
  lightens or moves anything.
- For an existing screen, "As it is" is the first column.
- One direction is **preferred**, with its reason in one line.
- The page says what it shows and what it does not show yet, one line per
  known limit.
- The directions are built by generators in `ux/scripts/`, on the real
  data, and one command rebuilds every page.
- Each direction has a target of its own: a self-contained page,
  `round-<n>/directions/<slug>.html`, or the app route it lives on. Its
  captures, at its own width, come from that target, never from the page.
  `<slug>` is the direction's name in lower case, its words joined by
  hyphens, as the capture script names the page's captures of it.
- When the screen lives in a running app, the directions are built on the
  real route with the UI branch of the `prototype` skill
  (`.agents/skills/prototype/UI.md`).
- The page starts from
  `.agents/skills/lead-ux/templates/directions.html`.
- The directions are keyboard-driven only when step 1's usage says so.

*Done when:*

- one command, written at the top of `ux/scripts/`, rebuilds every
  direction and `round-<n>/directions.html`;
- every direction shows the real data and has its name, its idea, what it
  sacrifices, and its "answers:" line or its "proposal" mark;
- each direction shows its screen first, then one line, its name and its
  idea; the rest folds under it, closed; on a narrow screen, its name
  comes first, then its phone picture alone; the page's known limits are
  one line each;
- exactly one direction is marked preferred, with its reason;
- the page has a field under each direction, one for the whole page, and
  the copy button.

### 4. The eye — Architect

- The free check comes first, and the script runs one run at a time:
  - each direction on its own target, `capture.ts <target>
    round-<n>/captures/<slug>/ --name <slug> --scale 1`, adding
    `--storage-state <file>` behind a sign-in and, with Impeccable,
    `--detect <impeccable>`, whose findings go to `<slug>.detector.json`
    beside the captures;
  - then the page, `capture.ts round-<n>/directions.html round-<n>/eye/
    --for-eye --each "[data-direction]"`, adding `--keyboard` when the
    usage says so, after writing `round-<n>/eye/.gitignore`, `*` then
    `!.gitignore`;
  - read each `report.md`, which is text.
- **How many critiques.** One critique per direction, at most 4
  directions per part of the screen, and one re-critique of the fixed
  ones. A screen in several parts, each drawn on its own, counts its cap
  per part.
- With Impeccable, the Architect then runs `/impeccable critique <target>`
  on each direction, one after the other:
  - its brief carries the human's words of every earlier `feedback.md`,
    verbatim, and nothing else from this skill;
  - its design review runs at the Architect's tier, its detector and
    browser pass at *mid*;
  - it ends with the line `Questions skipped: carried to the round's
    directions page`; its questions stay in its file, and the blocking ones
    join step 5's, so the round keeps one stop;
  - its report goes to `round-<n>/critique/<slug>.md`, Impeccable's method
    line on top.
- In a quick round, only the detector runs; a direction its detector or
  its report flags gets a critique.
- Then one fresh eye at *mid* for every direction at once, briefed from
  [EYE.md](./EYE.md). In a quick round, the eye runs only when the report
  flags something.
- The rule of `.agents/skills/visual-proof/SKILL.md`, "Looking: a fresh
  sub-agent", holds: the agent that builds never opens a capture.
- Fixes go to the researcher. Then only the fixed directions are captured
  again, on their own targets and with `--only` on the page, and a fresh
  eye looks at those alone, once per round. With Impeccable, each fixed
  direction is detected and critiqued again, into
  `round-<n>/critique/<slug>.after-fix.md`; the new capture replaces
  `<slug>.detector.json`, and the two critiques keep what each detector
  pass found.

*Done when:*

- the last reports show no overflow, no console error and, with
  `--keyboard`, no control the Tab key misses — or each one is written on
  the page, in what it does not show yet;
- the last eye marked every checklist item on every capture as clean, a
  defect with its position, or unverified;
- every defect is fixed or written on the page as unverified;
- with Impeccable, every direction has its critique — in a quick round,
  every direction the detector or the report flagged — each fixed one its
  after-fix critique, and the page folds under each direction the
  critique's score, its P0 and P1 lines (Impeccable's blocking and major
  findings) and the link to its file.

### 5. Show, then write the feedback — Architect

- The page shows each direction's captures from
  `round-<n>/captures/<slug>/`. For the human, capture the page at scale 2,
  light and dark, into `round-<n>/eye/hd/` (the capture script, without
  `--for-eye`), out of git with the eye's set.
- Give the human the **absolute path** of `round-<n>/directions.html`, and
  open it when the session can: a browser tool of the host, or the
  system's `open` on the human's own machine.
- Name the preferred direction and its reason.
- Put the blocking questions first, the page's and the critiques', each
  with its link into the page.
- Say what the eye left unverified and, without Impeccable, that no
  critique ran.
- The round stops there ("Where the work stops", `.agents/workflow.md`),
  except in one shot.
- The human's answer — the markdown the page's button copied, or their own
  words — goes into `round-<n>/feedback.md` per
  [SURVEY.md](./SURVEY.md): verbatim, the agent's reading beside each word,
  then what the next round changes.
- Ask the human to correct the reading.

*Done when:* `feedback.md` is committed and holds:

- every word of the answer, unedited, with a reading beside each;
- the list of changes for the next round.

### 6. Next round or done — Architect

- A new round starts from the files — the survey, every `feedback.md`, the
  generators — with the next-round brief of [BRIEF.md](./BRIEF.md).
- It completes the survey first when the feedback taught something about
  the data or the usage.
- It may merge what the human kept from several directions into two or
  three combinations.
- It says in one line, on the page, whatever the human did not understand
  last time.
- After the third round without a chosen direction, the Architect asks the
  human whether to go on, then again at each round after.
- A choice that contradicts a decision already written in the spec is
  asked, not chosen.

*Done when:* either a next round has started at step 3 from the files, or
a direction is chosen — by the human, or, in one shot, the preferred one —
and the spec carries it:

- in Context, the choice and its reasons in the human's words;
- in Architecture, the chosen direction cited by path: the
  `round-<n>/directions.html` path, the direction's name, its captures in
  `round-<n>/captures/<slug>/`. A brief for the code cites its chosen
  direction by path;
- the workflow resumes at step 2's seams.
