# The visual proofs leave the repo, and the human gets one page to look at — work

Created by the Mason at the plan step, 2026-12-16. Spec:
`project-management/archive/20261129-1403-preuves-hors-repo.spec.md`.

**Plan:** approved by the Architect, 2026-12-16; Mason resumed by the id
`afab367a8858f6ff1`. Rulings on the three questions: 1, yes, the intention
removes images, maps and videos and names every other file to the human; 2,
yes, the layout is checked by `captures.ts` and its text report, nobody opens
the images; 3, leave the stale map, noted for `chisel-visual-proof-any`.

**Depth:** chosen `full` (the spec's line); floor `captures`, because the
diff creates a page a human reads; at the floor. §J names no screenshot
command here, so the proof is the two dogfood pages themselves and the text
report of `captures.ts` run on them, not captures at the review. No before:
the page is new.

## Program Design

### The page script

`socle/agents/skills/visual-proof/scripts/proofs-page.ts`, beside
`captures.ts`, with its byte-identical copy under `.agents/`. English,
TypeScript run directly by Node 24.2 or later (erasable syntax only), node
built-ins only. It imports nothing from `captures.ts` and reads neither its
report nor its JSON: the files are the only input.

```
node .agents/skills/visual-proof/scripts/proofs-page.ts <proofs folder>
```

It writes `<proofs folder>/proofs.html` (overwritten at each run) and
`<proofs folder>/.gitignore` holding `*`, unless one is already there.
Printed: the page's path, the summary line, one line per screen, one per
video, then the files left off the page. Exit 1, with a message starting
`proofs-page:`, on a wrong call.

**It writes nothing when it finds no capture and no video.** A wrong
argument, the repo root for example, must not receive a `.gitignore` that
hides everything.

```ts
export type Size = { width: number; height: number };
export type Status =
  | "changed" | "size-changed" | "differs" | "new" | "no-after" | "identical";
export type Screen = {
  name: string;      // path under before/ or after/, without .png
  status: Status;
  before?: string;   // paths relative to the proofs folder
  after?: string;
  map?: string;      // only when it can be trusted, see below
  beforeSize?: Size;
  afterSize?: Size;
};
export type Proofs = { screens: Screen[]; videos: string[]; leftOut: string[] };

export function pngSize(bytes: Uint8Array): Size | undefined; // IHDR; undefined when not a PNG
export function readProofs(folder: string): Proofs;           // sorted, page order
export function renderPage(folder: string, proofs: Proofs): string;
export function textReport(page: string, proofs: Proofs): string;
```

### What the files say, and what they do not

Captures are the `.png` files found at any depth under `before/` and
`after/` (Playwright writes one folder per test), paired by their path.
`*.diff.png` is never a screen. Symbolic links are not followed.

| Files found | Status | Said to the human |
|---|---|---|
| Both, same bytes | `identical` | identical, whatever diff map lies around |
| Both, PNG headers give two sizes | `size-changed` | size changed, 390×2001 → 390×1958; the map when there is one |
| Both, bytes differ, a trusted map | `changed` | changed |
| Both, bytes differ, no trusted map | `differs` | the files differ and no diff map shows where: look at both |
| After only | `new` | new: no before capture |
| Before only | `no-after` | no after capture: screen removed, or not captured again |

- **« Identical » is only ever said of equal bytes.** `captures.ts` can call
  `identique` two files whose bytes differ, when every pixel is under its
  threshold. The page says `differs` then; the skill tells the agent to
  quote the capture command's verdict beside it. Decoding the pixels here
  would duplicate the comparison.
- **This is the common case, not a corner.** In olympe's committed folders,
  85 pairs have bytes that differ; 2 have a diff map beside the after. 31
  others have theirs in a `diff/` folder, from another command: the spec's
  layout does not include it, so those maps are listed as left out.
- **Stale maps.** `captures.ts` does not remove a `.diff.png` from an
  earlier run. It writes every map after all its captures, so an honest map
  is never older than its pair. A map more than one second older than the
  before or the after is not trusted: it is not shown, the status falls to
  `differs`, and the text says the map is from an earlier run. The second
  absorbs a `git checkout` or a `cp`, which write the files in any order.
  A wrong guess costs a map, never a false verdict.
- **Nothing is dropped in silence.** Files shown nowhere (an orphan map, a
  README, a `diff/` folder from another tool) are listed by name, on the
  page and in the text.

### The page

- **Top**: the folder's name, then one sentence, for example
  « 8 screens: 2 changed, 1 new, 5 identical. », zero counts left out.
- **Order**: changed, size changed, differs, new, no after, then identical;
  by name inside each, numbers compared as numbers (390 before 1280).
- Each screen not identical is an open section: name, status badge in words
  (never colour alone), sizes, then before | after | diff map side by side.
  An absent capture is a sentence in its place.
- The identical ones sit in one closed `<details>` at the end, each with a
  single image, since both files hold the same bytes.
- **Phone**: the row becomes a horizontal strip, each image at about 85 % of
  the width, so before and after stay neighbours; the page itself never
  scrolls sideways.
- Light and dark through `color-scheme` and `prefers-color-scheme`. One
  inline `<style>`, no script, no font, no network request. `crit preview`
  injects its own scripts before `</body>`, so the page carries no content
  security policy.
- **Escaping**: one `escapeHtml` (`& < > " '`) on every name, in text and in
  attributes; video links encoded segment by segment. No absolute path of
  the machine is written in the page.
- Images are `data:image/png;base64,…`.

### Videos: a sibling file, not embedded

Measured on real Playwright recordings (music-downloader's committed
proofs, VP9): 0.26 to 2.27 MB each, about 58 kB per second at 800×450. The
heaviest, 39 s, goes from 2 270 133 to 3 026 844 bytes in base64. One
task there has eight, 3 MB in all.

Choice: **`<video controls preload="metadata">` pointing at the file beside
the page.**

- Embedded, every recording is downloaded before the page finishes loading,
  over the tailnet on a phone; beside it, a video loads when played.
- A player seeks with range requests, which a `data:` address does not
  have. Checked here: `crit preview` serves the files beside the page and
  answers range requests (206, `audio/webm` as content type).
- Cost: moved alone, the page keeps its images and loses its videos. It says
  so beside them. `page-self-contained` speaks of images only.
- Not verified: playback itself, in a browser or on a phone.

Videos are the `.webm` and `.mp4` files at any depth, in a « Recordings »
section before the identical screens.

### `captures.ts`: one gesture

After its `mkdirSync`, in `capturer`: write `.gitignore` holding `*` in the
`--out` folder when there is none. Two lines, nothing else. An existing
`.gitignore` is kept: `--out` may be a folder of the project.

### The words that change

| File (each with its `.agents/` mirror) | Change |
|---|---|
| `socle/agents/skills/visual-proof/SKILL.md` | The proofs folder line; « every committed image weighs in the repo's history » (the reason for few widths becomes: one more image for the human to look at); the close step builds the page; a short section on the page command and its statuses; the linter note names both scripts; « The proofs at the review » rewritten: page link, verdicts in text, remake commands, no image link; the agent never opens the page nor its images. |
| `socle/agents/workflow.md`, step 7 | One line: after the after captures, build the proofs page. |
| `socle/agents/workflow.md`, step 8, the « Proofs » bullet | Never committed; the Architect opens `proofs.html` with `crit preview`, in the background, gives the link with the review, writes in the description the link, the verdict of each screen and the remake commands; link dead: run `crit preview` again on the file; folder gone: remake it. |
| `socle/agents/project.md.tpl` and this repo's `.agents/project.md`, §J comment | The spec's sentence, in place of « committed with the work ». |

The remake commands are those really run, with their paths, widths and
clicks: the Mason copies them in its close report, with the page command's
text, and the Architect copies both in the description.

**Searched and left alone**: the spec template's « Review depth » (says
nothing of committed proofs), `reference.md`, `methodology.md`, the
synthesis template, `retro`, `chisel-setup`. Released intentions
`0.5.0/review-proofs` and `0.5.0/visual-proof` are history: the second says
the proofs are « linked from the pull request's description » and « for now
they are files »; the new intention, applied after it, corrects that.

