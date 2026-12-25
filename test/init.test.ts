// `init` and its neighbours: the full layout, a repo that predates chisel,
// a repo with nothing at all, running it twice, and the journal.

import {
  assert,
  assertEquals,
  assertNotEquals,
  assertStringIncludes,
} from "@std/assert";
import { join } from "@std/path";
import { glueItem, glueSection, parseGlue } from "../src/glue.ts";
import {
  goldenTree,
  installedTree,
  REPO_ROOT,
  runChisel,
  snapshot,
  withRepo,
  WORKSPACE,
} from "./helpers.ts";

const BLOCK_BEGIN = "<!-- chisel:begin -->";
const BLOCK_END = "<!-- chisel:end -->";

function managedBlockOf(agentsMd: string): string {
  const lines = agentsMd.split("\n");
  const begin = lines.indexOf(BLOCK_BEGIN);
  const end = lines.indexOf(BLOCK_END);
  return lines.slice(begin + 1, end).map((line) => `${line}\n`).join("");
}

function today(): string {
  const now = new Date();
  return [
    now.getFullYear(),
    `${now.getMonth() + 1}`.padStart(2, "0"),
    `${now.getDate()}`.padStart(2, "0"),
  ].join("-");
}

Deno.test("init: full layout and content preservation", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.copy("brownfield");

    const result = await runChisel(["init", "--arranged", target]);
    assertEquals(result.code, 0, `init exits 0\n${result.output}`);

    const tree = await installedTree(target);
    assert(
      tree.length > 40,
      `the compared tree is a real install, not an empty listing: ${tree.length}`,
    );
    assertEquals(
      tree,
      await goldenTree(),
      "the installed tree matches the golden layout",
    );

    assertEquals(
      await Deno.readLink(join(target, ".claude", "skills")),
      "../.agents/skills",
    );
    assert(
      (await Deno.stat(join(target, ".claude", "skills"))).isDirectory,
      "the link resolves",
    );
    const mode =
      (await Deno.stat(join(target, "scripts", "task-id.sh"))).mode ?? 0;
    assert((mode & 0o111) !== 0, "scripts/task-id.sh is executable");

    const claudeMd = await Deno.readTextFile(join(target, "CLAUDE.md"));
    const agentsMd = await Deno.readTextFile(join(target, "AGENTS.md"));
    assert(
      claudeMd.split("\n").includes("@AGENTS.md"),
      "CLAUDE.md imports AGENTS.md",
    );
    assertStringIncludes(agentsMd, BLOCK_BEGIN);
    assertStringIncludes(agentsMd, BLOCK_END);

    assertStringIncludes(agentsMd, "# Acme Bookkeeper — agent instructions");
    assertStringIncludes(
      agentsMd,
      "Do not touch `legacy/` without asking Jane first.",
    );
    assertStringIncludes(claudeMd, "this project uses Ruby 3.2 and Sidekiq");
    assertStringIncludes(
      await Deno.readTextFile(join(target, "README.md")),
      "Internal payroll tool.",
    );

    assertEquals(
      managedBlockOf(agentsMd),
      await Deno.readTextFile(
        join(REPO_ROOT, "socle", "templates", "AGENTS-block.md"),
      ),
      "the rendered block matches the block template",
    );
    assertStringIncludes(agentsMd, ".agents/discipline.md");
    assertStringIncludes(agentsMd, ".agents/workflow.md");
    assert(
      !agentsMd.includes(".agents/rules/"),
      "the block no longer routes to the retired rules",
    );
  });
});

Deno.test("init: a CLAUDE.md whose last line has no newline keeps the import on its own line", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.copy("brownfield");
    const claudeMd = join(target, "CLAUDE.md");
    const lastLine = "the last line of this file has no trailing newline";
    await Deno.writeTextFile(claudeMd, `# Notes\n\n${lastLine}`);

    const result = await runChisel(["init", "--arranged", target]);
    assertEquals(result.code, 0, result.output);

    const lines = (await Deno.readTextFile(claudeMd)).split("\n");
    assert(lines.includes(lastLine), "the original last line survives whole");
    assert(lines.includes("@AGENTS.md"), "the import is a line of its own");
  });
});

