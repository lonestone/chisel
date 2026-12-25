// Everything `init` and `update` write into a target repo, and the two
// stances that govern it: a managed file is re-installed without asking, a
// file the project owns is never touched. Each step is idempotent — running
// it twice with unchanged inputs leaves byte-identical output.

import { dirname, join } from "@std/path";
import { BLOCK_BEGIN, BLOCK_END, CLAUDE_IMPORT_LINE } from "./markers.ts";
import {
  readPackageFile,
  readPackageText,
  SOCLE,
  SOCLE_ROOT,
} from "./paths.ts";
import { SOCLE_FILES } from "./socle-files.ts";
import { sha256Bytes, sha256File } from "./hash.ts";
import { ChiselError, reportLine, warn } from "./report.ts";
import {
  hasManagedBlockMarkers,
  isDirectory,
  isFile,
  linkedPaths,
  pathExists,
  readTextIfPresent,
  SKILLS_LINK_VALUE,
  skillsLinkValue,
} from "./target.ts";
import { JOURNAL_NAME, legacyJournalName } from "./project-md.ts";
import { MANIFEST_FILE } from "./manifest.ts";
import { today } from "./intentions.ts";

/** The socle directories copied whole into `.agents/`. */
const COPIED_TREES = ["agents/skills/"] as const;

/** Socle file → path inside the target, for the files copied one by one. */
const COPIED_FILES: ReadonlyArray<readonly [string, string]> = [
  [SOCLE.discipline, ".agents/discipline.md"],
  [SOCLE.methodology, ".agents/methodology.md"],
  [SOCLE.reference, ".agents/reference.md"],
  [SOCLE.workflow, ".agents/workflow.md"],
  // The TEMPLATE of the personal file, not the personal file itself: it is
  // socle text, committed like the rest, and it is what lets any dev — the
  // first one or the fifth — pose their own `.agents/user.md` with a copy, no
  // package and no network. `init` never writes `.agents/user.md`: a shared
  // installer has no business creating a personal, gitignored file.
  [SOCLE.userMdTemplate, ".agents/user.md.tpl"],
  [SOCLE.synthesisTemplate, ".agents/synthesis.md.tpl"],
  [SOCLE.specTemplate, "project-management/000-template.spec.md"],
  [SOCLE.workTemplate, "project-management/000-template.work.md"],
];

/** Where the task id script lands in the target. */
const TASK_ID_SCRIPT = "scripts/task-id.sh";

const EXECUTABLE_MODE = 0o755;

/** One file the installer copies from the package into the target. */
interface ManagedCopy {
  /** Relative to the package root. */
  readonly source: string;
  /** Relative to the target. */
  readonly relative: string;
  readonly mode?: number;
}

/**
 * The one list of what the installer copies. `managedSocleFiles`, the copy
 * itself and the pre-flight all read it, so they cannot drift apart.
 */
function managedCopies(): ManagedCopy[] {
  const copies: ManagedCopy[] = [];
  for (const socleFile of SOCLE_FILES) {
    if (!COPIED_TREES.some((prefix) => socleFile.startsWith(prefix))) continue;
    copies.push({
      source: `${SOCLE_ROOT}${socleFile}`,
      relative: `.agents/${socleFile.slice("agents/".length)}`,
    });
  }
  for (const [source, relative] of COPIED_FILES) {
    copies.push({ source, relative });
  }
  copies.push({
    source: SOCLE.taskIdScript,
    relative: TASK_ID_SCRIPT,
    mode: EXECUTABLE_MODE,
  });
  return copies;
}

async function writePackaged(
  copy: ManagedCopy,
  targetDir: string,
): Promise<void> {
  const destination = join(targetDir, copy.relative);
  await Deno.mkdir(dirname(destination), { recursive: true });
  await Deno.writeFile(destination, await readPackageFile(copy.source));
  if (copy.mode !== undefined) await Deno.chmod(destination, copy.mode);
}

/** Every file `copyManagedFiles` can write, as paths relative to the target. */
export function managedSocleFiles(): string[] {
  return managedCopies().map((copy) => copy.relative).sort();
}

