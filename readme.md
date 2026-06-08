# Renacimiento — Design System

> **Renacimiento** — *Expresión del pensamiento vitalista*
> Revista digital colombiana dedicada a difundir el pensamiento vitalista y a
> visibilizar historias, personas, organizaciones e iniciativas que generan un
> impacto positivo en la sociedad.

This is the design system for **Revista Digital Renacimiento**: a premium,
reading-first editorial magazine. It is built strictly from the brand's
**Manual de Identidad Visual** (provided as `uploads/MANUAL DE IDENTIDAD.pdf`).

The system serves a Next.js 15 / TypeScript / Tailwind / Sanity product, but the
tokens and components here are framework-agnostic CSS + React recreations so any
agent can design on-brand HTML or production UI.

---

## Sources provided

| File | What it is |
|---|---|
| `uploads/MANUAL DE IDENTIDAD.pdf` | Brand identity manual — typography, color, logo usage. Single tall artboard. Image-light, vector text specimens. |
| `uploads/logotipo.png` | Primary horizontal lockup (wordmark + descriptor band + isotipo). 1921×375. |
| `uploads/isotipo.png` | The hatching-chick badge in its orange disc. 574×574. |
| `uploads/FRAMDCN.TTF` | Franklin Gothic Medium Condensed — a defined brand face. Self-hosted. |

> No codebase or Figma was attached — this system is derived from the manual +
> brand assets. If you have the production repo or a Figma library, share it and
> the UI kit can be reconciled to the real components.

### Fonts — all self-hosted ✓
All three brand faces ship as local files (no CDN dependency):
- **Quantify** — the wordmark / display face (`Quantify.ttf`). Provided.
- **Franklin Gothic Medium Condensed** — titles / kickers / quotes (`FRAMDCN.TTF`).
- **Lato** — body, full weight set 300/400/700/900 + italics. Provided.

---

## Brand essence

The experience must transmit: **humanidad, cercanía, credibilidad, reflexión,
optimismo, elegancia editorial, profesionalismo.** The lens is *vitalismo* —
a constructive, hopeful, life-affirming view of reality. The visual language is
**editorial, contemporary, minimalist, sophisticated, reading-centred, with
generous white space and a strong typographic hierarchy.**

The brand mark is a chick hatching from an egg — *renacimiento* (rebirth),
emergence, new beginnings. Color is warm and energetic (coral, orange, yellow)
anchored by a serious indigo. In the product, that energy is used as **accent on
warm paper**, never as large flat fills — the page should feel like a beautifully
printed magazine, not a poster.

---

## CONTENT FUNDAMENTALS — how Renacimiento writes

**Language.** Spanish (Colombia). Warm, literate, hopeful — never saccharine.
Headlines are evocative and human; body copy is clear and unhurried.

**Voice & person.** Editorial "we" implied; speaks *about* people and initiatives
with respect and admiration. Addresses the reader warmly but formally — invites
("Descubre", "Conoce", "Lee la edición"), it does not hard-sell. Avoid hype words
and exclamation points.

**Tone.** Reflective, constructive, dignifying. Celebrates solidarity,
responsibility, hope, collective construction, good deeds. Frames stories around
*positive impact* — who is doing good, and why it matters.

**Casing.**
- Section / category labels & kickers → **UPPERCASE**, wide letter-spacing
  (`PERSONAS QUE INSPIRAN`, `OPINIÓN`, `EDICIÓN 01`).
- Headlines → sentence case (Spanish title style: only first word + proper nouns
  capitalised). e.g. *"La maestra que reinventó su escuela rural"*.
- Buttons / UI → sentence case ("Leer artículo", "Descargar PDF", "Suscribirme").

**Vocabulary that recurs:** *vitalista, impacto positivo, esperanza, solidaridad,
construcción colectiva, iniciativas, historias que inspiran, pensamiento
constructivo, hemeroteca, edición.*

**Example microcopy**
- Kicker → `PERSONAS QUE INSPIRAN`
- Headline → *"Sembrar futuro: la cooperativa que devolvió la vida a un páramo"*
- Standfirst → *"Cómo veinte familias convirtieron un terreno olvidado en un
  laboratorio de esperanza."*
- Pull-quote → *"Renacer no es empezar de cero; es volver a creer."*
- Newsletter CTA → *"Recibe cada edición en tu correo. Sin ruido, solo lo que
  inspira."*
- Empty archive → *"Aún no hay ediciones en este año. Vuelve pronto."*

**No emoji.** The brand never uses emoji in editorial or UI copy.

---

## VISUAL FOUNDATIONS

**Color.** Warm editorial neutrals carry the page; brand color punctuates.
- *Paper* `#FAF7F2` is the default background — a warm off-white, like uncoated
  stock. Pure white `#FFFFFF` is reserved for media (covers, flipbook pages,
  photography frames).
- *Ink* `#1C1B22` (near-black, faintly cool) for text — never pure `#000`.
- *Coral* `#E84F38` is the **primary** accent: links, primary buttons, kickers,
  the most important category. *Indigo* `#383880` is the **secondary**: the
  "vitalista" voice — used for Personas, info, and dark sections. *Orange*
  `#F09028` and *Yellow* `#F8C048` are supporting accents (Iniciativas,
  Ediciones, highlights, selection). Use **one** accent per surface; let it sit
  on lots of paper. Never gradient-wash the brand colors.

