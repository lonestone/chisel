# Journal

Project history, newest first. Dated entries, per the methodology this repo
ships.

---

## 64. 2026-12-28 — A written rule holds

A rule allowed raw SQL only where the ORM could not do the job, with a comment.
The reviewer asked for the comment, the fixer wrote it, and nobody tried the
ORM, which could. Now the Standards reviewer writes the version that follows the
rule before it accepts an exception, and closing the finding takes the same
proof. And in the human review, a comment that holds beyond its pull request
adds a rule, corrects one or becomes a lint. The informational intention
`unreleased/written-rules-hold` tells updated repos.

The trial did not separate the two briefs: on a small invented case the old one
refused the false exception too, by reading, where the new one ran both
versions, for 35 to 45 seconds more. The fresh reviewers changed all three
passages: when to run the proof, a trace for an accepted exception, and a duty
that a Typist would never have seen.

---

## 63. 2026-12-25 — The Mason works on request

By default the Architect now leads the task itself: plan, launch of the
Typist, review, close, fixes after the human review. A Mason is launched when
the human asks for one, or when several tasks or slices must move at the same
time. The intention `unreleased/mason-on-request` (a migration) tells updated
repos, and the charter follows.

It is a trial. On a short pull request, three trials each, a task cost $10.97
on average with a Mason and $6.99 without; these trials see quality poorly, and
do not say that the results are equal. What is lost is a second reader of the
plan before the code.

This task was the first led that way here. The fresh reviewers found what a
reader of the plan could have: the plan broke two of the spec's own criteria,
and missed a skill that assumed a Mason without the word.

---

## 62. 2026-12-24 — Six small fixes from the repos that use chisel

Six defects the equipped repos reported, one commit each. Two ask something
of them: the capture command's options are English, with no alias
(`captures-in-english`, a migration), and §J has a `Captures floor` line
that turns off the captures a touched screen brings (`captures-floor-switch`).
The others reach them by the update: `init` and `update` name a `deno.lock`
Deno may have written to run chisel, a skill named like one of chisel's is staged instead of overwritten,
`code-review` compares to the fetched remote branch, the README places
`--min-dep-age 0`, and a usage limit lowers the Mason's tier without merging
the roles.

One thing learnt when the pull request was read: chisel deletes nothing in
other people's repos to tidy up. A first version removed the `deno.lock`, with
eighty lines to decide which one was its own. That was the only part that
could lose someone's work, for a file that breaks nothing. One line in the
report does the job.

---

## 60. 2026-12-17 — The Architect judges the design

Five sentences of the workflow make the Architect the technical lead. It reads
the code a task builds on, judges it against the repo's model, and proposes a
refactor to the human when the request would build on code that should change.
A design constraint the human did not state is the Architect's to judge, not a
decision of the human's. §D of `.agents/project.md` gains the line that
declares the repo's model, and `chisel-setup` asks for it. The intention
`unreleased/architect-judges` tells updated repos. It replaces #12.

A third reviewer, Simplicity, was tried on three Olympe diffs and is not
shipped. It answered « no » three times out of three, a healthy pull request
included, and excused the double store of #186 because the spec had chosen it.
On the same #186, the Standards reviewer found the raw SQL as a hard violation
once it read the current boilerplate, and missed it with Olympe's rules alone.

---

## 59. 2026-12-16 — The proofs leave the repo, on one page

Pierrick, on olympe's pull requests: « tu pourris quand même pas mal le
repo et en plus je sais absolument pas quoi lire ». The agent had done what
Chisel said: commit the captures and link each one. Now:

- the proofs folder ignores itself: each shipped command writes a
  `.gitignore` holding `*` in the folder it writes;
- `proofs-page.ts`, beside `captures.ts`, builds one page from that folder:
  changed screens first with before, after and diff map, the new ones
  marked, the identical ones folded, images inside, recordings beside;
- the human review opens it with `crit preview`; the pull request carries
  the link, the verdicts in text and the commands that remake it;
- the intention `unreleased/proofs-leave-the-repo` (migration) has equipped
  repos remove their tracked proofs, on the human's word.

Two things learnt on real folders. Most of olympe's pairs have no diff map
beside them, so the page needed a word for « they differ, look at both ».
And `captures.ts` keeps the maps of earlier runs: the page tells them by
their date, and deleting them is left to `chisel-visual-proof-any`. The
fresh reviewers caught an intention whose own validation failed on a
correct repo. Numbers 57 and 58 are for pull requests #11 and #13, open at
the time of writing.

---

## 58. 2026-12-04 — The synthesis says where the change could hurt

Recommendation 2 of the week-48 tooling watch, which takes two of the
five axes of Warp's `merge-risk` skill, accepted by Pierrick on 3
December. The synthesis template gains a "Merge risk" section after "What
changed and why". It holds two verdicts, the impact if the change is wrong
and the cost of reverting it. Each is `low`, `medium` or `high` with a
one-sentence reason that tells the reviewer where to look first. Step 8
names it among what the synthesis holds. Step 7 now checks the spec's
acceptance criteria one by one: each ticked box names its proof, and an
unmet one stays open with why. The informational intention
`unreleased/merge-risk` tells updated repos.

The task ran in one shot with the final review kept. The Mason typed it
itself, a retouch of a few lines. `workflow.md` changed as few lines as it
could, since `chisel-lead-ux` and `chisel-workflow` also edit step 7 and
"After the close". The fresh reviewers caught a "the merge risk opens the
synthesis" that contradicted its place, and asked where the "why" of an
unmet criterion goes; both were fixed. The task's synthesis carries its
own merge risk (low / low) and one filled on slice 04, visual proof
(medium / high).

---

## 57. 2026-12-11 — The full suite runs only in CI

The Owner ruled that full suites run in CI, on the pull request, once,
after a night where another project's agents stacked full suites on one
machine. §F's comment in the glue is now the one place that says which
tests run where: the gate commands, with a new **Test one file** line on
the test files of the change; the **Test** line, the full suite, once per
pull request in CI, and locally only to debug a CI failure, one task at a
time. A project with no CI runs it once, locally, before the pull request.
Discipline rule 4, `CONTRIBUTING.md` and `test/TESTS.md` point to §F, and
`suite-green` becomes `gates-green` in the spec template and
`slice-task`. §I gains a **Before merging** line: the pull request is
up to date with its base, checked with `git merge-base --is-ancestor`. This
repo's `ci.yml` runs on pull requests only, the Release PR included. The
`chisel-release` skill runs `test/integrity.test.ts` locally instead of
the suite. The intention `unreleased/full-suite-in-ci`
(migration) carries the change to equipped repos.

The task ran in one shot. The Mason planned it, the Architect ruled on two
questions, and a Sonnet Typist typed it in three commits. The fresh code
reviewer caught the intention's draft telling an agent to edit a
project's CI, which both the spec and `chisel-update` forbid; the Mason
fixed it. The task never ran `deno task test`: the pull request's CI runs
it.

The Owner's review (2026-12-12) sent it back for one round: the first
draft said a session *never* runs the full suite, which left an agent no
way to debug a CI failure; it skipped the suite on the Release PR, the
last check before a release; and it said the rule in five files. The round
lifted the ban, restored the suite on the Release PR, and wrote the rule
once, in §F's comment.

---

## 56. 2026-11-22 — A touched screen has a proof

Slice 04 of the human-review task gives the review its second reading.
Two pieces ship in the socle:

- the capture command, `.agents/skills/visual-proof/scripts/captures.ts`,
  a copy of the Harness's `captures.ts` at a05b1092 with Olympe's
  agreement and her three changes. It is the socle's first Node file;
- the `visual-proof` skill, the method of `verification-visuelle` made
  generic: the text report first, never a capture read in the agent's own
  thread, a fresh sub-agent when an image must be looked at.

§J · Review declares the E2E, Recording and Screenshot commands, each
optional, and a committed proofs folder beside the spec; `chisel-setup`
asks for them. The spec's `**Review depth:**` line can ask for proofs, the
diff adds a floor (a screen touched means captures), the work document's
`**Depth:**` line records both at the close, and `retro` compares them.
The intentions `unreleased/review-proofs` (migration) and
`unreleased/visual-proof` tell updated repos.

The Mason wrote the plan and a Sonnet Typist typed it; the browser test
ran for real against a local `playwright-core`. The fresh reviewers found
private names and topics left in the copied script's comments, which the
Mason removed as a retouch, with a test that now refuses them. This repo
has no front, so the slice's own close was the no-screen dry run: no
capture. The dry run on music-downloader is left open: there is no
checkout here, and `review-videos` is in no history.

---

## 55. 2026-11-22 — A task can run in one shot

Slice 03 of the human-review task gives a task a second lane. On
Pierrick's « En oneshot je n'interviens que pour la review finale. Et
encore. », `workflow.md` has a section called "The one shot". In it:

- the Architect takes the one shot when it writes the spec, if it judges
  the task small or the human asks;
- it writes a `**One shot:**` line in the spec, with the reason and
  whether the final review is kept or skipped, and the pull request opens
  with that line;
- the human's reading of the spec and the ruling on a plan that departs
  from the human's decisions are removed, and the Architect rules on both;
- the code review, the gates, the close, the synthesis and the pull request
  stay.

The stops table gains an "In one shot" column. When the final review is
kept, the Architect says in so many words that approving it is the word for
the merge. Step 2 names `wayfinder` for a spec interview that tangles. The
old "one-shot", work done without a task artifact, is now "quick fix" in
`reference.md`, `discipline.md`, `methodology.md` and `PHILOSOPHY.md`. The
informational intention `unreleased/one-shot` tells updated repos.

The Mason wrote the exact text and a Sonnet Typist typed it, with the gates
green. The Typist replaced discipline rule 3 with the plan's text, which had
missed the case of a spec with no new decision; the fresh reviewers caught
it. They also found the glossary defining a task where the workflow meant a
lane, and the roles paragraph and step 4 missing the one-shot exception. The
Mason fixed ten findings as retouches and answered six. One is left to the
Architect: the spec's Note says the one shot removes nothing at the plan,
and ruling 2a removes a stop there.

---

## 54. 2026-11-22 — The Mason who did the work fixes the review's comments

Slice 02 of the human-review task answers who fixes the human review's
comments. On Pierrick's « toujours le maçon qui a bossé ! Toujours. », step
8 of the workflow now has a paragraph called "Who fixes the comments". It
says:

- the task's Mason is woken in its own session, however long ago it
  closed;
- a fresh Mason starts from the archived documents only when that session
  is lost;
- a comment that changes a spec decision goes into the spec first, written
  by the Architect.

The fix follows the discipline of a review finding. It goes through a
Typist unless it is a retouch, runs the gates and a fresh `code-review` on
its diff, and records each comment in the work document. The status stays
`done`.

