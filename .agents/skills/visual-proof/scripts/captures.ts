#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Copied into Chisel from the Harness (vault commit a05b1092), with Olympe's
// agreement of 21/11/2026, under Chisel's licence. A copy, not a link:
// translated and typed here.
// captures: take the captures of a page and say, in text, what changed.
//
// Why: a capture read by the Read tool stays in the session's context and is read again at every
// call. A session that read 22 PNGs (~10 MB) cost close to $10.
// This script does the mechanical work without a model: the captures go to disk, the before/after
// comparison is done at the pixel, and only a text report comes back. Looking at an image stays
// the work of a sub-agent (visual-proof skill), never of the main thread.
//
// Usage:
//   node captures.ts <base url> <path,path…> --out <folder> [--widths 390,1280] [--before <folder>] [--full] [--dark] [--click <selector>]... [--json]
// --dark: the page with prefers-color-scheme: dark. --click <selector>: clicks that element before the capture; repeated,
// it chains the clicks in order (an open menu, a tab, an accordion). A selector with no element fails the command.
// A page that scrolls in an inner container is captured at the window's height: what is below the fold
// is missing, and a sub-agent once called it absent. The report says so; --full grows the window
// until the container shows everything.
// A container that scrolls sideways is reported, with what it hides.
// Playwright comes from the current repo (node_modules: playwright, playwright-core or
// @playwright/test), else from a playwright-core placed beside this script.
// When CHISEL_PLAYWRIGHT_WS is set, the browser is the one of the Playwright server it names:
// chromium.connect with exposeNetwork '<loopback>', which shows it this client's localhost.

/// <reference lib="dom" />
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const USAGE = 'usage: node captures.ts <base url> <path,path…> --out <folder> [--widths 390,1280] [--before <folder>] [--full] [--dark] [--click <selector>]... [--json]';

// The part of Playwright this script calls. Playwright is the project's, found at run time: nothing to import its types from.
interface PageEvents { pageerror: Error; console: { type(): string; text(): string }; request: { url(): string } }
interface Page {
  on<E extends keyof PageEvents>(event: E, listener: (payload: PageEvents[E]) => void): unknown;
  goto(url: string, options: { waitUntil: 'networkidle' }): Promise<unknown>;
  evaluate<R>(run: () => R | Promise<R>): Promise<R>;
  evaluate<R, A>(run: (arg: A) => R | Promise<R>, arg: A): Promise<R>;
  waitForTimeout(ms: number): Promise<void>;
  setViewportSize(size: { width: number; height: number }): Promise<void>;
  locator(selector: string): { first(): { click(options: { timeout: number }): Promise<void> } };
  screenshot(options: { path: string; fullPage: boolean }): Promise<unknown>;
}
interface ContextOptions { viewport: { width: number; height: number }; reducedMotion: 'reduce'; colorScheme: 'dark' | 'light' }
interface Browser {
  newContext(options?: ContextOptions): Promise<{ newPage(): Promise<Page>; close(): Promise<void> }>;
  close(): Promise<void>;
}
export interface Playwright {
  chromium: {
    connect(ws: string, options: { exposeNetwork: string }): Promise<Browser>;
    launch(options?: { executablePath: string }): Promise<Browser>;
  };
}

// hidden: the px that stay hidden in a container that scrolls down; sideways: the containers that scroll sideways.
export type Shot = { path: string; width: number; file: string; height: number; overflow: number; errors: string[]; title: string; hidden?: number; sideways?: string[]; clicks?: string[] };
export type Diff = { file: string; status: 'identical' | 'changed' | 'new' | 'size-changed'; pixels?: number; share?: number; zone?: { x: number; y: number; width: number; height: number }; image?: string; before?: [number, number]; after?: [number, number] };

export function fileName(path: string, width: number): string {
  const base = path === '/' || path === '' ? 'index' : path.replace(/[^a-zA-Z0-9-]+/g, '_').replace(/^_+|_+$/g, '');
  return `${base || 'page'}-${width}.png`;
}

function mapName(capture: string): string {
  return capture.replace(/\.png$/, '.diff.png');
}