**Type.** Three voices (see `tokens/typography.css`):
- **Quantify** → masthead, cover words, big display moments. Geometric,
  cut-cornered, confident (the wordmark face). Used sparingly.
- **Franklin Gothic Medium Condensed** → headlines, kickers, pull-quotes, data.
  The editorial workhorse for titles — condensed, tall, magazine-like.
- **Lato** → running body at 18px / line-height 1.66, measure ≤ 68ch. Calm and
  highly readable; the experience is built around it.
  Strong hierarchy + lots of air is the signature.

**Spacing & layout.** Generous. 4px base scale; section rhythm in 48–128px steps.
Max content width 1240px; reading column 720px. A 12-col mental grid with a
`clamp()` gutter. Whitespace is a design element, not leftover.

**Borders & rules.** Editorial **hairlines** (`1px` warm `#E3DACB`) divide
content; occasional **1.5px ink top-rules** above sections/kickers (the
newspaper "above the fold" rule). Borders do most of the structural work —
shadows are secondary.

**Corner radii.** Nearly square. `2–4px` on controls and cards; `8px` max on
larger media; pills (`999px`) only for tags/filters. Magazine covers and photos
are **square-cornered**.

**Shadows.** Restrained and warm-tinted (`rgba(28,27,34,…)`). Cards rest with a
faint `--shadow-sm`; magazine covers get a lifted `--shadow-cover` with an
indigo tint to feel like a physical object. No neon glows, no hard drop shadows.

**Imagery.** Documentary, human, warm-but-true color (Colombian light — golden,
not over-saturated). Real people and places. Photos sit in square frames, often
full-bleed for the hero. Captions in small Lato italic. No stocky gradients, no
clip-art. (Use placeholders here; bring real photography in production.)

**Backgrounds.** Mostly flat warm paper. A few sections invert to **indigo**
(`#383880`) with paper-colored text for contrast (newsletter, footer, "Nuestra
misión"). No textures, no patterns, no decorative gradients — cleanliness reads
as premium.

**Motion.** Quiet and editorial. Fades and short upward translates on entrance
(`--ease-out`, 240ms). Hover = subtle (opacity / underline grow / image scale
1.03). Press = slight darken, no bounce. The **flipbook page-turn** (~680ms) is
the one expressive animation — a real page curl. Respect
`prefers-reduced-motion`.

**Hover / press states.** Links: coral darken + underline. Buttons: darken to the
`-700` step (no lift). Cards: hairline → `--shadow-md` and the headline goes
coral; image scales to 1.03 behind `overflow:hidden`. Focus: 2px indigo ring,
2px offset.

**Transparency & blur.** Used only for the sticky header (paper at ~85% with a
small backdrop blur) and flipbook overlay scrims. Elsewhere, surfaces are solid.

---

## ICONOGRAPHY

The brand assets ship **no custom icon set**. For UI we standardise on
**Lucide** (`https://unpkg.com/lucide-static`) — thin, 1.75px stroke, rounded
joins, which matches the calm editorial tone and pairs well with Franklin Gothic
condensed labels. Use line (not filled) icons, sized 18–22px in UI, ink-colored,
brand-colored only when active.

- Icons are decorative/affordance only; never replace a word that should be read.
- **No emoji**, anywhere.
- The **isotipo** (hatching chick) is the only "brand glyph" — used as favicon,
  avatar fallback, loading mark, and section ornament. It is a logo, not an icon;
  don't recolor it.
- Category/section markers are **typographic** (uppercase kickers + a coral/indigo
  rule), not iconographic.

> Substitution flag: Lucide is our chosen default since no brand icon set exists.
> If the production app standardises on another set, swap the CDN link and
> re-document here.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import`s only.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skill wrapper for use in Claude Code.

**`tokens/`** — design tokens (all reachable from `styles.css`)
- `fonts.css` — `@font-face` for the three self-hosted families (no CDN).
- `colors.css` — brand, paper/ink, semantic aliases, category accents.
- `typography.css` — families, weights, fluid scale, line-height, tracking.
- `spacing.css` — spacing, layout, radii, borders, shadows, motion, z-index.
- `base.css` — element defaults + editorial helpers (`.kicker`, `.lead`, `.display`).

**`assets/`**
- `logos/` — logotipo + isotipo (original + transparent versions).
- `fonts/` — `Quantify.ttf`, `FranklinGothicMediumCond.ttf`, full Lato weight set.

**`guidelines/`** — foundation specimen cards (Design System tab): Type (4),
Colors (5), Spacing (3), Brand (3).

**`components/`** — reusable React primitives (each with `.d.ts` + `.prompt.md`)
- `core/` — `Button`, `Tag`, `Kicker`, `Badge`, `Avatar`.
- `editorial/` — `ArticleCard`, `EditionCover`, `PullQuote`, `FilterTabs`.
- `forms/` — `Input`, `NewsletterField`.
- Starting points: `Button`, `ArticleCard`, `EditionCover`.

**`ui_kits/magazine/`** — full-screen recreation of the Renacimiento website:
`HomeScreen`, `ArticleScreen`, `EditionDetailScreen` (+ `Flipbook`),
`ArchivoScreen`, `ListingScreen`, `AboutScreen`, shared `SiteChrome`. Open
`ui_kits/magazine/index.html` for the click-through prototype.

See each directory's own `README.md` / card HTML for details.
