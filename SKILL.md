---
name: renacimiento-design
description: Use this skill to generate well-branded interfaces and assets for Renacimiento (Revista Digital Renacimiento), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# Renacimiento — design skill

Renacimiento is a Colombian digital magazine for *pensamiento vitalista* —
premium, reading-first, warm and hopeful editorial design.

Read **`readme.md`** first (full brand guide: content fundamentals, visual
foundations, iconography, manifest), then explore:

- `styles.css` → the global entry point. Link it (or `@import` it) and you get
  every token + the self-hosted webfonts (Quantify, Franklin Gothic Cond, Lato).
- `tokens/` → colors, typography, spacing/radii/shadows, base element styles.
- `assets/` → logos (logotipo, isotipo + transparent versions) and font files.
- `components/` → React primitives (Button, Tag, Kicker, Badge, Avatar,
  ArticleCard, EditionCover, PullQuote, FilterTabs, Input, NewsletterField).
  Each has a `.d.ts` (props) and `.prompt.md` (usage).
- `ui_kits/magazine/` → full website recreation (Inicio, Artículo, Ediciones +
  flipbook, Archivo histórico, Nosotros/Contacto) — read these for real layouts.
- `guidelines/` → foundation specimen cards.

## How to use it
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy the assets you
  need into your output folder and write static HTML that links `styles.css`.
  Use the brand color as accent on warm paper; lead with type and whitespace.
- **Production code** (Next.js / Tailwind / Sanity): copy the token values and
  read the rules to become an expert in the brand. Mirror the component APIs.

## Non-negotiables
- Warm paper (`#FAF7F2`) backgrounds, near-black ink (`#1C1B22`), brand color as
  accent only — never large flat fills or gradients.
- Type hierarchy: Quantify (display/masthead) · Franklin Gothic Cond (titles,
  kickers, quotes) · Lato (body, 18px/1.66, ≤68ch).
- Spanish (Colombia), warm and constructive. Uppercase wide-spaced kickers,
  sentence-case headlines. **No emoji.**
- Square-ish corners, hairline rules, restrained warm shadows, quiet motion.

If invoked with no further guidance, ask what the user wants to build, ask a few
focused questions, then act as an expert Renacimiento designer — output HTML
artifacts or production code as the task requires.
