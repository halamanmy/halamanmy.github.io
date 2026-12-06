---
name: Paman Ice Cream
description: A coconut ice cream stall seen head-on, with blue canopy, lime banner and white price board.
colors:
  canopy: "#2453c4"
  lime: "#b8e46c"
  tag-yellow: "#ffd23f"
  board: "#fbfbf5"
  board-ink: "#1f5a1c"
  ground: "#eceee6"
  ink: "#13200f"
  ink-2: "#3b4a34"
  ink-3: "#5d6b56"
  line: "rgba(19, 32, 15, 0.1)"
  line-strong: "rgba(19, 32, 15, 0.85)"
  open: "#1d8a3a"
  closed: "#c2412f"
  white: "#ffffff"
typography:
  banner:
    fontFamily: "Lexend Zetta, Lexend, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.6vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "0em"
  headline:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.4vw, 1.625rem)"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  lead:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.06em"
rounded:
  tag: "4px"
  chip: "8px"
  control: "10px"
  card: "14px"
  pill: "99px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  gutter: "clamp(1rem, 4vw, 2rem)"
  section: "clamp(4rem, 8vw, 6rem)"
  max-width: "1200px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-ink-hover:
    backgroundColor: "#26391f"
    textColor: "{colors.white}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-light-hover:
    backgroundColor: "{colors.tag-yellow}"
    textColor: "{colors.ink}"
  nav-cta:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  nav-cta-hover:
    backgroundColor: "{colors.tag-yellow}"
  price-tag:
    backgroundColor: "{colors.tag-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "2px 10px"
  size-tag:
    backgroundColor: "{colors.tag-yellow}"
    textColor: "{colors.ink}"
    rounded: "6px"
    padding: "8px 14px 10px"
  price-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "clamp(1.5rem, 4vw, 3rem)"
  lime-banner:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "clamp(1.75rem, 4vw, 3rem)"
  canopy-header:
    backgroundColor: "{colors.canopy}"
    textColor: "{colors.white}"
    height: "64px"
---

# Design System: Paman Ice Cream

> Scope: this system covers only the Paman Ice Cream landing page (`/pamanIceCream`, `src/pages/pamanIceCream/`, `src/layouts/PIC_Layout.astro`, `src/components/PIC_LP/`). The ruangan blog in the same repository has its own styles and is not governed by this file. All tokens live on `body.pic` as `--pic-*` custom properties so they beat the blog's `:root` tokens.

## Overview

**Creative North Star: "The Stall, Head-On"**

The page is Paman's market stall as you see it walking up: a blue canopy across the top, a lime tarp banner with black wide capitals, and a white corrugated price board with yellow tags. Every surface on the page is one of those three physical things, and each keeps its real-world material cues: the canopy's scalloped valance, the banner's hand-ruled inner border and grommets, the board's faint corrugation and deep-green rule.

Density is relaxed and phone-first. Facts (price, hours, location, open now) sit in fixed, plainly labelled places rather than in decorative cards. Colour is flat and saturated, never graded. Photography is Paman's own: the cutout cup, the stall, the cup held at the stall, the three cup sizes. Motion is a single load moment (the cup is set down) plus colour-only hovers and a press scale.

**Key Characteristics:**
- Three materials only: canopy (blue), banner (lime), board (off-white with yellow tags).
- Wide geometric caps for banner lettering; one geometric sans for everything else.
- Flat colour, no gradients as decoration, no pastel blobs.
- Real photos only; the cup cutout is the one object allowed to cast a shadow.
- Live open/closed sign computed from Malaysia time, repeated wherever hours appear.

## Colors

Saturated stall colours on a pale grey-green ground, with a near-black green ink.

### Primary
- **Canopy Blue** (`canopy`): the sticky header, the "Singgah di gerai" visit band, the focus ring, the scrollbar thumb and the browser theme colour. Always carries white text.
- **Banner Lime** (`lime`): the hero banner (owns the first viewport), the events banner, the nav call-to-action, today's row in the hours table, the FAB icon and the credit underline.

### Secondary
- **Price-Tag Yellow** (`tag-yellow`): size tags, the "Percuma" tag, the skip link, text selection, and the hover state of light and lime buttons. Small areas only.