### The intention

`socle/intentions/unreleased/proofs-leave-the-repo.md`, `migration`, on the
spec's content. Gaps, each with its signal and its « done when »:

1. §J's comment still says the proofs are committed.
2. The project's own rules repeat the old practice.
3. Proofs already tracked: counted and named to the human, then `git rm` in
   one commit, on the human's word; never Playwright's test baselines.
4. An open pull request that carries proofs: named, never edited.
5. The project's own screenshot or recording command writes somewhere git
   does not ignore (`git check-ignore`).
6. A linter or type checker excludes `captures.ts` by name: add the new
   script.

It describes the old wording without quoting it, or the grep of
`no-committed-proofs-in-socle` would find the intention itself.

### Tests, in order

`test/proofs-page.test.ts`, through the command, on fixture files built in
the test (a PNG signature, an IHDR with the size, then bytes that make each
file distinct: the command never decodes an image). The Node helpers of
`test/captures.test.ts` (`recentNode`, `node`) move to `test/helpers.ts`
rather than being copied. CI has a recent Node: its last run executed the
Node tests of `captures`. A type import from the script makes
`deno task check` type-check it.

1. No argument, and a folder with no capture: exit 1, nothing written.
2. Changed pair with its map, identical pair, new screen, in a git repo:
   order, three images side by side, « new » in words, identical folded,
   every image equal to its file's base64, no other address on the page,
   the text report, `git status --porcelain` empty, no `.gitignore` at the
   repo's root.
