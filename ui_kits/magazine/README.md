# UI Kit — Revista Renacimiento (sitio)

High-fidelity recreation of the Renacimiento digital magazine website. Click-through
prototype built from the design system tokens + components.

Open `index.html` — it boots a tiny in-page router (no build step) and uses
`window.RENA = window.RenacimientoDesignSystem_74cf3b` for all DS primitives.

## Screens
| Key / nav | File | What it shows |
|---|---|---|
| Inicio | `HomeScreen.jsx` | Hero featured article · recientes · personas · iniciativas · opinión · última edición (indigo band) · misión |
| Artículos / Personas / Iniciativas | `ListingScreen.jsx` | Filterable listing grid; Personas renders a portrait grid |
| Artículo individual | `ArticleScreen.jsx` | Long-form reading layout — kicker, standfirst, byline, hero, drop-cap body, pull-quote, related |
| Ediciones / Archivo | `ArchivoScreen.jsx` | Hemeroteca: covers grouped by year, year filter, search |
| Edición individual | `EditionDetailScreen.jsx` | Cover + metadata + **integrated flipbook** + download PDF + prev/next |
| Nosotros / Contacto | `AboutScreen.jsx` | Mission, editorial principles, contact form |

## Flipbook (`Flipbook.jsx`)
Recreation of an Issuu/Flipsnack-style viewer: double-page spread, CSS 3D
page-turn (~680ms), zoom, fullscreen, keyboard (← → for pages, +/- zoom, Esc).
Pages here are **styled magazine spreads** standing in for the production PDF —
in the real app these become rendered PDF pages from Sanity.

## Shared
- `SiteChrome.jsx` — sticky blurred header (logo, nav, search, suscribirme) + indigo footer with boletín.
- `data.js` — fake editorial content (`window.RENA_DATA`).

> Recreation only — cosmetic, not production code. Imagery is Unsplash placeholder.
