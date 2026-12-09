---
name: anti-slop-audit
description: Audit a page, component or screenshot for the tells that make a website look AI-generated or templated, and fix them. Use before committing UI work, before showing a page to anyone, and whenever something "looks fine but generic".
---

# Anti-Slop Audit

These are defaults, not crimes. Any one of them can be right *if it was chosen on purpose*. The problem is when several appear together and none were decided. Score the page, then fix the worst ones first.

## How to run it

1. Open the page in the browser (desktop **and** 375px mobile) and take screenshots.
2. Read the CSS/components for the code-level tells.
3. Go through every list below. For each hit, record: where, why it reads as generic, and the specific fix.
4. Fix, re-screenshot, re-check. Don't report "done" from code alone — look at it.

## Visual tells

- [ ] Purple→blue / violet→indigo gradient anywhere, especially on buttons or headline text
- [ ] `background-clip: text` gradient headlines
- [ ] Inter, Roboto, Poppins, Montserrat or system-ui used *because it was there*
- [ ] Centred hero: small pill badge → huge headline → grey subline → two buttons (primary + ghost)
- [ ] Three (or four) equal cards in a row, each with an icon on top, title, two lines of grey text
- [ ] Emoji or Lucide/Heroicons used as decoration next to every heading
- [ ] Every element has the same `rounded-xl/2xl` radius and the same soft shadow
- [ ] Glassmorphism / backdrop-blur panels on a blurred colour blob background
- [ ] Glowing blurred orbs or mesh gradients behind the hero
- [ ] Dark mode as the only mode with slate-900 background and neon accent
- [ ] Everything fades-up-on-scroll with the same delay and duration
- [ ] Perfectly symmetric layout; nothing ever breaks the grid
- [ ] Uniform section padding (every section `py-24`) — no rhythm
- [ ] Tech-stack logo wall / skill bars with percentages ("React 90%")
- [ ] Generic stock 3D illustration, isometric blobs, or AI-generated imagery
- [ ] "Bento grid" used with no content reason
- [ ] Hover = `scale-105` + shadow on everything

## Copy tells

- [ ] "Passionate", "crafting", "seamless", "elevate", "cutting-edge", "innovative", "delve", "leverage", "robust", "journey"
- [ ] "I build digital experiences that…" / "Turning ideas into reality"
- [ ] Headline + subline that both say the same thing
- [ ] Rule-of-three lists everywhere ("Fast. Reliable. Scalable.")
- [ ] Em-dash overuse, every sentence the same length
- [ ] "Let's work together 🚀" CTA
- [ ] Lorem-like filler descriptions of projects with no numbers, names, or decisions

## Code tells

- [ ] Default Tailwind palette (`slate`, `indigo`, `violet`) with no custom tokens
- [ ] shadcn/ui components used with zero restyling
- [ ] Arbitrary one-off values sprinkled everywhere instead of tokens
- [ ] No `prefers-reduced-motion` handling
- [ ] No custom `::selection`, focus styles, or 404 page — nobody looked at the edges

## Scoring

- 0–2 hits: good. Check that each surviving one is intentional.
- 3–6: generic. Fix the visual tells first, then copy.
- 7+: start again from `art-direction`. Patching won't save it.

## Replacements that read as human

| Instead of | Try |
|---|---|
| Gradient hero | Flat paper colour, one strong typographic move, a real photo or artefact |
| Three icon cards | A numbered list with long, specific text; a table; an index |
| Inter | A face with character — see `editorial-typography` |
| Uniform fades | One choreographed entrance, then stillness — see `motion-choreography` |
| Skill bars | A short paragraph on how you actually work, or a list of things shipped |
| "Passionate developer" | One concrete sentence only you could write |
