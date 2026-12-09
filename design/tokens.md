# Design Tokens — v2

Mirrored in `styles/tokens.css`.

## Type
| Role | Face | Weights |
|---|---|---|
| Display | Bricolage Grotesque (variable, opsz) | 500, 700 |
| Text | Geist (variable) | 400, 500 |
| Code / labels | Geist Mono (variable) | 400, 500 |
| Arabic text | IBM Plex Sans Arabic | 400, 500, 700 |
| Arabic display | Reem Kufi (variable) | 600 |

Scale: fluid `--fs-xs … --fs-mega`. Display tracking −0.04em. Body 1.6.

## Colour (dark first)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0A0A0B` | page |
| `--bg-2` | `#121214` | panels |
| `--line` | `rgb(237 234 227 / .1)` | hairlines |
| `--fg` | `#EDEAE3` | text |
| `--fg-2` | `#8E8B85` | secondary |
| `--accent` | `#FF5A1F` | packets, active states, cursor, highlights |
| `--ok` | `#3DDC97` | terminal success / "online" dot only |

Light mode is not offered in v2 (the concept is a control room at night).

## Space
4px base: 4 8 12 16 24 32 48 64 96 128 192. Section padding `clamp(96px, 14vw, 192px)`.

## Radius
`--r: 14px` panels, `--r-s: 8px` chips, `999px` pills.

## Motion
- `--ease-out: cubic-bezier(.16, 1, .3, 1)` (expo out) — entrances
- `--ease-io: cubic-bezier(.76, 0, .24, 1)` — wipes, pins
- Durations 0.25s (UI) and 1.1s (entrances)
- Lenis smooth scroll; everything static under `prefers-reduced-motion`.
