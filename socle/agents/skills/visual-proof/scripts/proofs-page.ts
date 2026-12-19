#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// proofs-page: turn a proofs folder (before/ and after/ captures, diff maps,
// recordings) into one proofs.html a human opens to look, and a text report
// an agent can quote without opening any image. The page holds its images
// inline, so it moves alone; it reads the files only, never the output of
// captures.ts. Writes nothing when the folder holds no capture and no video.
//
// Usage:
//   node proofs-page.ts <proofs folder>

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { argv, exit } from "node:process";
import { basename, join, relative, resolve } from "node:path";

export type Size = { width: number; height: number };
export type Status = "changed" | "size-changed" | "differs" | "new" | "no-after" | "identical";
export type Screen = {
  name: string;
  status: Status;
  before?: string;
  after?: string;
  map?: string;
  staleMap?: string; // a diff map from an earlier run: never shown, only mentioned
  beforeSize?: Size;
  afterSize?: Size;
};
export type Proofs = { screens: Screen[]; videos: string[]; leftOut: string[] };

// Label and order of every status, in one place.
const STATUSES: { status: Status; label: string }[] = [
  { status: "changed", label: "changed" },
  { status: "size-changed", label: "size changed" },
  { status: "differs", label: "differs" },
  { status: "new", label: "new" },
  { status: "no-after", label: "no after" },
  { status: "identical", label: "identical" },
];
const labelOf = (status: Status): string => STATUSES.find((s) => s.status === status)!.label;
const rankOf = (status: Status): number => STATUSES.findIndex((s) => s.status === status);

const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

export function pngSize(bytes: Uint8Array): Size | undefined {
  if (bytes.length < 24) return undefined;
  if (!SIGNATURE.every((byte, i) => bytes[i] === byte)) return undefined;
  if (String.fromCharCode(...bytes.slice(12, 16)) !== "IHDR") return undefined;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return { width: view.getUint32(16), height: view.getUint32(20) };
}

const sameBytes = (a: Uint8Array, b: Uint8Array): boolean => Buffer.compare(a, b) === 0;

// A map written by captures.ts comes after all its captures, so an honest one
// is never older than its pair. A second of slack absorbs files written in any
// order by a checkout or a copy. The guess relies on file times: a copy that
// resets them (`cp -r`) can make an old map look fresh, so copy a proofs
// folder with `cp -a`.
const MAP_SLACK_MS = 1000;

export function readProofs(folder: string): Proofs {
  if (!existsSync(folder) || !statSync(folder).isDirectory()) throw new Error(`no such folder: ${folder}`);
  const files = readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(folder, join(entry.parentPath, entry.name)).split("\\").join("/"));
  const under = (dir: string) => files.filter((f) => f.startsWith(`${dir}/`) && f.endsWith(".png") && !f.endsWith(".diff.png")).map((f) => f.slice(dir.length + 1, -4));
  const names = [...new Set([...under("before"), ...under("after")])];
  const shown = new Set<string>();
  const mtime = (path: string) => statSync(join(folder, path)).mtimeMs;
  const screens: Screen[] = names.map((name) => {
    const before = `before/${name}.png`;
    const after = `after/${name}.png`;
    const hasBefore = files.includes(before);
    const hasAfter = files.includes(after);
    shown.add(before).add(after);
    if (!hasBefore) return { name, status: "new", after, afterSize: pngSize(readFileSync(join(folder, after))) };
    if (!hasAfter) return { name, status: "no-after", before, beforeSize: pngSize(readFileSync(join(folder, before))) };
    const b = readFileSync(join(folder, before));
    const a = readFileSync(join(folder, after));
    const screen: Screen = { name, status: "differs", before, after, beforeSize: pngSize(b), afterSize: pngSize(a) };
    if (sameBytes(a, b)) {
      screen.status = "identical";
      return screen;
    }
    const map = `after/${name}.diff.png`;
    if (files.includes(map)) {
      shown.add(map);
      if (mtime(map) >= Math.max(mtime(before), mtime(after)) - MAP_SLACK_MS) screen.map = map;
      else screen.staleMap = map;
    }
    const sizeDiffers = screen.beforeSize && screen.afterSize && (screen.beforeSize.width !== screen.afterSize.width || screen.beforeSize.height !== screen.afterSize.height);
    if (sizeDiffers) screen.status = "size-changed";
    else if (screen.map) screen.status = "changed";
    return screen;
  });
  screens.sort((x, y) => rankOf(x.status) - rankOf(y.status) || x.name.localeCompare(y.name, "en", { numeric: true }));
  const videos = files.filter((f) => /\.(webm|mp4)$/i.test(f)).sort();
  const leftOut = files.filter((f) => !shown.has(f) && !videos.includes(f) && f !== "proofs.html" && basename(f) !== ".gitignore").sort();
  return { screens, videos, leftOut };
}

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function dataUri(folder: string, path: string): string {
  return `data:image/png;base64,${readFileSync(join(folder, path)).toString("base64")}`;
}