/** Copies the managed files named in `only`, or every one of them. */
export async function copyManagedFiles(
  targetDir: string,
  only?: ReadonlySet<string>,
): Promise<void> {
  for (const copy of managedCopies()) {
    if (only && !only.has(copy.relative)) continue;
    await writePackaged(copy, targetDir);
  }
}

/**
 * Every path `init` may write, before it writes any. The adapter link
 * `.claude/skills` is chisel's own and points into `.agents/skills/`, so it is
 * left out. `CLAUDE.md` is in: one import line written through a link still
 * lands in a file chisel does not know.
 */
export function initWrites(): string[] {
  return [
    ...managedSocleFiles(),
    ".agents/project.md",
    MANIFEST_FILE,
    "AGENTS.md",
    "CLAUDE.md",
    "project-management/tasks",
    "project-management/archive",
    `project-management/${JOURNAL_NAME}`,
  ];
}

// Refuse to write through a symbolic link. A plain file write follows one, so
// a managed path that is a link — or sits under a linked directory — sends the
// write into a file chisel never installed: the project's own skill, kept
// somewhere else and linked in. Called before anything is written, with every
// path the command may write, so a refusal writes nothing at all.
export async function refuseLinkedPaths(
  targetDir: string,
  relatives: Iterable<string>,
): Promise<void> {
  const linked = await linkedPaths(targetDir, relatives);
  if (linked.length === 0) return;
  throw new ChiselError(
    `${targetDir}: these paths chisel writes are symbolic links, or sit under one, and ` +
      `writing them would change the files they point at:\n` +
      linked.map((path) => `  ${path}\n`).join("") +
      `Nothing was written. Replace each link by a copy of its target's content, or ` +
      `remove it, then run init again.`,
  );
}

const SKILLS_PREFIX = ".agents/skills/";

/**
 * The skills chisel has no record of installing that sit under a name it
 * ships: each directory holding a file the copy would overwrite with other
 * content. `tracked` is what the manifest lists. A skill identical to
 * chisel's is not one, and a linked path is not looked through: it has its
 * own refusal.
 */
export async function sameNameSkills(
  targetDir: string,
  tracked: Iterable<string>,
): Promise<string[]> {
  const known = new Set(tracked);
  const found = new Set<string>();
  for (const { source, relative } of managedCopies()) {
    if (!relative.startsWith(SKILLS_PREFIX) || known.has(relative)) continue;
    const path = join(targetDir, relative);
    if (!(await isFile(path))) continue;
    if ((await linkedPaths(targetDir, [relative])).length > 0) continue;
    const shipped = await sha256Bytes(await readPackageFile(source));
    if ((await sha256File(path)) === shipped) continue;
    const skill = relative.slice(SKILLS_PREFIX.length).split("/")[0];
    found.add(`${SKILLS_PREFIX}${skill}/`);
  }
  return [...found].sort();
}

/** Refuses to install over a skill of the same name, before any write. */
export async function refuseSameNameSkills(
  targetDir: string,
  tracked: Iterable<string>,
): Promise<void> {
  const skills = await sameNameSkills(targetDir, tracked);
  if (skills.length === 0) return;
  throw new ChiselError(
    `${targetDir}: chisel ships a skill under each of these names, has no record of ` +
      `installing these ones, and would overwrite them:\n` +
      skills.map((path) => `  ${path}\n`).join("") +
      `Nothing was written. Rename each one to keep both, or remove it to take ` +
      `chisel's, then run init again.`,
  );
}

// Say out loud that a skill chisel did not install is not chisel's. It is
// left strictly alone — not copied over, not managed, not reported by
// `check` — and the warning is what keeps "untouched" from looking like
// "adopted". The case that motivates it is real: another tool plants its own
// skill directory in `.agents/skills/`.
//
// The shipped socle alone cannot answer the question the warning asks. A skill
// retired upstream is absent from it and present on disk, and calling that
// directory a stranger's would be a lie chisel can disprove from its own
// records — so the previous manifest is consulted too: whatever it tracked,
// chisel installed.
export async function warnForeignSkills(
  targetDir: string,
  previouslyManaged: Iterable<string>,
): Promise<void> {
  const skillsDir = join(targetDir, ".agents", "skills");
  if (!(await isDirectory(skillsDir))) return;
  const chisels = new Set(
    SOCLE_FILES.filter((file) => file.startsWith("agents/skills/")).map((
      file,
    ) => file.slice("agents/skills/".length).split("/")[0]),
  );
  for (const name of previouslyManaged) {
    if (!name.startsWith(SKILLS_PREFIX)) continue;
    chisels.add(name.slice(SKILLS_PREFIX.length).split("/")[0]);
  }
  const present: string[] = [];
  for await (const entry of Deno.readDir(skillsDir)) present.push(entry.name);
  for (const name of present.sort()) {
    if (chisels.has(name)) continue;
    warn(
      `.agents/skills/${name} was not installed by chisel — leaving it alone ` +
        `(chisel neither updates nor manages it)`,
    );
  }
}

