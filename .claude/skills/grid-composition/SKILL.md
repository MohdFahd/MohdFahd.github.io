---
name: grid-composition
description: Lay out pages with an intentional editorial grid — asymmetry, tension, whitespace rhythm and deliberate grid-breaking — instead of centred stacks and card rows. Use when building or restructuring any page layout or section.
---

# Grid & Composition

Templates are symmetric, centred, and evenly spaced. Designed pages have tension: something is big, something is small, something sits where you didn't expect.

## Set up a real grid

- 12 columns desktop (or an unusual 5, 7 or 9 if the thesis wants it), 6 tablet, 4 mobile. Define with CSS Grid and named lines, not utility guesses.
- Margins are part of the design: generous outer margins (5–8vw) make work feel curated.
- Place content on the grid **off-centre**: text on columns 2–7, image 8–12, caption hanging in column 1.
- Use subgrid to align captions, dates and labels across rows.

## Composition moves that read as human

- **Asymmetric hero**: name small in a corner, one sentence huge and left-aligned, metadata (location, role, year) set like a colophon.
- **Index, not cards**: projects as a numbered list or table — year, client, role, one line — with an image revealed on hover/focus. Reads like a catalogue.
- **Hanging labels**: section titles in a narrow left column, content to the right (Swiss style).
- **Scale jumps**: one oversized element per screen (a number, a word, an image) against small, quiet text.
- **Deliberate breaks**: an image bleeding past the margin, a pull quote crossing two columns, a caption rotated 90° in the gutter. One per section at most, or it becomes noise.
- **Rules and hairlines**: 1px lines to divide, borrowed from print, instead of boxes and shadows.
- **Varied section rhythm**: tight–tight–huge gap. Space signals chapters.
- **Footnotes and marginalia** for side detail instead of tooltips or accordions.

## Avoid

- Every section `max-w-7xl mx-auto text-center`.
- Rows of equal cards. If you have three things, ask whether they're actually a list.
- Bento grids without a content reason.
- Containers inside containers inside containers (box nesting).

## Responsive is re-composition, not stacking

At mobile, don't just collapse columns into one centred stack. Re-decide: what's the big moment on a phone? Keep the asymmetry (left-aligned, offset captions), keep the scale contrast, and check that the grid breaks still feel intentional at 375px.

## Check

Blur the screenshot (or squint). You should see a clear shape — a strong diagonal, a heavy corner, a column of rhythm. If it's an even grey block, the composition has no idea.
