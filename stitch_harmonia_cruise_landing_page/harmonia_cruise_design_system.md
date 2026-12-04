---
name: "Harmonia Cruise"
description: "Quiet-luxury Vietnamese yachting design system pairing luminous cream surfaces, teak and sand neutrals, champagne gold accents, and airy Cormorant Garamond & Montserrat Light typography."
---

## Overview

Harmonia Cruise embodies quiet, understated maritime luxury inspired by classic European maison houses such as Louis Vuitton. Designed for affluent Vietnamese clientele seeking private yacht ownership and bespoke Ha Long Bay charters, the interface relies on generous whitespace, unhurried editorial pacing, hairline architectural dividers, and serene photography rather than ornamental clutter, heavy shadows, or bright multi-colored controls.

## Colors

The palette is anchored by a luminous light cream ground, paired with warm teak and sand browns for secondary copy, muted champagne gold for restrained accents, a soft sand surface for the vessel collection, and a deep espresso brown section reserved exclusively for private charter & purchase inquiries.

- **Cream Ground & Sand Surface:** Calm, sunlit editorial canvases that let yacht photography breathe.
- **Espresso Surface:** Deep, grounded brown-black for the private booking section with warm cream typography.
- **Teak & Sand Text:** Warm, legible browns for body copy, specifications, and subtle metadata.
- **Champagne & Bronze:** Restrained metallic accents for hairline highlights, active states, and editorial numerals.

```yaml
colors:
  cream-ground: "#FAF7F2"
  on-cream-ground: "#221A16"
  sand-surface: "#EFE9DF"
  on-sand-surface: "#221A16"
  espresso-surface: "#1E1714"
  on-espresso-surface: "#FAF7F2"
  teak: "#5C4033"
  on-teak: "#FAF7F2"
  sand-text: "#6B5744"
  champagne: "#C5A880"
  on-champagne: "#1E1714"
  bronze: "#856D4B"
  on-bronze: "#F6F5F5"
  outline-hairline: "#D9D0C3"
  outline-espresso: "#4A3C35"
  scrim-dark: "#14100E"
  on-scrim-dark: "#FAF7F2"
```

## Typography

A refined editorial pairing: **Cormorant Garamond** in light and regular weights for uppercase, wide-tracked serif titles and numerals, paired with **Montserrat** (weight 300–400) for airy, legible Vietnamese body copy and wide-tracked micro-labels.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 64px
    letterSpacing: 2.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 1.5px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: 2px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 1.2px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 1.5px
  title-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 1px
  numeral-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 300
    lineHeight: 52px
    letterSpacing: 1px
  numeral-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 300
    lineHeight: 36px
    letterSpacing: 1px
  body-lg:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 300
    lineHeight: 28px
    letterSpacing: 0.25px
  body-md:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 300
    lineHeight: 24px
    letterSpacing: 0.25px
  label-lg:
    fontFamily: "Montserrat"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 2.5px
  label-sm:
    fontFamily: "Montserrat"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 3px
```

## Layout & Spacing

A calm, architectural **Fixed-Max-Width Grid** (1280px max container width on desktop with generous 48px–64px side margins) that collapses cleanly to single-column editorial stacks on mobile (390px) with 24px horizontal padding. Sections breathe with 96px–128px vertical rhythm.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section: 96px
  section-lg: 128px
```

## Elevation & Depth

Strictly flat and architectural. Hierarchy is established through generous negative space, subtle tonal shifts between cream and light sand surfaces, and 1px hairline rules (`outline-hairline`) rather than drop shadows or frosted-glass blurs. Over photography, use a subtle dark gradient scrim only where needed to guarantee crisp text legibility.

## Shapes

Sharp, tailored architectural edges (`0px` default) echo bespoke trunkmaking and yacht joinery. Buttons, cards, image frames, and underline inputs remain crisp and unrounded.

```yaml
rounded:
  none: 0px
  DEFAULT: 0px
  sm: 2px
  full: 9999px
```

## Motion & Micro-interaction

Unhurried, whisper-quiet transitions. Hover states shift border opacity, hairline underlines, or subtle text color over 250ms–350ms with smooth deceleration. Nothing bounces, pulses, or flashes.

```yaml
motion:
  state-change:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  header-transition:
    duration: 350ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

Written in refined, poised Vietnamese suited for private wealth and luxury hospitality. Sentences are concise, evocative, and free of hyperbole or exclamation marks.

- **Headings:** Uppercase or stately sentence case in Cormorant Garamond with generous letter-spacing.
- **Calls to Action:** Understated, invitation-oriented verbs (*Khám phá hành trình*, *Xem chi tiết*, *Gửi yêu cầu*).
- **Pricing & Specs:** Discreet and bespoke (*Giá theo yêu cầu*, *Liên hệ*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