// Directories chisel creates in a target and keeps: an update that emptied one
// has retired a file, not un-installed the socle, and a skeleton with a hole in
// it would be the next surprise. Everything below them is fair game once empty
// — including the directories an older socle installed and this one does not
// (its two retired page directories under `.agents/`, `.claude/agents`,
// `.codex/agents`), which go with their last file unless something of the
// project's is in them.
const MANAGED_ROOTS: ReadonlySet<string> = new Set([
  ".agents",
  ".agents/skills",
  "project-management",
  "scripts",
]);

/**
 * Take the directories a removed file leaves behind with it, walking up and
 * stopping at the first one chisel owns. Emptiness is the whole licence: a
 * directory still holding anything — a file of the project's, a dotfile —
 * stays, and so does everything above it.
 */
export async function removeEmptyParents(
  targetDir: string,
  relative: string,
): Promise<void> {
  let current = dirname(relative);
  while (current !== "." && current !== "" && !MANAGED_ROOTS.has(current)) {
    try {
      await Deno.remove(join(targetDir, current));
    } catch {
      // Not empty, or already gone: nothing above it can be empty either.
      return;
    }
    current = dirname(current);
  }
}

/** Poses `.claude/skills` → `../.agents/skills`, or says why it did not. */
export async function linkClaudeSkills(targetDir: string): Promise<void> {
  const link = join(targetDir, ".claude", "skills");
  await Deno.mkdir(join(targetDir, ".claude"), { recursive: true });
  const current = await skillsLinkValue(targetDir);
  if (current !== null) {
    if (current !== SKILLS_LINK_VALUE) {
      warn(
        `${link} is a symlink to ${current}, not ${SKILLS_LINK_VALUE} — leaving it alone`,
      );
    }
    return;
  }
  if (await pathExists(link)) {
    warn(`${link} exists and is not a symlink — leaving it alone`);
    return;
  }
  await Deno.symlink(SKILLS_LINK_VALUE, link);
}

function blockLines(block: string): string[] {
  const lines = block.split("\n");
  if (lines.at(-1) === "") lines.pop();
  return lines;
}

/**
 * Create-or-update the `AGENTS.md` managed block. The title is only used when
 * the file does not exist yet. A file that has no markers gets the block
 * appended, separated from what was already there.
 */
export function agentsMdWithBlock(
  existing: string | null,
  projectTitle: string,
  block: string,
): string {
  const opened = `${BLOCK_BEGIN}\n${block}${BLOCK_END}\n`;
  if (existing === null) {
    return `# ${projectTitle} — agent instructions\n\n${opened}`;
  }
  if (!hasManagedBlockMarkers(existing)) {
    return `${existing}\n${opened}`;
  }
  const lines = existing.split("\n");
  if (lines.at(-1) === "") lines.pop();
  const rebuilt: string[] = [];
  let inside = false;
  for (const line of lines) {
    if (line === BLOCK_BEGIN) {
      rebuilt.push(BLOCK_BEGIN, ...blockLines(block));
      inside = true;
      continue;
    }
    if (line === BLOCK_END) {
      rebuilt.push(BLOCK_END);
      inside = false;
      continue;
    }
    if (!inside) rebuilt.push(line);
  }
  return `${rebuilt.join("\n")}\n`;
}

