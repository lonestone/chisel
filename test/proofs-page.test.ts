// The proofs page of the visual-proof skill: one command that turns a proofs
// folder into one `proofs.html` and a text report. It is run by Node as a real
// process, on folders built here from small PNG-shaped files: the command
// never decodes an image, it reads two sizes in the header and compares bytes.
// Without Node 24.2 or later, these tests are skipped.

import {
  assert,
  assertEquals,
  assertMatch,
  assertNotMatch,
  assertStringIncludes,
} from "@std/assert";
import { encodeBase64 } from "@std/encoding/base64";
import { dirname, join } from "@std/path";
import {
  gitIn,
  node,
  recentNode,
  REPO_ROOT,
  snapshot,
  withRepo,
} from "./helpers.ts";

const SCRIPT = join(
  REPO_ROOT,
  "socle",
  "agents",
  "skills",
  "visual-proof",
  "scripts",
  "proofs-page.ts",
);
// A type-only import, so that `deno task check` type-checks the script too.
import type { Proofs } from "../socle/agents/skills/visual-proof/scripts/proofs-page.ts";

const NODE = recentNode();
export type { Proofs };

/** A PNG signature, an IHDR chunk with the size, then bytes that tell files apart. */
function png(width: number, height: number, tag: string): Uint8Array {
  const ihdr = new Uint8Array(25);
  const view = new DataView(ihdr.buffer);
  view.setUint32(0, 13);
  ihdr.set(new TextEncoder().encode("IHDR"), 4);
  view.setUint32(8, width);
  view.setUint32(12, height);
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  return new Uint8Array([
    ...signature,
    ...ihdr,
    ...new TextEncoder().encode(tag),
  ]);
}

async function put(
  folder: string,
  path: string,
  bytes: Uint8Array | string,
): Promise<void> {
  const file = join(folder, path);
  await Deno.mkdir(dirname(file), { recursive: true });
  if (typeof bytes === "string") await Deno.writeTextFile(file, bytes);
  else await Deno.writeFile(file, bytes);
}

const run = (...args: string[]) => node([SCRIPT, ...args]);

Deno.test({
  name:
    "proofs-page: a wrong call is an error under its own name and writes nothing",
  ignore: !NODE,
  fn: () =>
    withRepo(async (workspace) => {
      const none = await run();
      assertEquals(none.code, 1, none.stderr);
      assertMatch(none.stderr, /^proofs-page: /);

      const folder = await workspace.dir("empty.proofs");
      await put(folder, "before/notes.txt", "no capture here");
      const before = await snapshot(folder);
      const empty = await run(folder);
      assertEquals(empty.code, 1, empty.stderr);
      assertMatch(empty.stderr, /^proofs-page: .*no capture/);
      assertEquals(await snapshot(folder), before);

      const missing = await run(join(folder, "nowhere"));
      assertEquals(missing.code, 1, missing.stderr);
      assertMatch(missing.stderr, /^proofs-page: no such folder/);
    }),
});

Deno.test({
  name:
    "proofs-page: changed, new and identical screens, in order, and nothing for git to see",
  ignore: !NODE,
  fn: () =>
    withRepo(async (workspace) => {
      const repo = await workspace.dir("repo");
      await gitIn(repo, "init", "-q", "-b", "main");
      const folder = join(repo, "task.proofs");
      const homeBefore = png(390, 900, "home-before");
      const homeAfter = png(390, 900, "home-after");
      const homeMap = png(390, 900, "home-map");
      const stable = png(390, 900, "stable");
      const fresh = png(1280, 700, "fresh");
      await put(folder, "before/home.png", homeBefore);
      await put(folder, "after/home.png", homeAfter);
      await put(folder, "after/home.diff.png", homeMap);
      await put(folder, "before/stable.png", stable);
      await put(folder, "after/stable.png", stable);
      await put(folder, "after/fresh.png", fresh);

      const result = await run(folder);
      assertEquals(result.code, 0, result.stderr);
      assertEquals(
        result.stdout,
        [
          join(folder, "proofs.html"),
          "3 screens: 1 changed, 1 new, 1 identical.",
          "- changed: home (390×900 → 390×900)",
          "- new: fresh (after 1280×700)",
          "- identical: stable (390×900)",
          "",
        ].join("\n"),
      );

      const html = await Deno.readTextFile(join(folder, "proofs.html"));
      assertMatch(html, /<html lang="en">/);
      const place = (name: string) => html.indexOf(`data-screen="${name}"`);
      assert(place("home") > 0, "home is on the page");
      assert(place("home") < place("fresh"), "changed before new");
      assert(place("fresh") < place("stable"), "new before identical");

      const section = (name: string) =>
        html.match(
          new RegExp(`<details open data-screen="${name}"[\\s\\S]*?</details>`),
        )?.[0] ?? "";
      const images = (text: string) =>
        [...text.matchAll(/<img [^>]*src="data:image\/png;base64,([^"]+)"/g)]
          .map((match) => match[1]);
      assertEquals(images(section("home")), [
        encodeBase64(homeBefore),
        encodeBase64(homeAfter),
        encodeBase64(homeMap),
      ]);
      assertEquals(images(section("fresh")), [encodeBase64(fresh)]);
      assertStringIncludes(section("fresh"), "No before capture");

      const folded = html.match(
        /<details>(?:(?!<details)[\s\S])*?data-screen="stable"[\s\S]*?<\/details>/,
      )?.[0] ?? "";
      assertNotMatch(folded, /^<details open/);
      assertStringIncludes(folded, "1 identical");
      assertEquals(images(folded), [encodeBase64(stable)]);

      const addresses = [...html.matchAll(/(?:src|href)="([^"]*)"/g)]
        .map((match) => match[1]);
      assert(
        addresses.every((address) =>
          address.startsWith("data:image/png;base64,")
        ),
        `no other address: ${addresses.join(" ")}`,
      );
      assert(!html.includes("<script"), "no script");

      assertEquals(await gitIn(repo, "status", "--porcelain"), "");
      assertEquals(await Deno.readTextFile(join(folder, ".gitignore")), "*\n");
      assert(
        await Deno.stat(join(repo, ".gitignore")).then(() => false, () => true),
        "no .gitignore at the repo's root",
      );
    }),
});
