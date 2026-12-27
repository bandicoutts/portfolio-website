# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Hiring managers and recruiters at product-led companies (health tech, telco, SaaS, startups) evaluating David for senior product manager roles in Auckland. They arrive from an application, a referral or a search, scan for seniority and credibility, and decide within about 90 seconds whether to make contact.
- **Secondary:** Founders and startup CTOs considering David for freelance or early-hire product work. They need evidence of range (product management plus hands-on building) and direct impact.
- **Tertiary:** Potential collaborators, designers, engineers and other builders checking whether David is worth working with.

## Product Purpose

A single-page personal portfolio at flynncoutts.com (also served at david.flynncoutts.com) that gets David Flynn-Coutts a conversation about senior product roles. Success means a hiring manager or founder understands his level, sees quantified outcomes from real employers and shipped products, and reaches out.

## Positioning

A senior product manager who ships the thing, not just the PRD: eight years across NHS health technology and telecommunications, with quantified outcomes (scale from 4,000 to 7,000 users, contract retention, revenue recovery, clinical integrations) and two self-built live products (Stayright, Halve). Proof is carried by specific numbers, named employers, case-study artefacts and working products rather than adjectives.

## Operating Context

Evaluated in a quick scan on desktop or mobile, often in parallel with a CV. The downloadable CV (`public/DavidFlynnCoutts_Resume.pdf`) and the contact form are the two actions that matter. Content is maintained directly in the Next.js codebase; the blog route exists but has no public posts.

## Capabilities and Constraints

- Next.js 15 App Router, React 19, TypeScript, hand-written CSS (no CSS framework), deployed on Vercel.
- Single homepage: hero, four case studies in fixed order (NHS Scotland dermatology, clinical AI, One NZ billing, GP integrations), four-role experience timeline, Projects section with both Stayright and Halve confirmed to stay, and a contact form.
- Contact form posts through a server action using Resend (`app/actions/contact.ts`) with a honeypot, length caps and client-side validation; real error and success states are required.
- No em dashes or en dashes in site copy; use commas, colons or parentheses.
- `Stayright` keeps its lowercase `r`. The second project is `Halve` (formerly referenced as Parity).
- Target audience and framing are Auckland, New Zealand.
- Existing assets: portrait `public/7819-0750.jpg`, Stayright screenshot `public/stayright.png`, Halve looping demo video `public/halve-demo.mp4` / `public/halve-demo.webm` with poster `public/halve-demo-poster.jpg`, `public/scotland-locator.svg`, CV PDF, Open Graph image `public/og.jpg`, favicon.
- Open decision: the site is being rebuilt around a dark-only visual world (the approved After Dark, Forest comp), replacing the incumbent light editorial look; no light theme is planned.

## Brand Commitments

- Voice: direct, specific and proof-led. Real numbers, named employers, no filler or buzzwords. First person where it matters.
- Copy conventions: no em dashes or en dashes; short sentences; outcomes stated plainly.
- Canonical domain: flynncoutts.com; david.flynncoutts.com is also valid.

## Evidence on Hand

- Case-study proof from the live site must be preserved in the rebuild: NHS Scotland dermatology scale from 4,000 to 7,000 users and adoption by other clinical services; clinical AI commissioner data and contract renewal; One NZ billing proactive outreach, credits recovered and a repeatable process; GP integration patient-matching logic and NHS clinical safety sign-off.
- Projects: Stayright (live absence and compliance tracker for UK Skilled Worker visa holders) and Halve (daily logic puzzle), both with screenshots and live links.
- Real contact form wired to Resend; no fabricated testimonials, metrics or clients.

## Product Principles

1. Proof over claims: specific outcomes, numbers and shipped artefacts carry the argument.
2. Establish senior credibility in the first ninety seconds.
3. Range is the differentiator: product leadership plus hands-on building.
4. Keep the route to contact obvious and friction-free.
5. Preserve product truth: every proof point from the live site survives any redesign.

## Accessibility & Inclusion

WCAG 2.2 AA throughout: contrast, focus states, keyboard access, reduced-motion handling, a skip link and touch targets are required.
