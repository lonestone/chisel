// The `deno.lock` Deno leaves behind. Deno writes one in a repo that has a
// `package.json`, before chisel starts, to record chisel itself: in a repo
// that does not use Deno, that file is chisel's litter, and chisel takes it
// away.

import { join } from "@std/path";
import { reportLine } from "./report.ts";
import { pathExists } from "./target.ts";

const LOCK_FILE = "deno.lock";
const CHISEL_PACKAGE = "@lonestone/chisel";

/**
 * The keys such a lock may have. `workspace` is Deno's copy of what the repo's
 * `package.json` files ask for: it names packages, and locks none of them.
 */
const LOCK_KEYS: ReadonlySet<string> = new Set([
  "version",
  "specifiers",
  "jsr",
  "workspace",
]);

/** `@std/path` out of `@std/path@1.1.6`, `jsr:@std/path` or `jsr:@std/path@^1`. */
function packageName(reference: string): string {
  const name = reference.match(/^(?:jsr:)?(@[^/@]+\/[^/@]+)(?:@.*)?$/)?.[1];
  if (name === undefined) throw new Error(`not a JSR package: ${reference}`);
  return name;
}

/**
 * True when every package the lock holds is chisel, or one chisel depends on,
 * found by following `dependencies` from chisel's own entries. The version
 * counts: another version of a package chisel uses is the project's. A lock of
 * any other shape is not chisel's to judge: false.
 */
function holdsOnlyChisel(text: string): boolean {
  try {
    const lock = JSON.parse(text);
    if (Object.keys(lock).some((key) => !LOCK_KEYS.has(key))) return false;
    const packages: Record<string, { dependencies?: string[] }> = lock.jsr;
    const specifiers: Record<string, string> = lock.specifiers;
    const entries = Object.keys(packages);
    // Deno names a dependency by its range only when the lock holds several
    // versions of the package.
    const entriesOf = (reference: string): string[] => {
      const name = packageName(reference);
      const version = specifiers[reference];
      return version === undefined
        ? entries.filter((entry) => packageName(entry) === name)
        : [`${name}@${version}`];
    };
    const reached = new Set(entriesOf(CHISEL_PACKAGE));
    if (reached.size === 0) return false;
    for (const entry of reached) {
      for (const dependency of packages[entry].dependencies ?? []) {
        for (const next of entriesOf(dependency)) reached.add(next);
      }
    }
    return [...entries, ...Object.keys(specifiers).flatMap(entriesOf)]
      .every((entry) => reached.has(entry));
  } catch {
    return false;
  }
}

/**
 * Removes the target's `deno.lock` when only running chisel put it there.
 * Tidying never fails a command: a lock that cannot be read or removed stays.
 */
export async function removeOwnLock(targetDir: string): Promise<void> {
  const path = join(targetDir, LOCK_FILE);
  try {
    for (const config of ["deno.json", "deno.jsonc"]) {
      if (await pathExists(join(targetDir, config))) return;
    }
    if (!(await pathExists(path)) || !(await Deno.lstat(path)).isFile) return;
    if (!holdsOnlyChisel(await Deno.readTextFile(path))) return;
    await Deno.remove(path);
  } catch {
    return;
  }
  reportLine(`removed: ${LOCK_FILE} — Deno wrote it to run chisel`);
}