Deno.test("idempotence: init twice changes nothing", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.copy("brownfield");
    assertEquals(
      (await runChisel(["init", "--arranged", target])).code,
      0,
      "first init exits 0",
    );
    const afterFirst = await snapshot(target);

    assertEquals(
      (await runChisel(["init", target])).code,
      0,
      "second init exits 0",
    );
    assertEquals(
      await snapshot(target),
      afterFirst,
      "init twice leaves the repo untouched",
    );

    const agentsMd = await Deno.readTextFile(join(target, "AGENTS.md"));
    assertEquals(
      agentsMd.split("\n").filter((line) => line === BLOCK_BEGIN).length,
      1,
      "a single managed block after two inits",
    );

    // A §E line a human deliberately unticked must not come back ticked.
    const gluePath = join(target, ".agents", "project.md");
    const unticked = (await Deno.readTextFile(gluePath)).replace(
      "- [x] `.claude/skills`",
      "- [ ] `.claude/skills`",
    );
    await Deno.writeTextFile(gluePath, unticked);

    assertEquals(
      (await runChisel(["init", target])).code,
      0,
      "third init exits 0",
    );
    assertStringIncludes(
      await Deno.readTextFile(gluePath),
      "- [ ] `.claude/skills`",
      "the hand-unticked line survives re-init",
    );
  });
});

Deno.test("boilerplate: the same installed tree whatever the repo was", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.copy("boilerplate");

    const result = await runChisel(["init", target]);
    assertEquals(result.code, 0, result.output);

    const tree = await installedTree(target);
    assert(
      tree.length > 40,
      `the compared tree is a real install: ${tree.length}`,
    );
    assertEquals(
      tree,
      await goldenTree(),
      "the same golden tree as a brownfield repo",
    );
    assertStringIncludes(
      await Deno.readTextFile(join(target, "AGENTS.md")),
      "agent instructions",
      "AGENTS.md created with the project title",
    );
    assert(
      await Deno.stat(join(target, "apps", "documentation", "README.md")).then(
        () => true,
      ),
      "apps/documentation untouched",
    );
    assertStringIncludes(
      await Deno.readTextFile(join(target, "package.json")),
      '"lint"',
    );
  });
});

Deno.test("journal: written once, and never beside a journal the repo already has", async () => {
  await withRepo(async (workspace) => {
    // (a) A repo with no journal gets one, dated today, with one entry.
    const fresh = await workspace.copy("brownfield");
    assertEquals((await runChisel(["init", "--arranged", fresh])).code, 0);
    const journal = await Deno.readTextFile(
      join(fresh, "project-management", "JOURNAL.md"),
    );
    assertStringIncludes(journal, `## ${today()}`);
    assertEquals(
      journal.split("\n").filter((line) => line.startsWith("- ")).length,
      1,
      "one entry, not a generated list",
    );

    // (b) A repo that already has its own journal keeps it, is warned, and
    // gets its brand-new glue pointed at the file that exists.
    const legacy = await workspace.dir("repo-with-changelog");
    await Deno.mkdir(join(legacy, "project-management"));
    await Deno.writeTextFile(
      join(legacy, "project-management", "CHANGELOG.md"),
      "# Changelog\n\n## 2026-01-01\n\n- the journal this repo already had\n",
    );
    const warned = await runChisel(["init", "--arranged", legacy]);
    assertEquals(warned.code, 0, warned.output);
    assertStringIncludes(warned.stderr, "project-management/CHANGELOG.md");
    assertStringIncludes(warned.stderr, "0.2.0/journal-is-journal-md");
    assertEquals(
      await Deno.stat(join(legacy, "project-management", "JOURNAL.md")).then(
        () => true,
      ).catch(() => false),
      false,
      "no second journal was created",
    );
    assertStringIncludes(
      await Deno.readTextFile(join(legacy, ".agents", "project.md")),
      "- **Journal:** `/project-management/CHANGELOG.md`",
      "§A points at the journal the repo has",
    );

    // (b') The name a 0.1.x install gave its journal counts as one too.
    const logged = await workspace.dir("repo-with-log");
    await Deno.mkdir(join(logged, "project-management"));
    await Deno.writeTextFile(
      join(logged, "project-management", "LOG.md"),
      "# Log\n\n## 2026-09-10\n\n- chisel init: installed the dev-workflow socle.\n",
    );
    const loggedRun = await runChisel(["init", "--arranged", logged]);
    assertEquals(loggedRun.code, 0, loggedRun.output);
    assertStringIncludes(loggedRun.stderr, "project-management/LOG.md");
    assertEquals(
      await Deno.stat(join(logged, "project-management", "JOURNAL.md")).then(
        () => true,
      ).catch(() => false),
      false,
      "no second journal beside LOG.md",
    );
    assertStringIncludes(
      await Deno.readTextFile(join(logged, ".agents", "project.md")),
      "- **Journal:** `/project-management/LOG.md`",
      "§A points at LOG.md",
    );

    // (c) A journal that exists is never rewritten.
    const handWritten = `${await Deno.readTextFile(
      join(fresh, "project-management", "JOURNAL.md"),
    )}\n## 2099-01-01\n\n- written by hand, must survive\n`;
    await Deno.writeTextFile(
      join(fresh, "project-management", "JOURNAL.md"),
      handWritten,
    );
    assertEquals((await runChisel(["init", fresh])).code, 0);
    assertEquals(
      await Deno.readTextFile(join(fresh, "project-management", "JOURNAL.md")),
      handWritten,
      "a pre-existing journal is left byte for byte",
    );
    assertNotEquals(handWritten, journal);
  });
});

