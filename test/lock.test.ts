// The `deno.lock` Deno writes to run chisel: taken away from a repo that does
// not use Deno, left alone in every other case.

import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import {
  absent,
  appendTo,
  packageWith,
  runChisel,
  withRepo,
} from "./helpers.ts";

/**
 * The lock running chisel leaves in a repo whose `package.json` has a
 * dependency: chisel, what it depends on, and Deno's copy of that
 * `package.json`. `more` adds packages and top-level keys to it.
 */
function lockText(
  more: { jsr?: Record<string, unknown>; keys?: Record<string, unknown> } = {},
): string {
  return JSON.stringify(
    {
      version: "5",
      specifiers: {
        "jsr:@lonestone/chisel@*": "0.5.0",
        "jsr:@std/path@^1.1.6": "1.1.6",
        "jsr:@std/internal@^1.0.14": "1.0.14",
      },
      jsr: {
        "@lonestone/chisel@0.5.0": { dependencies: ["jsr:@std/path@^1.1.6"] },
        "@std/path@1.1.6": { dependencies: ["jsr:@std/internal@^1.0.14"] },
        "@std/internal@1.0.14": {},
        ...more.jsr,
      },
      workspace: { packageJson: { dependencies: ["npm:left-pad@1"] } },
      ...more.keys,
    },
    null,
    2,
  ) + "\n";
}

const LOCK = "deno.lock";

// Why: a repo that does not use Deno finds a file it never asked for after
// each command. Catches a command that leaves it, on success or not.
Deno.test("lock: init, update, check and record take away the deno.lock that running chisel made", async () => {
  await withRepo(async (workspace) => {
    const entry = await packageWith(workspace, [
      {
        release: "unreleased",
        file: "a-move.md",
        classification: "informational",
      },
    ]);
    const target = await workspace.copy("brownfield");
    const staged = await workspace.copy("brownfield");
    const runs: [string, string[], number][] = [
      [target, ["init", "--arranged", target], 0],
      [target, ["update", target], 0],
      [target, ["check", target], 0],
      [target, ["record", "unreleased/a-move", "--applied", target], 0],
      [staged, ["init", staged], 3],
    ];
    for (const [repo, args, code] of runs) {
      await Deno.writeTextFile(join(repo, LOCK), lockText());
      const result = await runChisel(args, entry);
      assertEquals(result.code, code, `${args[0]}\n${result.output}`);
      assert(await absent(join(repo, LOCK)), `${args[0]} left the lock`);
    }

    await appendTo(join(target, ".agents", "discipline.md"), "drift\n");
    await Deno.writeTextFile(join(target, LOCK), lockText());
    const drifted = await runChisel(["check", target], entry);
    assertEquals(drifted.code, 1, drifted.output);
    assert(await absent(join(target, LOCK)), "a check that finds drift");
  });
});

// Why: a lock that holds more than chisel belongs to the project. Catches a
// lock of the project's deleted.
Deno.test("lock: a deno.lock that holds anything else stays byte-identical", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.install("brownfield");
    const others = [
      lockText({ jsr: { "@std/fs@1.0.0": {} } }),
      lockText({ keys: { npm: { "left-pad@1.3.0": {} } } }),
      JSON.stringify({
        version: "5",
        specifiers: { "jsr:@std/path@^1.1.6": "1.1.6" },
        jsr: { "@std/path@1.1.6": {} },
      }),
      "{ not json\n",
    ];
    for (const text of others) {
      await Deno.writeTextFile(join(target, LOCK), text);
      const result = await runChisel(["check", target]);
      assertEquals(result.code, 0, result.output);
      assertEquals(await Deno.readTextFile(join(target, LOCK)), text);
    }
  });
});

// Why: in a Deno repo the lock is the project's, whatever it holds.
Deno.test("lock: a Deno repo keeps its deno.lock", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.install("brownfield");
    for (const config of ["deno.json", "deno.jsonc"]) {
      await Deno.writeTextFile(join(target, config), "{}\n");
      await Deno.writeTextFile(join(target, LOCK), lockText());
      const result = await runChisel(["check", target]);
      assertEquals(result.code, 0, result.output);
      assertEquals(await Deno.readTextFile(join(target, LOCK)), lockText());
      await Deno.remove(join(target, config));
    }
  });
});

// Why: tidying is no part of what a command answers. Catches a `check` that
// fails in CI because it could not remove a file.
Deno.test({
  name: "lock: a deno.lock that cannot be removed changes nothing",
  // Root removes a file from a read-only folder.
  ignore: Deno.uid() === 0,
  async fn() {
    await withRepo(async (workspace) => {
      const target = await workspace.install("brownfield");
      await Deno.writeTextFile(join(target, LOCK), lockText());
      await Deno.chmod(target, 0o555);
      try {
        const result = await runChisel(["check", target]);
        assertEquals(result.code, 0, result.output);
        assertEquals(await Deno.readTextFile(join(target, LOCK)), lockText());
      } finally {
        await Deno.chmod(target, 0o755);
      }
    });
  },
});
