---
name: motion-choreography
description: Design and implement purposeful, choreographed motion — page entrances, scroll-driven moments, view transitions and micro-interactions — that feels directed rather than the default fade-up-on-everything. Use when adding any animation, transition, hover or scroll effect.
---

# Motion Choreography

AI sites animate everything the same way. Directed sites animate *one thing well* and leave the rest still.

## Principles

- **Motion has a job**: reveal hierarchy, show continuity between states, give feedback, or tell a story. If it does none, delete it.
- **Choreograph, don't sprinkle**: one entrance sequence on load (e.g. name → line → index), staggered by meaning, then the page is calm.
- **Two curves, two durations** from the tokens. Example: `--ease-out: cubic-bezier(.2,.7,.1,1)`, `--ease-in-out: cubic-bezier(.65,0,.35,1)`; `--dur-fast: 180ms`, `--dur-slow: 700ms`. Never `ease` or `linear` by default.
- Animate `transform` and `opacity` (and `clip-path`) only. Never layout properties.
- **Always** respect `prefers-reduced-motion: reduce` — replace movement with instant or opacity-only changes.

## Moves with character

- **Text reveal by line** using a mask (`overflow: hidden` + translateY on each line), not fading words in.
- **Clip-path wipes** for images, matching the reading direction (right-to-left for Arabic).
- **View Transitions API** between the index and a case study: the project title or image morphs into the page header. Feels like an app, built by someone who cared.
- **CSS scroll-driven animations** (`animation-timeline: view()`) for one scrubbed moment — a large number counting, an image scaling in its frame — with a JS fallback only if needed.
- **Hover on the index**: a preview image follows the cursor with a slight lag (lerp), or the row text shifts and a year counts. Make sure keyboard focus gets the same reveal.
- **Magnetic or delayed details** sparingly: an underline that draws from the cursor side, a cursor that changes on images.
- **Lenis-style smooth scroll** only if the thesis demands it, and never at the cost of native scroll feel on mobile.

## Tools

Prefer CSS first (transitions, keyframes, scroll timelines, view transitions). Reach for Motion (framer-motion) or GSAP only for sequenced timelines or physics. Keep JS animation out of the critical path.

## Avoid

`animate-bounce`, `scale-105` on every hover, fade-up-on-scroll on every block, parallax on everything, typewriter headlines, particle backgrounds, cursor trails.

## Check

Record the page load and one interaction (screen recording or GIF). Watch at 0.25× speed: does anything jitter, overlap, or start late? Then turn on reduced motion and confirm nothing important disappears.
