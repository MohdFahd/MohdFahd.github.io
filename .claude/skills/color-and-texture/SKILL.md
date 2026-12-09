---
name: color-and-texture
description: Build a restrained, material colour palette and surface texture (paper, grain, ink) derived from the site's concept rather than from Tailwind defaults or gradients. Use when choosing colours, backgrounds, dark mode, or when a page feels flat or "digital".
---

# Colour & Texture

## Derive the palette from something real

Take colours from the thesis object: a book cover, a photograph you took, a city at a specific time, a material (concrete, kraft paper, oxidised copper, sand, palm wood). Sample them, then adjust.

- **Paper**: never pure `#fff`. Warm off-whites (#F4F1EA, #EFEBE3) or cool greys. For dark, never pure `#000` or slate-900 — try warm near-blacks (#141210, #1A1916).
- **Ink**: not pure black on paper; slightly warm or cool to match (#1B1A17).
- **Accent**: one. Use it in maybe 2–5 places on the whole site (a link underline, a mark, a number). Rarity is what makes it feel chosen.
- **Muted**: one grey for metadata, derived from paper and ink, not Tailwind gray.
- Define in OKLCH so lightness steps are even: `--ink: oklch(22% 0.01 70);`

## Contrast and accessibility

Body text at least 4.5:1, large text 3:1. Check with a tool. Low-contrast grey text is a template tell *and* an accessibility failure.

## Texture (subtle, or not at all)

- A faint SVG noise/grain overlay (2–4% opacity) on paper makes screens feel printed. Use an inline `feTurbulence` SVG, `pointer-events: none`, and make sure it doesn't hurt scroll performance.
- Duotone or monochrome treatment on project images to unify mismatched screenshots.
- Real artefacts: scanned sketches, a photo of a notebook, a hand-drawn mark, a signature. These cannot be faked by a generator, which is exactly the point.
- Image frames: hairline borders or a paper margin around screenshots instead of drop shadows and rounded corners.

## Dark mode

If you offer it, design it — don't invert. Re-tune the accent (it usually needs lower chroma), soften ink to off-white, keep the texture. Honour `prefers-color-scheme` and offer a toggle that remembers the choice.

## Avoid

Gradients as decoration, neon on near-black, glass and blur blobs, more than one accent, and colour used to fill space instead of to mean something.