The rest of the workflow was brought into line. Step 7's "stop everything"
no longer ends the Mason's session. The Sub-agents section keeps a Mason
for its whole task, which replaces "a resumed task starts fresh". Step 4
writes, on the `**Plan:**` line, the id the Mason's harness resumes it by,
so the Architect can find it after a compaction. This repo's `AGENTS.md`
widens ruling G16 to match. The informational intention
`unreleased/mason-fixes-the-comments` tells updated repos.

The Mason wrote the exact text and a Sonnet Typist typed it, with the gates
green. Two fresh reviewers then found the following, all fixed by the Mason
as retouches:

- a decision cited by its number;
- a bare step number;
- lines patched in place rather than reflowed;
- the lost-session rule written twice;
- "handle", which is not a glossary term.

---

## 53. 2026-11-22 — The workflow gains a human review, opened on a synthesis

The workflow used to end when the pull request opened, and the human then
read the diff with nothing to guide them. Slice 01 of the human-review task
adds step 8, *Human review*, which the Architect runs after the close. It
puts three readings in order:

- the **synthesis**, one article page that the Mason writes at the close on
  the frontier tier, where the human may stop with comments;
- the **proofs**, a place kept for the slice that fills it;
- the **reading guide**, the crit story on the pull request's diff, which
  opens on the synthesis.

A review depth, `full` or `strategic`, sets how far down the human goes.
Its default is in a new glue section, §J · Review, and a spec can change it
with a `**Review depth:**` line. Two rules come from the Harness:

- the diff's base is read from the pull request, never assumed to be `main`;
- an expired wait resumes on the same review, so it is not a blocker.

The synthesis template ships as `.agents/synthesis.md.tpl`, so every
update refreshes it.

Two intentions cover the change. `unreleased/human-review-step` is
informational. `unreleased/review-section` is a migration that adds §J to
existing glues. The setup skill now asks the §J question.

A Sonnet Typist typed the approved plan, and the gates were green. Two
fresh reviewers then found the following, and the Mason fixed each as a
retouch:

- this repo's own `.agents/` lacked the template, so step 7 pointed at
  nothing;
- the spec template pinned `full`, which would override a `strategic`
  project;
- the meaning of the depth was restated in several files;
- the `init` test pinned the template's text.

---

## 52. 2026-11-19 — Sub-agent briefs carry the runtime rules

Sub-agents get only their brief, so the rules of the Harness that runs
chisel's projects never reached them. On the Owner's word at the 19
November hearing, "Sub-agents" of `workflow.md` now lists what every brief
carries: long commands in the background and never behind a `sleep`, a git
command that can erase alone in its call, stop what the sub-agent started,
reuse existing code, say what a setting means and which way it acts. "The
Mason brief" adds that the plan report is written in the work document
before it is sent. Runtime tools are named as examples only. The
informational intention `unreleased/sub-agent-briefs-carry-runtime-rules`
tells updated repos.

---

## 51. 2026-11-03 — The Crewmate becomes the Mason, and the Typist ticks only what really ran

In the Harness that runs chisel's projects, "crewmate" names the per-task
session that plays chisel's Architect, and chisel used the same word for
the sub-agent that Architect launches: one word for two roles made a plan
reading get skipped on chisel-intentions. On the Owner's word, "Architect →
Mason → Typist": the role is renamed everywhere outside history, in the
socle and its copy, the templates, the charter, the README and the
philosophy, and the `chisel-beads` actor becomes `mason`. The migration
intention `unreleased/crewmate-becomes-mason` has an update session rename
the word in a project's own files, each rename in its own instructions and
skills on the human's word. History keeps its words.

A project equipped with chisel saw a Typist tick "run it for real" after a
run on a throw-away test base. "The Typist brief" now says a box is ticked
only for what really ran, on the real target; a dry run or a run on a copy
goes in the worklog and leaves its box open. The informational intention
`unreleased/typist-ticks-what-ran` tells updated repos.

The Mason wrote every edit and both intentions as exact text, a Haiku
Typist typed them, gates green. Two fresh reviewers found the archive
listed twice in the intention's Out of Scope, the manifest missing from its
check, and an undefined "Harness"; all fixed by the Mason as retouches.

## 50. 2026-11-03 — The Crewmate hands the typing to a Typist

Chisel's own task on intentions ran 383 calls, all at the frontier tier,
none of them a Typist's: the workflow said the Crewmate types itself by
default. On the Owner's "ok", the default is inverted. Once the plan is
approved, the Crewmate launches a Typist at the *mid* tier, or *cheap* when
the plan is mechanical, and the cascade of `.agents/reference.md` resolves
the model; it types itself only a retouch of a few lines, or while the plan
is not settled, and says so in the worklog. The reviewers stay frontier.
`workflow.md` carries the rule, `reference.md` the tier per role,
`methodology.md` the reason; the charter, the README and the philosophy
follow, and the informational intention `unreleased/typist-by-default`
tells updated repos.

The task followed its own rule: the Crewmate wrote every edit as exact text
and a Haiku Typist typed them, gates green. Two fresh reviewers found
passages that still had the Crewmate code (the Crewmate brief, the charter,
the README, the philosophy), the tier rule stated three times in
`workflow.md`, and a bare section number in the intention; all fixed, by
the Crewmate, as retouches.

## 49. 2026-11-03 — Chisel releases through a Release PR, after the boilerplate

Chisel no longer releases from a laptop. On every push to `main`,
release-please keeps a Release PR open with the next version and a
generated `CHANGELOG.md`. A maintainer prepares it with the
`chisel-release` skill: promote the intentions last, check each against
the diff, push. A human merges it, and the same CI run tags it, adds the
release's intentions to the GitHub Release and publishes to JSR through
OIDC, with no stored token. `deno task release-check` holds every decision
the workflows make:
- a pull request that changes `socle/` adds an intention, or carries the
  label `no-intention`;
- the Release PR carries the promotion;
- the tag matches `deno.json`, and nothing is left unreleased.

On the Owner's word at the approval, every commit is now conventional,
`type(scope): description`, as in the boilerplate but in Deno:
`scripts/commit-lint.ts` holds the types and scopes, `deno task hooks`
installs the commit-msg hook, and CI lints each pull request's commits and
its title. The history of v2 before the rule is exempt rather than
rewritten, and v2 lands on `main` as one squashed `feat` commit. The GitHub
settings (squash only, the label, Actions that open pull requests, the
protection of `main`) are a script, `scripts/configure-github-repo.sh`, dry
run by default.

Reviewed by `code-review` with two fresh reviewers. They found a WIP rule
too wide, a breaking-change spelling missed, a settings script that needed
`python3`, and a Release PR with nothing to promote that would never run
its checks; all fixed. The spec, which still said "conventional titles,
not conventional commits", was brought in step with the approval. 75 tests
green, `deno task check` clean, nothing merged, tagged or published. Left
to the Owner: the JSR link (I1), before the first Release PR is merged.

## 48. 2026-11-03 — The recipes become release intentions (slice 03, closing "Updates and installs read intentions")

`chisel-upgrade` is gone. Its two hand-written recipes are now intentions
that `update` reads. The 0.1.x recipe became the five intentions of 0.2.0;
0.2.4 ships two informational ones. The first-version recipe became
`baseline`, the one intention outside every release folder. It takes a repo
chisel did not install, or installed in its first version, to the current
layout whole, wherever its method lives. It is never recorded under its own
id: the manifest the close leaves is its record. The update skill now closes
links itself, and it records an intention a repo already applied by hand.

On the Owner's word during the slice, the boilerplate's discipline came
along:
- an intention is written in the change's own pull request, under
  `unreleased/` (`CONTRIBUTING.md`);
- `deno task promote-intentions <version>` moves them at the release, with
  their ids and the shipped list;
- the Crewmate stops what it started, by identifier, before it reports.

Chisel's own record was missing the 0.2.0 ids, which predate it. They were
recorded applied by hand.

Reviewed by `code-review` with two fresh reviewers. Two passages described
the CLI wrongly: a step cited by number, and "the close records the
baseline". The baseline had also lost two checks from the old recipe, and
`TESTS.md` was out of date. All fixed. 51 tests green, `deno task check`
clean, not published. The three slices are closed, so the task is done.
Next is the task "Chisel releases through a Release PR, after the
boilerplate".

## 47. 2026-11-03 — An install arranges what it finds (slice 02 of "Updates and installs read intentions")

A first `chisel init` now looks before it writes. On a repo that already has
a method of its own, it writes nothing in the project, stages
`.chisel-workspace/` and exits 3, naming each thing it found. That covers
OpenSpec, Spec Kit, a task folder holding files, decision records, a
glossary, another tool's agent rules, a hand-written `AGENTS.md` or
`CLAUDE.md`, beads, the first chisel version's layer and a linked path. The
setup skill's new Placement step puts each item to the human, one at a
time: keep it in place and point the glue at it, bring it into chisel's
format, or leave it beside. `init --arranged` then installs. A repo with
nothing to arrange installs as before, and `init` refuses while any session
is staged.

Chisel equipped itself this way. `project-management/` was kept,
`AGENTS.md` kept its own lines minus the three the block now carries, and
`chisel check` is clean. The older dogfood task is cancelled in favour of
this slice. Reviewed by `code-review` with two fresh reviewers, which led to
these fixes:
- the block markers now have one source;
- the test helpers are shared;
- the task-folder recommendation is back to what was approved;
- Placement now names the three files `init --arranged` always writes, so a
  repo's own are never overwritten unasked.

A new `arrange` test group. 44 tests green, `deno task check` clean, not
published. Slice archived; slice 03 remains.

---

## 46. 2026-11-02 — `update` reads intentions (slice 01 of "Updates and installs read intentions")

The Owner's direction: an update reads intentions, changelogs written for
agents, on the model of the Lonestone boilerplate. This first slice ships
the mechanism. A release carries its intentions under `socle/intentions/`,
in `<version>/` folders and an `unreleased/` one. Each has an id and a
classification (`automatic`, `migration`, `breaking-manual`,
`informational`) in its frontmatter, then the sections of the
`chisel-upgrade` intentions. The manifest records each one applied or
skipped. A manifest written before this release counts everything up to
its version as applied.

