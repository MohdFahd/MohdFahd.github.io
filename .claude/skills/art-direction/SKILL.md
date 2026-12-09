---
name: art-direction
description: Set the visual concept for the portfolio before any UI code is written, or when a page feels generic and needs a point of view. Produces a written design thesis, a reference board, and design tokens. Use at the start of any new page or section, a redesign, or when someone says "make it look better".
---

# Art Direction

A site looks AI-made when nobody decided anything. Every default was accepted. This skill forces the decisions to be made out loud, in writing, before code exists.

## 1. Write the thesis (one paragraph, no adjectives allowed alone)

Answer in plain prose, in `design/THESIS.md`:

- **Who is this person, in one sentence a stranger would remember?** Not "a passionate developer". Something only true of them.
- **What physical object or place does the site feel like?** A printed exhibition catalogue. An engineer's field notebook. A Swiss train timetable. A record sleeve. A shop window in Jeddah at night. Pick one and commit — it decides paper colour, type, density and motion.
- **What is the one thing a visitor should remember after 10 seconds?**
- **What will this site refuse to do?** (e.g. "no cards", "no gradients", "no centred hero", "no icons next to headings")

"Clean, modern, minimal" is not a thesis. Those words describe every template.

## 2. Generate directions by improbability

Before choosing, write **five** directions, ranked from most predictable to least:

1. The one every AI and template would make (name it so you can avoid it).
2. A safer-but-tasteful option.
3. A strong editorial option.
4. An option borrowed from a non-web medium (print, signage, packaging, film titles, technical drawings).
5. The strange one — it might fail, but it would be remembered.

Pick from 3–5. If you picked 1 or 2, explain why in writing; usually you shouldn't.

## 3. Build a reference board from outside the web

Collect 6–10 references in `design/references.md` with *what exactly* to steal from each (a margin, a caption style, a rule weight, a colour). At least half should be non-web: book design, posters, museum labels, magazine spreads, transit maps, architecture monographs. Copying another portfolio produces another portfolio.

## 4. Lock tokens before components

Write `design/tokens.md` (and mirror into CSS custom properties) with:

- **Type**: one display face, one text face, optionally one mono. Exact weights used (no more than 3 total). Scale ratio and the actual sizes.
- **Colour**: paper, ink, one accent, one muted. Hex values, and where the accent is *allowed* to appear (rarely).
- **Space**: a base unit and the scale. Section rhythm (e.g. large gaps between sections, tight within).
- **Grid**: column count, gutter, margins at each breakpoint — and where elements deliberately break it.
- **Motion**: two easing curves and two durations. That's all.
- **Radius**: pick one value. Zero is a valid and strong choice.

Components may only use tokens. A one-off value needs a comment saying why.

## 5. The 10-second test

Show the page (or a screenshot) and ask: could this be anyone's portfolio if the name were swapped? If yes, the direction is too weak — go back to step 1, not to the CSS.

## Hand-off

After this skill, use `editorial-typography`, `grid-composition`, `color-and-texture` and `motion-choreography` to execute, and run `anti-slop-audit` before calling anything done.
