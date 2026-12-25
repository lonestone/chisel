---
name: visual-proof
description: Prove a change to a screen with captures compared by a command, while a fresh sub-agent does any looking. Use when a task touches a screen (a page, a component, a stylesheet, a template, a displayed string, an image), at its plan, code and close steps, or when you are about to take or look at a screenshot.
---

# Visual proof

A capture read in your own thread stays in its context and is read again at
every later call: one session read 22 captures, about 10 MB, for about ten
dollars. So the proof runs **mechanical first**: a command captures and
compares, and you read its text report. A fresh sub-agent does any looking,
and the human sees the images.

## The project's commands

§J · Review of `.agents/project.md` names them:

- **E2E command**: runs the end-to-end tests.
- **Recording command**: runs them and keeps a video.
- **Screenshot command**: captures pages and compares them before → after.
  It is usually the command this skill ships,
  `node .agents/skills/visual-proof/scripts/captures.ts`.
- **Proofs folder**: where the proof files go. They stay out of git: the
  shipped capture command writes a `.gitignore` into the folder it fills,
  the page command one into the whole proofs folder. Run the page command
  as soon as a recording or another command's capture lands there.

Use only the commands §J names. A line left at _(none …)_ means the task has
no proof of that kind; the review says so when the list below holds one. The app runs as the Browser
check line of §F · Gate commands says.

## Which proofs: the depth line and the floor

1. **Read the depth line.** The spec's `**Review depth:**` line is `full`
   or `strategic`, then each proof the Architect asks for after a `+`:
   `captures`, `recording`, `e2e` (for example `strategic + captures`).
   With no such line, the depth is §J's default and asks for no proof.
2. **Compute the floor from the diff**: the plan at the plan step, the real
   diff at the close. The diff touches a screen when it changes what a user
   sees: a page, a component, a stylesheet, a template, a displayed string,
   an image or a font. Judge it from the diff; path patterns miss cases. A
   screen touched makes the floor `captures`; otherwise the floor is none.
   §J's *Captures floor* line at `off` makes the floor none whatever the
   diff touches; no such line means `on`.
3. **List the proofs**: the line's plus the floor's, so a `captures` floor
   adds them even when the line left them out. Capture only the screens
   the diff touches, each with its path and only the widths it needs
   (`--widths`): every extra image is one more for the human to look at.
   Done when every screen touched has its widths and every proof asked has
   a line.
4. **Empty list: no proof.** Take no capture and report none missing. Open a
   browser only to check a screen touched, once the work is typed. Write it
   in the depth record.

## When: before, during, after

- **Plan step.** The plan carries the list of step 3.
- **Before the first code change.** Capture, from the base, each listed
  screen that already exists:
  `<screenshot command> <base url> <path,path…> --out <proofs folder>/before`.
  A new screen has no before.
- **Once the work is typed.** Check the screen yourself: run the E2E
  command, through the Recording command when the depth asks for a
  recording. With no e2e, check at least the capture command's report. This
  check is for you; it joins the proofs only when the depth line asks for
  `e2e` or `recording`.
- **At the close.** Capture the after, compared with the before:
  `<screenshot command> <base url> <path,path…> --out <proofs folder>/after --before <proofs folder>/before`.
  Then build the proofs page:
  `node .agents/skills/visual-proof/scripts/proofs-page.ts <proofs folder>`.
  Note the values used (screens or addresses, options, base and head
  commits): the pull request gives them.
  Done when every listed screen has its after capture and its verdict, and
  the page command has printed the page's path.

## Mechanical first

The capture command writes the captures to disk and prints a text report.
Its options:

- `--widths` sets the widths, 390 and 1280 by default;
- `--before <folder>` compares each capture, at the pixel, with the one of
  the same name in that folder. A new capture removes the map an earlier
  run left for the same screen;
- `--click <selector>`, repeated, clicks before the capture, to open a
  menu, a tab or an accordion;
- `--dark` captures the dark colour scheme;
- `--full` grows the window until a scrolling container shows everything;
- `--json` prints the same facts as JSON.

With `--before`, each screen gets a verdict:

- `identical`: nothing changed;
- a share of pixels changed, with the zone and a `.diff.png` map;
- `new, no before capture`: a new screen;
- `size changed`: the size changed.

The report also gives an overflow at each width (`OVERFLOWS`), console
errors, requests that leave the site, and content hidden below the fold of
a scrolling container (`BELOW THE FOLD`: run again with `--full`).

Often the text settles it. `identical` where nothing should change is
verified. An overflow at 390 px is a bug: fix it before anyone looks.

The two commands run from the project's root and need:

- Node 24.2 or later. On an older Node they do nothing and print nothing:
  no report or no page path means the Node is too old.
- For the capture command, Playwright in the project's `node_modules`
  (`playwright`, `playwright-core` or `@playwright/test`) and a Chromium it
  installed, or a remote Playwright server named by `CHISEL_PLAYWRIGHT_WS`.

The script is TypeScript for Node, outside the project's own build. A
project whose linter or type checker reaches `.agents/` excludes the two
scripts, `.agents/skills/visual-proof/scripts/captures.ts` and
`.agents/skills/visual-proof/scripts/proofs-page.ts`.

## The proofs page

The page command reads the proofs folder (`before/`, `after/`, the
`.diff.png` maps, `.webm` or `.mp4` recordings) and writes `proofs.html`
there: the images inside it, the recordings linked beside it. It prints the
page's path and one line per screen, with its status:

| Status | The files say |
|---|---|
| changed | The bytes differ; an up-to-date diff map shows where. |
| size changed | The two captures have different sizes. |
| differs | The bytes differ; no up-to-date map shows where. Quote the capture command's verdict beside it: its `identical` means every pixel is under the threshold. |
| new | An after capture, no before. |
| no after | A before capture, no after: the screen was removed or not captured again. |
| identical | The bytes are equal, and only then. |

A map older than its captures is left off the page, and the screen's line
says so: the page tells its age by the file times, so copy a proofs folder
with `cp -a`. Any other file the page does not show is listed as left out.

## Looking: a fresh sub-agent

When the text does not settle it, a fresh sub-agent on the mid tier of
`.agents/reference.md` looks, and you read its report. Hand it:

- the paths of the captures, the `.diff.png` maps and the text report;
- the precise question, and the list of what it must find on each capture;
- the rule that what it cannot see is « not verified », never « absent »;
- the report's form: for each capture, compliant or not, and where each
  defect sits; no general description;
- the order to change nothing.

Never open a capture with your own Read tool, not even one: the paths go
to a fresh sub-agent, since one capture read stays in your context for
every later call. The proofs page holds every image: open it neither with
Read nor in a browser. Its path goes to the human. Launch a new
sub-agent for each round, since one that saw the old version sees what it
expects.

## The proofs at the review

The human looks at one page: the proofs page. The proof files stay out of
git, and the pull request carries text only. It gives, after
the Mason's close report when there is one:

- the page's path;
- the verdict of each screen, in text;
- the e2e results, in text: the page leaves them out;
- the values that remake the proofs: the screens or addresses, the options,
  the base commit and the head commit.

Human review (step 8) of `.agents/workflow.md` says how the page is opened
and how the pull request carries those values. With neither a capture nor
a recording, there is no page. A proof the depth asks for that the project
has no command for is named there as missing.

## The depth record

At the close, write the work document's `**Depth:**` line: the depth
chosen, the floor the diff computed and, above the floor, what the task
added and why. `retro` compares the two.
