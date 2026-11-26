---
name: Tenzin Norbu Gurung — Portfolio
description: Ink & Groove. Sumi ink and a vermilion seal on washi paper, sequenced like a pressed record.
colors:
  washi: "#E9E6DE"
  washi-deep: "#DFDBD1"
  sumi: "#1E1B18"
  sumi-soft: "#57524A"
  vermilion: "#C8402A"
  vermilion-ink: "#A8311F"
  aizome: "#24456A"
  ochre: "#6E5520"
  night: "#111A27"
  night-deep: "#172233"
  paper: "#E7E1D4"
  paper-soft: "#A9AEB3"
  vermilion-glow: "#EE7A62"
  aizome-light: "#93AFD0"
  ochre-light: "#CFA960"
  seal-paper: "#F2EEE6"
typography:
  display:
    fontFamily: "Shippori Mincho B1, Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, Georgia, serif"
    fontSize: "clamp(3.052rem, 7.6vw, 5.96rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Shippori Mincho B1, Georgia, serif"
    fontSize: "clamp(1.953rem, 4.2vw, 3.052rem)"
    fontWeight: 800
    lineHeight: 1.15
  title:
    fontFamily: "Shippori Mincho B1, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
  lede:
    fontFamily: "Syne, Zen Kaku Gothic New, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Syne, Zen Kaku Gothic New, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "IBM Plex Mono, SFMono-Regular, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.12em"
    fontFeature: "tnum"
  numeral:
    fontFamily: "IBM Plex Mono, SFMono-Regular, Consolas, monospace"
    fontSize: "clamp(2.441rem, 5vw, 3.815rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1rem, 4vw, 3rem)"
  column-gap: "clamp(1rem, 2.2vw, 2rem)"
  section: "clamp(4rem, 11vh, 7.5rem)"
  block: "3rem"
  max-width: "80rem"
  measure: "54ch"
components:
  button-primary:
    backgroundColor: "{colors.sumi}"
    textColor: "{colors.washi}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.1rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-ink}"
    textColor: "{colors.seal-paper}"
  button-secondary:
    backgroundColor: "{colors.washi}"
    textColor: "{colors.sumi}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.1rem"
    height: "2.75rem"
  button-secondary-hover:
    backgroundColor: "{colors.sumi}"
    textColor: "{colors.washi}"
  theme-toggle:
    backgroundColor: "{colors.washi}"
    textColor: "{colors.sumi}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.7rem"
    height: "2.2rem"
  diagram-node:
    backgroundColor: "{colors.washi-deep}"
    textColor: "{colors.sumi}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1.2rem 1.2rem"
---

# Design System: Tenzin Norbu Gurung — Portfolio

## Overview

**Creative North Star: "Ink & Groove"**

The page is a hand-printed record sleeve for an engineer. Two traditions carry equal weight. The **ink** side is sumi black on washi paper: a heavy Mincho serif, rough-edged brush strokes, a vermilion hanko seal and a faint paper grain over everything. The **groove** side is the vinyl record: the hero holds a record half off the page, small disc icons mark each track line, specs are set like track credits, and motion is timed to one beat at 85 BPM. Neither side is decoration for its own sake; both are ways of making precise technical content feel made by a person. Labels that people navigate by use plain words ("Project 01", "Research", "Skills"); the record stays as flavour, never as vocabulary a recruiter must decode.

Density is calm and editorial. A twelve-column grid keeps a vertical section label in the left margin and deliberately leaves the right side open. Surfaces are flat: depth comes from tone (paper vs. raised paper) and hairline rules, never shadows. The dark theme is not an inversion but a late-night listening session on deep ink-blue, with the vermilion warmed to a glow.

Components should feel **tactile and confident**: square, inked, decisive. Hover states commit fully (a button floods with ink or seal red rather than tinting), and the few moving parts (the record, the brush draw-in, the seal straightening) respond physically to the visitor.

Rejected directions: the generic SaaS developer portfolio (gradient hero, rounded glass cards, skill-percentage bars, icon grids); kitsch Japanese cliché (cherry blossoms, torii, lanterns, anime styling, faux-calligraphy body fonts); and the dark-neon "hacker" look (terminal green, glitch, matrix rain).

**Key Characteristics:**
- Washi and sumi base, one vermilion seal accent, indigo and ochre as quiet supports.
- Three voices of type: brushed Mincho display, geometric Syne body, uppercase Plex Mono labels.
- Square corners everywhere; hairline and dotted rules instead of boxes.
- Record-sleeve structure: tracks, sides, credits, "last pressed".
- Slow, beat-based motion that is fully disabled under reduced motion.

## Colors

A warm paper-and-ink neutral pair carries the page, with a single seal-red accent and two muted Japanese dye colours in support.

### Primary
- **Seal Vermilion** (`vermilion`): the hanko, the brush slash behind the name, the record label, the edge node, the fail-safe bar and primary-button hover. Shapes and large marks only; never small text.
- **Vermilion Ink** (`vermilion-ink`, light) / **Vermilion Glow** (`vermilion-glow`, dark): the readable form of the accent for small text (problem numbers, tag separators, "Next" label) and the focus ring.

