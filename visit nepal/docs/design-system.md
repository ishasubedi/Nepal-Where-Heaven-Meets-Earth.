# Hidden Nepal — Design System

## Color

| Token | Hex | Use |
|---|---|---|
| `himalaya-950` (Deep Himalayan Blue) | `#0B2438` | Primary dark background, night-sky depth |
| `everest-700` (Everest Blue) | `#1E4E6B` | Secondary panels, mid-tone sections |
| `sky-400` (Sky Blue) | `#8FCBE0` | Light accents, links on dark bg |
| `rhododendron-600` (Rhododendron Red) | `#C22B2B` | Primary CTA, national flower accent — used sparingly |
| `golden-temple-500` (Golden Temple) | `#C99A3C` | Secondary accent, festival/temple gold, data highlights |
| `forest-700` (Forest Green) | `#2F5233` | Valley/forest sections, success states |
| `stone-400` (Stone Grey) | `#9C9A93` | Body text on dark, dividers |
| `beige-100` (Warm Beige) | `#EDE6D6` | Light section background |
| `snow-50` (Snow White) | `#FAFBF9` | Light backgrounds, text on dark |
| `charcoal-900` (Dark Charcoal) | `#17181A` | Body text on light |

Rhododendron red is the *only* saturated accent — reserved for primary actions
(Explore Nepal, Plan My Journey, Book Now) so it keeps its weight instead of
becoming wallpaper. Gold marks data and heritage content (elevation numbers,
festival dates, temple/heritage tags).

## Type

- **Display — Fraunces**: large cinematic headings. Variable font, soft-serif,
  optical size tuned up for hero scale. Used with restraint — never body copy.
- **Body/UI — Manrope**: geometric-humanist sans for paragraphs, nav, buttons.
- **Data — IBM Plex Mono**: elevation figures, coordinates, dates, stats. Ties
  numeric content to a "field notes / survey" feel that matches trek and GIS data.

Scale (desktop): hero 96–140px / h1 64px / h2 40px / h3 28px / body 18px /
caption 14px. Fluid via `clamp()` down to mobile minimums of 40 / 32 / 24 / 16 / 13px.

## Signature element — The Ridgeline

A single continuous SVG skyline plotted from Nepal's real peak elevations
(Everest 8,849m, Kanchenjunga 8,586m, Lhotse 8,516m, Makalu 8,485m, Manaslu
8,163m, Annapurna I 8,091m, Dhaulagiri 8,167m …) runs as the divider between
every section of the site instead of a decorative rule or numbered marker.
It draws itself on scroll (stroke-dashoffset animation) and each peak is a
hover target showing its name and elevation — the divider *is* content, not
decoration. This is the one recurring motif the whole site is built around.

## Motion

One orchestrated hero sequence (blur-reveal headline, ridgeline draw-in,
staggered nav fade) rather than scattered micro-animations. Scroll-triggered
reveals on section entry, parallax on hero background only, hover lift on
destination cards. Respect `prefers-reduced-motion` everywhere.
