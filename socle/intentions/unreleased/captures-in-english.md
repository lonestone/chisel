---
id: unreleased/captures-in-english
classification: migration
---

# The capture command speaks English

## Goal

Everything in the project that calls the shipped capture command, or reads
its output, uses its English names.

## Why

`captures.ts` of the `visual-proof` skill had French options, JSON keys,
verdicts and messages in an English skill. They are English now, with no
alias: a command that still passes an old option fails with the usage line,
and a program that reads an old key finds nothing.

## Applies When

- The project calls `.agents/skills/visual-proof/scripts/captures.ts`, or
  reads its output, anywhere outside the skill itself.

## Do Not Apply When

- None beyond the human's decision.

## Observable Gaps

1. **The options.** Signal: a line outside `.agents/skills/visual-proof/`
   and the archive (§J · Review of `.agents/project.md`, `package.json`,
   CI, a script, a rule, a doc) passes an old option to the command.
   Replace it:

   | Old | New |
   |---|---|
   | `--largeurs` | `--widths` |
   | `--avant` | `--before` |
   | `--clic` | `--click` |
   | `--sombre` | `--dark` |
   | `--plein` | `--full` |

   Done when: no such line passes an old option.
2. **The output.** Signal: a program of the project imports the script, or
   reads its JSON or its text report. Replace the names it uses by those of
   `Shot`, `Diff` and the exported functions at the top of the reference's
   script.
   Done when: the program runs on an output of the new command.
3. **The home page's file.** Signal: a proofs folder of an open task holds
   `accueil-<width>.png` or its `.diff.png` map. Rename each, `accueil-` to
   `index-`: the next comparison looks for that name.
   Done when: no proofs folder of an open task holds an `accueil-` file.

## Out of Scope

- The archive, and the proofs of closed tasks.
- A capture command of the project's own.

## Reference Paths

- `.agents/skills/visual-proof/scripts/captures.ts` — **copy**, by the
  update.
- `.agents/skills/visual-proof/SKILL.md` — **copy**, by the update.
- `.agents/project.md` — **adapt**: only the options on §J's command lines.

## Validation

- A search of the project for the five old options, outside the archive and
  chisel's own files, finds no call of the shipped command.
- Each program of gap 2 ran on an output of the new command.
- `find` on the proofs folders of open tasks finds no `accueil-*` file.

## Record Result

`chisel record unreleased/captures-in-english --applied`, or
`--skipped "<reason>"` after the human's word.
