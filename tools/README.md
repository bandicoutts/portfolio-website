# Visual review harness

Three Playwright scripts that turn the one-off visual critique into a repeatable measurement + capture pipeline. Written to pair with the findings in `~/Documents/Default Project/review-screenshots/visual-critique.md` and to match the shape of the baseline `audit.json` / `sweep.json` in that same folder.

## Setup (once)

```bash
npm i -D playwright
npx playwright install chromium
```

Playwright is a dev dependency only; it changes nothing about the app. If another agent has already installed it, skip this.

## Run (dev server in one terminal, scripts in another)

```bash
npm run dev                      # terminal 1
node tools/visual-audit.mjs       # terminal 2 — measured audit at 9 widths
node tools/breakpoint-sweep.mjs   # 1px sweep across 540-580, 740-790, 1020-1060, 1080-1120 (~2 min)
node tools/section-shots.mjs      # per-element + fold + full-page captures at 6 widths
```

All three accept `--base` (or `BASE_URL`) to target something else, e.g. a local dev server: `node tools/visual-audit.mjs --base http://localhost:3000`. Defaults to the live deploy, so a run doubles as a deploy check.

## Outputs

- `tools/output/audit-current.json` — overflowers, clipped text, sub-10px type count, low-contrast small text, illustration-subtree overflows, plus **probes** keyed to the fix list: clinical-flow width, billing-result number vs column overflow, Scotland map render size, nav hit-target height, section paddings, and hero clamp font-sizes at 559/560/561 and 759/760/761 (must never decrease as width grows).
- `tools/output/sweep-current.json` — per-width rows plus `interesting`: every jump > 8px in section geometry (or > 1px in hero font-size) at a 1px boundary. After the fixes, this list should be empty or near-empty.
- `tools/output/shots/w{320,390,768,1024,1280,1920}/` — one PNG per named element (`billing-art`, `clinical-flow`, `clinical-doc-art`, `scotland-art`, `heroStatement`, `billingResult`, stats columns, each section, footer, …) plus `fold.png` and `fullpage.png` per width. **These are the inputs for the Gemini critique sessions** — upload one or two widths per chat, not the full-page captures.

## Notes

- Captures run at deviceScaleFactor 2 and with reduced motion emulated, so animations never interfere and shots stay crisp.
- `section-shots.mjs` defaults to six widths; pass `--widths 320,360,390,768,834,1024,1280,1440,1920` for all nine.
- If `visual-audit.mjs` reports `MISSING selector`, the markup changed — update the selector in the script rather than deleting the probe.
- `tools/output/` is generated data: safe to delete, safe to regenerate, should not be committed.
