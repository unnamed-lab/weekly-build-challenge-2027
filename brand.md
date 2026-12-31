# Brand — Unnamed Codes Weekly Build Challenge 2027

_Status: active (derived from the project brief §5 + the supplied Voxle/SoulStage reference image)_

## Identity

- **Name:** Unnamed Codes — Weekly Build Challenge 2027
- **Tagline:** One real app. Six days. Ship by Saturday.
- **Mark:** the Unnamed Codes mascot (supplied character art) — head avatar in the header/footer, full-body sticker on the home hero and 404, head crop as the favicon/apple icon (orange tile), and embedded in generated share cards. Source art: `docs/mascot-source.png`; processed transparent derivatives: `public/mascot.png` (full body) and `public/mascot-head.png` (avatar/icon crop).
- **Voice:** direct engineering-journal-meets-workshop-sticker energy. Short, specific, no marketing fluff, no fake numbers or testimonials.

## Palette (tokens in `src/app/globals.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#FBFBF6` graph-paper white | `#171410` | page field |
| `--foreground` / `--border` | `#131310` ink | `#F5EFE2` paper | text + thick borders |
| `--surface` | `#FFFFFF` | `#231D15` | cards |
| `--surface-muted` | `#EEF2FF` | `#2D2619` | bands, table heads |
| `--accent` | `#FF6A00` | `#FF7A1A` | primary CTA (black text on it) |
| `--candy-blue` | `#2B4BFF` | same | in-progress pills, selected states |
| `--candy-lime` | `#B8F169` | same | showcase-day pills, highlights |
| `--candy-pink` | `#F06BD8` | same | sparing sticker chips |
| `--muted` | `#47473F` | `#C9BFA9` | secondary text (AA on both themes) |
| `--hard-shadow` | `#131310` | `#000000` | offset hard shadows (`5px 5px 0`) |

## Typography

- Display: **Archivo** (500–900) — chunky grotesque, tight letter-spacing.
- Body: **Inter**.
- Labels/numbers: **JetBrains Mono**, uppercase, wide tracking.

## Motifs

Graph-paper grid background · 2px ink borders · hard offset shadows · rounded-2xl (20px) cards · pill chips with ink borders · candy header blocks. Dark mode inverts ink/paper rather than recoloring candy.
