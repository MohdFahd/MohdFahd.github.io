---
name: craft-details
description: Finish the edges of the site that only a careful human would touch — 404, focus states, print stylesheet, favicon and OG images, colophon, loading, keyboard paths, performance and accessibility. Use before launch and as a final pass on any page.
---

# Craft Details

Generated sites stop at the hero. A crafted site rewards people who poke at it. These details are cheap and are what visitors (and other designers) notice.

## The edges

- [ ] **404 page** with personality and a way home — on-brand, not the framework default.
- [ ] **Focus styles**: visible, designed `:focus-visible` rings in the accent (offset outline, not removed).
- [ ] **`::selection`** colours from the palette.
- [ ] **Favicon** as SVG with a dark-mode variant, plus apple-touch-icon.
- [ ] **Open Graph images** per page (generated at build), with real typography — the LinkedIn preview is often the first impression.
- [ ] **Colophon** in the footer: typefaces, tools, where it's hosted, last updated date. Designers read these.
- [ ] **Print stylesheet** for the CV/about page — a recruiter will print it.
- [ ] **Downloadable CV** as a properly typeset PDF matching the site.
- [ ] **`/now` page** or a "currently" line — signals a living site.
- [ ] Small easter egg (console message, keyboard shortcut, a hidden detail) — one, tasteful.
- [ ] Copy-email button with a quiet confirmation.
- [ ] Local time / location line ("Riyadh, 14:32") updated live.

## Accessibility

- Semantic HTML landmarks, one `h1`, logical heading order.
- All interactions work by keyboard; hover reveals also trigger on focus.
- Alt text that describes the work, not "screenshot".
- Colour contrast passes; motion respects `prefers-reduced-motion`.
- `lang` and `dir` correct per page.

## Performance (speed is a design feature)

- Lighthouse ≥ 95 on mobile for performance, accessibility, best practices, SEO.
- LCP < 2s: preload the hero font file and hero image; use AVIF/WebP with `srcset` and explicit width/height.
- Zero layout shift from fonts (`size-adjust` / matched fallbacks).
- Ship little JS; static-generate everything possible.

## SEO and sharing

Title and description per page written by hand, canonical URLs, sitemap, `robots.txt`, JSON-LD `Person` schema with the LinkedIn and GitHub `sameAs` links.

## Check

Tab through every page with the keyboard only. Run Lighthouse on mobile. Paste the URL into LinkedIn's Post Inspector to see the preview. Visit a URL that doesn't exist.
