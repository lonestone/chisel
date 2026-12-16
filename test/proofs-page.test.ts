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
import { basename, dirname, join } from "@std/path";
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
// Keeps the type-only import used, so that `deno task check` covers the script.
export type { Proofs };

/** The WCAG contrast ratio of two `rrggbb` colours. */
function contrast(a: string, b: string): number {
  const [light, dark] = [a, b].map((hex) => {
    const [red, green, blue] = [0, 2, 4].map((at) => {
      const value = parseInt(hex.slice(at, at + 2), 16) / 255;
      return value <= 0.03928
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  }).sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const images = (text: string) =>
  [...text.matchAll(/<img [^>]*src="data:image\/png;base64,([^"]+)"/g)]
    .map((match) => match[1]);

const section = (html: string, name: string) =>
  html.match(
    new RegExp(`<details open data-screen="${name}"[\\s\\S]*?</details>`),
  )?.[0] ?? "";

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
  name: "proofs-page: a folder given as . is titled by its own name",
  ignore: !NODE,
  fn: () =>
    withRepo(async (workspace) => {
      const folder = await workspace.dir("named.proofs");
      await put(folder, "after/home.png", png(390, 900, "home"));
      const result = await node([SCRIPT, "."], folder);
      assertEquals(result.code, 0, result.stderr);
      const html = await Deno.readTextFile(join(folder, "proofs.html"));
      const name = basename(folder);
      assertStringIncludes(html, `<title>${name}</title>`);
      assertStringIncludes(html, `<h1>${name}</h1>`);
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

      assertEquals(images(section(html, "home")), [
        encodeBase64(homeBefore),
        encodeBase64(homeAfter),
        encodeBase64(homeMap),
      ]);
      assertEquals(images(section(html, "fresh")), [encodeBase64(fresh)]);
      assertStringIncludes(section(html, "fresh"), "No before capture");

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
      const scripts = [...html.matchAll(/<script>(.*?)<\/script>/gs)];
      assertEquals(scripts.length, 1, "one inline script");
      new Function(scripts[0][1]); // throws when it does not parse

      // A control to see each image at its real size, whose image is not
      // written twice.
      const controls = [
        ...html.matchAll(/<button type="button" class="real-size"[^>]*>/g),
      ];
      assertEquals(controls.length, images(html).length);
      assertStringIncludes(
        html,
        'class="real-size" aria-label="Real size, Before: home"',
      );
      assertMatch(
        html,
        /<dialog id="viewer"[^>]*><button[^>]*>Back to the page/,
      );

      // Inside `crit preview` the iframe has a white backdrop: the page sets
      // its own background and text colours in both colour schemes.
      const schemes = [
        ...html.matchAll(/--paper: #(\w{6}); --ink: #(\w{6});/g),
      ];
      assertEquals(schemes.length, 2, "light and dark");
      for (const [, paper, ink] of schemes) {
        assert(contrast(paper, ink) >= 7, `${ink} on ${paper}`);
      }
      assertStringIncludes(html, "@media (prefers-color-scheme: dark)");
      assertMatch(
        html,
        /html, body \{[^}]*background: var\(--paper\);[^}]*color: var\(--ink\)/,
      );

      assertStringIncludes(html, "red is what changes");

      assertEquals(await gitIn(repo, "status", "--porcelain"), "");
      assertEquals(await Deno.readTextFile(join(folder, ".gitignore")), "*\n");
      assert(
        await Deno.stat(join(repo, ".gitignore")).then(() => false, () => true),
        "no .gitignore at the repo's root",
      );
    }),
});

Deno.test({
  name:
    "proofs-page: each case of the truth table says what the files say, no more",
  ignore: !NODE,
  fn: () =>
    withRepo(async (workspace) => {
      const folder = await workspace.dir("table.proofs");
      const longAgo = new Date(Date.now() - 3600 * 1000);

      // Bytes differ, no map: the page does not claim to know where.
      await put(folder, "before/nomap.png", png(390, 900, "nomap-before"));
      await put(folder, "after/nomap.png", png(390, 900, "nomap-after"));
      // Bytes differ, and the map is from an earlier run: not shown.
      await put(folder, "before/stale.png", png(390, 900, "stale-before"));
      await put(folder, "after/stale.png", png(390, 900, "stale-after"));
      await put(folder, "after/stale.diff.png", png(390, 900, "stale-map"));
      await Deno.utime(join(folder, "after/stale.diff.png"), longAgo, longAgo);
      // A file that is not a PNG: its size is unknown, nothing crashes.
      await put(folder, "before/broken.png", "not a png, one way");
      await put(folder, "after/broken.png", "not a png, another way");
      // The size changes, with a fresh map, and with a stale one.
      await put(folder, "before/sized.png", png(390, 2001, "sized-before"));
      await put(folder, "after/sized.png", png(390, 1958, "sized-after"));
      await put(folder, "after/sized.diff.png", png(390, 2001, "sized-map"));
      await put(folder, "before/sizednomap.png", png(390, 2001, "sn-before"));
      await put(folder, "after/sizednomap.png", png(390, 1958, "sn-after"));
      await put(folder, "before/sizedstale.png", png(390, 2001, "ss-before"));
      await put(folder, "after/sizedstale.png", png(390, 1958, "ss-after"));
      await put(folder, "after/sizedstale.diff.png", png(390, 2001, "ss-map"));
      await Deno.utime(
        join(folder, "after/sizedstale.diff.png"),
        longAgo,
        longAgo,
      );
      // Before only.
      await put(folder, "before/gone.png", png(390, 900, "gone"));
      // Same bytes, and a leftover map beside them.
      await put(folder, "before/same.png", png(390, 900, "same"));
      await put(folder, "after/same.png", png(390, 900, "same"));
      await put(folder, "after/same.diff.png", png(390, 900, "same-map"));
      // Files that are no screen.
      await put(folder, "README.md", "notes");
      await put(folder, "after/orphan.diff.png", png(390, 900, "orphan"));
      await put(folder, "before/x.diff.png", png(390, 900, "x"));
      await put(folder, "diff/y.png", png(390, 900, "y"));

      const expected = [
        join(folder, "proofs.html"),
        "8 screens: 3 size changed, 3 differs, 1 no after, 1 identical.",
        "- size changed: sized (390×2001 → 390×1958)",
        "- size changed: sizednomap (390×2001 → 390×1958; no diff map shows where)",
        "- size changed: sizedstale (390×2001 → 390×1958; the diff map is from an earlier run)",
        "- differs: broken (unknown size → unknown size; no diff map shows where)",
        "- differs: nomap (390×900 → 390×900; no diff map shows where)",
        "- differs: stale (390×900 → 390×900; the diff map is from an earlier run)",
        "- no after: gone (before 390×900)",
        "- identical: same (390×900)",
        "Left out of the page:",
        "- README.md",
        "- after/orphan.diff.png",
        "- after/same.diff.png",
        "- before/x.diff.png",
        "- diff/y.png",
        "",
      ].join("\n");
      const first = await run(folder);
      assertEquals(first.code, 0, first.stderr);
      assertEquals(first.stdout, expected);

      // A second run overwrites the page; its own files are not left out.
      const second = await run(folder);
      assertEquals(second.stdout, expected);

      const html = await Deno.readTextFile(join(folder, "proofs.html"));
      assertEquals(images(section(html, "sized")).length, 3);
      assertEquals(images(section(html, "sizedstale")).length, 2);
      assertEquals(images(section(html, "stale")).length, 2);
      assertEquals(images(section(html, "nomap")).length, 2);
      assertEquals(images(section(html, "gone")), [
        encodeBase64(png(390, 900, "gone")),
      ]);
      assertStringIncludes(section(html, "gone"), "No after capture");
      assertStringIncludes(section(html, "stale"), "from an earlier run");
      assertStringIncludes(section(html, "nomap"), "no diff map shows where");
      assertStringIncludes(html, "Left out of the page");
      assertStringIncludes(html, "after/orphan.diff.png");
      assert(
        !images(html).includes(encodeBase64(png(390, 900, "stale-map"))),
        "a map from an earlier run is not shown",
      );
      assert(
        !images(html).includes(encodeBase64(png(390, 900, "same-map"))),
        "a leftover map beside identical files is not shown",
      );
    }),
});

Deno.test({
  name:
    "proofs-page: a name is escaped wherever it lands, and folders of tests pair up",
  ignore: !NODE,
  fn: () =>
    withRepo(async (workspace) => {
      const folder = await workspace.dir("names.proofs");
      const name = `a<b&"c'd`;
      await put(folder, `before/${name}.png`, png(390, 900, "one"));
      await put(folder, `after/${name}.png`, png(390, 900, "two"));
      await put(folder, "before/spec-1/home.png", png(390, 900, "n-before"));
      await put(folder, "after/spec-1/home.png", png(390, 900, "n-after"));
      await put(folder, "after/spec-1/home.diff.png", png(390, 900, "n-map"));
      await put(folder, "notes/<i>.txt", "x");

      const result = await run(folder);
      assertEquals(result.code, 0, result.stderr);
      assertStringIncludes(
        result.stdout,
        "- changed: spec-1/home (390×900 → 390×900)\n",
      );
      assertStringIncludes(result.stdout, `- differs: ${name} (`);

      const html = await Deno.readTextFile(join(folder, "proofs.html"));
      assertStringIncludes(html, 'data-screen="a&#60;b&#38;&#34;c&#39;d"');
      assertStringIncludes(html, 'alt="Before: a&#60;b&#38;&#34;c&#39;d"');
      assertStringIncludes(html, "<li>notes/&#60;i&#62;.txt</li>");
      assert(!html.includes(name), "the raw name is nowhere on the page");
      assert(!html.includes("<i>"), "no markup came from a file name");
      assertEquals(
        images(
          html.match(
            /<details open data-screen="spec-1\/home"[\s\S]*?<\/details>/,
          )
            ?.[0] ?? "",
        ).length,
        3,
      );
    }),
});

Deno.test({
  name:
    "proofs-page: a recording is a link to the file beside the page, never embedded",
  ignore: !NODE,
  fn: () =>
    withRepo(async (workspace) => {
      const folder = await workspace.dir("videos.proofs");
      await put(folder, "after/home.png", png(390, 900, "home"));
      const clip = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 7, 7, 7, 7]);
      await put(folder, "rec/clip one.webm", clip);
      await put(folder, "a b/c#d.mp4", clip);

      const result = await run(folder);
      assertEquals(result.code, 0, result.stderr);
      assertEquals(
        result.stdout,
        [
          join(folder, "proofs.html"),
          "1 screen: 1 new.",
          "- new: home (after 390×900)",
          "Recordings:",
          "- a b/c#d.mp4",
          "- rec/clip one.webm",
          "",
        ].join("\n"),
      );

      const html = await Deno.readTextFile(join(folder, "proofs.html"));
      assertStringIncludes(
        html,
        '<video controls preload="metadata" src="rec/clip%20one.webm">',
      );
      assertStringIncludes(html, 'src="a%20b/c%23d.mp4"');
      assertStringIncludes(html, 'href="rec/clip%20one.webm"');
      assertStringIncludes(html, "beside the page");
      assert(!html.includes(encodeBase64(clip)), "no recording is embedded");
      assert(
        !html.includes("<li>rec/clip one.webm</li>"),
        "a recording is not a left-out file",
      );

      assert(!html.includes("red is what changes"), "no map, no map sentence");

      // A folder with recordings and no capture still gets a page.
      const only = await workspace.dir("only.proofs");
      await put(only, "clip.webm", clip);
      const alone = await run(only);
      assertEquals(alone.code, 0, alone.stderr);
      assertStringIncludes(
        alone.stdout,
        "0 screens.\nRecordings:\n- clip.webm",
      );
    }),
});

Deno.test({
  name:
    "proofs-page: a .gitignore that does not ignore everything is kept and warned about",
  ignore: !NODE,
  fn: () =>
    withRepo(async (workspace) => {
      const warning =
        "Warning: the .gitignore of this folder does not ignore everything; its files may enter git.";
      const open = await workspace.dir("open.proofs");
      await put(open, "after/home.png", png(390, 900, "home"));
      await put(open, ".gitignore", "*.tmp\n");
      const warned = await run(open);
      assertEquals(warned.code, 0, warned.stderr);
      assertEquals(warned.stdout.trimEnd().split("\n").at(-1), warning);
      assertEquals(
        await Deno.readTextFile(join(open, ".gitignore")),
        "*.tmp\n",
      );
      assert(
        !(await Deno.readTextFile(join(open, "proofs.html"))).includes(
          "Warning",
        ),
      );

      const closed = await workspace.dir("closed.proofs");
      await put(closed, "after/home.png", png(390, 900, "home"));
      await put(closed, ".gitignore", " *  \n");
      const quiet = await run(closed);
      assertEquals(quiet.code, 0, quiet.stderr);
      assert(!quiet.stdout.includes("Warning"));
    }),
});
