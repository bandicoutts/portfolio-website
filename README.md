# flynncoutts.com

Personal portfolio for **David Flynn-Coutts**, Senior Product Manager. Live at
[flynncoutts.com](https://flynncoutts.com), also served at
[david.flynncoutts.com](https://david.flynncoutts.com).

A single-page, editorial portfolio for senior product roles in Auckland. It opens with a direct
headline and origin story, four case studies in deliberate order (NHS Scotland dermatology,
clinical AI, One NZ billing, GP integrations), a four-role experience timeline, two shipped side
projects, and a contact form.

## What's on the page

- **Case studies** with hand-drawn diagrams and quantified outcomes
- **Experience timeline** across NHS health tech, clinical AI and telecommunications
- **Projects:** Stayright (static screenshot) and Halve (a muted, looping product demo video with
  a Play/Pause control that respects `prefers-reduced-motion`)
- **Contact form** with honeypot and length caps, sending via Resend from a server action
- **Blog route** ready for future posts (`data/blog-posts.ts`)
- **Accessibility:** WCAG 2.2 AA contrast, visible focus rings, 44px mobile touch targets, skip
  link, reduced-motion support, and `sitemap.xml` / `robots.txt`

## Tech

- Next.js 15 (App Router), React 19, TypeScript
- Hand-written CSS: one stylesheet (`app/globals.css`), no CSS framework
- Resend for the contact form (sent via a server action)
- Vercel Speed Insights
- Deployed on Vercel

## Getting started

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build       # production build
npm run start       # serve the production build
npm run lint        # ESLint
npm run typecheck   # TypeScript check
```

## Environment

The contact form sends email through Resend and needs:

```bash
RESEND_API_KEY=...
CONTACT_TO_EMAIL=...
```

The server action lives in `app/actions/contact.ts`.

## Where content lives

Homepage copy is intentionally hardcoded in React components:

- `components/hero.tsx` - hero headline, intro, portrait, and the billing case study artifact
- `components/case-notes.tsx` - the four case studies (Scotland, clinical AI, billing, GP integrations) and their illustrative diagrams
- `components/experience.tsx` - the four-role experience timeline
- `components/portfolio.tsx` - Stayright and Halve project cards
- `components/project-video.tsx` - muted looping demo video with Play/Pause and reduced-motion handling
- `components/contact.tsx` - contact section and form
- `components/navigation.tsx`, `components/footer.tsx` - masthead and footer

Metadata, fonts, and Open Graph live in `app/layout.tsx`; `app/sitemap.ts` and `app/robots.ts`
use `https://flynncoutts.com`.

Static assets in `public/`: portrait (`7819-0750.jpg`), Stayright screenshot (`stayright.png`),
Halve demo clip (`halve-demo.mp4`, `halve-demo.webm`) with its poster (`halve-demo-poster.jpg`),
the rebuilt Scotland locator SVG (`scotland-locator.svg`), the downloadable CV, and
the social share image.

## Visual QA harness

`tools/` holds a Playwright harness built during a full visual review of the site:

- `node tools/visual-audit.mjs` - measures overflow, clipped text, sub-10px type, low contrast,
  and probes (headshot geometry, map size, stat containment) at 320 to 1920px
- `node tools/breakpoint-sweep.mjs` - steps the viewport 1px at a time across the media-query
  seams and flags layout jumps
- `node tools/section-shots.mjs` - captures per-section and full-page screenshots at six widths

All three default to the live deploy, so a run doubles as a deploy check; pass
`--base http://localhost:3000` for a local dev server. Outputs land in `tools/output/` (gitignored).
See `tools/README.md` for details.

## Blog

A blog route exists but has no public posts yet. Posts are entries in `data/blog-posts.ts`;
while that array is empty, `/blog` shows an empty state and post URLs stay out of the sitemap.

## Deployment

Pushing to `main` on GitHub deploys the production build through Vercel. Run `npm run typecheck`,
`npm run lint`, and `npm run build` before pushing meaningful changes.

## License

MIT. See [LICENSE](LICENSE).

## Conventions

- Copy is direct, specific, and proof-led: real numbers, named employers, no filler.
- No em dashes or en dashes in site copy; use commas, colons, or parentheses.
- Design language: After Dark, Forest. Charcoal ground (#0F1013) with panel surfaces (#17181D),
  one restrained forest-green accent (#52B788) on Chivo typography. Case studies alternate
  copy and a single panel visualisation language (stat blocks, AI pipeline, bill comparison,
  letter routing). Keep that alternation and the single-accent palette intact.
- Dark-only by design; no theme toggle.
- Accessibility floor: WCAG 2.2 AA contrast, 44px touch targets on mobile, visible focus rings,
  skip link, reduced-motion support.
- `Stayright` keeps its lowercase `r`.
- The canonical public domain is `flynncoutts.com`; `david.flynncoutts.com` is also valid.
