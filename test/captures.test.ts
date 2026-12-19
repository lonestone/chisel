// The capture command of the visual-proof skill: a copy of another project's
// script, run by Node, never imported into Deno. The text checks always run;
// the Node checks run when Node 24.2 or later is there; the browser check
// runs only when CHISEL_TEST_PLAYWRIGHT names a playwright-core directory.

import {
  assert,
  assertEquals,
  assertMatch,
  assertStringIncludes,
} from "@std/assert";
import { join, toFileUrl } from "@std/path";
import { node, recentNode, REPO_ROOT } from "./helpers.ts";

const SCRIPT = join(
  REPO_ROOT,
  "socle",
  "agents",
  "skills",
  "visual-proof",
  "scripts",
  "captures.ts",
);

const NODE = recentNode();
const PLAYWRIGHT = Deno.env.get("CHISEL_TEST_PLAYWRIGHT");

// Why: the script is a copy of another project's, and every resync risks
// bringing back that machine's paths and names. Catches a shipped script that
// searches ~/projects, reads a Harness variable or names a private topic.
Deno.test("captures: the copy carries nothing of the machines it came from", async () => {
  const text = await Deno.readTextFile(SCRIPT);
  assert(!/['"]projects['"]/.test(text), "no search under ~/projects");
  assert(!text.includes("HARNESS_PLAYWRIGHT_WS"), "the variable is renamed");
  assertStringIncludes(text, "CHISEL_PLAYWRIGHT_WS");
  assert(!/harness captures/i.test(text), "no « harness captures »");
  assert(
    !text.includes("ContainersData") && !text.includes("obsidian"),
    "no vault path",
  );
  assert(
    !/Pierrick|lot3-|sujet captures-/.test(text),
    "no private name or topic of the machines it came from",
  );
});

// Why: an agent runs the command unseen and reads only its output. Catches a
// command that, called wrong, exits 0 with nothing captured, or fails with no
// line saying which command and what it expects.
Deno.test({
  name: "captures: a missing argument is a usage error under its own name",
  ignore: !NODE,
  async fn() {
    const result = await node([SCRIPT]);
    assertEquals(result.code, 1, result.stderr);
    assertMatch(result.stderr, /^captures : usage : node captures\.ts /);
  },
});

// Why: a machine with no local Chromium captures through a remote browser,
// named by this variable only. Catches the variable renamed back to its
// Harness name, or ignored: the command would fall back to a local browser
// that is not there.
Deno.test({
  name: "captures: CHISEL_PLAYWRIGHT_WS names the remote browser",
  ignore: !NODE,
  async fn() {
    const probe = `import { voieNavigateur } from ${
      JSON.stringify(toFileUrl(SCRIPT).href)
    };
console.log(JSON.stringify([
  voieNavigateur({ CHISEL_PLAYWRIGHT_WS: "ws://pw:3000" }),
  voieNavigateur({ HARNESS_PLAYWRIGHT_WS: "ws://pw:3000" }),
]));`;
    const result = await node(["--input-type=module", "-e", probe]);
    assertEquals(result.code, 0, result.stderr);
    assertEquals(JSON.parse(result.stdout), [
      { voie: "distant", ws: "ws://pw:3000" },
      { voie: "local" },
    ]);
  },
});

// Why: proofs never enter git, and --out may be a folder of the project.
// Catches captures left for git to commit, and a project's own .gitignore
// overwritten.
Deno.test({
  name:
    "captures: the --out folder hides itself from git, and keeps a .gitignore already there",
  ignore: !NODE,
  async fn() {
    const work = await Deno.makeTempDir({ prefix: "chisel-captures-" });
    try {
      // A Playwright whose launch always fails: capturer has made the folder
      // by then, and a failed launch retries with a cached Chromium too.
      const probe = `import { capturer } from ${
        JSON.stringify(toFileUrl(SCRIPT).href)
      };
const pw = { chromium: { launch: async () => { throw new Error("no browser here"); } } };
const base = { base: "http://127.0.0.1:9", chemins: ["/"], largeurs: [390], json: false, plein: false, sombre: false, clics: [] };
for (const out of process.argv.slice(1)) {
  await capturer({ ...base, out }, pw).catch(() => {});
}`;
      const fresh = join(work, "fresh", "nested");
      const kept = join(work, "kept");
      await Deno.mkdir(kept);
      await Deno.writeTextFile(join(kept, ".gitignore"), "mine\n");
      const env = { ...Deno.env.toObject() };
      delete env.CHISEL_PLAYWRIGHT_WS;
      const out = await new Deno.Command("node", {
        args: ["--input-type=module", "-e", probe, fresh, kept],
        env,
        clearEnv: true,
        stdout: "piped",
        stderr: "piped",
      }).output();
      assertEquals(
        out.code,
        0,
        new TextDecoder().decode(out.stderr),
      );
      assertEquals(
        await Deno.readTextFile(join(fresh, ".gitignore")),
        "*\n",
      );
      assertEquals(
        await Deno.readTextFile(join(kept, ".gitignore")),
        "mine\n",
      );
    } finally {
      await Deno.remove(work, { recursive: true });
    }
  },
});

function page(title: string, colour: string): string {
  return `<!doctype html><html><head><title>${title}</title></head>` +
    `<body style="margin:0;background:${colour}"><h1>${title}</h1></body></html>`;
}

// Why: the only check of the command's real work, in a real browser. Catches
// a command that stops capturing, stops comparing (no `change`, no diff map)
// or no longer says `identique` for a page that did not change.
Deno.test({
  name:
    "captures: a page captured twice gives the captures, a diff map and a report",
  ignore: !NODE || !PLAYWRIGHT,
  async fn() {
    const work = await Deno.makeTempDir({ prefix: "chisel-captures-" });
    try {
      await Deno.mkdir(join(work, "node_modules"));
      await Deno.symlink(
        PLAYWRIGHT!,
        join(work, "node_modules", "playwright-core"),
      );
      let body = page("Before", "#ffffff");
      const stop = new AbortController();
      const server = Deno.serve(
        { hostname: "127.0.0.1", port: 0, signal: stop.signal, onListen() {} },
        () =>
          new Response(body, {
            headers: { "content-type": "text/html; charset=utf-8" },
          }),
      );
      const base = `http://127.0.0.1:${server.addr.port}`;
      const capture = (out: string, ...more: string[]) =>
        node(
          [
            SCRIPT,
            base,
            "/",
            "--out",
            join(work, out),
            "--largeurs",
            "390",
            ...more,
          ],
          work,
        );
      try {
        const before = await capture("before", "--json");
        assertEquals(before.code, 0, before.stderr);
        assert(
          (await Deno.stat(join(work, "before", "accueil-390.png"))).isFile,
          "the first run writes the capture",
        );

        body = page("After", "#ffcc00");
        const after = await capture(
          "after",
          "--avant",
          join(work, "before"),
          "--json",
        );
        assertEquals(after.code, 0, after.stderr);
        const report = JSON.parse(after.stdout) as {
          diffs: { fichier: string; statut: string }[];
        };
        assertEquals(
          report.diffs.map((d) => [d.fichier, d.statut]),
          [["accueil-390.png", "change"]],
        );
        assert(
          (await Deno.stat(join(work, "after", "accueil-390.diff.png")))
            .isFile,
          "a changed screen gets its diff map",
        );

        const again = await capture("again", "--avant", join(work, "after"));
        assertEquals(again.code, 0, again.stderr);
        assertStringIncludes(again.stdout, "accueil-390.png : identique");
        assertStringIncludes(again.stdout, "sous-agent (skill visual-proof)");
      } finally {
        stop.abort();
        await server.finished;
      }
    } finally {
      await Deno.remove(work, { recursive: true });
    }
  },
});
