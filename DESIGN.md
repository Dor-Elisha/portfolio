---
name: Dor Elisha
description: A quiet navy facade where only the results are lit.
colors:
  ground: "#0e1728"
  slab: "#152138"
  line: "#2b3b58"
  edge: "#33466a"
  ink: "#f1f4f9"
  muted: "#b3c0d4"
  link: "#a9c5ec"
  figure: "#e6b65c"
  ground-light: "#f5f7fa"
  slab-light: "#e6ecf4"
  line-light: "#c5d0df"
  edge-light: "#c5d0df"
  ink-light: "#13203a"
  muted-light: "#46556e"
  link-light: "#22508f"
  figure-light: "#875608"
  gold: "#e6b65c"
  gold-hover: "#f2c876"
  gold-press: "#cf9a3c"
  on-gold: "#1d1503"
typography:
  display:
    fontFamily: "Red Hat Display, Assistant, sans-serif"
    fontSize: "clamp(52px, 6vw, 84px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "Red Hat Display, Assistant, sans-serif"
    fontSize: "clamp(64px, 6.4vw, 88px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Red Hat Display, Assistant, sans-serif"
    fontSize: "clamp(30px, 3vw, 42px)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Red Hat Display, Assistant, sans-serif"
    fontSize: "25px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.022em"
  lead:
    fontFamily: "Red Hat Display, Assistant, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.58
  body:
    fontFamily: "Red Hat Display, Assistant, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "4px"
  corner-sm: "56px"
  corner: "112px"
spacing:
  gutter: "24px"
  page-inline: "40px"
  page-inline-mobile: "20px"
  section: "104px"
  section-mobile: "64px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.on-gold}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.gold-hover}"
    textColor: "{colors.on-gold}"
  text-link:
    textColor: "{colors.link}"
    height: "44px"
  text-link-hover:
    textColor: "{colors.ink}"
  key-figure:
    textColor: "{colors.figure}"
    typography: "{typography.figure}"
  portrait:
    rounded: "{rounded.sm}"
    width: "304px"
    height: "380px"
---

# Design System: Dor Elisha

## Overview

**Creative North Star: "Evening Facade"**

The page takes its form from a Tel Aviv modernist building at dusk: long, calm horizontal slabs with one generous rounded corner, and a few lit windows. The slabs separate the sections. The light belongs to the things a visitor should remember.

The mood is elegant, professional and unhurried. Refinement comes from proportion, alignment and restraint, not decoration. A reader who only scans should still leave with the role, four years of experience and three results.

It must not feel showy, generic or crowded.

**Key Characteristics:**

- Deep navy ground with one slightly lighter navy slab.
- Amber used only as light: a few small places, never a surface for text blocks.
- One typeface, with hierarchy from size and weight.
- A precise 12-column grid: labels on the left, substance on the right.
- One large rounded corner per slab, repeated on the portrait and the featured image.

## Colors

Cool navy neutrals, a quiet sky blue for links and a single amber light. Dark is the default. Light is a full equal, not an inversion.

| Role | Dark | Light | Use |
|---|---|---|---|
| Ground | `#0e1728` | `#f5f7fa` | Page and header background |
| Slab | `#152138` | `#e6ecf4` | Alternating section bands |
| Line | `#2b3b58` | `#c5d0df` | Rules between rows |
| Edge | `#33466a` | `#c5d0df` | Slab outline, image border, tool rules |
| Ink | `#f1f4f9` | `#13203a` | Headings and primary text |
| Muted | `#b3c0d4` | `#46556e` | Supporting text |
| Link | `#a9c5ec` | `#22508f` | Links |
| Figure | `#e6b65c` | `#875608` | Key figures, "4 years", the rule above each result |

### Primary

- **Window Light** (`#e6b65c`): the CV button in both themes, with `#1d1503` text and `#f2c876` on hover. In light mode, amber text uses the darker Figure value so it stays readable.

### Named Rules

**The Lit Window Rule.** Amber appears only on the CV button, "4 years", the three key figures and the rule above each. Browser details (focus ring in dark mode, text selection) may share it. If anything else turns amber, it stops meaning "look here".

**The No Amber Surface Rule.** Amber never sits behind a paragraph or a card.

**The Contrast Rule.** Text keeps at least 4.5:1 against its actual background in both themes. The lowest approved pair is 5.2:1.

## Typography

**Font:** Red Hat Display for everything. It has no Hebrew, so Assistant joins it when a Hebrew locale is added.

### Hierarchy

| Role | Desktop | Mobile (below 864px) | Weight |
|---|---|---|---|
| Display: the name | `clamp(52px, 6vw, 84px)` / 1 | `clamp(46px, 14vw, 72px)` | 500 |
| Role and years | 27px / 1.35, `-0.012em` | 22px | Role and "4 years" 600, rest 400 |
| Key figure | `clamp(64px, 6.4vw, 88px)` / 1 | 60px | 400 |
| Headline: section titles | `clamp(30px, 3vw, 42px)` / 1.12 | same clamp | 500 |
| Featured project title | `clamp(36px, 3.6vw, 50px)` / 1.1 | same clamp | 500 |
| Title: job | 25px / 1.3 | 22px | 600 |
| Group title: Projects at Trustifi | 22px | 22px | 600 |
| Item title: tools, degree, certification | 19px | 19px | 600 |
| Result text | 19px / 1.58 | 17px | 400, key phrase 600 |
| Introduction | 18px / 1.6 | 17px | 400 |
| Body | 17px / 1.6 | 16px | 400 |
| Secondary: tech, other duties | 16px | 16px | 400 |

