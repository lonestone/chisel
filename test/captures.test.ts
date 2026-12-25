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
    assertMatch(result.stderr, /^captures: usage: node captures\.ts /);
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
    const probe = `import { browserRoute } from ${
      JSON.stringify(toFileUrl(SCRIPT).href)
    };
console.log(JSON.stringify([
  browserRoute({ CHISEL_PLAYWRIGHT_WS: "ws://pw:3000" }),
  browserRoute({ HARNESS_PLAYWRIGHT_WS: "ws://pw:3000" }),
]));`;
    const result = await node(["--input-type=module", "-e", probe]);
    assertEquals(result.code, 0, result.stderr);
    assertEquals(JSON.parse(result.stdout), [
      { route: "remote", ws: "ws://pw:3000" },
      { route: "local" },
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
      // A Playwright whose launch always fails: capture has made the folder
      // by then, and a failed launch retries with a cached Chromium too.
      const probe = `import { capture } from ${
        JSON.stringify(toFileUrl(SCRIPT).href)
      };
const pw = { chromium: { launch: async () => { throw new Error("no browser here"); } } };
const base = { base: "http://127.0.0.1:9", paths: ["/"], widths: [390], json: false, full: false, dark: false, clicks: [] };
for (const out of process.argv.slice(1)) {
  await capture({ ...base, out }, pw).catch(() => {});
}`;
      const fresh = join(work, "fresh", "nested");
      const kept = join(work, "kept");
      await Deno.mkdir(kept);
      await Deno.writeTextFile(join(kept, ".gitignore"), "mine\n");
      const env = { ...Deno.env.toObject() };
      delete env.CHISEL_PLAYWRIGHT_WS;
      const out = await node(
        ["--input-type=module", "-e", probe, fresh, kept],
        undefined,
        env,
      );
      assertEquals(out.code, 0, out.stderr);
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

// Why: the options changed language with no alias. Catches a command that
// silently ignores an option it no longer knows, or fails without the usage.
Deno.test({
  name:
    "captures: an option of the French version is refused with the usage line",
  ignore: !NODE,
  async fn() {
    const result = await node([
      SCRIPT,
      "http://127.0.0.1:9",
      "/",
      "--out",
      "x",
      "--largeurs",
      "390",
    ]);
    assertEquals(result.code, 1, result.stderr);
    assertStringIncludes(result.stderr, "unknown option: --largeurs");
    assertStringIncludes(result.stderr, "usage: node captures.ts");
  },
});

/**
 * Runs `body` in Node with a fake Playwright, whose pages never differ from the
 * before captures, and returns the JSON it prints. `body` has `shoot(options)`
 * and `w`, a temporary folder.
 */
async function withFakeBrowser(body: string): Promise<unknown> {
  const work = await Deno.makeTempDir({ prefix: "chisel-captures-" });
  try {
    const probe = `import { capture } from ${
      JSON.stringify(toFileUrl(SCRIPT).href)
    };
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
const seen = { hidden: 0, sideways: [], overflow: 0, height: 900, title: "T", pixels: 0, total: 1, w: 1, h: 1 };
const page = { on() {}, goto: async () => {}, evaluate: async () => seen, waitForTimeout: async () => {}, setViewportSize: async () => {}, screenshot: async ({ path }) => writeFileSync(path, "png") };
const pw = { chromium: { launch: async () => ({ newContext: async () => ({ newPage: async () => page, close: async () => {} }), close: async () => {} }) } };
const shoot = (options) => capture({ base: "http://127.0.0.1:9", paths: ["/"], widths: [390], json: false, full: false, dark: false, clicks: [], ...options }, pw);
const w = process.argv[1];
${body}`;
    const env = { ...Deno.env.toObject() };
    delete env.CHISEL_PLAYWRIGHT_WS;
    const out = await node(
      ["--input-type=module", "-e", probe, work],
      undefined,
      env,
    );
    assertEquals(out.code, 0, out.stderr);
    return JSON.parse(out.stdout);
  } finally {
    await Deno.remove(work, { recursive: true });
  }
}

// Why: a map left by an earlier run describes a capture that is gone, and the
// proofs page would show it. Catches a new capture that keeps the map of its
// screen, or removes the map of another.
Deno.test({
  name:
    "captures: a new capture removes the map of the same screen, and no other",
  ignore: !NODE,
  async fn() {
    const left = await withFakeBrowser(
      `mkdirSync(w + "/before"); writeFileSync(w + "/before/index-390.png", "png");
const left = [];
for (const before of [undefined, w + "/before"]) {
  const out = w + (before ? "/b" : "/a"); mkdirSync(out);
  for (const f of ["index-390.diff.png", "other-390.diff.png"]) writeFileSync(out + "/" + f, "old");
  await shoot({ out, before });
  left.push([existsSync(out + "/index-390.diff.png"), existsSync(out + "/other-390.diff.png")]);
}
console.log(JSON.stringify(left));`,
    );
    assertEquals(left, [
      [false, true],
      [false, true],
    ]);
  },
});

// Why: two screens with one file name lose a capture without a word. Catches a
// home page named like a page the site may have.
Deno.test({
  name: "captures: the home page and /home give two files",
  ignore: !NODE,
  async fn() {
    const shots = await withFakeBrowser(
      `await shoot({ out: w, paths: ["/", "/home"] });
console.log(JSON.stringify(["index", "home"].map((n) => existsSync(w + "/" + n + "-390.png"))));`,
    );
    assertEquals(shots, [true, true]);
  },
});

function page(title: string, colour: string): string {
  return `<!doctype html><html><head><title>${title}</title></head>` +
    `<body style="margin:0;background:${colour}"><h1>${title}</h1></body></html>`;
}

// Why: the only check of the command's real work, in a real browser. Catches
// a command that stops capturing, stops comparing (no `changed`, no diff map)
// or no longer says `identical` for a page that did not change.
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
            "--widths",
            "390",
            ...more,
          ],
          work,
        );
      try {
        const before = await capture("before", "--json");
        assertEquals(before.code, 0, before.stderr);
        assert(
          (await Deno.stat(join(work, "before", "index-390.png"))).isFile,
          "the first run writes the capture",
        );

        body = page("After", "#ffcc00");
        const after = await capture(
          "after",
          "--before",
          join(work, "before"),
          "--json",
        );
        assertEquals(after.code, 0, after.stderr);
        const report = JSON.parse(after.stdout) as {
          diffs: { file: string; status: string }[];
        };
        assertEquals(
          report.diffs.map((d) => [d.file, d.status]),
          [["index-390.png", "changed"]],
        );
        assert(
          (await Deno.stat(join(work, "after", "index-390.diff.png")))
            .isFile,
          "a changed screen gets its diff map",
        );

        const again = await capture("again", "--before", join(work, "after"));
        assertEquals(again.code, 0, again.stderr);
        assertStringIncludes(again.stdout, "index-390.png: identical");
        assertStringIncludes(again.stdout, "sub-agent (visual-proof skill)");
      } finally {
        stop.abort();
        await server.finished;
      }
    } finally {
      await Deno.remove(work, { recursive: true });
    }
  },
});
