#!/usr/bin/env node
/**
 * Per-element and per-section screenshots — the high-fidelity inputs the
 * visual critique works best with (full-page captures 6000px+ tall lose
 * detail when downscaled; element crops keep everything legible).
 *
 * Prereqs:  npm i -D playwright && npx playwright install chromium
 *           Dev server running (default http://localhost:3000)
 * Run:      node tools/section-shots.mjs [--base http://localhost:3000]
 *              [--widths 320,390,768,1024,1280,1920]
 * Output:   tools/output/shots/w{width}/{target}.png
 *           plus fold.png (above the fold) and fullpage.png per width.
 *
 * Feed these to the Gemini critique sessions one or two widths per chat.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = path.join(ROOT, 'tools', 'output', 'shots');

const baseIdx = process.argv.indexOf('--base');
const BASE = baseIdx > -1 ? process.argv[baseIdx + 1] : (process.env.BASE_URL || 'http://localhost:3000');
const widthsIdx = process.argv.indexOf('--widths');
const WIDTHS = widthsIdx > -1
  ? process.argv[widthsIdx + 1].split(',').map((n) => parseInt(n, 10)).filter(Boolean)
  : [320, 390, 768, 1024, 1280, 1920];
const HEIGHT = 900;

const TARGETS = {
  masthead: '.masthead',
  hero: '.hero',
  heroStatement: '.hero__statement',
  heroPortrait: '.hero__portrait',
  billingFeature: '.billing-feature',
  billingArt: '.billing-art',
  billingResult: '.billing-result',
  caseClinical: '.case--clinical',
  clinicalFlow: '.clinical-flow',
  caseIntegration: '.case--integration',
  clinicalDocArt: '.clinical-doc-art',
  caseScotland: '.case--scotland',
  scotlandArt: '.scotland-art',
  integrationResults: '.case--integration .integration-results',
  scotlandResults: '.case--scotland .scotland-results',
  experience: '#experience',
  projects: '#work',
  contact: '#contact',
  footer: '.footer',
};

const main = async () => {
  const browser = await chromium.launch();
  try {
    for (const w of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: HEIGHT }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(BASE, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
      await page.waitForTimeout(300);

      const dir = path.join(OUT_DIR, `w${w}`);
      fs.mkdirSync(dir, { recursive: true });

      // Fold + full-page first, before any scrolling.
      await page.screenshot({ path: path.join(dir, 'fold.png') });
      await page.screenshot({ path: path.join(dir, 'fullpage.png'), fullPage: true });

      for (const [name, sel] of Object.entries(TARGETS)) {
        const el = await page.$(sel);
        if (!el) {
          console.log(`  w${w}: MISSING selector ${sel}`);
          continue;
        }
        const target = path.join(dir, `${name}.png`);
        try {
          await el.scrollIntoViewIfNeeded();
          await el.screenshot({ path: target, padding: 20 });
        } catch {
          try {
            await el.screenshot({ path: target });
          } catch (e) {
            console.log(`  w${w}: FAILED ${name} — ${e.message}`);
            continue;
          }
        }
      }
      await ctx.close();
      console.log(`shot w${w}: ${Object.keys(TARGETS).length + 2} captures in ${dir}`);
    }
  } finally {
    await browser.close();
  }
  console.log(`\ndone — shots in ${OUT_DIR}`);
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