### Secondary
- **Aizome Indigo** (`aizome`, light) / **Pale Aizome** (`aizome-light`, dark): links, diagram connectors and the "working" status dot. The calm, functional blue of the system.

### Tertiary
- **Faded Ochre** (`ochre`, light) / **Lamp Ochre** (`ochre-light`, dark): the gold ring around the record label and the seigaiha wave band. Ornament only.

### Neutral
- **Washi** (`washi`) / **Night Ink-Blue** (`night`): page background, light and dark.
- **Deep Washi** (`washi-deep`) / **Deeper Night** (`night-deep`): raised surfaces: alternate sections, diagram nodes.
- **Sumi** (`sumi`) / **Paper** (`paper`): body text, primary-button fill, heavy rules.
- **Soft Sumi** (`sumi-soft`) / **Mist** (`paper-soft`): muted text: kickers, labels, status lines, captions.
- **Seal Paper** (`seal-paper`): marks cut out of the vermilion (seal initials, record label text) in both themes.
- **Rule**: text colour at 24% (light) / 20% (dark) alpha for hairlines, dotted list rules and dashed placeholders.

### Named Rules
**The One Seal Rule.** Vermilion is the only saturated colour and it marks things, not areas. No section backgrounds, no tinted panels; if more than one vermilion shape competes in a viewport, remove one.

**The Readable Red Rule.** Small text never uses `vermilion`; it uses `vermilion-ink` (light) or `vermilion-glow` (dark), which pass WCAG AA on both page and raised backgrounds.

**The Token-Only SVG Rule.** Inline SVG colours come from tokens through utility classes (`fill-accent`, `stroke-gold`, `stroke-on-accent`), never hard-coded fills, so both themes stay correct.

## Typography

**Display Font:** Shippori Mincho B1 (with Hiragino Mincho, Yu Mincho, Noto Serif JP, Georgia)
**Body Font:** Syne (with Zen Kaku Gothic New, Hiragino Sans, Segoe UI)
**Label/Mono Font:** IBM Plex Mono (with SFMono-Regular, Consolas)

**Character:** A brushed, high-contrast Mincho at its heaviest weight does all the shouting; a slightly quirky geometric sans keeps the reading relaxed; an engineering monospace in spaced capitals handles every piece of metadata, like the printed matter on a record label.

The root is 17px (`html { font-size: 106.25% }`) with a single 1.25 ratio scale (`--step--2` 0.72rem to `--step-8` 5.96rem).

### Hierarchy
- **Display** (Mincho 800, fluid ~52–101px, line-height 1): the name in the hero only, sitting on the brush slash.
- **Headline** (Mincho 800, fluid ~33–52px, line-height 1.15, balanced wrap, max 22em): section titles, underlined by a rough brush stroke. A smaller variant (~27–41px) serves long titles.
- **Title** (Mincho 800, 1.25rem): diagram node names, problem headings, callout headings (1.563rem).
- **Lede** (Syne 400, 1.25rem, line-height 1.65, max 54ch): the opening paragraph of each section and the hero pitch.
- **Body** (Syne 400, 1rem, line-height 1.7, max 54ch, about 70–75 characters): running text; dense detail drops to 0.85rem.
- **Label** (Plex Mono 400, 0.72rem, 0.12em tracking, uppercase, tabular numerals): nav, kickers, track lines, status lines, sub-heads, spec keys, tags, buttons, footer.
- **Numeral** (Plex Mono 500, fluid ~41–65px, tight tracking): the single hero figure of a section, such as the 2,000 ms timeout.

### Named Rules
**The Three Voices Rule.** Mincho speaks, Syne explains, Plex Mono labels. Never set body copy in Mincho or headings in mono.

**The Label Is Metadata Rule.** Anything uppercase-mono is a fact about the content (date, status, layer, unit), not a heading for emphasis.

## Layout

A twelve-column grid (`.frame`) capped at 80rem with fluid gutters. Columns 1–2 hold a sticky, vertically set section label with a vermilion hairline; content occupies columns 3–10 by default, with wide (3–13), narrow (3–9) and offset (5–11) variants. The right side is left open on purpose so the page breathes asymmetrically.

Sections stack with generous fluid padding (4–7.5rem) separated by full-width hairline rules; alternate sections switch to the raised paper tone. Related tracks join without a rule. Inside a section, blocks are spaced at about 3rem and sub-heads are mono labels on a hairline.

The hero is sized to its content, not the viewport: name on the left, the record bleeding off the right edge, and a "Now building" strip ruled off beneath it.

Responsive: at 1100px narrow/offset columns widen; at 900px the architecture diagram turns vertical and the credits drop to two columns; below 768px the grid collapses to a single column, the side label is dropped (each heading names its section), the header becomes one 44px-tall row (seal, Projects · Research · Contact, theme toggle), the record drops to 15rem low in the hero's right edge at reduced opacity, and every two-column list stacks.

## Elevation & Depth

The system is flat. There are no box shadows. Depth is conveyed by tonal layering (washi vs. deep washi, night vs. deeper night), hairline rules, a fixed paper-grain overlay (fractal noise, overlay blend, 22% light / 12% dark), and z-ordering of large marks: the brush slash sits behind the name, the record behind the hero text.