Deno.test("init: the review section and the synthesis template are installed", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.copy("boilerplate");
    const result = await runChisel(["init", target]);
    assertEquals(result.code, 0, result.output);

    assert(
      (await Deno.stat(join(target, ".agents", "synthesis.md.tpl"))).isFile,
      "the synthesis template is installed",
    );
    const glue = parseGlue(
      await Deno.readTextFile(join(target, ".agents", "project.md")),
    );
    assertEquals(
      glueItem(glueSection(glue, "J"), "Default depth")?.value,
      "full",
      "§J declares a default review depth",
    );
    assertEquals(
      glueItem(glueSection(glue, "J"), "Captures floor")?.value,
      "on",
      "§J declares the captures floor",
    );
    for (
      const label of [
        "E2E command",
        "Recording command",
        "Screenshot command",
        "Proofs folder",
      ]
    ) {
      assert(
        glueItem(glueSection(glue, "J"), label) !== undefined,
        `§J declares the ${label} line`,
      );
    }
  });
});

// Why: the human reads that line to know what is in place. Catches `init`
// calling ready a `.claude/skills` that stays the project's own directory.
Deno.test("init: the last line does not call ready a .claude/skills it did not place", async () => {
  await withRepo(async (workspace) => {
    const readyLine = (stdout: string) =>
      stdout.split("\n").find((line) => line.includes("ready")) ?? "";
    const own = await workspace.dir("own-skills");
    await Deno.mkdir(join(own, ".claude", "skills"), { recursive: true });

    const kept = await runChisel(["init", "--arranged", own]);
    assertEquals(kept.code, 0, kept.output);
    assertStringIncludes(readyLine(kept.stdout), "AGENTS.md");
    assert(!readyLine(kept.stdout).includes(".claude/skills"), kept.stdout);
    assertStringIncludes(
      kept.stdout.trimEnd().split("\n").at(-1) ?? "",
      ".claude/skills",
    );

    const placed = await runChisel(["init", await workspace.dir("empty")]);
    assertEquals(placed.code, 0, placed.output);
    assertStringIncludes(readyLine(placed.stdout), ".claude/skills");
  });
});

// Why: Deno may leave a `deno.lock` in a repo that does not use it, and only
// the human knows whose it is. Catches a command that keeps silent about it,
// touches it, or speaks of it in a Deno repo.
Deno.test("init: init and update mention a deno.lock, and leave it alone", async () => {
  await withRepo(async (workspace) => {
    const target = await workspace.copy("brownfield");
    const lock = join(target, "deno.lock");
    await Deno.writeTextFile(lock, "a lock\n");
    const mentions = async (args: string[], code: number) => {
      const result = await runChisel([...args, target]);
      assertEquals(result.code, code, `${args.join(" ")}\n${result.output}`);
      assertEquals(await Deno.readTextFile(lock), "a lock\n");
      return result.stdout.includes("deno.lock");
    };

    assert(await mentions(["init"], 3), "a staged init");
    await Deno.remove(join(target, WORKSPACE), { recursive: true });
    assert(await mentions(["init", "--arranged"], 0), "init");
    assert(await mentions(["update"], 0), "update");
    assert(!await mentions(["check"], 0), "check says nothing of it");

    for (const config of ["deno.json", "deno.jsonc"]) {
      await Deno.writeTextFile(join(target, config), "{}\n");
      assert(!await mentions(["init"], 0), `init with a ${config}`);
      assert(!await mentions(["update"], 0), `update with a ${config}`);
      await Deno.remove(join(target, config));
    }

    await Deno.remove(join(target, ".agents", ".chisel.json"));
    assert(await mentions(["update"], 3), "a staged update");
  });
});