function figure(folder: string, caption: string, path: string | undefined, name: string, absent: string): string {
  if (!path) return `<figure><figcaption>${caption}</figcaption><p>${absent}</p></figure>`;
  const control = `<button type="button" class="real-size" aria-label="${escapeHtml(`Real size, ${caption}: ${name}`)}">Real size</button>`;
  return `<figure><figcaption>${caption} ${control}</figcaption><img alt="${escapeHtml(`${caption}: ${name}`)}" src="${dataUri(folder, path)}"></figure>`;
}

const sizeText = (size: Size | undefined): string => (size ? `${size.width}×${size.height}` : "unknown size");

function counts(screens: Screen[]): string {
  const parts = STATUSES.map(({ status, label }) => ({ n: screens.filter((s) => s.status === status).length, label })).filter((p) => p.n > 0);
  const noun = screens.length === 1 ? "screen" : "screens";
  return `${screens.length} ${noun}${parts.length ? `: ${parts.map((p) => `${p.n} ${p.label}`).join(", ")}` : ""}.`;
}

// Shows one image at its real size, over the page; any click closes it. It
// listens on the window, in the capture phase, because `crit preview` opens in
// comment mode, where its own script takes every click and every Enter or Space:
// the page's controls, a closed fold and a recording's link answer first, and a
// click anywhere else on the page still leaves a comment.
const VIEWER = `<dialog id="viewer" aria-label="Image at its real size"><button type="button">Back to the page</button></dialog>
<script>
const viewer = document.getElementById("viewer");
const own = (event) => viewer.open || event.target.closest("button.real-size, details:not([open]) > summary, a[href]");
addEventListener("click", (event) => {
  if (!own(event)) return;
  event.stopPropagation();
  if (viewer.open) return viewer.close();
  const control = event.target.closest("button.real-size");
  if (!control) return;
  const { src, alt } = control.closest("figure").querySelector("img");
  viewer.append(Object.assign(new Image(), { src, alt }));
  control.focus(); // crit cancels the mouse press that would focus it; closing returns here
  viewer.showModal();
  viewer.scrollTo(0, 0);
}, true);
addEventListener("keydown", (event) => {
  if (viewer.open || (["Enter", " "].includes(event.key) && own(event))) event.stopPropagation();
}, true);
viewer.addEventListener("close", () => viewer.querySelector("img").remove());
</script>`;

export function renderPage(folder: string, proofs: Proofs): string {
  const open = proofs.screens.filter((s) => s.status !== "identical");
  const identical = proofs.screens.filter((s) => s.status === "identical");
  const sections = open.map((s) =>
    `<details open data-screen="${escapeHtml(s.name)}" data-status="${s.status}">` +
    `<summary>${escapeHtml(s.name)} <span class="badge">${labelOf(s.status)}</span></summary>` +
    `<p>${escapeHtml(sizeLine(s))}</p>` +
    `<div class="row">${figure(folder, "Before", s.before, s.name, "No before capture.")}${figure(folder, "After", s.after, s.name, "No after capture.")}${s.map ? figure(folder, "Diff map", s.map, s.name, "") : ""}</div>` +
    `</details>`).join("\n");
  const folded = identical.length
    ? `<details><summary>${identical.length} identical</summary>\n` +
      identical.map((s) =>
        `<section data-screen="${escapeHtml(s.name)}" data-status="identical"><h2>${escapeHtml(s.name)}</h2>` +
        `<div class="row">${figure(folder, "Identical", s.after, s.name, "")}</div></section>`).join("\n") +
      `\n</details>`
    : "";
  const href = (path: string) => path.split("/").map(encodeURIComponent).join("/");
  const recordings = proofs.videos.length
    ? `<section><h2>Recordings</h2>` +
      `<p>The recordings are files beside the page, not inside it: if you move the page alone, they do not follow.</p>` +
      proofs.videos.map((v) => `<figure><video controls preload="metadata" src="${escapeHtml(href(v))}"></video>` +
        `<figcaption><a href="${escapeHtml(href(v))}">${escapeHtml(v)}</a></figcaption></figure>`).join("\n") +
      `</section>`
    : "";
  const leftOut = proofs.leftOut.length
    ? `<section><h2>Left out of the page</h2><ul>${proofs.leftOut.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul></section>`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(basename(resolve(folder)))}</title>