function firstLine(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).split('\n')[0];
}

export function parseArgs(argv: string[]) {
  const pos: string[] = [];
  const o: { out?: string; widths: number[]; before?: string; json: boolean; full: boolean; dark: boolean; clicks: string[] } = { widths: [390, 1280], json: false, full: false, dark: false, clicks: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') o.out = argv[++i];
    else if (a === '--before') o.before = argv[++i];
    else if (a === '--widths') o.widths = argv[++i].split(',').map(Number);
    else if (a === '--json') o.json = true;
    else if (a === '--full') o.full = true;
    else if (a === '--dark') o.dark = true; // prefers-color-scheme: dark; without it, Chromium says light
    else if (a === '--click') { const sel = argv[++i]; if (!sel || sel.startsWith('--')) throw new Error('--click: a CSS selector is expected'); o.clicks.push(sel); }
    else if (a.startsWith('-')) throw new Error(`unknown option: ${a}\n${USAGE}`);
    else pos.push(a);
  }
  const { out } = o;
  if (pos.length < 2 || !out) throw new Error(USAGE);
  if (o.widths.some((n) => !Number.isInteger(n) || n < 200 || n > 4000)) throw new Error('--widths: whole numbers from 200 to 4000');
  return { ...o, out, base: pos[0].replace(/\/$/, ''), paths: pos[1].split(',').map((p) => (p.startsWith('/') ? p : '/' + p)) };
}

function loadPlaywright(): Playwright {
  const req = createRequire(join(process.cwd(), 'package.json'));
  for (const name of ['playwright', 'playwright-core', '@playwright/test']) {
    try { return req(name); } catch { /* next */ }
  }
  try { return createRequire(import.meta.url)('playwright-core'); } catch { /* not found */ }
  throw new Error('Playwright not found: run the command from a repo that has it in node_modules');
}

function cachedChrome(): string | undefined {
  const cache = join(homedir(), process.platform === 'darwin' ? 'Library/Caches/ms-playwright' : '.cache/ms-playwright');
  if (!existsSync(cache)) return undefined;
  const dirs = readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)).sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));
  for (const d of dirs) {
    for (const exe of ['chrome-linux64/chrome', 'chrome-linux/chrome', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium', 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing']) {
      const p = join(cache, d, exe);
      if (existsSync(p)) return p;
    }
  }
  return undefined;
}

// Which browser: the shared Playwright server when the variable is set and not empty, else a local Chromium.
export function browserRoute(env: Record<string, string | undefined> = process.env): { route: 'remote'; ws: string } | { route: 'local' } {
  const ws = env.CHISEL_PLAYWRIGHT_WS?.trim();
  return ws ? { route: 'remote', ws } : { route: 'local' };
}

async function launch(pw: Playwright): Promise<Browser> {
  const chosen = browserRoute();
  if (chosen.route === 'remote') return await pw.chromium.connect(chosen.ws, { exposeNetwork: '<loopback>' });
  try { return await pw.chromium.launch(); } catch (e) {
    const exe = cachedChrome();
    if (!exe) throw e;
    return await pw.chromium.launch({ executablePath: exe });
  }
}

// The inner containers that scroll (html and body left out: fullPage captures them already): the largest hidden height,
// and those that scroll sideways, named by tag, id and first class.
function measure(): { hidden: number; sideways: string[] } {
  let hidden = 0;
  const sideways: string[] = [];
  for (const e of Array.from(document.querySelectorAll<HTMLElement>('body *'))) {
    const st = getComputedStyle(e);
    if (/(auto|scroll)/.test(st.overflowY) && e.scrollHeight > e.clientHeight + 1) hidden = Math.max(hidden, e.scrollHeight - e.clientHeight);
    if (/(auto|scroll)/.test(st.overflowX) && e.scrollWidth > e.clientWidth + 1) {
      const name = e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.classList[0] ? '.' + e.classList[0] : '');
      sideways.push(`${name} (${e.scrollWidth - e.clientWidth}px hidden)`);
    }
  }
  return { hidden, sideways };
}

