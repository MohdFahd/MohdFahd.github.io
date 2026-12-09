# Profile — personal portfolio website

This is the owner's professional website, linked from LinkedIn. The bar: it must look and read like a skilled human designer made it. Nothing generic, nothing that looks AI-generated.

## Workflow for any UI work

1. **Direction first.** No component code until `design/THESIS.md` and `design/tokens.md` exist. Use the `art-director` agent / `art-direction` skill to create or update them.
2. **Build with the craft skills**: `editorial-typography`, `grid-composition`, `color-and-texture`, `motion-choreography`. Delegate to the `typographer` and `motion-designer` agents for deeper work.
3. **Copy** goes through the `copywriter` agent / `case-study-storytelling` skill. Never invent facts; leave `[TODO: ask]` instead.
4. **Before every commit**, run the `slop-critic` agent (`anti-slop-audit` skill) and fix what it finds.
5. **Before deploy**, run the `craft-auditor` agent (`craft-details` skill).

Always look at the page in the browser (desktop and 375px mobile) before calling UI work done.

## Hard rules

- Use only values from `design/tokens.md`. A one-off needs a comment explaining why.
- No purple/blue gradients, gradient text, glassmorphism, glow blobs, icon-card rows, skill bars, or default Inter/Tailwind palette.
- Every animation has a reduced-motion path; every hover reveal works on keyboard focus.
- Text is written in the owner's voice — see banned words in `.claude/skills/case-study-storytelling/SKILL.md`.

## Layout

- `.claude/skills/` — design skills (the how)
- `.claude/agents/` — specialist subagents (the who)
- `design/` — thesis, references, tokens (created by the art director)
