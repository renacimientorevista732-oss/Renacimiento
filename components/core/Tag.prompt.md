Category label and filter chip, color-coded by magazine section (personas/iniciativas/opinion/ediciones).

```jsx
<Tag category="personas">Personas que inspiran</Tag>
<Tag category="iniciativas" pill active>Iniciativas</Tag>
<Tag category="opinion" pill onClick={...}>Opinión</Tag>
```

Inline (default) = colored dot + uppercase label, used as an article kicker/eyebrow. `pill` = filter chip; add `active` for the selected/filled state.