3. The truth table: differs without a map, stale map not shown, size
   changed, no after, identical beside a leftover map, left-out files.
4. A name holding `<`, `&` and quotes is escaped; nested folders pair up.
5. A video is linked, encoded, not embedded.
6. `test/captures.test.ts`: `capturer` given a fake Playwright whose launch
   fails leaves the `.gitignore` in `--out`, and keeps an existing one. No
   browser needed: `capturer` takes Playwright as a parameter.

Also touched: `test/fixtures/golden-tree.txt` (one line),
`src/socle-files.ts` (two lines), `test/TESTS.md` (a `proofs-page` row, the
`captures` row). Test files run locally: `proofs-page`, `captures`, `init`
(reads the golden tree), `integrity`, and `intentions`, `update` and
`promote-intentions`, which a pending migration can reach.

### Where we meet the open pull requests

| File | Theirs | Ours |
|---|---|---|
| `workflow.md` (both copies) | #11: the first lines of step 7, the « Strategic » bullet of step 8 | Step 7's « · Review. Write the work document's » line; the « Proofs » bullet. Different lines. |
| `project.md` and its template | #13: §F, §I | §J's comment only. |
| `src/socle-files.ts` | #11: after `0.5.0/08`; #13: after `baseline.md` | The intention's sorted place is #13's: a one-line conflict for whoever lands second, both lines kept. |
| `test/TESTS.md` | #13: the « both tasks are green » line | Two table rows. |
| Spec template | #13: one criterion | Nothing. |

### The dogfood page

No olympe folder shows every status. Two, copied into the scratch folder:
`20261201-1014-commande-api.proofs` (two pairs with their maps, one whose
size changed) and `20261126-1743-audience-mobile.proofs` (two identical, two
differing without a map, four new).

### Questions for the Architect

1. **Text files in tracked proof folders.** Olympe's also hold README, CSS
   and HTML variants; music-downloader's hold written comparisons. Pierrick
   said « remove » of the proof images. Recommended: the intention removes
   images, maps and videos, and names the rest to the human, who decides.
2. **Checking the page's layout.** The Mason may not open the page.
   Recommended: run `captures.ts` on it, served from the scratch folder, and
   read only its text report (overflow at 390 and 1280, console errors,
   outside requests), light and dark; nobody opens the images.
3. **The stale map stays on disk.** `captures.ts` could delete it in one
   line, but the spec allows it one gesture. Recommended: leave it, the page
   handles it, and note it for `chisel-visual-proof-any`.

## Worklog

- 2026-12-16, Mason: read the spec, the sources, #11 and #13; measured the
  recordings; ran `crit preview` on a scratch page to check that it serves a
  file beside the page, then stopped it. Plan written. No code.
  Found on the way: music-downloader is on this machine after all, as a
  production checkout (`~/ContainersData/dockhand/git-repos/Production/music-downloader-prod`),
  with 66 tracked files in proof folders, eleven of them videos. Read only.
- 2026-12-16, Typist: Node helpers moved to `test/helpers.ts`; tests 1 and 2
  red (script absent), then `proofs-page.ts` (first slice: presence, bytes,
  map beside the after, page, report), its mirror, `socle-files.ts`, golden
  tree: `proofs-page`, `captures`, `init`, `integrity` green, `deno task check`
  green.
- 2026-12-16, Typist: test 3 red (stale maps, size changes, left-out files
  absent), then the script's truth table, mirrored: green. The test's first
  expected count (8 screens) was my miscount of the fixture, corrected to 7.
- 2026-12-16, Typist: test 4 (escaping, nested folders) was green at once, the
  first slice already escaped and paired by path; test 5 red (videos), then
  the recordings section and the report's "Recordings:" block: green.