// The comparison runs in the browser: it decodes the PNGs, with no dependency.
async function compare(page: Page, before: string, after: string, map: string): Promise<Omit<Diff, 'file'>> {
  const a = 'data:image/png;base64,' + readFileSync(before).toString('base64');
  const b = 'data:image/png;base64,' + readFileSync(after).toString('base64');
  const r = await page.evaluate(async ([a, b]: [string, string]) => {
    const load = (src: string) => new Promise<HTMLImageElement>((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    const resized = ia.width !== ib.width || ia.height !== ib.height;
    // Different sizes: the common area is compared, from the top left.
    const w = Math.min(ia.width, ib.width), h = Math.min(ia.height, ib.height);
    const read = (img: HTMLImageElement) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!; x.drawImage(img, 0, 0); return x.getImageData(0, 0, w, h); };
    const da = read(ia).data, db = read(ib).data;
    const out = document.createElement('canvas'); out.width = w; out.height = h;
    const ox = out.getContext('2d')!; const od = ox.createImageData(w, h);
    let n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let i = 0; i < da.length; i += 4) {
      const d = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]);
      const p = i / 4, x = p % w, y = (p / w) | 0;
      if (d > 24) {
        n++; if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y;
        od.data[i] = 255; od.data[i + 1] = 0; od.data[i + 2] = 80; od.data[i + 3] = 255;
      } else { const g = (db[i] + db[i + 1] + db[i + 2]) / 3; od.data[i] = od.data[i + 1] = od.data[i + 2] = 255 - (255 - g) * 0.25; od.data[i + 3] = 255; }
    }
    ox.putImageData(od, 0, 0);
    const before: [number, number] = [ia.width, ia.height], after: [number, number] = [ib.width, ib.height];
    return { resized, before, after, total: w * h, changes: n ? { n, zone: { x: x0, y: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }, png: out.toDataURL('image/png') } : undefined };
  }, [a, b]);
  const sizes = r.resized ? { before: r.before, after: r.after } : {};
  if (!r.changes) return { status: r.resized ? 'size-changed' : 'identical', pixels: 0, share: 0, ...sizes };
  writeFileSync(map, Buffer.from(r.changes.png.split(',')[1], 'base64'));
  return { status: r.resized ? 'size-changed' : 'changed', ...sizes, pixels: r.changes.n, share: Math.round((r.changes.n / r.total) * 10000) / 100, zone: r.changes.zone, image: map };
}

export async function capture(o: ReturnType<typeof parseArgs>, pw: Playwright = loadPlaywright()) {
  mkdirSync(o.out, { recursive: true });
  // The captures stay out of git: a « * » .gitignore in the folder, unless it already has one (--out may be a folder of the project).
  if (!existsSync(join(o.out, '.gitignore'))) writeFileSync(join(o.out, '.gitignore'), '*\n');
  const browser = await launch(pw);
  const shots: Shot[] = [];
  const external = new Set<string>();
  const host = new URL(o.base).hostname;
  try {
    for (const width of o.widths) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', colorScheme: o.dark ? 'dark' : 'light' });
      const page = await ctx.newPage();
      let errors: string[] = [];
      page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 200)));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
      page.on('request', (r) => { try { const u = new URL(r.url()); if (/^https?:$/.test(u.protocol) && u.hostname !== host) external.add(u.origin); } catch { /* data: */ } });
      for (const path of o.paths) {
        errors = [];
        await page.goto(o.base + path, { waitUntil: 'networkidle' });
        // Scroll to trigger lazy loading, then back to the top.
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { globalThis.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } globalThis.scrollTo(0, 0); });
        await page.waitForTimeout(300);
        // --full: the window grows by what the container hides, until it shows everything (30,000 px at most).
        let tall = 900;
        for (let i = 0; o.full && i < 4; i++) {
          const { hidden } = await page.evaluate(measure);
          if (hidden <= 0 || tall >= 30_000) break;
          tall = Math.min(30_000, tall + hidden);
          await page.setViewportSize({ width, height: tall });
          await page.waitForTimeout(300);
        }
        // --click: the clicks in order, each followed by a short pause for the page to react.
        for (const sel of o.clicks) {
          try { await page.locator(sel).first().click({ timeout: 5000 }); } catch (e) { throw new Error(`--click ${sel} on ${path} at ${width}px: ${firstLine(e)}`); }
          await page.waitForTimeout(300);
        }
        const file = join(o.out, fileName(path, width));
        await page.screenshot({ path: file, fullPage: true });
        // The map of an earlier run describes a capture that is gone.
        rmSync(mapName(file), { force: true });
        const seen = await page.evaluate(measure);
        if (tall !== 900) await page.setViewportSize({ width, height: 900 });
        const m = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth - globalThis.innerWidth, height: document.documentElement.scrollHeight, title: document.title }));
        shots.push({ path, width, file, height: Math.max(m.height, tall), overflow: Math.max(0, m.overflow), errors: [...errors], title: m.title, hidden: seen.hidden, sideways: seen.sideways, ...(o.clicks.length ? { clicks: o.clicks } : {}) });
      }
      await ctx.close();
    }
    const diffs: Diff[] = [];
    if (o.before) {
      const page = await (await browser.newContext()).newPage();
      for (const s of shots) {
        const name = fileName(s.path, s.width);
        const before = join(o.before, name);
        if (!existsSync(before)) { diffs.push({ file: name, status: 'new' }); continue; }
        diffs.push({ file: name, ...(await compare(page, before, s.file, mapName(s.file))) });
      }
    }
    return { shots, diffs, external: [...external] };
  } finally {
    await browser.close();
  }
}

