# The visual proofs leave the repo, and the human gets one page to look at

**Status:** done — spec approved by Pierrick on 12/12/2026
**Review depth:** full

---

> ✅ **Pierrick's decisions (29/11).** The three questions this spec
> opened with, and his answers.
>
> - **Where the images live — a local page, never committed.** One
>   self-contained HTML file (images inside it) in the task's proofs folder,
>   ignored by git; the pull request carries its link, the verdict of each
>   screen in text, and the commands that remake it. Images attached to the
>   GitHub PR were set aside: no API lets an agent attach them, and the
>   workarounds put the images back in the repo's storage or tie Chisel to
>   GitHub. Once the review is over and the worktree removed, the page is
>   gone; it is remade from the base and head commits.
> - **How the page opens — `crit preview`, for now.** Pierrick, in crit:
>   « Chisel aura un petit serveur web dans sa nouvelle version »; then, on
>   promethee's page: « La page d'abord », « Le serveur vient dans la
>   refonte de Chisel (quand on aura notre propre Crit) ». So this task
>   ships the page as a file and opens it with `crit preview`; no server is
>   built here. Chisel's own server, in the redesign, will serve the same
>   file. In the Harness, `crit-review` must pass `preview` through to
>   listen on the tailnet: a follow-up for promethee, outside Chisel (not
>   verified that it does today).
> - **The proofs already committed — removed.** Pierrick, in crit:
>   « remove ». The update intention removes them with `git rm`, in one
>   commit per repo, each move validated by the human as a `migration`
>   does. History is not rewritten. Olympe tracks 175 proof images, about
>   29 MB (counted on the local checkout, which may be behind its `main`);
>   crucible has proof folders on disk but none tracked; ~~music-downloader
>   is not on this machine, not checked~~ (corrected 2026-12-16:
>   music-downloader is on this machine, as a production checkout; it
>   tracks 66 files in proof folders, eleven of them videos).

> ✅ **Spec approved (12/12).** Pierrick, in promethee's pane: « 5 (preuves
> hors repo) : spec approuvée. Le critère suite-green suit la règle des
> tests une fois corrigée. » That rule is in the open pull request #13.

---

> 🧑 **REVIEW CAREFULLY** — human decision surface. Read it all before code.

## Context

Pierrick, on Olympe's questions page, 29/11, about the before → after
captures committed in `project-management/tasks/*.proofs/` (olympe PRs
#159, #164, #166):

> « t'as pris cette liberté-là ? Normalement tu me présentes un... à la
> limite c'est dans la PR quoi mais pour le moment nous généralement c'est
> une page web qui montre le avant après […] tu pourris quand même pas mal
> le repo et en plus je sais absolument pas quoi lire […] c'est pas comme
> ça que t'es censé rendre ton travail, je crois. »

The agent did what Chisel told it. §J · Review of `.agents/project.md`
says « The proofs go in the folder named here, committed with the work »;
step 8 of `workflow.md` says the proofs « are files in the proofs folder
[…], committed with the work » and that the PR's description links each
one; the `visual-proof` skill repeats it. So PR #164 got eight PNGs in the
repo and a table of sixteen links to blobs, one image per click, with no
diff map and no word on what changed. Two pains: the repo fills with
images (175 files, about 29 MB in olympe since 26/11), and the human
does not know what to look at, the very failure `PHILOSOPHY.md` names
(« we never knew what to re-read as humans »).

This was the stopgap of the human-review task: its decision 17 says the
proofs are shown in a page Chisel serves, and its slice 04 kept them as
files « until group B's tool shows them »
(`project-management/tasks/20261119-1644-relecture-humaine.spec.md`,
decisions 16 and 17, and slice 4). This task brings that page forward in
its smallest form: one static file, no new tool. Chisel must keep working
without the Harness (decision 16): nothing here uses `harness captures`,
Olympe or herdr.

## Scope

**Included:**
- The proofs folder is ignored by git, whatever folder §J names.
- A page command, shipped with the `visual-proof` skill, that builds one
  self-contained HTML page from the proofs folder: for each screen and
  width, before | after | diff map side by side, the changed screens
  first, the unchanged ones folded, the new ones marked. No model, no
  agent reading an image.
- The page opened with `crit preview` at the human review, until Chisel's
  own server serves it, its link
  given to the human and written in the PR.
- The PR's description: the page's link, the verdict of each screen in
  text, and the commands that remake the proofs. No image link, no image
  in the diff.
- Rewritten: §J's comment in `socle/agents/project.md.tpl` and in this
  repo's `.agents/project.md`, steps 7 and 8 of `workflow.md`, the
  `visual-proof` skill, the `**Review depth:**` paragraph of the spec
  template if it mentions committed proofs.
- One intention for equipped repos (olympe, crucible, music-downloader,
  mermoz-boilerplate…), below.

**Not Included:**
- Group B's tool (questions page, pre-development report). The page here
  is a file; that tool may serve it later.
- Playwright's own visual-regression references (olympe's
  `apps/web-spa/e2e/references/*.png`): they are test baselines a project
  chose to commit, not Chisel's proofs.
