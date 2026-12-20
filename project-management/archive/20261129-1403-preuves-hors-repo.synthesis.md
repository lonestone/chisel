# Synthesis — the visual proofs leave the repo, and you get one page to look at

## What changed and why

On 29 November, on olympe's pull requests, you received eight PNGs committed
in the repo and a table of sixteen links, one image per click, with no word
on what had changed. The agent had followed Chisel's own instructions. Two
problems: the repo fills with images (175 in olympe, about 29 MB), and you
do not know what to look at.

The proofs are no longer committed. The commands write a `.gitignore` inside
the proofs folder, so nothing is added to the project's own. A new command,
shipped with the `visual-proof` skill, turns that folder into one page:
the screens that changed come first, with before, after and diff map side by
side, then the new ones; the identical ones are folded at the end. It costs
no model call and no agent looks at an image. At the review, the Architect
opens the page with `crit preview` and gives you the link. The pull request
carries the link, each screen's verdict in text, and the values that
remake the page (never a command line to copy).

Repos already equipped get an update instruction (an « intention »). It has
their agent correct the old rule, then, on the human's word, remove the
tracked images, maps and videos in one commit. History is not rewritten, and
Playwright's own reference images are left alone.

## Critical decisions

- **« Identical » is said only of files equal byte for byte.** When two
  files differ and no up-to-date diff map shows where, the page says
  « differs » and lets you look. The alternative, comparing pixels again in
  the page command, would repeat what the capture command does.
- **An old diff map is not shown.** The capture command leaves maps from
  earlier runs on disk. The page recognises them by their date and says so.
  The limit: a copy that resets the dates can fool it. The real cure,
  deleting them in `captures.ts`, is left to `chisel-visual-proof-any`.
- **Recordings stay beside the page, not inside it.** Measured on real ones,
  up to 2.3 MB each: inside, they would all load before the page opens on a
  phone. The cost: a page moved alone keeps its images and loses its videos,
  and it says so.
- **The page command refuses a folder with no proof in it.** Otherwise a
  mistyped path, the repo's root for example, would receive a `.gitignore`
  that hides everything.
- **The update removes images, maps and videos only.** Notes, CSS or HTML
  found in the same folders are named to the human, who decides.

Not checked: how the page looks, since no agent may look at it, and video
playback on a phone. The first is for you, on the dogfood pages.

## Data schema, before → after

No schema change.

## Architecture change

None.
