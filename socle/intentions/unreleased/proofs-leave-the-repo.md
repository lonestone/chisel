---
id: unreleased/proofs-leave-the-repo
classification: migration
---

# The proofs leave the repo, and the human reads one page

## Goal

The repo no longer tracks visual proofs: they stay in a folder git ignores.
The human reviews one page built from that folder, and the pull request
carries its link, the verdict of each screen in text and the commands that
remake the proofs, with no image.

## Why

Chisel used to say the proof files go in the folder that §J · Review of
`.agents/project.md` names, are tracked by git, and are each linked from
the pull request's description. This intention replaces what
`0.5.0/visual-proof` says of proofs linked from the pull request's
description. The repo filled with images (one repo holds 175 images, about
29 MB), and the human did not know what to look at: one image per click, no
diff map, no word on what changed. Now the proofs folder is never
committed. The `visual-proof` skill ships a page command that builds one
page from it, and Human review (step 8) of `.agents/workflow.md` opens that
page with `crit preview`. A repo that keeps the old wording keeps telling
its agents to commit proofs, and each task adds images to its history for
good.

## Applies When

- The comment of §J · Review in `.agents/project.md` says the proofs are
  committed.
- `git ls-files` lists files under the proofs folder §J names, or under a
  `*.proofs/` folder of the task workspace or its archive.
- The project's own rules or docs say to commit proofs, or to link each
  image from the pull request.

## Do Not Apply When

None beyond the human's decision.

## Observable Gaps

1. **§J's comment.** Signal: the comment of §J · Review in
   `.agents/project.md` still says the proofs are committed. Compare it with
   the reference's comment. Take the reference's comment, and leave the rest
   of the section as the project wrote it.
   Done when: the comment says the proofs are never committed.
2. **The project's own rules.** Signal: a rule file or a doc of the project
   (`AGENTS.md`, its docs, its task templates) says to commit proofs or to
   link each image from the pull request. Say what each says to the human,
   and replace it with the new practice: never committed, one page, its
   link in the pull request.
   Done when: no rule or doc of the project says to commit proofs or to
   link images from the pull request.
3. **Proofs already tracked.** Signal: `git ls-files` under the proofs
   folder §J names, and under any `*.proofs/` folder of the task workspace
   and its archive, lists files. Count them and name them to the human.
   Then, on the human's word, `git rm` the captures, the diff maps and the
   recordings in one commit. Name every other file found there (a README, a
   CSS or HTML file, a written comparison) to the human, who decides each.
   Never touch Playwright's visual-regression references: they are test
   baselines.
   Done when: nothing tracked remains there but what the human chose to
   keep.
4. **An open pull request that carries proofs.** Signal: an open pull
   request adds or links proof images. Name it to the human. Never edit it.
   Done when: the human has the list.
5. **The project's own capture command.** Signal: §J names a screenshot or
   recording command other than the one the skill ships, and
   `git check-ignore` on a file of its output folder says the file is not
   ignored. The shipped commands write a `.gitignore` holding `*` in their
   folder, so only another command is concerned. Make that folder ignored.
   Done when: for each screenshot or recording command other than the one
   the skill ships, `git check-ignore` names a file of its output folder.
6. **A linter or type checker.** Signal: its configuration excludes
   `captures.ts` by name. Add
   `.agents/skills/visual-proof/scripts/proofs-page.ts` beside it.
   Done when: both scripts are excluded.

## Out of Scope

- Rewriting git history: the images already pushed stay in it.

## Reference Paths

- `.agents/project.md` — **adapt**: the comment of §J · Review; the
  project's answers win.
- `.agents/skills/visual-proof/SKILL.md` — **copy**, by the update.
- `.agents/skills/visual-proof/scripts/captures.ts` — **copy**, by the
  update.
- `.agents/skills/visual-proof/scripts/proofs-page.ts` — **copy**, by the
  update.
- `.agents/workflow.md` — **copy**, by the update.

## Validation

- The comment of §J · Review in `.agents/project.md` does not say the
  proofs are committed.
- `git ls-files` under the proofs folder and the `*.proofs/` folders lists
  nothing the human did not choose to keep.
- `git check-ignore` names a file of the output folder of each screenshot
  or recording command §J names other than the one the skill ships (whose
  folder has no `.gitignore` before its first run).
- No linter or type checker configuration that excludes `captures.ts` lacks
  `proofs-page.ts`.

## Record Result

`chisel record unreleased/proofs-leave-the-repo --applied`, or
`--skipped "<reason>"` after the human's word.
