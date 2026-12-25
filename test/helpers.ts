// Helpers only: no test body lives here. Every test builds a throwaway repo
// from a fixture, runs the CLI on it as a real process, and reads the file
// tree that comes out — no mocks, no in-process shortcut.
//
// The fixtures under `test/fixtures/` are the oracle and are never mutated:
// every use goes through a copy under a temp root.

import { fromFileUrl, join } from "@std/path";
import { SOCLE_FILES } from "../src/socle-files.ts";

export const REPO_ROOT: string = fromFileUrl(new URL("../", import.meta.url));
export const ENTRY: string = join(REPO_ROOT, "src", "main.ts");
export const FIXTURES: string = join(REPO_ROOT, "test", "fixtures");
export const SOCLE: string = join(REPO_ROOT, "socle");

export interface CliResult {
  readonly code: number;
  readonly stdout: string;
  readonly stderr: string;
  /** Both streams together, the way a terminal shows them. */
  readonly output: string;
}

/**
 * Runs the CLI the way a user does: a separate process, through the real
 * entry module. Exit code, stdout and stderr are the ones that ship.
 */
export async function runChisel(
  args: string[],
  entry: string = ENTRY,
): Promise<CliResult> {
  const { code, stdout, stderr } = await new Deno.Command(Deno.execPath(), {
    args: ["run", "-A", entry, ...args],
    stdout: "piped",
    stderr: "piped",
  }).output();
  const decoder = new TextDecoder();
  const out = decoder.decode(stdout);
  const err = decoder.decode(stderr);
  return { code, stdout: out, stderr: err, output: out + err };
}

export interface Workspace {
  /** The temp root every repo of this test is built under. */
  readonly root: string;
  /** A raw copy of a fixture, untouched by chisel. */
  copy(fixture: string): Promise<string>;
  /**
   * A copy of a fixture with `chisel init --arranged` already run on it: a
   * repo chisel installed, whatever method the fixture carried before.
   */
  install(fixture: string): Promise<string>;
  /** An empty directory under the root, for a scratch file or a symlink. */
  dir(name: string): Promise<string>;
}

class TempWorkspace implements Workspace {
  #counter = 0;

  constructor(readonly root: string) {}

  async #freshPath(name: string): Promise<string> {
    this.#counter += 1;
    const path = join(this.root, `${this.#counter}-${name}`);
    await Deno.mkdir(path, { recursive: true });
    return path;
  }

  async copy(fixture: string): Promise<string> {
    const destination = await this.#freshPath(fixture);
    await copyTree(join(FIXTURES, fixture), destination);
    return destination;
  }

  async install(fixture: string): Promise<string> {
    const target = await this.copy(fixture);
    const result = await runChisel(["init", "--arranged", target]);
    if (result.code !== 0) {
      throw new Error(
        `priming \`chisel init\` failed for ${fixture}:\n${result.output}`,
      );
    }
    return target;
  }

  dir(name: string): Promise<string> {
    return this.#freshPath(name);
  }
}

/**
 * Gives a test its own temp root and takes it away again — unless the test
 * failed, in which case the repo is kept and its path printed, because a
 * failure whose evidence has been deleted costs an hour to reproduce.
 */
export async function withRepo(
  body: (workspace: Workspace) => Promise<void>,
): Promise<void> {
  const root = await Deno.makeTempDir({ prefix: "chisel-test-" });
  try {
    await body(new TempWorkspace(root));
  } catch (error) {
    console.error(`chisel test: kept the repo of this failing test at ${root}`);
    throw error;
  }
  await Deno.remove(root, { recursive: true });
}

export async function copyTree(
  source: string,
  destination: string,
): Promise<void> {
  await Deno.mkdir(destination, { recursive: true });
  for await (const entry of Deno.readDir(source)) {
    const from = join(source, entry.name);
    const to = join(destination, entry.name);
    if (entry.isDirectory) {
      await copyTree(from, to);
    } else if (entry.isSymlink) {
      await Deno.symlink(await Deno.readLink(from), to);
    } else {
      await Deno.copyFile(from, to);
    }
  }
}

const INSTALLED_ROOTS = [
  ".agents",
  ".claude",
  ".codex",
  "scripts",
  "project-management",
] as const;

/** The expected installed layout, from `test/fixtures/golden-tree.txt`. */
export async function goldenTree(): Promise<string[]> {
  const text = await Deno.readTextFile(
    join(REPO_ROOT, "test", "fixtures", "golden-tree.txt"),
  );
  return text.split("\n").filter((line) => line !== "");
}

/** True when nothing exists at the path; a dangling link counts as present. */
export async function absent(path: string): Promise<boolean> {
  return await Deno.lstat(path).then(() => false).catch(() => true);
}

/**
 * The installed layout, path by path — the tree chisel is responsible for,
 * root files left out. An exact comparison also catches an extra file, which
 * a list of existence assertions never does. Symlinks are listed and never
 * followed.
 */