<style>
:root { color-scheme: light dark; --paper: #ffffff; --ink: #1b1d21; }
@media (prefers-color-scheme: dark) {
  :root { --paper: #16181c; --ink: #e8eaed; }
}
html, body { background: var(--paper); color: var(--ink); }
a { color: inherit; }
button { font: inherit; color: inherit; background: var(--paper); border: 1px solid currentColor; border-radius: .25rem; padding: .25rem .6rem; cursor: pointer; }
body { margin: 0; padding: 1rem; font: 16px/1.5 system-ui, sans-serif; overflow-wrap: anywhere; }
.badge { font-size: .85em; border: 1px solid currentColor; border-radius: .25rem; padding: 0 .4rem; }
.row { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 1rem; }
figure { margin: 0; min-width: 0; }
img { max-width: 100%; height: auto; }
figcaption { margin-bottom: .4rem; }
#viewer { width: 100%; height: 100%; max-width: none; max-height: none; box-sizing: border-box; margin: 0; padding: 0; border: 0; overflow: auto; overscroll-behavior: contain; background: var(--paper); color: var(--ink); }
#viewer button { position: sticky; top: .5rem; left: .5rem; margin: .5rem; }
#viewer img { display: block; max-width: none; }
@media (max-width: 700px) {
  .row { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }
  figure { flex: 0 0 85%; scroll-snap-align: start; }
  figure:not(:has(img, video)) { flex-basis: 25%; }
}
</style>
</head>
<body>
<h1>${escapeHtml(basename(resolve(folder)))}</h1>
<p>${counts(proofs.screens)}</p>
${proofs.screens.some((s) => s.map) ? "<p>On a diff map, red is what changes, in the area both captures share; the rest is pale grey.</p>" : ""}
${sections}
${recordings}
${folded}
${leftOut}
${VIEWER}
</body>
</html>
`;
}

function sizeLine(s: Screen): string {
  if (s.status === "new") return `after ${sizeText(s.afterSize)}`;
  if (s.status === "no-after") return `before ${sizeText(s.beforeSize)}`;
  const note = s.staleMap ? "the diff map is from an earlier run" : s.map ? "" : "no diff map shows where";
  return `${sizeText(s.beforeSize)} → ${sizeText(s.afterSize)}${note ? `; ${note}` : ""}`;
}

export function textReport(page: string, proofs: Proofs): string {
  const lines = [page, counts(proofs.screens)];
  for (const s of proofs.screens) lines.push(`- ${labelOf(s.status)}: ${s.name} (${s.status === "identical" ? sizeText(s.afterSize) : sizeLine(s)})`);
  if (proofs.videos.length) lines.push("Recordings:", ...proofs.videos.map((v) => `- ${v}`));
  if (proofs.leftOut.length) lines.push("Left out of the page:", ...proofs.leftOut.map((f) => `- ${f}`));
  return lines.join("\n");
}

function main(): void {
  const folder = argv[2];
  if (!folder || argv.length > 3) throw new Error("usage: node proofs-page.ts <proofs folder>");
  const proofs = readProofs(folder);
  if (!proofs.screens.length && !proofs.videos.length) throw new Error(`no capture or video found under ${folder}`);
  const page = join(folder, "proofs.html");
  writeFileSync(page, renderPage(folder, proofs));
  const ignore = join(folder, ".gitignore");
  if (!existsSync(ignore)) writeFileSync(ignore, "*\n");
  const report = textReport(page, proofs);
  const ignoresAll = readFileSync(ignore, "utf8").split("\n").some((line) => line.trim() === "*");
  console.log(ignoresAll ? report : `${report}\nWarning: the .gitignore of this folder does not ignore everything; its files may enter git.`);
}

if (import.meta.main) {
  try {
    main();
  } catch (e) {
    console.error(`proofs-page: ${e instanceof Error ? e.message : String(e)}`);
    exit(1);
  }
}