- The task `chisel-visual-proof-any` (typing the `any`s of `captures.ts`,
  renaming it to English). This task touches `captures.ts` by one gesture
  only (see Implementation Decisions); whichever lands second rebases on
  the other.
- Anything in the Harness, including `crit-review`'s support of `preview`.
- Chisel's own web server: it comes with Chisel's redesign, not here.

## Acceptance Criteria

- [x] **proofs-never-tracked** — after the capture command and the page
      command ran into a fresh proofs folder, `git status --porcelain`
      shows nothing under that folder, with no line added to the repo's
      `.gitignore`.
- [x] **page-self-contained** — the page is one `.html` file that shows
      every image with no other file beside it (images embedded); moved
      alone to another folder, it still shows them.
- [x] **page-says-what-to-look-at** — on a folder holding a changed
      screen, an unchanged one and a new one, the page lists the changed
      one first with its before, after and diff map side by side, marks the
      new one, and folds the unchanged one; a test checks it on fixture
      PNGs.
      _2026-12-19: Pierrick removed that test (« inutile », crit 4136);
      the type check of `proofs-page.ts` stays, in `deno task check`._
- [x] **page-without-agent-eyes** — the skill says the agent never opens
      the page or its images; the page command prints its path and a text
      summary only.
- [x] **no-committed-proofs-in-socle** — no file under `socle/` still says
      the proofs are committed or that the PR links each image
      (`grep -rniE "committed with the work|links each one" socle/` finds
      nothing about proofs).
- [x] **review-step-opens-page** — step 8 of `workflow.md` says the
      Architect opens the page with `crit preview`, gives its link to the
      human with the review, and writes it in the PR with the verdicts and
      the remake commands; and says what to do when the page is no longer
      served (reopen it from the folder, or remake it).
- [x] **intention-shipped** — one `migration` intention under
      `socle/intentions/unreleased/`, following `socle/intentions/TEMPLATE.md`.
- [x] **dogfood-page** — the review of this task shows a page built by the
      new command from one of olympe's committed proof folders (copied
      into a scratch folder, nothing written in olympe).
- ~~**suite-green** — `deno task check` and `deno task test` pass.~~
- [x] **suite-green** (2026-12-16) — `deno task check` and the test files
      the change touches pass locally (`deno test -A <file>`); the full
      suite passes once, in the pull request's CI. It runs locally only to
      debug a CI failure.

## Seams

- **Proofs folder → git**: whatever writes into the proofs folder leaves
  it ignored; nothing in the repo's own `.gitignore` is required.
- **Page command**: `node .agents/skills/visual-proof/scripts/<page script> <proofs folder>`
  → writes the page into the folder, prints its path and one text line
  per screen (changed / identical / new / size changed). Input is the
  layout the capture command writes: `before/`, `after/`, `after/*.diff.png`.
- **Human review**: the page's link, from `crit preview`, given to the
  human between the synthesis and the reading guide, and written in the
  PR.

## Architecture

```mermaid
flowchart LR
  C[capture command<br/>before/ then after/ + .diff.png] --> F[(proofs folder<br/>ignored by git)]
  F --> P[page command]
  P --> H[proofs page<br/>one self-contained HTML]
  H --> V[crit preview → link]
  V --> Hu[human, at step 8]
  V --> PR[PR description:<br/>link + verdicts in text + remake commands]
```

The proofs folder keeps its place (§J's default: beside the spec, `.spec.md`
replaced by `.proofs/`); only its fate changes. The agent's own checking is
unchanged: mechanical first, a fresh sub-agent looks when the text does not
settle it.

**When the page is no longer served.** The file stays in the proofs folder
as long as the worktree does; `crit preview` reopens it at any time. Once
the worktree is gone, the PR's remake commands rebuild it: the capture
command on the base commit, then on the head commit with `--avant`, then the
page command.

---

> 🧑 **REVIEW IF RELEVANT** — decisions, testing, slicing.