- 2026-12-16, Typist: test 6 red (no `.gitignore` after a failed launch), then
  the two-line gesture in `captures.ts` and its mirror: green. `TESTS.md`: the
  `captures` row amended, a `proofs-page` row added (its checkbox stays open:
  the other passes' rows and the final check are not mine). Gates: `deno task
  check` green; `proofs-page` 5, `captures` 4 (1 ignored: no Playwright),
  `init` 6, `integrity` 5 passed.
- 2026-12-16, Typist: the proofs page's title now uses the folder's real name
  when given as `.` (test red, then green, mirrored). The skill, step 7 and
  the step 8 "Proofs" bullet of `workflow.md` and §J's comment (template and
  this repo) rewritten; mirrors identical. Gates: `deno task check` green;
  `proofs-page` 6, `captures`, `init`, `integrity` green.
- 2026-12-16, Typist: the intention `unreleased/proofs-leave-the-repo`
  written (migration, six gaps), listed in `src/socle-files.ts` after
  `baseline.md`; no golden tree change needed. `TESTS.md` rows `proofs-page`
  and `captures` checked, still true, unchanged. Mirrors identical (the only
  difference is `chisel-release`, which exists only under `.agents/`). The
  grep for the old phrases, across line breaks too, finds nothing in `socle/`
  or `.agents/`. Gates: `deno task check` green; the seven test files green
  (42 passed, 1 ignored).
- 2026-12-16, Mason: dogfood pages built; `captures.ts` on them says no page
  overflow, no console error, no outside request, light and dark. The widths
  hidden sideways showed that on a phone the « No before capture » card, as
  wide as an image, pushed a new screen's image out of view: one CSS line
  narrows it. Typed here, with two sentences of the prose: a retouch of a
  few lines.
- 2026-12-16, Typist: review fixes. Test red, then the warning when the
  folder's own `.gitignore` has no `*` line (report only, page untouched);
  `sizes` renamed `sizeDiffers`; the slack comment says why `cp -a`; the test
  helpers `images` and `section` moved to file level. Skill, step 8 "Proofs"
  bullet (e2e results as text, no page without capture or recording) and the
  intention (gap 5 and its validation only for another command; Why names
  §J and step 8 in full, and what it replaces) amended; `TESTS.md` row
  updated; mirrors identical.
- 2026-12-16, Mason: code review, fixes typed by the Typist, criteria
  checked one by one (below), closed.
- 2026-12-16, Mason, after the close: three corrections asked for by the
  Architect before the human review, in b3c32e7, then the review's fixes in
  838b27c. Typed here, not by a Typist: some forty lines of one script, found by
  measuring in `crit preview` at each step. Numbers and findings are under
  « Corrections before the human review ».

## Implementation Checkboxes

- [x] Node helpers moved to `test/helpers.ts`; tests 1 and 2 red, then the
      script, its mirror, `socle-files.ts`, the golden tree: green
- [x] Test 3: the truth table and stale maps
- [x] Tests 4 and 5: escaping, nested folders, videos
- [x] Test 6: the `.gitignore` gesture in `captures.ts` and its mirror
- [x] `visual-proof` skill, `workflow.md` steps 7 and 8, §J comments
- [x] The intention
- [x] `TESTS.md`; mirrors byte-identical; `deno task check`; touched tests
- [x] The dogfood pages and their layout report

## Notes & Snippets

- `captures.ts` writes maps in a loop after the last capture, and returns
  before writing one when no pixel passes the threshold: hence both the
  stale map and the « identique » of unequal bytes.
- `crit share` caps a preview at 10 MB; `crit preview`, the one used, has no
  such limit in its handler.

## Diff-Review Findings

`git diff origin/main...HEAD` at a776e74, two fresh reviewers on opus. Fixes
in 041c476, typed by the Typist.

### Standards

1. The intention's third check fails on a correct repo: the shipped
   command's folder has no `.gitignore` before a first run. **Fixed**: only
   the other commands are checked, in gap 5 too.
2. « §J » before it is introduced, « step 8 » without its name. **Fixed.**
3. « The commands keep the folder ignored » is false for a recording saved
   at the root before the page command runs. **Fixed in the skill**: it says
   which command ignores what, and to run the page command as soon as a
   recording lands.
4. « Files it shows nowhere are listed » is false for a stale map, which the
   screen's line mentions. **Fixed.**
5. « Never open the page » against the Architect who serves it. **Fixed**:
   never look at it.
6. An older Node may do nothing, in silence. **Fixed**: the skill says to
   check that the path was printed.
7. After `cp -r`, which resets the times, a stale map looks fresh.
   **Answered and documented** (code comment and skill: `cp -a`). The plan's
   « never a false verdict » was too strong: the status then says
   « changed », which is true, but shows an old map. The cure is for
   `captures.ts` to delete old maps: `chisel-visual-proof-any`.
8. Smells: two test helpers duplicated, `sizes` naming a boolean, an export
   without a reason. **Fixed.** The unwrapped line of step 7 is **kept**:
   pull request #11 edits its neighbours.

### Spec

1. Same as Standards 1. **Fixed.**
2. A folder with no PNG under `before/` or `after/` and no recording gets no
   `.gitignore`; one already there without `*` is kept. **First half
   kept**: the command exits 1 and says why, and writing there could hide a
   wrong folder, the repo's root for example. **Second half fixed**: a
   warning in the report.
3. Step 8 said e2e results are read on the page. **Fixed**: they are text,
   in the pull request's description; no page without capture or recording.
4. `0.5.0/visual-proof` tells an updating repo the old practice. **Fixed**:
   the new intention says it replaces that.
5. Gap 6 is not in the spec. **Kept**, written in the spec's Notes.
6. Four places where the program says more than the spec's design.
   **Written in the spec's Notes.**

## Corrections before the human review

2026-12-16, from cddd4d3. Measured by a Playwright script on a real
`crit preview`; nobody looked at an image.

1. **Dark mode was white on white.** The page declared
   `color-scheme: light dark` and no background; crit's iframe backdrop is
   white. The page now sets both colours on its root, in both schemes. Pixels
   that stand out from the backdrop, dark, 1280: title 0 → 6601, summary
   0 → 1321, first screen name 0 → 1245. Contrast of the three: 16.9:1 in
   light, 14.7:1 in dark, at 1280 and 390.
2. **« Real size » on each image.** A button opens a `<dialog>` that reuses
   the image's own data, with « Back to the page » always in view. A 1440 px
   capture goes from 405 px (303 at 390) to 1440, and back to the same scroll
   position. Works with mouse, touch, Enter, Space and Escape, in crit's
   comment mode (its default) and browse mode. A few lines of script were
   needed: in comment mode crit takes every click before the page's elements.
3. **A size change with no map says « no diff map shows where »**, and a page
   with a map says what its red means. `captures.ts` paints red the pixels
   whose summed difference passes 24, the rest pale grey, over the area both
   captures share.

Review of `git diff cddd4d3...b3c32e7`, two fresh reviewers on opus. Fixes in
838b27c, which no reviewer has read.

### Standards (corrections)

1. crit's shortcuts stayed dead after the enlarged image was closed, the
   focus being back on the control. **Fixed**: only Enter and Space are kept
   from crit then; its other keys were seen arriving.
2. The comment said a click elsewhere always leaves a comment; with the image
   enlarged, any click closes it. **Comment fixed, behaviour kept**: a comment
   placed there would point at an element that is removed on closing. To
   comment, click the small image.
3. The colour test pinned the source's spelling. **Fixed**: it computes the
   contrast of both schemes, 7:1 at least.
4. Nothing tests the script's behaviour. **Half fixed**: the test checks that
   it parses. The clicks were played by hand-run script only, not in CI, and
   `TESTS.md` says so.

### Spec (corrections)

1. In comment mode the closed « identical » fold did not open, so its images
   could not be reached. **Fixed**, and the recordings' links with it, which
   crit blocked the same way. Both checked in comment mode.
2. Same as Standards 2.

## Criteria, one by one

Run on 2026-12-16 at 041c476. `<scratch>` is the session's scratchpad,
outside the repo.

- **proofs-never-tracked**: in a fresh git repo, `captures.ts` for before
  and after on a served site, then `git status --porcelain`: empty. Then
  `proofs-page.ts t.proofs`: empty again. The repo's `.gitignore` is
  unchanged (`git diff HEAD~1 --stat -- .gitignore`: empty).
- **page-self-contained**: three pages copied alone into an empty folder,
  opened by a script in headless Chromium that counts and looks at nothing:
  `{ images: 5, shown: 5 }`, `{ images: 6, shown: 6 }`,
  `{ images: 10, shown: 10 }`, no request besides the page. A recording is
  a file beside the page, by the spec's choice left to the Mason.
- **page-says-what-to-look-at**: `deno test -A test/proofs-page.test.ts`,
  test « changed, new and identical screens, in order, and nothing for git
  to see »: ok. On the fresh repo: « 3 screens: 1 changed, 1 new,
  1 identical. »
  2026-12-19: Pierrick removed that test (« inutile », crit 4136); the
  type check of `proofs-page.ts` stays, in `deno task check`.
- **page-without-agent-eyes**: `SKILL.md`, « Never look at the proofs page
  either, in a browser or with Read »; the command's whole output is the
  path, the counts, and lines of text.
- **no-committed-proofs-in-socle**:
  `grep -rniE "committed with the work|links each one" socle/`: no hit,
  exit 1. The old §J comment broke the phrase over two lines, so also
  `grep -rPzoi "(committed\s+with\s+the\s+work|links\s+each\s+one)" socle/ .agents/`:
  no hit, exit 1.
- **review-step-opens-page**: the « Proofs » bullet of step 8, both copies,
  read: `crit preview`, the link with the review, the description, the dead
  link, the folder gone.
- **intention-shipped**: `unreleased/proofs-leave-the-repo`, `migration`,
  the nine sections in order; `test/integrity.test.ts`, « every shipped
  intention parses »: ok.
- **dogfood-page**: met. The Architect serves both pages with `crit preview`
  for the review of pull request #14; both answer 200. They are built in
  `<scratch>/dogfood/`, from `cp -a` copies. `captures.ts` on them, light
  and dark, at 390 and 1280: no page overflow, no console error, no outside
  request; only the rows scroll sideways on a phone, as designed. Nobody
  looked at the rendering.
- **suite-green**: met. The full suite passed in the CI of pull request #14
  (job « Check and test », on 30d26a2). Local half: `deno task
  check` green; `deno test -A` on `proofs-page`, `captures`, `init`,
  `integrity`, `intentions`, `update`, `promote-intentions`, with
  `CHISEL_TEST_PLAYWRIGHT` set: 44 passed, 0 failed, 0 ignored.

## Note of 2026-12-17 — no command copied from the pull request

Cursor's security review (2026-12-16, on « Human review (step 8) » of
`workflow.md`): the description of a pull
request can be edited without a commit, outside the diff the human reads, so
whoever edits it would choose what the Architect runs to remake the proofs.
Changed: the description keeps values (screens or addresses, options, base and
head commits), and the Architect runs §J's capture command and the page command
with them, after reading them, never a command line copied from the description.
A value that does not check out (an address other than §J's, an option the
command does not document, a commit off the branch) goes to the human; the
review of this note asked for it. Said in `workflow.md` step 8, `visual-proof/SKILL.md` (steps and « The proofs at
the review »), the intention's Goal, and the synthesis. The approved spec keeps
its original words (« remake commands »): it is the record of what was approved.

## Note of 2026-12-19 — the human review's comments

Pierrick's comments on the crit review of pull request #14 (session
b00f59e75018):

- `test/proofs-page.test.ts`: « inutile ». The file is removed. Two things
  go with it. **page-says-what-to-look-at** is no longer met as written:
  it asks for « a test » on fixture PNGs, and that test was the removed
  one. What remains is the command's report on the fresh repo, « 3 screens:
  1 changed, 1 new, 1 identical. », which proves the counts, not the order
  or the fold. The page's other behaviours (a stale map left off, the
  left-out files listed, a hostile name escaped, a recording linked) are
  no longer tested. This is the human's call, made in his comment. The
  type import of that test made `deno task check` type-check
  `proofs-page.ts`; the check task now names the script itself, so the
  type check stays.
- `test/captures.test.ts`: « les tests doivent etre justifiés ». Each test
  now carries a comment saying what it protects and which defect it
  catches. All five had one; none is removed.
- `SKILL.md`, « The proofs page »: the passages this pull request writes in
  the skill are rewritten with the `writing-for-agents` skill. The command
  and the Node requirement are said once; the bans become the target
  behaviour (the proofs stay out of git, the page's path goes to the
  human); the close step ends when the page command has printed the page's
  path. **page-without-agent-eyes** now quotes « The proofs page holds every
  image: open it neither with Read nor in a browser. » The Node
  requirement, already on main for the capture command, now covers both
  commands, so it is said once.
- `proofs-page.ts`: kept as is for now. Its replacement by a cleaner
  rendering once Olympe v2 has moved goes to the backlog, carried by
  Prométhée (`chisel-preuves-olympe-v2`).
