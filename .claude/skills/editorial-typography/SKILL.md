---
name: editorial-typography
description: Choose, pair and set type for the portfolio like a book or magazine designer — typefaces, scale, measure, rhythm and the micro-typography details that signal a human made it. Use when picking fonts, setting headings or body text, or when text "looks off".
---

# Editorial Typography

Type is 90% of a portfolio. Most generic sites fail here first: a default sans, a default scale, no details.

## Choosing faces

- **One display face with personality, one quiet text face.** Or a single superfamily used with discipline. Never more than two families plus an optional mono.
- Prefer faces that aren't on every template. Good starting points (check licences; many are free):
  - Serif / display: Fraunces, Newsreader, Instrument Serif, Editorial New, GT Sectra-alikes, Literata, Source Serif 4, EB Garamond, Cormorant (display sizes only)
  - Grotesque / sans: Epilogue, Familjen Grotesk, Schibsted Grotesk, Hanken Grotesk, Bricolage Grotesque, General Sans, Satoshi, Switzer, Space Grotesk (sparingly)
  - Mono: JetBrains Mono, IBM Plex Mono, Berkeley-alikes, Commit Mono
  - Arabic (if bilingual): IBM Plex Sans Arabic, Readex Pro, Noto Naskh Arabic, Alexandria, Amiri for display. Pair Arabic and Latin by x-height and stroke contrast, not by name.
- Self-host with `font-display: swap`, subset, and preload only the one file used above the fold.
- Use variable fonts and their axes (`opsz`, `wght`, `SOFT`, `WONK`) — optical size alone makes headings look expensive.

## Scale and rhythm

- Pick a ratio and stick to it (1.25 for dense, 1.333 or 1.5 for editorial). Use `clamp()` for fluid sizes.
- **Big contrast beats many sizes.** A 9rem headline next to 1rem body reads designed; seven sizes between 1rem and 3rem reads templated.
- Body: 17–20px, line-height 1.45–1.6. Headings: line-height 0.9–1.1 and negative tracking (−0.01 to −0.04em) at large sizes.
- Measure: 55–75 characters (`max-width: 65ch`). Long lines are the fastest way to look amateur.
- Vertical rhythm: spacing derived from the body line-height.

## Micro-typography (the human tells)

- Real quotes and apostrophes (“ ” ‘ ’), en dashes for ranges (2019–2024), proper ellipsis (…), non-breaking spaces before units.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- `hanging-punctuation: first` where supported; otherwise hang opening quotes with a negative indent.
- `font-variant-numeric: tabular-nums` in tables, dates and lists; `oldstyle-nums` in running text if the face has them.
- Small caps (`font-variant-caps: all-small-caps`) with slight letter-spacing for labels, not tiny bold uppercase.
- Turn on the face's ligatures and stylistic sets deliberately (`font-feature-settings: "ss01"`); look at what each does.
- Kill widows and orphans in headings (balance, or a `&nbsp;` before the last word).
- Underlines: `text-decoration-thickness`, `text-underline-offset`, and `text-decoration-skip-ink` — custom link underlines are a quiet signature.
- `::selection` in the brand colours.

## Hierarchy without boldness

Signal hierarchy with size, space, case, colour and position before reaching for weight. A page where everything important is bold has no hierarchy.

## Check

Screenshot at 100% and 200% zoom. Read a paragraph out loud on mobile. If your eye stumbles, fix the measure or leading before anything else.
