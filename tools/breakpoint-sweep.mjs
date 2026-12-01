#!/usr/bin/env node
/**
 * Viewport sweep across the danger zones where this site's layout is known
 * to lurch: 540-580 (560 clamp), 740-790 (760 hero flip), 1020-1060 (1040
 * case layout flip), 1080-1120 (1100 billing flip).
 *
 * Prereqs:  npm i -D playwright && npx playwright install chromium
 *           Target site (default https://david.flynncoutts.com, the live deploy)
 * Run:      node tools/breakpoint-sweep.mjs [--base https://david.flynncoutts.com]
 * Output:   tools/output/sweep-current.json — rows (per-width snapshot) and
 *           interesting (logged jumps), same shape as the baseline sweep.json.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = path.join(ROOT, 'tools', 'output');

const baseIdx = process.argv.indexOf('--base');
const BASE = baseIdx > -1 ? process.argv[baseIdx + 1] : (process.env.BASE_URL || 'https://david.flynncoutts.com');

const ZONES = [
  [540, 580],
  [740, 790],
  [1020, 1060],
  [1080, 1120],
];
const HEIGHT = 900;
const JUMP_PX = 8;
const JUMP_FS = 1;

async function snapshot(page) {
  return page.evaluate(() => {
    const g = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), fs: parseFloat(getComputedStyle(el).fontSize) };
    };
    return {
      h1: g('.hero__statement'),
      flow: g('.clinical-flow'),
      billing: g('.billing-feature'),
      heroImg: g('.hero__portrait'),
      nav: g('.indexrow'),
      sections: [...document.querySelectorAll('main section, section')].map((el) => {
        const r = el.getBoundingClientRect();
        return { y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
      }),
    };
  });
}

function diff(prev, curr, wFrom, wTo, label, interesting) {
  if (!prev || !curr) return;
  const jumps = [];
  for (const key of ['y', 'w', 'h']) {
    if (Math.abs(curr[key] - prev[key]) > JUMP_PX) jumps.push(`${key}:${prev[key]}->${curr[key]}`);
  }
  if (Math.abs((curr.fs ?? 0) - (prev.fs ?? 0)) > JUMP_FS) jumps.push(`fs:${prev.fs}->${curr.fs}`);
  if (jumps.length) interesting.push({ wFrom, wTo, el: label, jumps });
}

const main = async () => {
  const browser = await chromium.launch();
  const rows = [];
  const interesting = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: ZONES[0][0], height: HEIGHT }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    await page.waitForTimeout(300);

    let prev = null;
    let prevW = null;
    for (const [from, to] of ZONES) {
      for (let w = from; w <= to; w++) {
        await page.setViewportSize({ width: w, height: HEIGHT });
        await page.waitForTimeout(120);
        const snap = await snapshot(page);
        rows.push({ vw: w, ...snap });
        if (prev !== null && w === prevW + 1) {
          diff(prev.h1, snap.h1, prevW, w, 'h1', interesting);
          diff(prev.flow, snap.flow, prevW, w, 'flow', interesting);
          diff(prev.billing, snap.billing, prevW, w, 'billing', interesting);
          diff(prev.heroImg, snap.heroImg, prevW, w, 'heroImg', interesting);
          diff(prev.nav, snap.nav, prevW, w, 'nav', interesting);
          (snap.sections || []).forEach((s, i) => {
            diff(prev.sections?.[i], s, prevW, w, `section[${i}]`, interesting);
          });
        }
        prev = snap;
        prevW = w;
        if (w % 10 === 0) console.log(`swept ${w}px`);
      }
    }
    await ctx.close();
  } finally {
    await browser.close();
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'sweep-current.json'), JSON.stringify({ rows, interesting }, null, 2) + '\n');
  console.log(`\nwrote ${path.join(OUT_DIR, 'sweep-current.json')} — ${interesting.length} jumps > ${JUMP_PX}px`);
  if (interesting.length) console.log(JSON.stringify(interesting, null, 1));
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