export async function installedTree(targetDir: string): Promise<string[]> {
  const paths: string[] = [];
  async function walk(relative: string): Promise<void> {
    let info: Deno.FileInfo;
    try {
      info = await Deno.lstat(join(targetDir, relative));
    } catch {
      return;
    }
    paths.push(relative);
    if (!info.isDirectory) return;
    for await (const entry of Deno.readDir(join(targetDir, relative))) {
      await walk(`${relative}/${entry.name}`);
    }
  }
  for (const root of INSTALLED_ROOTS) await walk(root);
  return paths.sort();
}

export type SnapshotEntry = string;

/**
 * Every path under a directory with what it holds — a content hash for a
 * file, its own value for a symlink. Two snapshots comparing equal is the
 * assertion "nothing at all moved".
 */
export async function snapshot(
  directory: string,
): Promise<Record<string, SnapshotEntry>> {
  const entries: Record<string, SnapshotEntry> = {};
  async function walk(relative: string): Promise<void> {
    const absolute = relative === "" ? directory : join(directory, relative);
    for await (const entry of Deno.readDir(absolute)) {
      const child = relative === "" ? entry.name : `${relative}/${entry.name}`;
      if (entry.isSymlink) {
        entries[child] = `link:${await Deno.readLink(
          join(absolute, entry.name),
        )}`;
      } else if (entry.isDirectory) {
        entries[child] = "dir";
        await walk(child);
      } else {
        entries[child] = `file:${await hashOf(join(absolute, entry.name))}`;
      }
    }
  }
  await walk("");
  return entries;
}

async function hashOf(path: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    await Deno.readFile(path) as BufferSource,
  );
  return Array.from(new Uint8Array(digest)).map((byte) =>
    byte.toString(16).padStart(2, "0")
  ).join(
    "",
  );
}

export async function appendTo(path: string, text: string): Promise<void> {
  await Deno.writeTextFile(path, text, { append: true });
}

/** A test intention: a fixture, never one of the intentions chisel ships. */
export interface ExtraIntention {
  /** A version, or `unreleased`. */
  readonly release: string;
  /** The file name, `NN-<slug>.md` in a release, `<slug>.md` unreleased. */
  readonly file: string;
  readonly classification: string;
}

/** Writes `intention` under `socleDir`; returns its path relative to it. */
async function writeIntention(
  socleDir: string,
  intention: ExtraIntention,
): Promise<string> {
  const slug = intention.file.replace(/^\d+-/, "").replace(/\.md$/, "");
  const relative = `intentions/${intention.release}/${intention.file}`;
  await Deno.mkdir(join(socleDir, "intentions", intention.release), {
    recursive: true,
  });
  await Deno.writeTextFile(
    join(socleDir, relative),
    [
      "---",
      `id: ${intention.release}/${slug}`,
      `classification: ${intention.classification}`,
      "---",
      "",
      `# A test intention, ${slug}`,
      "",
    ].join("\n"),
  );
  return relative;
}

/** Writes a shipped list of `files` the way `deno fmt` leaves chisel's. */
async function writeSocleFiles(
  root: string,
  files: readonly string[],
): Promise<void> {
  await Deno.mkdir(join(root, "src"), { recursive: true });
  await Deno.writeTextFile(
    join(root, "src", "socle-files.ts"),
    [
      "export const SOCLE_FILES: readonly string[] = [",
      ...[...files].sort().map((file) => `  "${file}",`),
      "];",
      "",
    ].join("\n"),
  );
}

/** A release's intention in the shipped list: `intentions/<release>/<file>`. */
function isReleasedIntention(file: string): boolean {
  return /^intentions\/[^/]+\/[^/]+\.md$/.test(file);
}

/**
 * A copy of this package that ships the given test intentions. By default
 * they sit beside the real ones, for the cases no real release ships: a
 * pending `migration`, an `automatic` beside the real ones. With `only`, they
 * replace them, so that a test reads no intention chisel ships: what chisel
 * ships moves at every release. Returns the copy's entry module, for
 * `runChisel`.
 */
export async function packageWith(
  workspace: Workspace,
  extras: readonly ExtraIntention[],
  options: { only?: boolean } = {},
): Promise<string> {
  const root = await workspace.dir("package");
  await copyTree(join(REPO_ROOT, "src"), join(root, "src"));
  await copyTree(SOCLE, join(root, "socle"));
  await Deno.copyFile(join(REPO_ROOT, "deno.json"), join(root, "deno.json"));
  let kept: readonly string[] = SOCLE_FILES;
  if (options.only) {
    kept = SOCLE_FILES.filter((file) => !isReleasedIntention(file));
    for (const file of SOCLE_FILES.filter(isReleasedIntention)) {
      await Deno.remove(join(root, "socle", file));
    }
  }
  const added: string[] = [];
  for (const extra of extras) {
    added.push(await writeIntention(join(root, "socle"), extra));
  }
  await writeSocleFiles(root, [...kept, ...added]);
  return join(root, "src", "main.ts");
}

