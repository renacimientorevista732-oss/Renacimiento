Underline-style category filter row for the Artículos listing / archive.

```jsx
const [cat, setCat] = React.useState('Todos');
<FilterTabs options={['Todos','Personas','Iniciativas','Opinión']} value={cat} onChange={setCat} />
```

Controlled component — active tab gets a coral underline and ink label. Pair with a search input above the article grid.
