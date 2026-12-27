---
name: David Flynn-Coutts Portfolio
description: After Dark, Forest portfolio for a senior product manager.
colors:
  forest: "#52B788"
  forest-soft: "#95D5B2"
  charcoal-ground: "#0F1013"
  charcoal-panel: "#17181D"
  charcoal-field: "#101216"
  text-ink: "#F4F4F6"
  text-muted: "#A2A7B0"
  placeholder: "#8A909C"
  hairline: "#26282E"
  hairline-strong: "#3A3D45"
  flag-salmon: "#F0A58A"
typography:
  display:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  display-page:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "clamp(38px, 5.5vw, 62px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  display-contact:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "clamp(32px, 3.4vw, 44px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  heading-section:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 34px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title-md:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
  title-sm:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.25
  subtitle:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
  lead:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.7
  blurb:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.68
  body-md:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.68
  meta:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "14.5px"
    fontWeight: 600
    lineHeight: 1.6
  meta-sm:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.4
  label-sm:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.4
  caption-xs:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
  figure-xl:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  figure-lg:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  figure-md:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  figure-sm:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  figure-xs:
    fontFamily: "Chivo, -apple-system, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  hairline: "2px"
  track: "3px"
  sm: "4px"
  xs: "6px"
  shot: "9px"
  md: "10px"
  tile: "12px"
  media: "14px"
  xl: "16px"
  card: "20px"
spacing:
  gutter: "56px"
  section-top: "52px"
  row: "48px"
  block: "72px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.charcoal-ground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.forest-soft}"
  button-secondary:
    backgroundColor: "{colors.charcoal-ground}"
    textColor: "{colors.text-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "15px 27px"
  input:
    backgroundColor: "{colors.charcoal-field}"
    textColor: "{colors.text-ink}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  panel:
    backgroundColor: "{colors.charcoal-panel}"
    textColor: "{colors.text-ink}"
    rounded: "{rounded.xl}"
    padding: "36px"
  contact-card:
    backgroundColor: "{colors.charcoal-panel}"
    textColor: "{colors.text-ink}"
    rounded: "{rounded.card}"
    padding: "56px 64px"
---

# Design System: David Flynn-Coutts Portfolio

## Overview

**Creative North Star: "After Dark, Forest"**

A dark, quiet room where a senior product manager's evidence is lit by one forest-green signal.
The page reads like a considered case file: a bold opening statement, then four alternating
rows that pair plain-language outcomes with one consistent panel grammar for diagrams and data.
Nothing decorates; the visuals exist to make the work legible.

The world is deliberately dark-only. Black is the resting surface of a screen read in the
evening after a workday, and the palette stays in the charcoal family so the single green accent
can carry every link, metric and confirmation without competing colours. Photography is honest
and rectangular, not clipped into badges or circles.

Rejected: the previous light paper world (cobalt and orange, hand-drawn rotated paper
illustrations), glassmorphism, gradients, and multi-accent dashboard styling.

**Key Characteristics:**
- Charcoal ground with slightly lifted panels; no shadows.
- One forest-green accent carries actions, key metrics, links and success.
- Sparse salmon appears only for errors and "incorrect" states.
- Chivo throughout, heavy display weights balanced by quiet muted body copy.
- Panel visualisations share one bordered, rounded, flat-surface language.

## Colors

A restrained charcoal palette with a single forest accent and one functional warning tone.

### Primary
- **Forest** (#52B788): primary buttons, key numbers, links and status marks. Contrast on ground is 7.69:1.
- **Forest soft** (#95D5B2): hover state for primary buttons and link text on dark surfaces.
- **Forest ink** (#0F1013): text on forest fills; same value as the ground.

### Neutral
- **Charcoal ground** (#0F1013): page background and primary button text.
- **Charcoal panel** (#17181D): visualisation panels, contact card, project frames.
- **Charcoal field** (#101216): form inputs, tracks and inset glyph tiles.
- **Text ink** (#F4F4F6): headings and primary copy.
- **Text muted** (#A2A7B0): supporting copy, labels, captions; 7.3:1 or better on all three surfaces.
- **Placeholder** (#8A909C): form placeholder text; 5.85:1 on field.
- **Hairline** (#26282E): section dividers, panel borders, input borders.
- **Hairline strong** (#3A3D45): secondary button border and underline on contact links.

### Tertiary
- **Flag salmon** (#F0A58A): form errors, the incorrect-bill card border/head and missing-charge markers; never used for confirmations.

### Named Rules
**The One Green Rule.** Forest green is the only accent hue; it marks action, proof and success.
**The Salmon Means Wrong Rule.** Salmon appears only where something is an error or an incorrect figure, never as decoration.

## Typography

**Display / Body / Label Fonts:** Chivo (400, 500, 600, 700, 800) served locally through `next/font/google`; system sans fallback.

Chivo's wide, sturdy grotesque carries both the heavy display headlines and the small UI labels.
Numerals that sit in outcomes, bills, dates and stat blocks use tabular figures so they align.

### Hierarchy
- **Display** (800, clamp 40px to 76px, line-height 1.02, tracking -0.035em): hero H1 only; the trailing full stop is forest green.
- **Section heading** (700, clamp 26px to 34px, tracking -0.02em): Selected work, Experience, Projects.
- **Case title** (700, 28px desktop, 24px compact, 22px mobile, line-height 1.25, tracking -0.02em, balanced): each case study and project.
- **Role title** (700, 20px): experience rows.
- **Body** (400/500, 15.5px case copy and 18px hero intro, line-height 1.68 to 1.7, max 50 to 52ch): muted supporting copy.
- **Label** (600, 13.5px kicker, 13px form label, 13px error, 12px footnote, 13.5px footer): smallest text is 12px, never below.

## Layout

- Content sits in a single centred column capped at 1440px with 56px side gutters (32px under 1200px, 20px at 640px and below).
- Header is a plain flex bar: name left, navigation right, hairline underneath.
- Hero is a two-column grid (1fr / 1.1fr) with a 64px gap; it stacks at 860px with the portrait full width.
- Case studies, projects and visualisation pairs alternate left/right in equal columns with 56px gaps; flipped rows swap copy and visual with CSS `order` while keeping DOM order copy-first.
- Section headings are split by a hairline with generous space above (52px) and tighter space below (26px).
- Experience rows use a 200px date/location column and a flexible body; stacked at 640px.
- Contact is one bordered panel, two columns (form right), stacked at 860px.
- Breakpoints: 1199px (compact spacing), 860px (stack splits), 640px (phone), with 44px minimum touch targets for mobile navigation.

## Elevation & Depth

The system is flat. Depth comes from tonal contrast between ground, panel and field plus 1px hairlines. There are no box shadows, glows or gradients; the only ring is the green focus outline and the 3px field focus halo (`rgba(82,183,136,0.12)`).

## Shapes

Corners are friendly but disciplined: 10px buttons and inputs, 14px media frame, 16px visualisation panels and project frames, 20px contact card, pill-radius only for tiny status marks. Borders are always full 1px hairlines. Visualisation diagrams use small rounded glyph tiles, 2px connector lines and circular check marks drawn in CSS, never emoji.

## Components

- **Navigation** (`topbar`, `nav`): plain 15px medium links in muted text with 24px minimum height on desktop; 44px touch height on mobile; hover and focus shift to ink. The Download CV link is forest-soft and semibold. Name link returns to top.
- **Buttons** (`btn`, `btn--primary`, `btn--secondary`): 10px radius, 52px minimum height. Primary is forest fill with charcoal text, hover forest-soft. Secondary is transparent with strong hairline border, hover forest border and soft text. Primary focus ring uses forest-soft.
- **Text links** (`inline-link`, `tlink`, `links a`): forest-soft text with a low-opacity forest underline that becomes solid forest on hover. Contact links are ink with a strong hairline underline and grow to forest-soft on hover.
- **Visualisation panels** (`viz-stats`, `viz-flow`, `bill-wrap`, `viz-routing`): panel background, 16px radius, 1px hairline. Stats show 40px/800 forest numbers with captions and a 6px progress track; the pipeline uses 60px inset icon tiles linked by 2px lines that turn forest when done; the bill comparison shows two cards where the incorrect card uses salmon border and dashed missing bar while the correct card uses forest for the owed amount; the routing diagram fans five rotating document glyphs through a forest-bordered Docman Connect box into EMIS and SystmOne chips.
- **Project frame** (`project-shot`): panel-coloured 16px frame with 10px inner padding around a 16:10 screenshot (or a 16:9 muted looping demo video with a pill Play/Pause control in the bottom-right corner), border turns forest on hover or focus-within, media scales slightly over 0.5s with an exponential ease-out.
- **Form** (`field`, `input`, `send`): 30px-spaced fields with 13px muted labels above charcoal-field inputs (10px radius, 1px hairline). Focus turns the border forest with a 3px translucent halo; invalid inputs get a salmon border; error text is salmon 13px below the field; submit button matches primary button and dims to 65% opacity while sending.
- **Status panels** (`form__success`): forest border, translucent forest fill, 14px radius, forest-soft heading and muted message.
- **Footer**: two muted 13.5px spans separated by the hairline, stacked on mobile; site link hovers to ink.

## Do's and Don'ts

### Do:
- **Do** keep forest green as the only accent hue and reserve salmon for errors and incorrect states.
- **Do** preserve the alternating copy/visual row rhythm for case studies and projects.
- **Do** use tabular numerals for metrics, prices and dates.
- **Do** keep touch targets at least 44px on mobile and visible forest focus rings everywhere.
- **Do** keep copy direct and proof-led with no em or en dashes.

### Don't:
- **Don't** add shadows, gradients, glass effects or a second accent colour.
- **Don't** reimplement the previous light paper world or reintroduce the cobalt and orange palette.
- **Don't** shrink functional text below 12px.
- **Don't** remove the visible focus rings or the reduced-motion guards.
- **Don't** hush the proof copy: the live outcome figures are part of the design system's job.