export function report(r: Awaited<ReturnType<typeof capture>>, full = false): string {
  const l: string[] = [];
  l.push(`${r.shots.length} capture(s):`);
  for (const s of r.shots) {
    const marks = [s.clicks?.length ? `after clicking: ${s.clicks.join(' then ')}` : '', s.overflow ? `OVERFLOWS by ${s.overflow}px` : '',
      s.hidden ? `BELOW THE FOLD: ${s.hidden}px hidden in a scrolling container${full ? '' : ', run again with --full'}` : '',
      s.sideways?.length ? `scrolls sideways: ${s.sideways.join(', ')}` : '',
      s.errors.length ? `${s.errors.length} error(s): ${s.errors.join(' | ')}` : ''].filter(Boolean).join(' · ');
    l.push(`- ${s.path} at ${s.width}px: ${s.file} (height ${s.height}px${s.title ? `, "${s.title}"` : ''})${marks ? ' · ' + marks : ''}`);
  }
  if (r.diffs.length) {
    l.push('', 'Before/after:');
    for (const d of r.diffs) {
      if (d.status === 'identical') l.push(`- ${d.file}: identical`);
      else if (d.status === 'new') l.push(`- ${d.file}: new, no before capture`);
      else {
        const size = d.status === 'size-changed' ? `size changed, ${d.before!.join('×')} → ${d.after!.join('×')}; on the common area, ` : '';
        l.push(`- ${d.file}: ${size}${d.pixels ? `${d.share}% of the pixels changed, in the zone x ${d.zone!.x}, y ${d.zone!.y}, ${d.zone!.width}×${d.zone!.height} px · map: ${d.image}` : 'nothing changed'}`);
      }
    }
  }
  l.push('', r.external.length ? `Requests outside the site: ${r.external.join(', ')}` : 'No request outside the site.');
  if (r.shots.some((s) => s.hidden || s.sideways?.length)) l.push('What is below the fold or hidden sideways is not on the capture: for the sub-agent, "absent" there means "not verified".');
  l.push('Do not read these images in your own thread: hand them to a sub-agent (visual-proof skill).');
  return l.join('\n');
}

async function main() {
  const o = parseArgs(process.argv.slice(2));
  const r = await capture(o);
  console.log(o.json ? JSON.stringify(r, null, 2) : report(r, o.full));
}

if (import.meta.main) main().catch((e) => { console.error(`captures: ${String(e.message).slice(0, 400)}`); process.exit(1); });