## Implementation Decisions

- **The page is built by a command, not written by the agent.** A script
  costs no tokens and never looks at an image; an agent writing the HTML
  would be tempted to look. It is a new script beside `captures.ts`,
  written in English and typed from the start, so that the
  `chisel-visual-proof-any` task and this one do not rewrite the same
  lines.
- **How the folder ignores itself**: each command writes a `.gitignore`
  holding `*` into the folder it writes, the pattern Chisel's update
  workspace already uses (`src/workspace.ts`). This is the one gesture in
  `captures.ts` (for `before/` and `after/`); the page command does the
  same for the folder root. A project whose §J names another screenshot
  command gets the root ignored by the page command; the intention tells
  it to check its own command's output folder.
- **The verdicts come from the files.** The page command reads which
  captures have a before, an after and a `.diff.png`; it does not need the
  capture command's JSON report, whose field names the other task may
  rename. The share of pixels changed, when wanted, comes from the capture
  command's text report, which the PR quotes.
- **Videos** (Recording command) go in the same folder and the same page.
  Embedding a video may make the file heavy: the Mason measures one and
  decides between embedding and a sibling file, and writes why.
- **§J keeps its `Proofs folder` line**; its comment says « never
  committed: the commands keep it ignored by git, and the page command
  builds the page the human reads ».

### The intention (`migration`)

- **Goal**: the repo stops committing proofs; the human gets the page.
- **Applies when**: `.agents/project.md`'s §J comment says « committed
  with the work », or `git ls-files` lists files under a proofs folder, or
  the project's own docs or rules say to commit proofs or to link each
  image from the PR.
- **Gaps**: §J's comment in the project's `project.md` (the project owns
  that file); the project's own rules that repeat the old practice; the
  proofs already tracked, removed from the tree with `git rm` in one
  commit, after naming them to the human with their count (Pierrick: « remove »); an open PR that carries proofs, named to
  the human, never edited by the update.
- **Never**: rewrite history, remove tracked proofs without the human's
  word, touch Playwright test baselines.

## Testing Strategy

- Page command on fixture PNGs (a changed pair with its diff map, an
  identical pair, an after with no before): order, folding, marking,
  embedding, and the `.gitignore` written.
- Capture command: the `.gitignore` in its `--out` folder, checked without
  a browser if the existing tests allow it; otherwise by the dogfood run.
- `deno task check`, then `deno test -A <file>` on each test file the
  change touches, `test/integrity.test.ts` among them (it checks the list
  of shipped files, `src/socle-files.ts`). The full suite is CI's.

## Slices & Dependencies

- **Slices:** one pass. Blocked by: none.

## Deliverables

- [x] The page script, its test, the `.gitignore` gesture in `captures.ts`.
- [x] `visual-proof` skill, `workflow.md` steps 7 and 8, §J comment
      (template and this repo), spec template if needed.
- [x] The intention.
- [x] A dogfood page for the review (built; the human opens it).

## References

- `.agents/project.md`, section « J · Review »: the line and comment that
  say proofs are committed.
- `socle/agents/workflow.md`, steps 5, 7 and 8: when captures are taken,
  where they go, how the human reads them.
- `socle/agents/skills/visual-proof/SKILL.md`, « The proofs at the
  review »: the PR links each file.
- `project-management/tasks/20261119-1644-relecture-humaine.spec.md`,
  decisions 16, 17 and 24: Chisel serves its own pages, the proofs live in
  a page, `captures.ts` comes from the Harness.
- `socle/intentions/0.5.0/05-review-proofs.md` and `08-visual-proof.md`:
  the intentions that brought the committed folder.
- olympe PR #164: what Pierrick received (eight PNGs committed, sixteen
  blob links).

## Notes

- 2026-11-29, Architect: the Harness-side follow-up —
  `crit-review` serving `crit preview` on the tailnet — belongs to
  promethee, not to this task.
- 2026-12-16, Mason: where the code says more than this design, from the
  approved plan and the code review. Two more statuses, « differs » (bytes
  differ, no up-to-date map) and « no after ». The verdicts read the bytes,
  the PNG sizes and the files' dates, not only which files exist. The page
  command writes no `.gitignore` in a folder with no capture and no
  recording, and warns when one already there does not hold `*`. The
  intention removes images, maps and videos, names every other tracked file
  to the human, and has a sixth gap, the linter that excludes `captures.ts`
  by name.

## Retrospective

The proposals are in the Mason's close report, for the Architect and the
human to rule on. None is applied.