`update` takes the fast path when nothing needs judgement: it copies as
before, names each managed file someone edited on an `overwritten:` line
(the Architect's ruling), and records what it closed. Otherwise it writes
nothing in the project's files. A pending `migration` or `breaking-manual`,
no manifest, the first version's layer or a linked path stages
`.chisel-workspace/` instead: the pending intentions, the reference tree, a
checklist, and a `.gitignore` of its own. `update` then exits 3 and names
the new `chisel-update` skill. `chisel record` writes one result and ticks
the checklist, and `check` reports what is pending. The one intention
shipped is real: the manifest records intentions, `automatic`.

Eight tests in a new `intentions` group, the copy of the package built in
a test standing in for releases not yet written. The four `update`
refusals of 0.2.4 now stage. Reviewed by `code-review` with two fresh
reviewers: steps cited by number, a plain error for a refusal and a cast
resting on a comment were fixed, and the departures from the literal
criteria were written into the slice's Notes. 37 tests green. Not
published. Slice archived; slices 02 and 03 remain.

---

## 45. 2026-11-02 — 0.2.4: update refuses what it does not recognise

Published on the Owner's word ("ok publie"), so that the refusal's pointer
and the recipe it names are the corrected ones (entry 44). `init` and
`update` refuse, writing nothing, a repo without a manifest or a path they
would write through a symbolic link; `update` creates no second tree; and
`chisel-upgrade` is a recipe of migration intentions that works wherever a
repo keeps its method. `main` moves to `v2` by fast-forward and the package
is published from it. Verified before the publish: 29 tests green,
`deno task check` clean, the dry run succeeding.

---

## 44. 2026-11-02 — `update` refuses what it does not recognise; `chisel-upgrade` as intentions

Apollon ran `chisel update` 0.2.3 on a repo whose method predates the CLI:
doctrine in `doc/agents/`, a workspace in `doc/project-management/`, the
skills of `.agents/skills/` linked into `doc/agents/skills/`, and no
manifest. The update wrote through the links into 15 of the project's own
skills and planted a second `project-management/`. The Owner's ruling: the
CLI does the case it recognises and refuses the rest, and what needs
judgement is a recipe the agent applies.

`update` now refuses a repo with no `.agents/.chisel.json`, and `init` and
`update` refuse, before any write, a path they would write that is a
symbolic link or sits under one, naming each. Both refusals name the
`chisel-upgrade` skill and the command that fetches it, pinned to the
CLI's version. Outside `.agents/`, `update` writes a template or the task
id script only when its last manifest listed it and the project still has
it (the Architect's ruling), so no second workspace grows; a skill of the
project's own, linked or not, never stops it. `chisel-upgrade` becomes a
router and two migration intentions in the boilerplate's format, one for a
repo chisel did not install or installed with the first version, one for a
0.1.x install; neither assumes where the method lives, and the two-trees
case ends with the human choosing the tree to keep.

Five tests, one of them on Apollon's layout built with `Deno.symlink`.
Reviewed by `code-review` with two fresh reviewers: gaps cited by number
and a duplicated manifest path were fixed. On the Architect's ruling,
`init` also refuses a linked `CLAUDE.md`, found at the review; 29 tests
green. Not published. Task archived.

---

## 43. 2026-11-02 — 0.2.3: the README presents chisel as a protocol

A patch release for the README only, framed by the Owner: chisel is a
protocol, a task workflow. The "Why" section gives way to what chisel is
(skills that scope the task, skills that keep the codebase understood,
files on disk any agent can resume from, sub-agents only where they pay,
firm rules for the end of a task) and what it is not (an orchestrator, a
tool for a swarm of Crewmates, tied to a tracker, an engine, benchmarked
yet). `main` moves to `v2` by fast-forward and the package is published
from it.

---

## 42. 2026-11-02 — 0.2.2: the README says why

A patch release for the README only. A "Why" section now comes before the
walk through a task: the four ways coding agents go wrong around the code
(the wrong thing built, the plan lost, a self-review that finds nothing, a
transcript nobody reads) and the answer chisel gives to each, then why it
stays light. `main` moves to `v2` by fast-forward and the package is
published from it, on the Owner's "go".

---

## 41. 2026-11-02 — 0.2.1: the README reads like someone explaining chisel

A patch release so that JSR's page shows the rewritten README: it opens on
what chisel does for you, tells a task as it runs, and keeps the reference
for the end. Nothing else changed since 0.2.0. Published from `v2` on the
Owner's word ("publie").

---

## 40. 2026-11-02 — 0.2.0 published; `v2` becomes `main`

On the Owner's word ("tu commits, tu merges, tu publies"), `v2` is merged
into `main` by fast-forward and `@lonestone/chisel` 0.2.0 is published on
JSR. It is the socle of the charter: the prose workflow, seven statuses,
one tracker section, "I · Merge and publish" in the glue, `JOURNAL.md` as
the journal, and `chisel-upgrade` to move a first-version or 0.1.x repo
onto it. Verified before the publish: 23 tests green, `deno task check`
clean, the dry run succeeding. A 0.1.1 repo moves with
`chisel update`, then the `chisel-upgrade` skill.

---

## 39. 2026-11-01 — The Owner's crit review: merge per project, JOURNAL.md

The Owner reviewed the whole of `v2` since the charter in crit and left
eight comments. Whether the agent may merge or publish on its own is now
the project's choice: the glue gains "I · Merge and publish", asked by
`chisel-setup` and defaulting to the human's explicit word, and the
charter, `discipline.md`, `workflow.md` and the `AGENTS.md` block follow it.
The charter calls the Architect the project lead, played by the thread one
talks to and best kept long, gives the post-review fixes to the Crewmate,
and drops its "What goes away" and field-facts sections, which live here
(entry 36) and in the decisions record (Addendum 15). A task can be the
message in the prompt. The fallback session for a tool without sub-agents
is gone. The journal is renamed `JOURNAL.md`: the installer seeds that
name, treats `LOG.md` and `CHANGELOG.md` as a journal the repo already has,
and `chisel-upgrade` renames either; this repo's own `CHANGELOG.md` becomes
this file. Recorded as Addendum 17, which also keeps open the question of
what the Architect adds on a single task.

---

## 38. 2026-10-29 — The workflow keeps the glossary and the ADRs

The Owner asked whether the decision and glossary logic had survived the
alignment. It had, except for one wire: the retired formulas ran the
interview with `grilling` and `domain-modeling` underneath, so new domain
terms reached the glossary and hard-to-reverse decisions reached an ADR.
The workflow page named `grilling` alone. Its spec step now names
`domain-modeling` with it, and its close names the glossary and the ADRs
among the living docs to promote into. The skill, the glue's glossary and
decisions section and the ADR rule in `methodology.md` had stayed.

---

## 37. 2026-10-29 — The socle follows the charter; what 0.2.0 now contains

The socle on `v2` now says what `CHARTER.md` says. Version 0.2.0, still
unpublished, ships one prose page for the workflow, `.agents/workflow.md`:
the roles (Architect by default, Crewmate, an optional Typist, the
reviewers inside `code-review`), the seven steps of one task from intent to
commit and pull request, where the work stops, the tracker, and the two
briefs. The spec is written straight from a clear task, with an interview
only when the intent is unclear; the Crewmate stops after its plan for the
Architect's reading, then codes, reviews and closes. Seven statuses replace
thirteen: `draft`, `ready`, `in-progress`, `done`, `blocked`, `deferred`,
`cancelled`; plan approval is a line in the work document. The glue's §B
becomes one tracker section (task files, beads, Plane or any tool, named
with the skill or connector that reads it). The doctrine is 532 lines
across `discipline.md`, `workflow.md`, `methodology.md` and `reference.md`,
down from about 2,600 with the formulas and the profiles, which are gone,
with the rendered agent definitions. `chisel-beads` shrinks to the beads
adapter in one page. `upgrade-v2` becomes `chisel-upgrade`.

**How a 0.1.1 repo moves to it.** Run `chisel update`: it removes every
formula, profile and rendered definition that 0.1.1 installed and nobody
edited, with a `removed:` line each, takes the emptied directories with
them, names any edited one on an `orphaned:` line, and reports the glue's
two retired adapter lines on `stale:` lines without touching the glue. Then
run the `chisel-upgrade` skill: it rewrites the glue's §B into the tracker
section, moves the open tasks' statuses by its thirteen-to-seven table
(the archive is never touched), re-declares the beads statuses where beads
is in use, and lists the project's own text that still names a retired
piece.

Reviewed by `code-review` with two fresh reviewers; their findings — two
skills pointing at glue sections that were gone, a citation by step
number, two duplications in the CLI — were fixed, the rest answered in the
task's work document. Task archived.

## 36. 2026-10-29 — Chisel processes one task; it does not orchestrate

After six weeks of the first version in the field, the Owner recentres the
product. Chisel takes one task from its plan to its commit, sharpening the
spec first when the intent is unclear; it reads and updates the task in
whatever tracker holds it, and can open the pull request. Watching a
tracker to launch agents belongs to the layer above. The workflow is prose.
The Architect becomes the default role of the agent a human or an
orchestrator talks to; it runs one or several Crewmates that plan and
code, and reads their plans itself. The Typist becomes optional. The code
review stays in fresh sub-agents, and no other sub-agent is launched
without a reason. The Foreman, the formulas and their presets, the role
profiles, the thirteen-status ladder and beads as a coordination layer go
away. Written in `CHARTER.md`, which now wins over any older decision;
recorded as Addenda 15 and 16 of the decisions record. The 0.2.0 bump of
entry 35 is not to be published as it stands.

## 35. 2026-09-16 — `@lonestone/chisel` 0.2.0 is ready to publish

Version bumped from 0.1.1, the number JSR has served since 2026-09-10 and
will not accept twice. A minor step rather than a patch, because a repo
installed from 0.1.1 that runs `chisel update` sees its method move, not
only its tooling: the spec template carries the thirteen-status ladder and
every formula step names the status it leaves behind (entry 30); the
`chisel-beads` skill stores those statuses natively through
`status.custom` (entry 30); two skills appear, `codebase-audit` for judging
a whole repo (entry 31) and the wayfinder's local map under `maps/`
(entry 32); `chisel-setup` gains Step 7, which reconciles a hand-written
`AGENTS.md` with the installed block (entry 34); the Foreman's profile
records that merging, publishing, and anything leaving the working branch
waits for the human's explicit word (ruling G20), and that `seam` and the
glossary's words are never translated (ruling G21). Verified before the
bump on branch `v2`: 25 tests green, `deno task check` clean,
`deno publish --dry-run` succeeding with no file from
`project-management/` in the published set. The publish itself is the
Owner's act.

## 34. 2026-09-15 — The questionnaire leaves AGENTS.md speaking with one voice

A dry run of `chisel init` on a copy of this repo, made to answer the
Owner's question "do our tasks need cleaning first?", showed the answer was
no — and showed the one thing nothing handled: the installed block appended
under a repo's hand-written `AGENTS.md`, two voices in one file, the
questionnaire never looking at it. `chisel-setup` gains "Step 7 — One voice
in `AGENTS.md`", also runnable on its own: it reads what stands outside the
`chisel:begin` / `chisel:end` markers, sorts it into three piles — covered
(the block or a file it routes to now says it, and the replacement is
quoted before deletion is proposed), the project's own (kept, or its
pointers moved to §C · Reading list of the glue), contradicting (both
sentences quoted, the human decides, the project's line recommended because
text outside the markers takes precedence) — puts each pile to the user in
the questionnaire's manner, writes only what was agreed and only outside
the markers, and says what happened. Step 1 notes whether there is anything
to sort; the closing summary, now Step 8, reports it. This is how the
dogfooding task's "`AGENTS.md` rewritten" criterion will be met here, and
in every consumer repo.

## 33. 2026-09-15 — The task workspace is put in order

The two chores the status model left are done, by decision rather than by
a new rule. The chisel v1 and chisel v2 parent tasks were finished except
for one act written twice — migrating the Owner's real pilots — so that act
becomes one standalone task of the Owner's
(`tasks/20260915-1636-migrate-the-pilots.spec.md`, carrying the v1 slice's
three criteria and the v2 slice's two human criteria), slice 07 of v1 is
closed by the Deno port and the JSR publication (its npm criterion amended
to `deno x`), and both parents close and move to the archive with their
whole folders, as the archive rule already says; the two standalone done
files that slept in `tasks/` move with them. The archive rule needs no new
case: a parent whose only open slices wait on a human act closes once that
act has its own task. The dogfooding task ("Chisel equips itself with the
socle it ships") loses its blocker and is `ready`. The README gains a
"Releasing" paragraph, which the release slice had asked for. `tasks/` now
holds two files: the pilot migration, the Owner's, and the dogfooding task,
the next chantier if the Owner says so.

## 32. 2026-09-15 — The wayfinder gets the local map it promised

Chantier 6 closes small, on the Owner's framing: the wayfinder is a skill of
its own with a folder of its own, unrelated to beads, to the task status
ladder or to the pipeline, and a finished map's conclusions are the human's
to turn into tasks. The skill said "default to the local-markdown tracker"
and nothing of the kind existed; now, with no tracker declared in §B2 of the
glue, a map is `maps/<slug>/` under the tasks root of §A, `MAP.md` carries
the map body the skill already had, and each ticket is one file with its
type, its blockers, its claim, its question and, at close, its resolution.
Every tracker notion the skill uses has its one-line counterpart in that
folder; the tracker case keeps every sentence it had. The word "ticket"
stays, and the glossary's sentence that reserves it for external trackers
now names the exception. Two files touched, nothing installed changes
shape. The plan of the 360 review has no open chantier left.

## 31. 2026-09-15 — The 360 review becomes a skill

Chantier 8 closes on the fast track: `socle/agents/skills/codebase-audit/`
distils the protocol the 360 review of this repo ran on 2026-08-27 into a
skill of chisel's own, user-invoked. Six steps, each on a checkable
criterion: frame the scope, the lenses and the prior records; spawn one
blind finder per lens at the frontier tier; reproduce every claim that
would change a decision, or mark it unverified; triage each finding as new,
a fix that did not take, or already ruled (never re-argued); write one
report in the repo, blocks and findings named by what they say, a code
riding beside the name if kept at all; then the human's decisions block by
block under the `grilling` discipline, written as they land into a decisions
record that ends on an action plan. The skill stops at that plan. Six
default lenses the human trims or extends: joints, contradictions,
over-claims, sediment, behaviour, cold reader. Registered in the installer's
file list and the golden tree (93 lines). Written and pruned against
`writing-great-skills`, with the pass recorded in the work document. One
review fix by the foreman: the "Side lanes" table of the discipline gains
the row that makes a user-invoked skill findable. Lesson kept in the spec: a
new socle file is atomic with its registration, the integrity test mirrors
the two lists both ways.

## 30. 2026-09-15 — One ladder of thirteen statuses, the human's wait named

Chantier 7, the task status model, closes on the fast track after an
Owner interview of eight decisions (Addendum 8 of the decisions record).
The six emoji statuses give way to one linear ladder of thirteen plain
values, nine on the path (`creating`, `waiting-business-approval`,
`waiting-design-approval`, `ready`, `planning`, `waiting-plan-approval`,
`in-progress`, `waiting-diff-approval`, `done`) and four that replace any of
them (`blocked`, `stalled`, `deferred`, `cancelled`). Every wait on a human
is named by what the human must do, so a search for `waiting-` answers
"where am I needed"; the value is written alone, no emoji; the thread owner
alone writes it, and every step of the five presets now ends by naming the
status it leaves the task in. The vocabulary lives once, in the spec
template's "Statuses" section, with the reasoning in
`socle/agents/methodology.md` ("The status of a task"). Under beads the
same values live natively in the database through bd's custom statuses
(probed on 1.2.2 after the Owner doubted the foreman's claim that bd had
only five), with two spelling translations, `ready` as `open` and
`in-progress` as `in_progress`, so `bd ready` stays the Mason's frontier.
All 44 status lines of the workspace and archive are rewritten by hand; the
migration table is published for consumer repos. Two review fixes by the
foreman (the light preset stepped backwards after the human's review; the
migration table lacked the `blocked` case). Noted for later: seventeen
done files still sleep in `tasks/`, and the archive rule has no case for a
partly-done parent.

## 29. 2026-09-10 — A code never travels alone

Ruling G19 (every reference carries its plain name, at every mention),
recorded as Addendum 7 of the decisions record after a foreman report that
lined up chantier numbers and decision letters the Owner could no longer
place. Rule 11 of `socle/agents/discipline.md` (name by meaning, cite by
file and title) now binds reports and messages to a human as well as
documents, and asks for the meaning at every mention rather than the first;
the Foreman profile's "Reporting to the Owner" gains the matching
paragraph. The assistant memory note of 2026-08-28 on report shape,
redundant with that profile section since ruling G17 (the repo is the only
memory), is deleted.

## 28. 2026-09-10 — `@lonestone/chisel` 0.1.0 is on JSR

The Owner published the package. The foreman's smoke test from an empty
repo outside this one — `deno x jsr:@lonestone/chisel init`, then `check` —
gives the golden tree to the line and `clean — no divergence`. Two facts
learned only by running the real thing: `deno x` grants every permission
without a prompt, where `deno run jsr:` asks for read and write in the
target and net access to `jsr.io` (finding S2 of chantier 4, closed:
`--help` and the README now say exactly that); and Deno's minimum
dependency age policy refuses a version for 24 hours after its
publication unless `--min-dep-age 0` is passed, which the README now
states. Version bumped to 0.1.1 so the corrected `--help` ships with the
next publish.

## 27. 2026-09-10 — The CLI and its suite move to Deno

Chantier 4 closes on the Owner's fast track, extended to it the same day.
`bin/chisel.sh` (854 lines of portable bash plus python for the manifest)
becomes a Deno/TypeScript package: `deno.json` names `@lonestone/chisel`,
`src/` carries the three commands, a structured parser of the glue (sections
by letter, items by label — no template sentence matched character by
character), Web Crypto hashing and a committed list of the socle files the
package ships. Same commands, same report lines, same exit codes, same
installed tree (golden tree unchanged at 91 lines); usage errors now exit 2
naming the offender, and `--help` says what the CLI needs. The four bugs
of the 360 review are fixed inside the port with their tests: an import
appended to a `CLAUDE.md` without a trailing newline gets its own line; a
`.claude/skills` link pointing elsewhere is a missing adapter; a file that
left the managed set is removed when its content still matches what was
installed (`removed:`) and named when it does not (`orphaned:`), its emptied
directory going with it, and the foreign-skill warning stops calling a
retired skill a stranger's; a retired `§B3 · Autonomous runs` residue in a
glue is reported on a `stale:` line and never edited. The suite is
`test/*.test.ts` on `Deno.test`, running the CLI as a real process: every
one of the 94 bash assertions carried, renamed or dropped with a dated
reason in the parity table; a committed render oracle (a tricky profile and
its two expected renders), the profile loop driven by the installed tree,
the codex render parsed back as TOML, a `journal` group, the user's own
definition surviving `update`; a failing test keeps its repo and prints the
path; no conditional skip, no line cap. 25 tests, 0 failed. README and the
two skills name `deno x jsr:@lonestone/chisel init` and Deno 2.6 or later;
publication to JSR is the Owner's next act. The foreman's review found one
blocking defect (the foreign-skill lie on a retired skill), fixed by a
fresh Mason. Task record archived at
`project-management/archive/20260910-1535-deno-port.spec.md`.

## 26. 2026-09-10 — The normative reference, the writing rules, and the section sweep

Chantier 5 closes on the Owner's fast track (one agent writes, the Foreman
reviews). The glossary, the zone-ownership doctrine and the model tiers with
their cascade leave `methodology.md` for one short reference,
`.agents/reference.md`, installed with the socle and pointed at from the
templates, the skills, the glue and the AGENTS block; methodology keeps a
pointer paragraph in each place and is the essay of the why again. "Seam" is
defined once; `tdd` and `codebase-design` keep a reminder line, the latter
saying how Feathers' design seam relates to chisel's test seam. The writing
rules the 360 review settled land in three places: rule 11 of the discipline
(name things by their meaning, cite by file and section title, never a line
number, say what the reader finds there), a form note at the top of both
task templates, and a Checker duty (an unreadable spec zone is a blocking
finding). Every shipped document names file and title on the first mention
of each section of the glue. Golden tree 90 → 91, suite unchanged at
9 scenarios, 94 assertions, 0 failed. Task record archived at
`project-management/archive/20260910-1447-normative-reference-and-writing-rules.spec.md`.

## 25. 2026-09-09 — Joints and minors: the socle stops contradicting the 360 rulings, and the shipped set shrinks

Chantier 3 closes, three slices in two days. The doctrine, the glue template,
the profiles, the formulas, the four task templates, the front door and six
skills are aligned with the rulings the 360 review had already settled (A1,
A3, A4, B1, E1, E2, F1): the tracker pointers name sections that exist
(`§A · Task workspace`, `§B · Coordination`, `§B2 · Link to an external
tracker` of `.agents/project.md`); the SDD-bench pointer and the update
redirect rule are gone (the discipline has 11 rules); the model claim is
scoped to the socle's own text; the tiers are prose; the zone tables name the
zone's owner; `chisel init` asks nothing and `chisel-setup` is the
questionnaire; the factory is a possible destination, not a product cell; the
presets are five and counted nowhere; the role-reuse rule (judging roles
fresh, the Mason reused within a live thread) is stated where the Foreman
reads it; a consumed prototype branch is deleted at close, written once.

Three removals: `grill-with-docs` and `triage` leave the socle (`triage` stays
an intention, to return when an external tracker is wired), and
`sync-upstream` leaves the shipped set for `socle/scripts/`, beside the script
it drives. Golden tree 98 → 90 lines, upstream lock 16 → 14 entries, suite
unchanged at 9 scenarios, 94 assertions, 0 failed.

First chantier run end to end on the two-document model: every work document
was created by its Mason at `plan`, every reviewer was a fresh session, and
every correction was struck and dated in place. Task record archived at
`project-management/archive/20260908-1149-joints-and-minors.spec.md` with its
slice folder.

## 24. 2026-09-02 — The split ships: one task file becomes a spec and a work document

Chantier 2 closes, five slices in one day. A task is now two files: the
`.spec.md` the human approves and the reviewer judges against, and the
`.work.md` the Mason creates at `plan` and owns entirely. The doctrine, the
five formulas and the four satellite skills all teach the same boundary;
"the spec file" no longer appears anywhere in the socle; the unfinished task
files carry the new names and the done history keeps the old ones.

Four Owner rulings landed mid-task and are recorded in the decisions file:
G15 (a blocker's trace lives in the task's documents, signed role plus date
and time, whoever rules records the ruling in place — no journal line, no
escalation bead), G16 (reviewers spawn fresh, the Mason is reused from plan
to typing within a live thread), G17 (nothing project-relevant goes into an
assistant's private memory — the repo is the only memory), and G18 (direct
statement over mannered prose, an input for chantier 5's writing rules).

The task's own slice records could not follow the convention they shipped —
they predate it — and are archived as-is by Owner ruling, with the slice-05
Inspector's three escalations recorded in the rename slice's close entry.

## 23. 2026-08-28 — Roles remodel closed: the doctrine catches up, and a switch dies

The two documents that still described the pre-remodel system are made to
agree with what slices 01 and 02 shipped, and the task gains a fourth slice
because the Owner killed something while the third was being written.

`discipline.md` loses the fixed escalation ladder and the word the Owner never
recognized: a sub-agent reports to its spawner, above the owner of the thread
sits the human and nothing else. It gains the rule that makes the mandatory
Mason contract reachable by a session a human opens by hand — a session opened
to execute a step takes that step's role and reads its profile before acting —
and its `update`-redirect rule stops naming presets. `methodology.md`, the why
of the whole socle, stops contradicting the roles in eight places: the
escalation section retitled and rewritten as the single definition point of
the blocked-task report, the cost-gradient corollary with no optional Mason
and no offered choice left in it, five presets where the table claimed three,
zone ownership stated as one rule, the model-tiers and dex-phases tables
following the authorship change of the program design, and the interview
returned to the Foreman where the corollary had quietly kept giving it to the
Architect. The AGENTS block gains the Foreman and both light presets, and says
truthfully who relaunches. The Inspector profile stops claiming a step that
was renamed three commits earlier — the last stale step name in the socle. The
task's final greps close on an empty result for every word the remodel killed.

**The permission switch is deleted, and nothing replaces it.** Asked whether
§B3 · Autonomous runs should also name `chisel-auto-light`, the Owner refused
the premise: "mais l'interrupteur, c'est débile quoi, je ne veux pas
d'interrupteur." Two reproaches, both recorded as ruling G10 — the permission
sat in the wrong file, since allowing an unattended run is the choice of the
person launching it and not a versioned team setting ("c'est un choix de
l'utilisateur ça"), and it answered the wrong question, the useful one being
"c'est quoi ton flow préféré ?" in `.agents/user.md`. That idea is deferred
until he has used the thing: "il faut que je voie c'est quoi le plus
pratique." So the switch leaves the glue template, the three autonomous
presets keep only the half of the doctrine that survives — the human chooses
the preset at invocation, never an agent — the setup skill stops asking the
question, the migration skill stops posing it, and the discipline's
section-reference rule finds a worked example that still exists. The README
stopped teaching it too, on the Owner's arbitration: an Inspector found the
repo's front door still documenting the deleted feature while the criterion
that was supposed to catch it grepped only `socle/`.

Two things ruled along the way that outlive the task. The program design does
not belong in the task file at all — "le program design doit être persisté
dans ***-work, un document qui appartient au maçon ; le Mason ne doit pas
éditer la tâche d'origine" — which dissolves rather than patches a real
contradiction an Inspector found between the Mason's contract and what the
formulas order it to do, and confirms two templates for the spec/work split.
And the sweeping pass on bare section references grew: `discipline.md` itself
cites sections by naked letter, so the file that carries the rule breaks it.

Four slices, closed. Every gate held by the human; two plan reviews and two
diff reviews run by sub-agents that had not written what they read; twelve and
nineteen named criteria satisfied and verified independently; the installer
suite green in every one of the fifteen runs, and never touched.

## 22. 2026-08-27 — Roles remodel, slice 02: five presets on two axes

The formulas are rewritten on Foreman orchestration, and the pipeline stops
misleading its reader. The three reviews are named after their object —
`spec-review`, `plan-review` (was `design-check`) and `diff-review` (was a
bare `review`) — after the Owner read the old names twice and expected the
wrong thing both times: "Design check je m'attendais à un check du system
design, alors qu'ici c'est un check du programming design". The rename
uncovered a real duplication, an Architect plan at `plan` followed by a Mason
program design at `design-check`, and it dies here: **the `plan` step belongs
to the session that implements**, which authors its own program design. The
Owner's reason is the durable one and travels with it — a task can sit at
"spec done" for a long time, and pseudo-code written early ages badly once
other tasks have changed the code, while the system design ages well because
the architecture moves less. The delegation boundary rises with it: what the
Mason never decides is no longer "the plan" but the **system design**, which
took a whole-profile audit of nine carriers in `mason.md`, four more in
`architect.md`, and three sentences of `methodology.md` to say consistently.
The CREATE / WORK separator drops one step, since reviewing the spec is
upstream of production. Two presets join at the ends of the range:
`chisel-light`, which keeps the human gates and drops the validation
sub-agents, and `chisel-auto-light`, which drops both — built against the
Foreman's recommendation because the Owner wants the pipeline's floor
measurable ("je serais curieux de l'avoir quand même pour faire du
benchmark"), and its header says so instead of posing as one more notch. The
five are read as two axes rather than one scale. The Foreman gains the
`interview` step (a spawned role cannot interview the human), the `verify` and
the `close`, and the reporting shape the Owner dictated after the first ones
proved unreadable in use: it works silently, one report per turn, and every
report stands on its own. Two proposals were closed rather than left open: the
formulas stay in TOML (JSON has no comments, and they carry between twenty and
forty lines of them), and the formula is not split into a spec half and a work
half. Found while working and fixed: the suite's formula parse check depends
on `tomllib` and silently SKIPs on a python below 3.11 — every green run this
week had proved less than it claimed — and the check itself passed vacuously
on an empty directory. Suite: 9 scenarios, 94 assertions, 592/600 lines, the
parse check actually running. Slice 03 remains: `discipline.md`,
`methodology.md`, the AGENTS block, and the task's final full-socle greps.

## 21. 2026-08-27 — Roles remodel, slice 01: the Foreman becomes a role

First slice of the doctrinal chantier that applies the 360 review's rulings.
The Foreman stops being "not an agent": `socle/agents/profiles/foreman.md` is
written — owner of one thread of work, frontier tier, carrying the business
context, spawning the other roles and ruling on their reports — and the doc
page `socle/agents/foreman.md` is deleted with both of its inbound pointers
rewired. The fixed escalation ladder and the word "digest" leave the five
profiles: a role now reports to its spawner, and above the Foreman sits the
human, full stop. The hard allotment boundary dies with them, replaced by the
indicative files-to-modify / files-to-avoid map the system design declares —
and the Inspector gains the matching duty: judge deviations a posteriori,
never forbid them. Every profile now carries its own spawn framing, so
spawning a role is the profile body pasted verbatim plus a brief composed
from its `Inputs` section, and the delegator invents no doctrine; the
profiles README states that as the rule rather than a fallback. The
Architect is unloaded of coordination — its delegation paragraph and its
whole "Rule on a report" passage move to the Foreman — and "The Ledger", the
agent-invented label the Owner did not recognize, dies with the sentence
carrying it. Two Owner rulings landed mid-flight: the CLI's three references
to the deleted page are removed although `bin/chisel` sat on this task's
files-to-avoid map (the first lived proof that the map is indicative, not a
limit — escalated at design-check, ruled, then judged clean at review), and
the Foreman's reporting shape is fixed in its own profile: it works
silently, one report per turn, and every report stands on its own instead of
pointing back at an earlier message. Suite: 9 scenarios, 93 assertions,
588/600 lines — the five new assertions are the render loop covering the
Foreman profile. Slices 02 (formulas rewritten on Foreman orchestration,
plus `chisel-light`) and 03 (doctrine alignment) remain; `methodology.md`
and `discipline.md` still name the dying ladder outside the roster row, an
interim inconsistency the task's own decisions accept.

## 20. 2026-08-27 — v2 slice 07: docs catch up, duplication dies

The last built slice of v2. `chisel-controlled` renamed `chisel-default`
everywhere (formulas, tests, texts — atomic). `methodology.md` rewritten as
the single doctrinal source: roster vocabulary, "a default + options"
framing, the Owner's digest defined once, the two designs separated (system
design settles at creation and makes a slice ready; program design waits for
the plan step — Owner correction, applied mid-close). PHILOSOPHY §4 and
README rewritten in the mode vocabulary; the W-labels are gone from every
shipped text (verified by grep, empty). `chisel-supervised` wired into the
routing texts; glue subsections now cited as file + section title, never a
bare number. The two v1 waiver lines lost their DEBT half. Suite untouched:
9 scenarios, 88 assertions, 588/600 lines.

## 19. 2026-08-26 — v2 slice 05: the chisel-beads convention, in prose

New skill `chisel-beads`: `SKILL.md` (the normative convention — what the
bead owns versus what the task file owns, the one `bd create` shape,
`--actor` = the roster's role, the session routine, the two guards, the
served mode) and `CHANGING-CASE.md` (entering the database case, converting
existing open task files, leaving). No shell shipped: the four scripts of an
earlier draft are rejected as executable and reused as numbered, agent-run
prose — the socle only ships shell the suite exercises, and `bd` is an
external tool the suite has no way to require. `chisel-setup`'s Step 6 now
actually creates the database (clean-tree precondition, the entering
sequence, §B1 write, read-back confirmation) instead of only recording the
choice; `project.md.tpl` §B1 names the convention page. Verified in vivo
against real `bd 1.2.2` on a scratch fixture outside this repo: dirty-tree
refusal, the full neutralization sequence (including the one
`AGENTS.md` block neither `bd setup … --remove` command touches on its own),
the formulas symlink resolving through `bd formula list`, a bead created
under the convention, and the markdown→beads upgrade on open + archived
tasks (edges wired, archive checksum-identical, statuses handed over).

---

## 18. 2026-08-26 — v2 slice 11: Owner review fixes — Checker, no invented numbers

Five corrections from the Owner's review of slice 10. `to-lessons` renamed
`retro` (the upstream name), lock entry and golden-tree following. Every
invented numeric limit stripped from the socle — worklog/journal length,
program-design size, the "half the slice's spend" rule — replaced by a
pointer to the task template or deleted outright. `spec-review` and
`design-check` bodies dedup down to sequencing plus a profile pointer, byte-
identical across the 3 presets. New profile `socle/agents/profiles/checker.md`:
the spec reviewer becomes a role, frontier tier, never the author of the spec
under review, reads the codebase and the repo's rules, proposes alternative
designs via `codebase-design`. `spec-review` now opens on the Checker instead
of a second Architect.

## 17. 2026-08-26 — v2 slice 10: the review loops live in the workflows

`spec-review` and `design-check` land in all three formulas (9 steps;
`chisel-controlled` gates now `plan/design-check/close`). `architect.md`
gains Reviewer duties, `mason.md` a Speed contract. `discipline.md` rule 8
bans harness memory; `to-lessons` (forked from `mattpocock/skills` `retro`)
runs at every `close`.

## 16. 2026-08-26 — v2 slice 09: the test suite rebuilt, behavior only

Slice 09 delivered: `test/run.sh` (1580 lines, 15 groups, 352 assertions)
split into `test/lib.sh` + `test/installer.sh` + `test/run.sh` (~60-line
runner, selective `bash test/run.sh <group>`, 600-line cap enforced by the
runner itself). Groups 10 (setup wording) and 13 (neutrality scans) deleted
outright; every grep-on-prose left in 7-9 cut. Down to 9 groups, 86
assertions, 578 lines — green.

## 15. 2026-08-26 — v2 slice 06: the way off v1, and the journal called LOG.md

Summary of the session:

1. Slice 06 of task `20260826-1512-chisel-v2` delivered, except its two pilot
   criteria (below). It fills the door slice 08 opened: `chisel update` refuses
   a v1 layout and names `upgrade-v2` — that skill now exists.
2. **`socle/agents/skills/upgrade-v2/SKILL.md`.** The v1→v2 migration as a
   skill, not as machinery in the installer (fb-3kk.10): preconditions (clean
   tree, the v1 layer really present, the human present), inventory stated as
   facts, then retire the retired layer, rename the journal with `git mv`,
   run `init` to pose the v2 files, complete the glue's new sections with the
   `chisel-setup` screens, verify, and hand the human one diff to validate.
   The order is load-bearing: retire before installing (or the repo briefly
   holds the two normative discourses the guard exists to forbid), rename
   before installing (or the skeleton lays a second journal beside the first).
   Task files and the archive are never touched — that is the first thing the
   skill says and the last thing it verifies.
3. **`LOG.md` is the journal's name for new projects.** The skeleton in
   `bin/chisel.sh` and §A of the glue template both say `LOG.md`; a repo's
   `CHANGELOG.md` usually belongs to its releases, and this is a different
   document. Repos already equipped are untouched: §A is the single
   indirection every step and skill resolves the journal through, so a repo
   whose glue says `CHANGELOG.md` keeps writing there. And the skeleton now
   REFUSES to create a second journal when a `CHANGELOG.md` is already sitting
   in the workspace — it says so and names `upgrade-v2`, the same stance
   `update` takes on a v1 layout; when that happens on a repo `init` is also
   giving its first glue, §A is written pointing at the journal that actually
   exists, never at the one the installer declined to create.
4. **The journal stays handwritten.** One dated entry per task, added by the
   agent at the end of the work — never generated from a coordination
   database's audit trail, from the git history, or from anything else
   (fb-3kk.13). The rule is written in §A of the glue, where the journal's path
   is declared, and the suite holds it as an invariant: every socle text that
   mentions an audit trail must also rule the generation out. ADR records are
   untouched by any of this.
5. **Two new test scenarios, 15 in all.** Group 14 replays the skill's
   mechanical steps on the `brownfield-v1` fixture — which grew the task
   workspace a real v1 repo has — and reads the result off the tree: the
   retired layer gone, the journal moved with its entries byte-identical, the
   v2 layer posed, the project's own glue not clobbered, every task file and
   archived file byte-intact, `check` clean, and the refused `update` accepted
   again. Group 15 holds the journal's default and the no-generation rule.
   Each step the replay performs is also asserted to be PRESCRIBED by the
   skill, so prose and mechanics cannot drift apart in silence. Group 12 also
   gained a forcing function it had lost: since the migration skill must name
   the layer it retires, the two v1 waiver lines can no longer expire, so the
   group now asserts WHICH files may cite that layer — `methodology.md` is on
   the list until slice 07 rewrites it, and the day it does, the suite asks for
   the line to go.
6. **The review round changed things.** The standards axis found that a repo
   following the skill's own advice — keeping a locally-added rule in the
   retired directory — would be refused by `update` forever and turned away by
   this skill's Step 0: a closed loop. Closed on the skill's side (the directory
   must not survive; a kept rule moves out), not by weakening slice 08's guard.
   It also found `init` writing a §A that pointed at a journal it had just
   declined to create, and a cleanup instruction that would have deleted a
   managed file and made `check` fail. Both fixed, both now asserted.
7. **Not delivered, and not claimed**: the pilot migration and the parity
   re-verification (the slice's AC3 and AC4, and the parent's third criterion).
   They need real repos and a human reading a real diff — evea-ai by the Owner,
   music-downloader by its own agent. The handoff is written in the slice's
   Notes; the two boxes stay unticked.

Handed to slice 07 with it: `methodology.md` still names the retired layer and
the old journal, the glue field is still labelled `Changelog` (its VALUE is
`LOG.md` — renaming the field would orphan three normative files that resolve
it by prose), and the referential-integrity waiver's two v1 lines are now
permanent, since the migration skill has to name what it retires.

---

## 14. 2026-08-26 — v2 slice 08: post-audit hardening — the installer refuses, the suite is readable

Summary of the session:

1. Slice 08 of task `20260826-1512-chisel-v2` completed, from the adversarial
   audit of `b05574d` (`../factory-bench/research/audit-fable-v2.md`) and the
   Owner's round of decisions on it. Four bundles: the two installer bugs the
   audit proved live, the legibility of the test suite, the third workflow
   preset, and the proposal door in the role profiles.
2. **`chisel update` refuses a v1 layout.** A repo still holding
   `.agents/rules/` or `.agents/workflows.md` is refused, by name, with the
   `upgrade-v2` skill named as the way through — before anything is written, so
   a refused update leaves the repo byte-identical. Updating it silently used to
   leave two normative discourses side by side, with `check` reporting neither.
3. **chisel manages what chisel copied.** The manifest's `.agents/` entries now
   come from the socle source instead of a `find` over the target: a file
   another tool plants in `.agents/skills/` (initialising the status database
   does exactly that) is no longer adopted, no longer re-rendered, no longer
   reported as `DIVERGED` the day its owner edits it — and a warning says so out
   loud. Same discipline `.claude/agents/` already had through its marker.
4. **The suite reads by group.** Every group prints a `PROTECTS:` line at run
   time; the tail counts `13 scenarios, 290 assertions` (292 where python3 has
   `tomllib`); `test/TESTS.md` is the one-page review surface — group, what it
   protects, what a failure means.
   ~56 tautological assertions pruned, three scattered neutrality scans merged
   into one group with one alphabet, and the model/label scans widened to the
   whole socle for the first time.
5. **Referential integrity, mutation-tested.** A new group walks every internal
   pointer of the installed socle and fails on any target that does not exist —
   the class of bug that shipped in v2's first commits. It plants a broken
   pointer to prove it catches one.
6. **`chisel-supervised`** ships as the third preset: auto's step bodies byte
   for byte, exactly one human gate — the spec approval, sitting on the `plan`
   step — and a header stating the degraded run (stop, `awaiting approval`, a
   fresh session resumes).
7. **The proposal door** is written into `mason.md` and `architect.md`, and the
   setup's B1 option 3 is shown as deferred rather than offered.

What is worth remembering:

- **A test that counts greps is not a safety net.** The audited suite was green,
  dense and blind to both bugs in the commit it tested; "223 passed" largely
  counted files that had just been copied. The number the tail prints first is
  now SCENARIOS, and the review surface is a page of English, not 900 lines of
  shell. What the Owner cannot read does not protect him.
- **The guard belongs before the write.** Refusing a v1 layout after copying
  half the socle in would produce exactly the state the guard exists to
  prevent. The test asserts the absence of every file the refused command would
  have written.
- **Ownership by construction beats ownership by scan.** Deriving the manifest
  from the source of truth (what the installer copies) rather than from the
  target's contents removes a whole class of "chisel adopted my file" bugs, and
  makes a retired socle file stop being tracked instead of being tracked
  forever.
- **The gate is asserted by PLACE, not by count.** Three gates in the wrong
  steps would have passed the old count-based test. The suite now pairs every
  gate with the step id it hangs under: `plan type close` / `plan` / nothing.
  It is also the reading trap the chantier documented — the gate sits on the
  step that WAITS.
- **A waiver that cannot outlive its debt.** Two pointers still dangle in
  `methodology.md`, a file this slice does not own (slice 07 does). They are
  waived in one printed `KNOWN GAP` table, asserted in both directions: a new
  dangling pointer fails, and a waived one that starts resolving fails too,
  asking for its line to be deleted. Green never means "hole hidden".
- **The door is the point, and reporting is not waiting.** Without an explicit
  rule, an agent that finds a needed refactor either does it quietly (scope
  nobody approved) or drops it quietly (quality decays and nobody knows why).
  The rule, as the Owner set it during the slice: EVERY discovery goes up one
  rung, always, carrying three evaluations — size, risk (core code? out of my
  scope? broad impact?), and "can I deliver cleanly without it?". The reporter
  evaluates; the receiver decides. The work does not stop unless clean delivery
  is impossible without a decision, and "noted, later — carry on" is always an
  available verdict. Core, out-of-scope or broad-impact work is hands up, never
  own initiative. Answering nothing is the one forbidden answer.

---

## 13. 2026-08-26 — v2 slice 04: the setup chooses the case, in the user's language

Summary of the session:

1. Slice 04 of task `20260826-1512-chisel-v2` completed: the glue now records
   the CASE a repo works in, and the questionnaire asks for it in plain words.
   `§B` is recut into three decisions — **B1** where task statuses live (in the
   task files, by default; a database committed next to them; that same database
   served locally), **B2** whether tasks point back to tickets in another tool
   (none by default; GitHub; Plane — an OPEN list), **B3** whether an agent may
   run a whole task without stopping (disabled by default). Defaults are
   markdown / none / disabled, which is exactly today's behaviour.

Project management:

- Completed **Slice 04 — setup-b-and-glue-v2**. `socle/agents/project.md.tpl`:
  `## B · Coordination` keeps the letter (the formulas and `discipline.md` point
  at "§B") and carries `### B1`, `### B2`, `### B3`; `§E` finally inventories
  the generated role definitions (`.claude/agents`, `.codex/agents`), closing a
  residual slice 02 recorded; new `## H · Model tiers` — the cascade's middle
  rung, the hand-off slice 03 left.
- `socle/agents/skills/chisel-setup/SKILL.md` v2: the same pattern (silent scan,
  facts stated not asked, one section per message, surgical writes, re-runnable)
  now walks A→H, asks §B as three separate questions, poses the current dev's
  `.agents/user.md` and its ignore rule as a step that **runs on its own**, and
  branches on B1 = a database by checking `bd --version` ≥ 1.2.2 — printing the
  install command, never installing, and recording the choice without executing
  anything.
- `bin/chisel.sh`: `.agents/user.md.tpl` joins the managed files, and the two new
  §E lines are ticked only when chisel actually rendered a definition there.
- `test/run.sh` grew a group 10 (65 assertions). Suite: **297 passed, 0 failed**
  (299 with a 3.11+ interpreter, which runs the two optional TOML parses).

Key architectural and technical decisions:

- **The user's language is a testable property.** Everything the questionnaire
  puts on screen is a blockquote in the skill; the suite extracts exactly those
  lines, strips code spans, and fails on "ledger", "formula", "bead", a section
  letter or a glue path — and on any of the eight options that does not explain
  itself in one line. The rule stops being a good intention.
- **The choice and the state on disk are two facts.** Choosing a database writes
  the case AND an unticked `- [ ] initialised` line; the questionnaire says out
  loud that nothing was created. Creating it is the next slice's named step, so
  no agent can infer a database from a preference.
- **§B2 is a mechanism, not a menu.** The link back lives in one place
  (`external_ref` when statuses are in a database, a `**Ticket:**` line
  otherwise) and each tracker is described by one adapter page — including the
  two the questionnaire names, since the socle ships none. Adding GitLab later
  costs one page and zero socle change.
- **`init` installs `.agents/user.md.tpl`; it still never poses `.agents/user.md`.**
  This reverses one assertion of slice 03, deliberately: a repo equipped through
  `npx` cannot reach the socle's own template, and the second dev to clone the
  repo needs no package and no network to write their own personal file — just
  `cp .agents/user.md.tpl .agents/user.md`. The invariant that mattered (a shared
  installer never writes a personal, gitignored file) is untouched and still
  asserted on both fixtures and after `update`.
- **What is normative is visible.** The two-axis review caught the load-bearing
  rules of §B living inside HTML comments; they moved into visible prose, and the
  suite now strips the comments before asserting them — a reader of a default
  `project.md` sees the refusal, the open list and the alternatives, not three
  one-line verdicts.

---

## 12. 2026-08-26 — v2 slice 03: abstract model tiers, the vendor coupling leaves the socle

Summary of the session:

1. Slice 03 of task `20260826-1512-chisel-v2` completed: the socle no longer
   names a model or a vendor anywhere. It speaks in three tiers — **frontier**
   (thinking, grilling, reviewing), **mid** (dispatch, ordinary tasks),
   **cheap** (typing from a plan that is already persisted) — the same three
   the formulas shipped by slice 01 already used, now defined. Which concrete
   model a tier means resolves through a cascade: `.agents/user.md` (personal,
   never committed) > `.agents/project.md` (the versioned team default) > the
   socle default, which carries no model id at all.

Project management:

- Completed **Slice 03 — model-tiers-user-md**. `socle/agents/methodology.md`
  gains one section, "Model tiers (and how they resolve)" — the single
  normative home of the tier table and the cascade, inheriting the role the
  retired `workflows.md §0 — Model policy` used to hold. Its vendor passages
  (the cost-gradient paragraphs, the dex phase table, the artifact ladder) are
  rewritten in tier terms; the sections themselves are untouched.
- `socle/agents/skills/code-review/SKILL.md` stops prescribing a model and a
  specific sub-agent mechanism: it asks for the **frontier** tier and points
  at the methodology section.
- New `socle/agents/user.md.tpl`: the template the setup will pose as
  `.agents/user.md`. Entirely commented out on purpose — an untouched copy
  overrides nothing and resolution falls through to the glue, then the socle
  default. Its example mapping uses placeholders, never model ids: a template
  shipped by the socle is socle text.
- `test/run.sh` grew a group 8 (socle-wide neutrality scan, the cascade, the
  `user.md` contract). Suite: **128 passed, 0 failed**.

Key architectural and technical decisions:

- **One normative place, pointers elsewhere.** The resolution rule is written
  once, in `methodology.md`; the formulas already point there, `code-review`
  now does, and the `user.md` template points there rather than restating the
  rule. A test asserts that exactly one socle file carries the section, and
  names which.
- **The socle default names no model**: *frontier* = the strongest reasoning
  model your tool offers, *mid* = its standard model, *cheap* = its fastest.
  That is what makes "a dev with no `user.md` is never blocked" true on every
  tool, and it is stated black on white: a missing `user.md` is the normal
  case, not an error.
- **`user.md` is posed by the setup, not by `init`.** A shared installer has
  no business writing a personal file, and the ignore rule belongs with the
  questionnaire that writes the glue — so slice 04 poses the file and the
  ignore line. This slice ships the template and the rule, and tests the half
  that exists today: `init` never lays a `user.md` down, `update` leaves a
  hand-written one byte-intact, `check` never flags it.
- **A tier is a property of the work, not of the tool** — which is why the
  socle can state it once and every tool honour it its own way, and why a step
  that names a tier still reads correctly when today's model names are gone.

## 11. 2026-08-26 — v2 slice 02: agent profiles + generated per-tool definitions

Summary of the session:

1. Slice 02 of task `20260826-1512-chisel-v2` completed: the roster becomes
   installable. `socle/agents/profiles/` ships the three canonical role
   contracts — `architect.md` (frontier), `mason.md` (cheap or mid),
   `inspector.md` (frontier) — each with the same five sections: mission,
   tier, prohibitions, escalation, and **Inputs — what this role receives**.
   `bin/chisel.sh` renders them into `.claude/agents/*.md` (which covers
   Cursor ≥ 2.4 for free) and `.codex/agents/*.toml` at `init`, re-renders
   them at `update`, hashes them in `.agents/.chisel.json`, and `check`
   reports them when they drift.

Project management:

- Completed **Slice 02 — agent-profiles**. `socle/agents/foreman.md` ships as
  a doc page, not a profile: the Foreman is the human in Controlled and a
  scheduled job around the tracker's ready/gate queries in Auto, and it
  becomes an agent only when routing starts needing judgement.
  `socle/agents/profiles/README.md` carries the generation contract and the
  universal fallback (profile inlined at spawn, or a fresh session on the
  profile file) for tools with no definition format.
- `test/run.sh` grew a group 8 (contract shape, tier agreement with the
  formulas, the roles named in either formula resolving to a profile,
  verbatim-body rendering, the foreign-file guard, the Codex TOML parse)
  plus layout and drift assertions. Suite: 198 passed, 0 failed on a bare
  `python3`; 200 with a 3.11+ interpreter.
- The two-axis review (fixed point `a7ce105`) caught a real installer bug:
  `find` over a directory that may not exist aborted the manifest builder
  mid-body under `set -euo pipefail`, silently truncating the managed list.
  Fixed and regression-probed, along with a provenance pointer built from
  the wrong field and an unquoted YAML scalar.

Key architectural and technical decisions:

- **The profile body IS the contract; the per-tool definitions are thin
  renders** — asserted byte-for-byte by the suite, so a render can never
  become a paraphrase. No tool can import a shared definition, so chisel
  generates rather than references.
- **A definition chisel did not write is never overwritten.**
  `.claude/agents/` is a namespace shared with the user's own sub-agents: a
  file without the `chisel:generated` marker earns a warning and is left
  alone, and chisel claims as managed only what it wrote.
- **No `model:` key and no tool name in prose** — the tier travels as prose
  (frontier / mid / cheap) and the tier → model cascade stays slice 03's;
  the per-tool render table speaks in adapter paths, so the socle names a
  directory, never a vendor. The suite greps both, sources and renders, with
  code spans stripped.
- **The delegation contract lives with the role that consumes it**: the
  Mason's brief is the spec file, the artifacts it references and the ambient
  layer — never the planning conversation; the Inspector's is the diff, the
  pinned fixed point and the spec pointer. Whoever delegates reads the target
  profile first.

## 10. 2026-08-26 — v2 slice 01: discipline core + formulas, the three rules retired

Summary of the session:

1. Slice 01 of task `20260826-1512-chisel-v2` completed: the normative prose
   of the socle is recomposed into layers. `socle/agents/discipline.md` (the
   ambient invariant core — read first, plan first, 🧑 zones are law, verify
   before "done", the bridge rule, escalate rather than improvise, session
   hygiene, side lanes) plus `socle/agents/formulas/chisel-controlled.formula.toml`
   and `chisel-auto.formula.toml` (the same seven steps — interview, spec,
   plan, type, verify, review, close — differing by exactly three human gates
   and the escalation wording). `socle/agents/rules/` and
   `socle/agents/workflows.md` are deleted; `socle/templates/AGENTS-block.md`
   is now the v2 router.

Project management:

- Completed **Slice 01 — recomposition-discipline-formulas**. The slice's
  Notes carry the v1 → v2 mapping table: 51 obligations of the three rules
  and of `workflows.md`, each traced to its new home (a discipline rule, a
  formula step, a skill, the task template, or `methodology.md`) — nothing
  dropped silently, residuals owned by later slices listed explicitly.
- `bin/chisel.sh` installs `discipline.md` + `formulas/` in place of
  `rules/` + `workflows.md`; `test/run.sh` grew a group 7 for the formula
  invariants and the neutrality greps. Suite: 103 passed, 0 failed.
- Parity re-checked without any ledger tooling: a context-free agent session
  on a freshly equipped fixture routed `AGENTS.md` → `discipline.md` →
  reading list → bridge rule → the Controlled formula, walked the seven
  steps in order and stopped at exactly the three gates — same sequence,
  same artifacts, same verification as the v1 rules.

Key architectural and technical decisions:

- **Persist-the-plan know-how lives in the formula's `plan` step**, not in a
  new file (the sub-point the parent deferred to this slice's plan gate).
  One source per concept: the *why* is already `methodology.md`, the
  *where-in-the-file* is already the task and slice templates, so the
  remaining *when/what* belongs to the step that triggers it — and a stray
  markdown file next to the TOMLs would end up inside the ledger tool's
  formula directory in beads mode.
- **The two formulas are one pipeline in two modes, enforced by a test**:
  every Auto step body is the Controlled body with escalation lines appended
  and none removed, so the diff between the files can only ever be gates plus
  escalation wording.
- **The step wording is ledger- and vendor-neutral**: roles are roster names
  (Architect, Mason, Inspector, Owner), tiers are abstract (frontier / mid /
  cheap), and every write resolves through the glue `.agents/project.md`. No
  backend and no model name appears in a step — asserted by the suite.
- The retired `workflows.md` §6 ("where things live") moved into
  `socle/templates/000-task-file-template.md`, per the one-source rule that
  gives structure to the templates.

## 9. 2026-08-26 — Chisel v2 task created ("un repo, des modes")

Distilled the finished factory-bench design chantier (decision map `fb-3kk`,
14 tickets closed) into task `20260826-1512-chisel-v2` + 7 slices: piloting ×
coordination matrix, recomposition of the 3 rules + workflows.md into
discipline.md + 2 formulas + skills, agent profiles with generated per-tool
definitions, abstract model tiers with user.md cascade, setup §B1–B3,
chisel-beads convention (neutralized bd init), upgrade-v2 skill +
CHANGELOG→LOG rename, docs rewrite + one-source-per-concept dedup. Decisions
link the factory-bench artifacts — nothing re-decided.

## 8. 2026-08-25 — PHILOSOPHY.md

Added the "why" document at the repo root (task
`20260825-1046-philosophy-doc`): the original problem (review is the
bottleneck; our three frustrations with existing SDD frameworks), the six
alternatives studied/tested with sources and outcomes, the outside references
(dex's phase model, Cursor's agent-swarm economics), our conclusions as
belief statements, and the methodology in brief. README links to it.
Written for the team announcement and future evaluators.

## 7. 2026-08-10 — Field-test fixes (first real-world dry-run)

First full install dry-run on a real untouched pnpm monorepo (gcs-monorepo):
`init` → `check` → `chisel-setup` questionnaire worked end-to-end. Two chisel
defects found and fixed (task `20260810-1037-field-test-fixes`):

- `AGENTS-block.md`'s self-doc comment leaked socle-meta wording into
  equipped projects' AGENTS.md — rewritten context-neutral.
- `init` never filled the §E adapter inventory it poses — it now ticks the
  adapters actually in place, only when it CREATES `project.md` (a
  pre-existing glue stays untouched; new ownership test proves it).
- Test-harness fix found on the way: `grep -qF` without `--` swallowed
  needles starting with `-`. Suite now at 79 asserts.

Open decision reopened by the field test: GitLab Issues as a wired §B
tracker option (gcs is GitLab-hosted; D5-B offered local | GitHub | Plane).

## 6. 2026-08-06

Summary of the session:

1. Slice 04 (setup questionnaire) completed: `chisel-setup`, the prompt-driven
   skill that turns `.agents/project.md.tpl`'s defaults into a repo's actual
   glue — silent exploration, sections A–G walked one at a time with a
   recommendation first, surgical section-scoped writes that never touch
   anything outside their own heading's span.

Project management:

- Completed **Slice 04 — setup-questionnaire** of Task
  20260806-0959-chisel-v1: added `socle/agents/skills/chisel-setup/SKILL.md`
  (pure protocol, no script, no `x-upstream` block — this is OUR skill).
- Verified by execution on temp copies of both committed fixtures (real
  `bin/chisel.sh init`, then the protocol walked by hand in
  accept-every-recommendation mode): boilerplate → §D/§G point into
  `apps/documentation`, §F filled from the fixture's `package.json` scripts,
  §A/§B left at the scan-confirmed defaults; brownfield → §C became a
  scan-derived draft (README-only, explicitly refined with the user), §F
  picked up a real fact from `CLAUDE.md` (`bundle exec rspec`) instead of
  staying blank. AC-3 surgical-write proof: a hand-added `## H · Local
  notes` section and a hand-added line above §A both came back
  byte-identical (`sha256` match, `diff` exit 0) after re-running only §A's
  write.

Key architectural and technical decisions:

- §E (Adapters) is read-back-only in the questionnaire — it is `init`-written
  inventory, never asked; a missing adapter is flagged as a `chisel check`
  matter, not fixed by this skill.
- The surgical write is scoped strictly to one section's heading span
  (`## <letter> · ...` up to the next `## ` heading or EOF) — the skill never
  rewrites the whole file, so hand-added sections and content above §A/below
  §G survive every re-run untouched.

## 5. 2026-08-06

Summary of the session:

1. Slice 03 (installer CLI) completed: `npx @lonestone/chisel init|update|
   check` now exists as `bin/chisel.sh` behind a zero-dependency
   `package.json`, tested end-to-end against two committed fixture repos.

Project management:

- Completed **Slice 03 — installer-cli** of Task 20260806-0959-chisel-v1:
  added `package.json` (`@lonestone/chisel`, `bin.chisel`), `bin/chisel.sh`
  (`init [target-dir]` / `update` / `check`, portable macOS bash 3.2 +
  Linux bash 4/5), `socle/templates/AGENTS-block.md` (the canonical,
  self-documenting source text of the AGENTS.md managed block), and
  `test/fixtures/{brownfield,boilerplate}/` + `test/run.sh` (71 plain-sh
  assertions, no bats).
- `test/run.sh` real run: 71 passed, 0 failed — full target layout on both
  fixtures, idempotent `init`, `update` refreshing a hand-edited managed
  skill while leaving `.agents/project.md` and `CHANGELOG.md`
  byte-identical, `check` exit 0→1 across a hand-edit, and package-root
  resolution through a symlink (Decision 2's `readlink` loop).

Key architectural and technical decisions:

- The AGENTS.md managed block is delimited by `<!-- chisel:begin -->` /
  `<!-- chisel:end -->` markers, rewritten via an `awk`-into-temp-file +
  `mv` (no `sed -i` anywhere — not portable across BSD/GNU); its content
  lives in `socle/templates/AGENTS-block.md`, diffable and reviewed like
  any other source, not hardcoded in the installer script.
- `update` re-renders managed files and the AGENTS.md block, then diffs
  the manifest before vs. after the run to report what the socle itself
  changed — it never touches `.agents/project.md`, `CHANGELOG.md`,
  `tasks/`, `archive/`, or CLAUDE.md/the skills symlink beyond their
  one-time creation. `check` is the only command that detects *local*
  divergence from the manifest, and performs zero writes.
- `bin/chisel.sh` has one dependency beyond a POSIX toolchain: `python3`,
  used solely for the `.agents/.chisel.json` manifest's JSON, mirroring
  `sync-upstream.sh`'s existing precedent; `sha256sum`/`shasum` are
  tried in that order for file hashing.

## 4. 2026-08-06

Summary of the session:

1. Slice 05 (upstream sync) completed: a mechanical `sync-upstream.sh` script
   plus a `sync-upstream` skill give this repo a controlled path back to
   `mattpocock/skills` — drift detection and per-skill diffs are scripted;
   reading diffs and proposing merges is the agent's job; approving them is
   always the human's.

Project management:

- Completed **Slice 05 — upstream-sync** of Task 20260806-0959-chisel-v1:
  added `socle/scripts/sync-upstream.sh` (`--check` reports drifted skills
  with commit counts and frontmatter/lock SHA mismatches, zero writes beyond
  the upstream cache; `--diff <skill>` prints the raw upstream diff for one
  skill) and `socle/agents/skills/sync-upstream/SKILL.md` (the
  agent-proposes/human-validates loop, one skill at a time, with a
  heavy-divergence clause that proposes `x-upstream: none` instead of forcing
  a merge).

Key architectural and technical decisions:

- The script never applies anything, in either mode — its only side effect,
  ever, is cloning/fetching the upstream cache under
  `~/.cache/chisel/<owner>-<repo>/`. Reading a diff, proposing a merge that
  preserves a fork's documented `changes:`, and deciding to unplug a skill
  (`x-upstream: none`) all live in the skill's protocol, validated by the
  human skill by skill; an unanswered proposal counts as rejected.
- Real `--check` run against the live `upstream.lock.json` found 9 of the 15
  forked skills already drifted from the SHA recorded at slice 01 — none
  synced yet by design; this slice ships the tool, not the sync itself.

## 3. 2026-08-06

Summary of the session:

1. Slice 02 (genericize the socle) completed: no hardcoded music-downloader
   path remains in the socle — rules and skills resolve the task workspace,
   changelog, template, tracker, reading list, and glossary/ADR locations
   through `.agents/project.md` (the glue), written this slice as
   `socle/agents/project.md.tpl` with its 7 questionnaire sections (A–G).

Project management:

- Completed **Slice 02 — genericize-socle** of Task 20260806-0959-chisel-v1:
  rewrote the 3 task rules, `workflows.md`, `methodology.md`, and the task
  file template to resolve external paths via `.agents/project.md` instead of
  hardcoding `doc/project-management/...`; socle-internal skill links became
  relative (`../skills/...`); added the one-line glossary/ADR indirection to
  the 5 CONTEXT.md-heavy skills; swapped the 4 issue-tracker.md references to
  point at `.agents/project.md`'s Tracker section.

Key architectural and technical decisions:

- `socle/agents/issue-tracker.md` deleted — its content (mode, task paths,
  format, the "switch to an external tracker" procedure) is now absorbed into
  `project.md.tpl`'s Section B, the single place the tracker is configured.
- `CONTEXT.md` stays the artifact's *name* everywhere it's mentioned in skill
  bodies (untouched, per design); only its *location* now resolves through
  `.agents/project.md` where a path was previously hardcoded.
- Every edited Pocock-forked skill (9 of them) got its frontmatter `changes:`
  line extended with "; project paths resolve via .agents/project.md";
  `sha:` values and `upstream.lock.json` untouched — same upstream version,
  documented divergence.

## 2. 2026-08-06

Summary of the session:

1. Slice 01 (repo skeleton + socle import) completed: `socle/` now holds the
   canonical methodology content, copied (not moved) from music-downloader's
   `doc/agents/` at current HEAD.

Project management:

- Completed **Slice 01 — repo-skeleton-import** of Task
  20260806-0959-chisel-v1: populated `socle/agents/{skills,rules}/`,
  `socle/templates/`, `socle/scripts/`; added `upstream.lock.json` at the
  repo root.

Key architectural and technical decisions:

- All 15 Pocock-forked skills copied into `socle/agents/skills/`, each
  gaining `x-upstream: {repo, path, sha, changes}` frontmatter (SHA
  `2ab958093e83e0ec752e6c1c5932da465bf23e0c`, current HEAD of the local
  `pocock-skills` clone); `upstream.lock.json` mirrors the same 15
  names/SHAs.
- The 3 Cursor task rules (`task-creation`, `task-progressing`,
  `task-completion`) ported to tool-agnostic `socle/agents/rules/*.md`: the
  `alwaysApply` Cursor frontmatter stripped, `.mdc` → `.md`, content
  otherwise byte-identical (hardcoded paths stay for slice 02).
- music-downloader was only ever read from (copy, never move) — verified via
  unchanged `git status` before/after.

## 1. 2026-08-06

Summary of the session:

1. Chisel is born: decisions D1–D7 grilled and locked (name, channel, layout,
   upstream sync, questionnaire, bundle content, versioning) — full log in the
   parent task's Notes.

Project management:

- Created **Task 20260806-0959-chisel-v1**: installable dev-workflow socle —
  parent task (product + architecture) + 7 slices (skeleton/import,
  genericize, installer CLI, setup questionnaire, upstream sync, pilot
  migration, release). Slices 01 → then 02/03/05 can run in parallel.

Key architectural and technical decisions:

- Unified `.agents/` layout (Codex + Cursor ≥2.4 native; Claude via one
  symlink); `AGENTS.md` source of truth, `CLAUDE.md` = `@AGENTS.md` import
- Editable-copy installer (sh behind npm bin), managed blocks, glue
  (`project.md`) as runtime indirection — rules stay byte-identical across
  projects
- Vendored Pocock forks with per-skill `x-upstream` frontmatter +
  `upstream.lock.json`; sync = agent proposes / human validates, ~2–6×/year