### Tertiary
- **Board Green** (`board-ink`): price-board headings and rule, the hero motto, journey dates, "Pilihan Paman". The stall board's own lettering colour.

### Neutral
- **Board White** (`board`): price-board surface.
- **Ground** (`ground`): page background between materials; also the grommet fill.
- **Ink** (`ink`): primary text and the ink button.
- **Ink 2** (`ink-2`): body copy, leads, descriptions.
- **Ink 3** (`ink-3`): the neutral status dot before the script runs.
- **Line** (`line`): hairline dividers in lists, toppings and journey.
- **Line Strong** (`line-strong`): the banner's hand-ruled border and the hero fact strip rule.
- **Open / Closed** (`open`, `closed`): the status dot only.

### Named Rules
**The Three Materials Rule.** A new surface is canopy, banner or board. If it is none of those, it sits on the ground colour with no fill of its own.

**The Small Yellow Rule.** Yellow marks prices, free things, selection and hover. It never fills a section.

## Typography

**Display Font:** Lexend Zetta (with Lexend, system-ui)
**Body Font:** Lexend (with system-ui, sans-serif)

**Character:** Lexend Zetta's very wide capitals mimic the stall banner's black lettering; Lexend carries everything else in a friendly, legible geometric voice. Both self-hosted as variable woff2 from `/fonts/pic/`. Numerals are tabular page-wide.

### Hierarchy
- **Banner** (Lexend Zetta 600, uppercase, 1.08): hero title at `clamp(2.125rem, 4.6vw, 4.25rem)`, board title "Papan harga" at `clamp(1.75rem, 4.2vw, 3rem)`, events title at `clamp(1.5rem, 3.6vw, 2.5rem)`. Applied through the banner-caps class.
- **Headline** (Lexend 600, 1.1, -0.01em): sentence-case section headings (Kisah Paman, Singgah di gerai).
- **Title** (Lexend 600): board sub-heading; size-tag prices at `clamp(1.75rem, 3.6vw, 2.5rem)`.
- **Body** (Lexend 400, 1rem, 1.6) and **Lead** (1.0625rem, up to 1.7): copy blocks capped near 36–40rem.
- **Label** (Lexend 600, 0.8125rem, 0.06em, uppercase): inside yellow tags only. Fact labels use 0.8125rem 500 in sentence case with an icon.

### Named Rules
**The Banner Voice Rule.** Lexend Zetta is reserved for text that would be painted on the stall's banner or board: the product name, the board title, the events banner. Section headings in running content stay in Lexend sentence case.

## Layout

Content sits in a 1200px wrap with a `clamp(1rem, 4vw, 2rem)` gutter. Sections breathe on `clamp(4rem, 8vw, 6rem)` vertical padding. The hero banner and the visit band run edge to edge; the price board and events banner sit inside the wrap.

The hero reserves a right-hand column for the cup cutout (`min(440px, 32vw)`); the title spans the full width, copy and the three-fact strip stay clear of the cup, and the cup overlaps the banner's lower edge into the board below. Below 760px the cup drops into flow under the actions and the facts stack as label/value rows.

Gaps step through 8, 12, 16, 24, 32 and 48px. Breakpoints in use: 1100px (board splits into sizes and toppings side by side; facts stack), 860px (nav collapses, two-column sections stack), 760px (hero to phone layout, FAB appears), 640px, 480px and 420px (buttons go full width).

## Elevation & Depth

Flat by default. Depth comes from overlap (the cup crossing the banner edge) and from material contrast between canopy, banner and board, not from shadows.

### Shadow Vocabulary
- **Cup drop** (`filter: drop-shadow(0 24px 24px rgba(19, 32, 15, 0.22))`): the hero cup cutout only.
- **FAB lift** (`box-shadow: 0 8px 20px -6px rgba(19, 32, 15, 0.45)`): the floating directions button on phones.
- **Grommet ring** (`box-shadow: 0 0 0 3px #c9ccc4, 0 0 0 4px rgba(19, 32, 15, 0.35)`): the metal eyelet on a banner corner; a material cue, not elevation.