- Headings use balanced wrapping and paragraphs use pretty wrapping.
- Long text stays within 58 to 68 characters per line.
- Figures use tabular lining numerals.

### Named Rules

**The Whole Claim Rule.** A large figure always sits beside its complete sentence, including "helped reduce", "approximately" and "contributing to". The figure is hidden from screen readers because the sentence already says it. A figure never stands alone.

## Layout

- **Container:** 1200px maximum, with 40px side padding on desktop and 20px on mobile.
- **Grid:** 12 columns with a 24px gutter. In Experience, Skills, Education and Contact, the title takes columns 1 to 4 and the content columns 5 to 12. Projects uses the full width.
- **Breakpoints:** 864px (54rem) switches between mobile and desktop. Below 1104px (69rem) the portrait and its gap get smaller.
- **Rhythm:** 104px above and below a section, 64px on mobile. The opening uses 56px, or 36px above and 48px below on mobile. Experience uses 56px above and 88px below, or 52px and 60px on mobile.
- **Separation:** the opening, Projects and Education sit on the ground. Experience, Skills and Contact sit on slabs.

### Mobile

- One column. The name and portrait share the first row; everything else is full width.
- The CV button spans the full width of the opening.
- Each result stacks its figure above its sentence.
- No horizontal scrolling from 320px up.
- Every standalone link and control is at least 44px high.

## Elevation & Depth

No shadows. Depth comes from the difference between ground and slab, plus one-pixel lines.

## Shapes

- **Slab:** a one-pixel Edge outline and one large corner (112px, or 56px on mobile). Experience and Contact round the top start corner and run to the end edge of the screen. Skills rounds the bottom end corner and runs to the start edge. On wide screens the rounded side stops 640px from the center.
- **Portrait:** 4px corners with a large top end corner (112px, or 52px on mobile).
- **Featured image:** 4px corners with a 56px bottom start corner and an Edge border.
- **Button:** 4px corners.

**The One Corner Rule.** Each shape gets one large corner, never two. Corners use logical directions, so they mirror in a right-to-left layout.

## Components

### CV button

The only filled button. Amber, 44px high, 24px side padding, weight 600. Hover lightens it.

### Links

Sky blue, weight 500, with a thin, faint underline that is always visible. Hover turns the text to Ink and the underline to full strength. External links keep their arrow and their "opens in a new tab" text for screen readers.

### Header

Sticky at every width, on the ground color with a Line border below. It is 68px high, or 60px on mobile. Desktop links are Muted and turn to Ink on hover. The theme and menu buttons are 44px squares. The mobile menu drops below the header as a single column with 18px links and scrolls when the screen is too short.

### Opening

The name, then the role, then the years line, the introduction and the actions, with a 304 by 380px portrait on the end side. The portrait is 264 by 330px below 1104px, and `min(34vw, 180px)` by `min(42.5vw, 225px)` on mobile.

### Results ledger (signature)

Three full-width rows, each with a Line rule above it. The figure sits in columns 1 to 4 and the full sentence in columns 5 to 12, with its key phrase in Ink. An amber rule covers the figure's columns. The remaining duties follow in two columns of 16px Muted text.

### Featured project

The image takes seven parts and the text five, with a 56px gap. "Featured independent project" sits beside the title, never above it as a label. There is no card around it.

### Tool list

Three columns, each opened by an Edge rule. Title, summary and "Open tool". No boxes. The whole item still opens its case study.

### Skill rows

One ruled row per group: name on the start side, items on the end side.

### Feedback

- Hover on pointer devices: Muted turns to Ink, quiet links gain an underline, controls gain a Slab fill and project edges turn Link blue. Only the targeted link responds.
- Press immediately, release over 200ms. Links use Ink and a 2px underline. Controls and cards use Line, the CV action uses `#cf9a3c`. Selected filters retain their fill.
- Focus surrounds the entire target. The open menu button keeps its Slab fill and Ink icon. The current section uses Ink with a 2px Link rule below, or at the inline start on mobile.
- The menu icon turns into a close mark over 200ms. The panel fades in over 150ms and closes immediately. External arrows move 2px up and outward on hover over 200ms. Reduced motion keeps color and opacity feedback without movement.

### Motion

Each amber rule above a result draws from the start side in 900ms with `cubic-bezier(0.16, 1, 0.3, 1)`, once, when it scrolls into view. Rules already on screen when the page loads, and all rules under reduced motion or without JavaScript, are simply there. Hover color changes take 200ms. Section links jump without smooth scrolling.

### Focus

A two-pixel ring with a 4px offset: amber in dark mode, link blue in light mode.

## Do's and Don'ts

### Do:

- **Do** keep amber to the places named in the Lit Window Rule.
- **Do** align to the 12 columns: titles in 1 to 4, content in 5 to 12.
- **Do** check both themes at 320, 390, 900, 1440 and 1920px.
- **Do** use logical directions so the design works in Hebrew.
- **Do** let inner pages inherit the colors, type, links and header without adding slabs of their own.
- **Do** keep printed pages on their separate paper palette and typeface, because the CV is made from one.

### Don't:

- **Don't** put text on an amber background, apart from the CV button.
- **Don't** separate a figure from its full sentence.
- **Don't** wrap content in same-size cards or put cards inside cards.
- **Don't** add shadows, gradients, glass effects or decorative icons.
- **Don't** add small labels above headings, skill bars or percentages of skill.
- **Don't** animate anything beyond the result rules and the interactions listed under Feedback.
