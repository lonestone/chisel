// chisel — install, update, and check the Lonestone dev-workflow socle (the
// `socle/` shipped inside this package) in a target repo.
//
// The entry does three things and no more: it reads the arguments, it maps a
// command to its module, and it turns an error into an exit code. Everything
// a command decides belongs to that command's own module.

import { check } from "./check.ts";
import { init } from "./init.ts";
import { removeOwnLock } from "./lock.ts";
import { packageVersion } from "./paths.ts";
import { parseRecordArgs, record } from "./record.ts";
import { ChiselError, UsageError } from "./report.ts";
import { update } from "./update.ts";

export function usage(): string {
  return [
    "chisel — install, update, and check the Lonestone dev-workflow socle",
    "",
    "Usage:",
    "  chisel init [target-dir]    copy the socle + adapters (default target-dir: .);",
    "                              a repo with a method of its own is staged instead",
    "  chisel init --arranged [target-dir]",
    "                              install once the setup skill has placed what init found",
    "  chisel update [target-dir]  refresh managed files + AGENTS.md block (default: .)",
    "  chisel check [target-dir]   report version, divergences and pending intentions; writes nothing,",
    "                              only takes away the deno.lock running it left",
    "  chisel record <id> --applied [target-dir]",
    '  chisel record <id> --skipped "<reason>" [target-dir]',
    "                              write one intention's result into the manifest",
    "  chisel --version            print the installed chisel version",
    "  chisel --help               show this message",
    "",
    "Exit codes:",
    "  0  the command did what it says",
    "  1  a refusal, a missing precondition, or a divergence or a pending",
    "     intention found by check",
    "  2  a usage error: an unknown command, or an argument too many",
    "  3  an agent has work to do: init or update staged .chisel-workspace/",
    "     instead of copying, and names the skill that takes it from there",
    "",
    "Requires Deno 2.6 or later. `deno x jsr:@lonestone/chisel` runs with every",
    "permission and no prompt, as npx would. `deno run jsr:@lonestone/chisel`",
    "asks for three: read and write inside the target directory (-R -W) and net",
    "access to jsr.io, where the packaged socle is read from (-N=jsr.io) — `-A`",
    "grants them all at once.",
  ].join("\n");
}

function targetOf(rest: string[]): string {
  if (rest.length > 1) {
    throw new UsageError(`unexpected extra argument: ${rest[1]}`);
  }
  return rest[0] ?? ".";
}

/**
 * Runs a command on a repo, then takes away the `deno.lock` Deno wrote to run
 * it, whether the command succeeded, staged a session or refused.
 */
async function inRepo(
  targetDir: string,
  command: () => Promise<number>,
): Promise<number> {
  try {
    return await command();
  } finally {
    await removeOwnLock(targetDir);
  }
}

export async function run(args: string[]): Promise<number> {
  const [command, ...rest] = args;
  switch (command) {
    case "init": {
      const arranged = rest.includes("--arranged");
      const target = targetOf(rest.filter((arg) => arg !== "--arranged"));
      return await inRepo(target, () => init(target, { arranged }));
    }
    case "update": {
      const target = targetOf(rest);
      return await inRepo(target, () => update(target));
    }
    case "check": {
      const target = targetOf(rest);
      return await inRepo(target, () => check(target));
    }
    case "record": {
      const request = parseRecordArgs(rest);
      return await inRepo(request.targetDir, () => record(request));
    }
    case "--version":
    case "version":
      if (rest.length > 0) {
        throw new UsageError(`unexpected extra argument: ${rest[0]}`);
      }
      console.log(await packageVersion());
      return 0;
    case undefined:
    case "":
    case "-h":
    case "--help":
    case "help":
      console.log(usage());
      return 0;
    default:
      throw new UsageError(`unknown command: ${command}`);
  }
}

export async function main(args: string[]): Promise<number> {
  try {
    return await run(args);
  } catch (error) {
    if (error instanceof UsageError) {
      console.error(`chisel: ${error.message}`);
      console.error(usage());
      return 2;
    }
    const message = error instanceof ChiselError || error instanceof Error
      ? error.message
      : String(error);
    console.error(`chisel: ${message}`);
    return 1;
  }
}

if (import.meta.main) {
  Deno.exit(await main(Deno.args));
}
