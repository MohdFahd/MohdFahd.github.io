# Design Tokens — v1

Source of truth for every visual value. Mirrored in `styles/tokens.css`. A value not listed here needs a comment explaining why.

## Type

| Role | Latin | Arabic | Weights |
|---|---|---|---|
| Display + text | **Schibsted Grotesk** (variable) | **IBM Plex Sans Arabic** | 400, 500, 700 |
| Labels, designators, metadata | **IBM Plex Mono** | IBM Plex Sans Arabic (500) | 400, 500 |

Why: Schibsted is a newspaper grotesk — sturdy, slightly condensed, not on every template. Plex Mono reads like the annotations on a technical drawing. Plex Sans Arabic shares the Plex family's construction, so mono labels and Arabic text feel related. All three are free (OFL) and self-hostable.

- Scale ratio **1.333** (perfect fourth), fluid with `clamp()`.
- Sizes: `--step--1` 0.8rem · `--step-0` 1.0625rem (17px) → 1.1875rem · `--step-1` 1.42rem · `--step-2` 1.9rem · `--step-3` 2.5rem · `--step-4` 3.4rem · `--step-5` clamp(3.5rem, 9vw, 8rem)
- Body line-height 1.55; headings 1.0; display tracking −0.03em.
- Labels: Plex Mono, `--step--1`, uppercase, letter-spacing +0.06em.
- Measure: 64ch.

## Colour

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F1EFE8` | background (drafting paper) |
| `--ink` | `#1B1C1E` | text, wires, rules |
| `--muted` | `#7D7A72` | metadata, labels, inactive wires |
| `--grid` | `#1B1C1E` @ 6% | the faint drafting grid |
| `--signal` | `#E2471F` | **the accent — "live signal" vermilion** |

The signal colour is allowed **only** for: the travelling pulse, the active/hovered component, focus rings, and the current-page marker. Nowhere else. Never as a background fill.

Night print (dark mode): paper `#151614`, ink `#E7E4DB`, muted `#8C897F`, grid ink @ 7%, signal `#F0603A`.

## Space

- Base unit **8px**. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- The drafting grid is drawn at 24px; everything snaps to it.
- Rhythm: tight inside a component (8–16), medium between items (32–48), huge between sections (128–192).

## Grid

| Breakpoint | Columns | Gutter | Outer margin |
|---|---|---|---|
| < 640px | 4 | 16px | 20px |
| 640–1024px | 8 | 24px | 5vw |
| > 1024px | 12 | 24px | 6vw |

Deliberate breaks: the schematic wires may cross the margins and run off the page edge; the title block hangs on the margin line.

## Lines

- Wire / rule: 1px `--ink`. Emphasised wire: 2px. Component outline: 1px.
- Junction dot: 5px. Line caps: square.

## Motion

- `--ease-draw: cubic-bezier(.65, 0, .35, 1)` — wires drawing, panels opening
- `--ease-signal: cubic-bezier(.2, .7, .1, 1)` — the pulse, hovers
- `--dur-fast: 160ms` · `--dur-slow: 900ms`
- Reduced motion: wires appear already drawn, the signal becomes an instant colour change.

## Radius

**0.** Everywhere.
