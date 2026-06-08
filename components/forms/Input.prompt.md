Editorial text field, used for search, contact forms and the newsletter. Bordered `box` (default) or quiet `underline`; indigo focus ring.

```jsx
<Input label="Correo" placeholder="tu@correo.com" value={v} onChange={e=>setV(e.target.value)} />
<Input variant="underline" placeholder="Buscar artículos…" icon={<img src="search.svg" width={18} />} />
```

Use `underline` for inline search; `box` for forms. Pair with `Button` for submit actions.