export async function writeAgentsMd(
  targetDir: string,
  projectTitle: string,
): Promise<void> {
  const path = join(targetDir, "AGENTS.md");
  const block = await readPackageText(SOCLE.agentsBlock);
  const existing = await readTextIfPresent(path);
  // Written by truncating in place, never by moving a temp file over it: a
  // fresh file would carry the temp file's private mode instead of the
  // target's own.
  await Deno.writeTextFile(
    path,
    agentsMdWithBlock(existing, projectTitle, block),
  );
}

/**
 * Ensure `CLAUDE.md` carries the import line, and touch nothing else. A file
 * whose last line has no newline of its own gets one first — otherwise the
 * import would land on the end of someone's sentence.
 */
export function claudeMdWithImport(existing: string | null): string {
  if (existing === null) return `${CLAUDE_IMPORT_LINE}\n`;
  if (existing.split("\n").includes(CLAUDE_IMPORT_LINE)) return existing;
  const separator = existing.endsWith("\n") || existing === "" ? "" : "\n";
  return `${existing}${separator}${CLAUDE_IMPORT_LINE}\n`;
}

export async function writeClaudeMd(targetDir: string): Promise<void> {
  const path = join(targetDir, "CLAUDE.md");
  const existing = await readTextIfPresent(path);
  const next = claudeMdWithImport(existing);
  if (next !== existing) await Deno.writeTextFile(path, next);
}

// Project-owned: tasks and archive created if missing; the journal written
// once, never again.
//
// Why the journal is called `JOURNAL.md`, why it is handwritten, and why §A of the
// glue — not this function — is where its path is declared: the glue template,
// section A. The rule is written there once and not re-argued here.
//
// What this function adds is a guard: a journal already sitting in the
// skeleton under its older name stops it. Two journals in one workspace is the
// incoherence the rename exists to prevent, and an installer has no business
// renaming a project's own file. It says so and names the skill that migrates
// properly. The guard is skeleton-local: it looks in `project-management/`,
// because that is the only place this function writes. A repo whose workspace
// lives elsewhere is the migration skill's business.
export async function ensureProjectManagementSkeleton(
  targetDir: string,
): Promise<void> {
  const pmRoot = join(targetDir, "project-management");
  await Deno.mkdir(join(pmRoot, "tasks"), { recursive: true });
  await Deno.mkdir(join(pmRoot, "archive"), { recursive: true });
  const journal = join(pmRoot, JOURNAL_NAME);
  if (await isFile(journal)) return;
  const legacy = await legacyJournalName(pmRoot);
  if (legacy !== null) {
    warn(
      `${targetDir}/project-management/${legacy} is the journal this repo ` +
        `already has, and the current socle names it ${JOURNAL_NAME} — leaving it alone ` +
        `rather than creating a second journal beside it. The intention ` +
        `0.2.0/journal-is-journal-md renames it and updates the project glue.`,
    );
    return;
  }
  await Deno.writeTextFile(
    journal,
    [
      "# Journal",
      "",
      "Project history, newest first. Written by hand, one dated entry per",
      "task — never generated.",
      "",
      `## ${today()}`,
      "",
      "- chisel init: installed the dev-workflow socle.",
      "",
    ].join("\n"),
  );
}

// The first version's layer: `.agents/rules/` and `.agents/workflows.md`.
// Copying the current socle in beside them would leave TWO normative
// discourses in one repo, with the old one still cited by whatever pointed at
// it — and `check` stays silent, because chisel never managed those files. So
// `update` stages instead of copying when it finds them. Reads only.
export async function v1LayoutFound(targetDir: string): Promise<string[]> {
  const found: string[] = [];
  if (await isDirectory(join(targetDir, ".agents", "rules"))) {
    found.push(".agents/rules/");
  }
  if (await isFile(join(targetDir, ".agents", "workflows.md"))) {
    found.push(".agents/workflows.md");
  }
  return found;
}

/**
 * Says that a `deno.lock` in a repo with no Deno configuration may come from
 * running chisel. Only the project knows, so chisel never touches the file.
 */
export async function mentionDenoLock(targetDir: string): Promise<void> {
  if (!(await pathExists(join(targetDir, "deno.lock")))) return;
  for (const config of ["deno.json", "deno.jsonc"]) {
    if (await pathExists(join(targetDir, config))) return;
  }
  reportLine(
    "deno.lock: Deno may have written it to run chisel — delete it if your " +
      "project does not use Deno",
  );
}