### Named Rules
**The Only Object Rule.** Only physical objects in front of the stall cast shadows (the cup, the floating button). Surfaces never do.

## Shapes

Corners are modest and tied to the object: printed things (tags, board, banner) are nearly square at 4px; controls are 10px; photos are 14px; the status sign and nav links 8px; the credit pill and FAB fully round.

Three edge treatments are the world's signature and are reused, never improvised:
- **Valance scallop:** the canopy header's bottom edge is masked into 28px-wide, 8px-deep scallops.
- **Hand-ruled border:** lime banners carry a 1.5px `line-strong` outline inset 14px (10px on phones and on the smaller events banner).
- **Corrugation:** the board has a faint vertical rib, 2px every 9px at 2.5% ink, under its fill.

## Components

### Buttons
Solid, square-shouldered, sized for thumbs.
- **Shape:** gently rounded (10px), 52px tall, 24px side padding, Lexend 500 at 1.0625rem, icon leading or trailing with 10px gap.
- **Ink:** ink fill, white text. Primary action on lime ("Jalan ke gerai", "WhatsApp untuk tempahan"). Hover darkens to a deep green-black.
- **Light:** white fill, ink text. Used on canopy blue. Hover turns yellow.
- **Press:** scale to 0.97 over 120ms. Colour transitions 200ms on the stall ease `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Text link action:** the WhatsApp link beside the primary is underlined at 35% ink, 5px offset, darkening on hover.

### Chips / Tags
- **Price tag:** yellow, 4px corners, uppercase label type. Marks "Percuma".
- **Size tag:** yellow block, 6px corners, small uppercase size name over a large price.

### Cards / Containers
- **Price board:** board white with corrugation, 1px border at 14% ink, 4px corners, deep-green 2px rule under its heading.
- **Lime banner:** lime fill, hand-ruled inset border, grommets on the hero.
- **Photos:** 14px corners, `object-fit: cover`, fixed aspect ratios (4/5, 21/9, 4/3 on phones).

### Navigation
- **Canopy header:** sticky, 64px, canopy blue with valance edge. Logo badge and wordmark left; section links at 82% white, hover and active (scroll-spied) on a 10–16% white wash with 8px corners; TikTok and WhatsApp as 40px icon buttons; a lime "Jalan ke gerai" CTA turning yellow on hover.
- **Mobile:** below 860px a 44px menu toggle opens the links as a stacked panel with labelled icons and a full-width CTA; Escape closes it.

### Open / Closed Sign (signature)
A 10px dot plus text, filled from Malaysia time by `hours.js` with the next opening named when closed. On lime it sits on a 55% white plate; on canopy blue on a solid white plate; 8px corners. Today's row in the hours table is highlighted lime with "· hari ini".

### Floating Directions and Credit Pill
On phones, once the hero has scrolled off, a 56px ink circle with a lime pin opens Google Maps. The credit pill is a small 78% ink capsule fixed at the bottom (centred on desktop, bottom-left on phones), 80% opacity until hovered.

### Icons
One set: line icons on a 24px grid with 1.75 stroke and round caps, plus filled WhatsApp and TikTok marks. Inline SVG, `currentColor`.

## Do's and Don'ts

### Do:
- **Do** build every new surface as canopy, banner or board, using the world's tokens on `body.pic`.
- **Do** set banner-scale text in Lexend Zetta 600 uppercase, and everything else in Lexend.
- **Do** use Paman's real photos; let only the cup cutout or a floating control cast a shadow.
- **Do** keep hovers colour-only, with a 0.97 press scale, on the stall ease.
- **Do** repeat the live open/closed sign wherever hours appear.
- **Do** keep controls at least 44px tall on phones and full width under 420px.

### Don't:
- **Don't** use gradients, pastel blobs, floating sprinkles or a split dessert-shop hero.
- **Don't** use emoji or stock dessert imagery.
- **Don't** add looping or scroll-driven animation; the cup settling on load is the one entrance.
- **Don't** fill large areas with yellow; it is for tags, selection and hover.
- **Don't** put Lexend Zetta on running section headings or body copy.
