#!/usr/bin/env node
/**
 * Measured visual audit for the portfolio site.
 *
 * Prereqs:  npm i -D playwright && npx playwright install chromium
 *           Target site (default https://david.flynncoutts.com, the live deploy)
 * Run:      node tools/visual-audit.mjs [--base https://david.flynncoutts.com]
 * Output:   tools/output/audit-current.json
 *
 * Mirrors the shape of the baseline audit.json (overflowers, clippedText,
 * sub-10px type, artOverflows, contrast) and adds `probes` keyed to the
 * fix list in visual-critique.md, so before/after comparison is direct.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = path.join(ROOT, 'tools', 'output');

const baseIdx = process.argv.indexOf('--base');
const BASE = baseIdx > -1 ? process.argv[baseIdx + 1] : (process.env.BASE_URL || 'https://david.flynncoutts.com');

const WIDTHS = [320, 360, 390, 768, 834, 1024, 1280, 1440, 1920];
const CLAMP_PROBE_WIDTHS = [559, 560, 561, 759, 760, 761];
const HEIGHT = 900;

async function auditAt(page, vw) {
  return page.evaluate(({ vw }) => {
    const vis = (el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
    };
    const hasDirectText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const parseColor = (c) => {
      const m = c.match(/[\d.]+/g);
      return m ? m.slice(0, 4).map(Number) : null;
    };
    const lum = ([r, g, b]) => {
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const effBg = (el) => {
      let stack = null;
      let n = el;
      while (n && n !== document.documentElement) {
        const c = parseColor(getComputedStyle(n).backgroundColor);
        if (c && (c[3] ?? 1) > 0) {
          const a = c[3] ?? 1;
          if (!stack) stack = [c[0], c[1], c[2], a];
          else {
            for (let i = 0; i < 3; i++) stack[i] = stack[i] * (1 - a) + c[i] * a;
            stack[3] = 1;
          }
          if (a >= 1) break;
        }
        n = n.parentElement;
      }
      return stack ?? [245, 247, 249, 1]; // page background --paper
    };
    const ratio = (fg, bg) => {
      const l1 = lum(fg);
      const l2 = lum(bg);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const sel = (el) => {
      let s = el.tagName.toLowerCase();
      if (el.classList?.length) s += '.' + [...el.classList].slice(0, 3).join('.');
      return s;
    };

    const overflowers = [];
    const clippedText = [];
    const sub10 = [];
    const lowContrast = [];

    for (const el of document.querySelectorAll('*')) {
      if (!vis(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 || r.left < -1) {
        overflowers.push({ el: sel(el), over: Math.round(Math.max(r.right - vw, -r.left)) });
      }
      if (hasDirectText(el) && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1) {
        clippedText.push({ el: sel(el), scrollW: el.scrollWidth, clientW: el.clientWidth });
      }
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (hasDirectText(el) && fs < 10) sub10.push({ el: sel(el), fs: +fs.toFixed(2) });
      if (hasDirectText(el) && fs < 12) {
        const fg = parseColor(getComputedStyle(el).color);
        if (fg) {
          const rr = ratio(fg, effBg(el));
          if (rr < 4.5) lowContrast.push({ el: sel(el), fs: +fs.toFixed(2), ratio: +rr.toFixed(2) });
        }
      }
    }

    // Overflows inside the illustration subtrees (rotations are intentional;
    // threshold 2px like the baseline audit, but with explicit sides).
    const artOverflows = [];
    for (const rootSel of ['.billing-art', '.clinical-art', '.clinical-flow', '.clinical-doc-art', '.scotland-art']) {
      const root = document.querySelector(rootSel);
      if (!root) continue;
      const walk = (el, depth) => {
        if (depth > 3) return;
        for (const child of el.children) {
          const rr = root.getBoundingClientRect();
          const cr = child.getBoundingClientRect();
          const over = {
            overRight: +(cr.right - rr.right).toFixed(1),
            overTop: +(rr.top - cr.top).toFixed(1),
            overBottom: +(cr.bottom - rr.bottom).toFixed(1),
            overLeft: +(rr.left - cr.left).toFixed(1),
          };
          if (Math.max(over.overRight, over.overTop, over.overBottom, over.overLeft) > 2) {
            artOverflows.push({ parent: rootSel, child: sel(child), ...over });
          }
          walk(child, depth + 1);
        }
      };
      walk(root, 0);
    }

    // Probes keyed to the fix list in visual-critique.md
    const probeRect = (s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), fs: getComputedStyle(el).fontSize };
    };
    const col = document.querySelector('.billing-result');
    const recovered = col?.querySelector('.billing-result__recovered strong');
    const billingResultNumber = col && recovered
      ? {
          numberW: Math.round(recovered.getBoundingClientRect().width),
          columnW: Math.round(col.getBoundingClientRect().width),
          overColumnBy: Math.round(recovered.getBoundingClientRect().right - col.getBoundingClientRect().right),
        }
      : null;
    const mapImg = document.querySelector('.scotland-map');
    const scotlandMap = mapImg
      ? (() => {
          const r = mapImg.getBoundingClientRect();
          return { renderedW: Math.round(r.width), renderedH: Math.round(r.height), naturalW: mapImg.naturalWidth, naturalH: mapImg.naturalHeight };
        })()
      : null;
    const pad = (s) => {
      const el = document.querySelector(s);
      return el ? getComputedStyle(el).paddingBottom : null;
    };
    const navA = document.querySelector('.indexrow a');
    // Headshot must stay a true circle: rendered box square before border-radius.
    const portraitImg = document.querySelector('.hero__portrait img');
    const portraitBox = portraitImg
      ? (() => {
          const r = portraitImg.getBoundingClientRect();
          return { renderedW: Math.round(r.width), renderedH: Math.round(r.height), squareBy: Math.round(Math.abs(r.width - r.height)) };
        })()
      : null;

    return {
      vw,
      docScrollW: document.documentElement.scrollWidth,
      overflowers: overflowers.slice(0, 40),
      clippedText: clippedText.slice(0, 40),
      sub10TypeCount: sub10.length,
      sub10Type: sub10.slice(0, 40),
      lowContrast: lowContrast.slice(0, 40),
      artOverflows,
      probes: {
        heroStatement: probeRect('.hero__statement'),
        clinicalFlow: probeRect('.clinical-flow'),
        billingResultColumn: probeRect('.billing-result'),
        billingResultNumber,
        scotlandMap,
        portraitBox,
        navTargetHeightPx: navA ? Math.round(navA.getBoundingClientRect().height) : null,
        sectionBottomPaddings: { billingFeature: pad('.billing-feature'), caseNotes: pad('.case-notes'), block: pad('.block') },
      },
    };
  }, { vw });
}

const main = async () => {
  const browser = await chromium.launch();
  const results = {
    meta: { base: BASE, generated: new Date().toISOString(), viewportHeight: HEIGHT },
    widths: {},
    heroClampProbes: {},
  };
  try {
    for (const w of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: HEIGHT }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(BASE, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);
      results.widths[w] = await auditAt(page, w);
      await ctx.close();
      console.log(`audited ${w}px — overflowers: ${results.widths[w].overflowers.length}, sub-10px text elements: ${results.widths[w].sub10TypeCount}`);
    }
    // Non-monotonic hero clamp check: font-size must never DECREASE as width grows.
    for (const w of CLAMP_PROBE_WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: HEIGHT }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(BASE, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      results.heroClampProbes[w] = await page.evaluate(() =>
        parseFloat(getComputedStyle(document.querySelector('.hero__statement')).fontSize)
      );
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'audit-current.json'), JSON.stringify(results, null, 2) + '\n');
  console.log(`\nwrote ${path.join(OUT_DIR, 'audit-current.json')}`);
  console.log('hero clamp probes:', JSON.stringify(results.heroClampProbes));
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
