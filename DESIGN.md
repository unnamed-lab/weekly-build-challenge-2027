# Design system

Neo-brutalist sticker UI, adapted from the supplied reference image (white graph-paper field, thick black borders, hard shadows, candy color blocks, chunky grotesque type, pill badges). Tokens live in `src/app/globals.css`; `brand.md` documents values.

## Rules

- **Borders:** 2px ink (`border-2 border-border`) on cards, buttons, inputs, and section dividers. Never hairlines for structure.
- **Cards:** `rounded-2xl` + `shadow-[5px_5px_0_var(--hard-shadow)]` on `bg-surface`.
- **Primary actions:** orange (`bg-accent`, black text) with `shadow-[3px_3px_0_var(--hard-shadow)]`, `rounded-xl`, min-height 44px.
- **Status pills (from the reference's Live/Upcoming chips):** Upcoming = surface/muted ink; In progress = candy blue, white text; Showcase day = candy lime, black text; Completed = muted surface.
- **Type:** Archivo display (`font-serif` utility name retained), Inter body, JetBrains Mono uppercase labels. Week numbers are oversized Archivo in accent.
- **Field:** graph-paper grid via `body` background gradients (28px cells, blue-tinted in light, paper-tinted in dark).
- **Themes:** class-based dark mode (`useSyncExternalStore` toggle + inline pre-paint script), `prefers-color-scheme` default, `prefers-reduced-motion` honored globally.
- **Icons:** Hugeicons free stroke-rounded set through `src/components/icons.tsx`; GitHub and X brand marks remain inline SVGs. Preserve the existing icon sizes and token colors.
- **Accessibility floor:** real `<button>`/`<a>`, visible 3px blue focus ring, ≥44px targets, labeled controls, AA contrast in both themes, skip-to-content link.
- **Forbidden:** gradients-as-decoration, glassmorphism, glow, fake avatars/stats/testimonials, emoji-as-icons (one empty-state flag glyph is the sole exception and is decorative), `<div onClick>`.

## Components

`SiteHeader` (sticky, mobile menu, theme toggle) · `SiteFooter` · `ChallengeCard` · `StatusBadge` (live, Africa/Lagos) · `CurrentChallengePanel` (live countdown to Mon 09:00 / Sat 10:00 WAT) · `ChallengeDirectory` (search + quarter/platform/status filters, empty state, reset) · `CopySummary`.