### Named Rules
**The Printed Surface Rule.** Nothing floats. If an element needs separation, give it a rule, a tonal step or a heavier top border, never a shadow or blur.

## Shapes

Square corners throughout (0 radius); the only curves are the record and the seigaiha scales. Hand-made edges come from two shared SVG displacement filters: `#rough` for brush strokes and `#rough-sm` for the seal. Rule weights carry meaning: 1px hairline for structure, dotted for list items and spec rows, dashed for anything pending, 2px top border for diagram nodes and a 0.4rem vermilion left bar for the single critical callout. Small square dots (0.5rem) mark status, never circles.

## Components

### Buttons
Inked and decisive; each hover is a full flood, not a tint.
- **Shape:** square (0), 1.5px solid text-colour border, min height 2.75rem.
- **Primary:** sumi fill with washi label (inverts in dark). Hover floods to Vermilion Ink (5.8:1 under the seal-paper label; plain vermilion is only 4.3:1). Used once per group, for Email.
- **Secondary:** paper fill with sumi border and label; hover floods to sumi.
- **Focus:** 2px readable-red outline at 3px offset.
- **Transition:** colour change over half a beat (353ms).

### Navigation
Plex Mono labels in a sticky header with a 94% paper background and hairline base. Links take a 2px vermilion underline on hover. The hanko seal (TG cut from vermilion, rotated −4°) is the home link and straightens on hover. The theme toggle is a square outlined mono button naming the theme it switches to. On mobile the nav wraps full-width and the toggle pins to the top right.

### Tags (credit line)
Not chips. A run-on mono line of skills separated by vermilion-ink middots, with the dot at the start of each wrapped line clipped away.

### Lists
- **Spec list:** two-column mono rows (muted key, sentence-case value) on dotted rules, like track credits.
- **Plain list:** body text with a short dash marker on dotted rules.
- **Problems:** a two-column grid of numbered items (`01.1` in vermilion ink, Mincho heading, small body).

### Architecture Diagram (signature)
Flat raised-paper nodes with a 2px sumi top border (vermilion for the edge layer), each with a mono layer label, Mincho title and small description, joined by indigo double-headed arrows with the protocol in mono. Horizontal signal chain on desktop, vertical below 900px.

### Fail-safe Callout (signature)
A single large mono numeral beside a Mincho heading and paragraph, held by a 0.4rem vermilion left bar. One per project, for the number that matters most.

### Track Line & Status
Mono kicker with a tiny record disc icon ("Project 01 — Motor Testbed · 2026"), followed by the headline with its brush underline and a status line led by a square dot (indigo = working, muted = otherwise).

### Code Link Tile
A solid 1.5px ink-bordered mono tile linking to a repo: label ("GitHub repo", "Code") over the project's name in link indigo, with a drawn new-tab arrow in the corner. The border turns vermilion on hover.

### Pending Line
One muted line per project naming what is in progress and not public yet, led by a small dashed square. It replaces rows of empty "coming soon" tiles: absence is stated once, plainly, not repeated as a motif.

### Engineering Detail Fold
A native `<details>` between hairlines: a mono summary naming what is inside, with a drawn vermilion chevron that flips when open. Depth for engineers (problems solved, hardware, skills) sits behind it so recruiters reach every project quickly.

### Vinyl Record & Seigaiha Band (signature ornaments)
The hero record (concentric grooves at low opacity, vermilion label with gold ring and TG) spins only while hovered and stops where it is. The seigaiha wave band in ochre hairlines closes the page above the footer; it is the page's one pattern.

### Motion
One beat = 706ms (85 BPM), easing `cubic-bezier(0.22, 0.61, 0.36, 1)`. Hero items rise in on a half-beat stagger; sections fade up on scroll; brush strokes draw in left to right. All motion is gated behind the `.js` class and removed entirely under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** keep every colour on a token and every SVG fill on a token class, in both themes.
- **Do** use vermilion as marks (seal, slash, bar, edge border) and the readable red variants for any small text.
- **Do** set metadata (dates, status, units, layers, protocols) in uppercase Plex Mono at 0.72rem with 0.12em tracking.
- **Do** keep corners square and separate things with hairline, dotted or dashed rules and tonal steps.
- **Do** time motion in beats of 706ms and give every animation a reduced-motion fallback that shows the final state.
- **Do** mark unfinished things with the dashed pending style instead of hiding or faking them.

### Don't:
- **Don't** add box shadows, blur, glassmorphism, gradients or rounded cards.
- **Don't** introduce skill-percentage bars, icon grids or generic SaaS hero patterns.
- **Don't** use cherry blossoms, torii, lanterns, anime styling or faux-calligraphy fonts; the Japanese influence stays in materials (washi, sumi, hanko, seigaiha), not souvenirs.
- **Don't** use terminal green, glitch effects or matrix-style "hacker" imagery.
- **Don't** use vermilion for small text, large fills or section backgrounds.
- **Don't** set body copy in the Mincho display face or headings in mono.
