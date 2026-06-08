Editorial action button — coral primary, ink outline secondary, ghost, and inline link variants; use for any call-to-action ("Leer artículo", "Descargar PDF", "Suscribirme").

```jsx
<Button variant="primary" size="md">Leer artículo</Button>
<Button variant="secondary">Ver todas las ediciones</Button>
<Button variant="ghost" size="sm">Cancelar</Button>
<Button variant="link" href="#">Conoce nuestra misión</Button>
```

Variants: `primary` (coral fill), `secondary` (ink outline, inverts on hover), `ghost` (quiet), `link` (inline underline). Sizes `sm | md | lg`. Pass `icon` / `iconRight` for Lucide glyphs. Labels are sentence case, never uppercase shouting.
