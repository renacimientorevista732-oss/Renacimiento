The core editorial unit: a clickable article preview with category kicker, headline, standfirst and byline. Image scales subtly and the headline turns coral on hover.

```jsx
<ArticleCard
  category="personas"
  title="La maestra que reinventó su escuela rural"
  standfirst="Cómo una docente convirtió un aula olvidada en un laboratorio de esperanza."
  image="/img/maestra.jpg"
  author="Laura Mejía" date="12 may 2026"
/>
<ArticleCard layout="horizontal" size="lg" category="iniciativas" title="…" />
```

`layout="horizontal"` for feature rows; `size="lg"` for the lead story. Pass `image={false}` for a text-only opinion item. Use it inside a CSS grid with `--grid-gap`.
