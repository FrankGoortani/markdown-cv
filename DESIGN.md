---
name: goortani.com
description: Frank Goortani’s professional profile and CV
colors:
  ink: "#0b1e3d"
  blue: "#164cb3"
  sky: "#eef5fe"
  soft: "#475a74"
  rule: "#ced9e6"
  paper: "#ffffff"
  lead: "#334967"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(4rem, 7.1vw, 6rem)"
    fontWeight: 450
    lineHeight: 1
    letterSpacing: "-0.03em"
  profile:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(3rem, 5.25vw, 4.85rem)"
    fontWeight: 450
    lineHeight: 1
  profile-mobile:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.9rem, 9.35vw, 3.6rem)"
    fontWeight: 450
    lineHeight: 1
  signature:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.65rem"
    fontWeight: 500
    lineHeight: 1
  introduction:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(1.05rem, 1.3vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.6
  subheading:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 600
    lineHeight: 1.6
  caption:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "3.25rem"
    fontWeight: 450
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 550
    lineHeight: 1.4
rounded:
  control: "6px"
spacing:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
    padding: "0.95rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.blue}"
  navigation:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
  link:
    textColor: "{colors.blue}"
  role:
    textColor: "{colors.ink}"
    padding: "1.75rem 0"
  essay:
    textColor: "{colors.ink}"
    padding: "1.6rem 0"
---

# goortani.com

## Overview

**Creative North Star: "Speaker print"**

The profile borrows the scale of a printed speaker portrait. A blue photographic silhouette stands against fine lines on pale sky.

White space and narrow rules separate the denser material. Names stand out while dates and descriptions recede.

**Key Characteristics:**
- Ink on sky and white
- Serif headings and sans serif text
- Flat, ruled lists

## Colors

Blue marks contact, links, focus and interaction. Navy ink carries headings, body text and filled controls. Slate softens introductions, dates and supporting details. Pale blue separates rows on white.

## Typography

Newsreader sets the full name in the header and headings. DM Sans carries prose, navigation and controls. Both fonts load locally.

**The Date Rule.** Use tabular numerals for dates.

## Layout

Align the header, sections and footer on shared margins. The wide layout caps content at 1250px and gives section headings a third of the width. At 800px and below, headings move above lists. At 700px and below, the portrait follows the introduction and dates move under roles. The CV uses a narrower column capped at 970px.

## Elevation & Depth

Surfaces are flat. The portrait overlaps curved lines. Background changes and fine rules separate sections without shadows.

## Shapes

Controls have gently rounded corners. Lists use straight dividers. Small outlined SVG arrows inherit their link color.

## Components

- Downloads and copy controls use white text on ink and turn blue on hover. Keyboard focus uses a blue outline (3px) with a gap (5px).
- Navigation keeps text links visible. Hover adds an underline. Compact layouts drop the contact arrow.
- Each role opens independently. The plus turns 45 degrees when expanded. Reduced motion removes the transition and smooth scrolling.
- Essay titles wrap beside a fixed arrow. The title links to the article above its summary and publication date.

## Do's and Don'ts

- Do keep dates and job titles visible when details close.
- Do underline links in running text.
- Don't place a shadow behind list rows.