/**
 * An installed repo with a skill of its own named `tdd`: its manifest lists
 * no `tdd` file, and its `SKILL.md` is not chisel's.
 */
export async function repoWithOwnTdd(workspace: Workspace): Promise<string> {
  const target = await workspace.install("brownfield");
  const manifestFile = join(target, ".agents", ".chisel.json");
  const manifest = JSON.parse(await Deno.readTextFile(manifestFile));
  for (const path of Object.keys(manifest.managed)) {
    if (path.startsWith(".agents/skills/tdd/")) delete manifest.managed[path];
  }
  await Deno.writeTextFile(manifestFile, JSON.stringify(manifest));
  await Deno.writeTextFile(
    join(target, ".agents", "skills", "tdd", "SKILL.md"),
    "# Our own TDD\n",
  );
  return target;
}

/** Where a staged update leaves its workspace, inside the target. */
export const WORKSPACE = ".chisel-workspace";

/** A snapshot of everything but the workspace: the project's own files. */
export function outsideWorkspace(
  entries: Record<string, SnapshotEntry>,
): Record<string, SnapshotEntry> {
  return Object.fromEntries(
    Object.entries(entries).filter(([path]) =>
      path !== WORKSPACE && !path.startsWith(`${WORKSPACE}/`)
    ),
  );
}

/** Runs git in `root` and returns its output; a failure fails the test. */
export async function gitIn(root: string, ...args: string[]): Promise<string> {
  const result = await new Deno.Command("git", {
    args,
    cwd: root,
    stdout: "piped",
    stderr: "piped",
  }).output();
  if (!result.success) {
    throw new Error(
      `git ${args.join(" ")}: ${new TextDecoder().decode(result.stderr)}`,
    );
  }
  return new TextDecoder().decode(result.stdout);
}

/** Commits everything in `root` under `message`; returns the commit's id. */
export async function commitAll(
  root: string,
  message: string,
): Promise<string> {
  await gitIn(root, "add", "-A");
  await gitIn(
    root,
    "-c",
    "user.name=test",
    "-c",
    "user.email=test@example.invalid",
    "commit",
    "-qm",
    message,
  );
  return (await gitIn(root, "rev-parse", "HEAD")).trim();
}

/** The intentions of `intentionsRepo` when a test names none. */
export const FIXTURE_INTENTIONS: readonly ExtraIntention[] = [
  { release: "0.2.4", file: "01-first-move.md", classification: "automatic" },
  {
    release: "0.2.4",
    file: "02-second-move.md",
    classification: "informational",
  },
  { release: "unreleased", file: "a-move.md", classification: "migration" },
  {
    release: "unreleased",
    file: "b-notice.md",
    classification: "informational",
  },
];

/**
 * A git repo shaped like chisel's for the maintainer's release scripts: the
 * given test intentions under `socle/intentions/`, a shipped list naming
 * them, and a `deno.json` at `version`, committed once. It holds none of the
 * intentions chisel ships, which move at every release.
 */
export async function intentionsRepo(
  root: string,
  version: string,
  intentions: readonly ExtraIntention[] = FIXTURE_INTENTIONS,
): Promise<string> {
  const files: string[] = [];
  for (const intention of intentions) {
    files.push(await writeIntention(join(root, "socle"), intention));
  }
  await writeSocleFiles(root, files);
  await Deno.writeTextFile(
    join(root, "deno.json"),
    JSON.stringify({ version }),
  );
  await gitIn(root, "init", "-q", "-b", "main");
  await commitAll(root, "copy");
  return root;
}

/** True when a Node that runs TypeScript directly (24.2 or later) is on the PATH. */
export function recentNode(): boolean {
  try {
    const out = new Deno.Command("node", {
      args: ["--version"],
      stdout: "piped",
      stderr: "null",
    }).outputSync();
    if (!out.success) return false;
    const [major, minor] = new TextDecoder().decode(out.stdout).trim()
      .replace(/^v/, "").split(".").map(Number);
    return major > 24 || (major === 24 && minor >= 2);
  } catch {
    return false;
  }
}

/**
 * Runs `node` as a real process; exit code, stdout and stderr come back.
 * `env`, when given, is its whole environment.
 */
export async function node(
  args: string[],
  cwd?: string,
  env?: Record<string, string>,
): Promise<{ code: number; stdout: string; stderr: string }> {
  const out = await new Deno.Command("node", {
    args,
    cwd,
    env,
    clearEnv: env !== undefined,
    stdout: "piped",
    stderr: "piped",
  }).output();
  const decode = (bytes: Uint8Array) => new TextDecoder().decode(bytes);
  return {
    code: out.code,
    stdout: decode(out.stdout),
    stderr: decode(out.stderr),
  };
}
