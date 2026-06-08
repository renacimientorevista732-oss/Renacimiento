// Renacimiento UI kit — Section listing (Artículos / Personas / Iniciativas)
function ListingScreen({ section = 'Artículos', onNavigate }) {
  const { FilterTabs, ArticleCard, Avatar, Input } = window.RENA;
  const all = window.RENA_DATA.recent.concat([
    { category: 'iniciativas', title: 'Bancos de tiempo: una economía hecha de horas', standfirst: 'Vecinos que intercambian saberes sin que medie el dinero.', author: 'M. Ángel', date: '24 may 2026', image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=70&auto=format&fit=crop' },
    { category: 'personas', title: 'La bibliotecaria que llega en burro', standfirst: 'Libros que cruzan montañas para encontrar a sus lectores.', author: 'P. Niño', date: '20 may 2026', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=700&q=70&auto=format&fit=crop' },
    { category: 'opinion', title: 'El optimismo como método', standfirst: 'No es ingenuidad: es una decisión ética sobre cómo mirar el mundo.', author: 'Editorial', date: '18 may 2026', image: false },
  ]);
  const [cat, setCat] = React.useState('Todos');
  const [q, setQ] = React.useState('');

  const isPeople = section === 'Personas';
  const people = window.RENA_DATA.people.concat(window.RENA_DATA.people);
  const filtered = all.filter((a) => cat === 'Todos' || a.category === cat.toLowerCase());

  return (
    <main style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-8) var(--gutter) 0' }}>
      <header style={{ marginBottom: 'var(--space-7)' }}>
        <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)' }}>
          {isPeople ? 'Personas que inspiran' : section}
        </span>
        <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h1)', margin: '12px 0 12px', color: 'var(--ink-900)' }}>
          {isPeople ? 'Rostros del cambio' : section === 'Iniciativas' ? 'Acciones que transforman' : 'Todas las historias'}
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-lead)', fontWeight: 300, color: 'var(--ink-500)', maxWidth: '56ch', margin: 0 }}>
          {isPeople ? 'Personas que, con sus actos, generan un impacto positivo en sus comunidades.' : 'Periodismo constructivo sobre quienes construyen una sociedad más esperanzadora.'}
        </p>
      </header>

      {!isPeople && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 'var(--space-5)', marginBottom: 'var(--space-7)' }}>
          <FilterTabs options={['Todos', 'Personas', 'Iniciativas', 'Opinion']} value={cat} onChange={setCat} style={{ flex: 1 }} />
          <div style={{ width: 220, marginBottom: 4 }}>
            <Input variant="underline" placeholder="Buscar…" value={q} onChange={(e) => setQ(e.target.value)}
              icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-400)" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>} />
          </div>
        </div>
      )}

      {isPeople ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-8) var(--grid-gap)' }}>
          {people.map((p, i) => (
            <a key={i} href="#" onClick={(e) => { e.preventDefault(); onNavigate('article'); }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, textDecoration: 'none' }}>
              <Avatar name={p.name} src={p.image} size={132} ring />
              <div>
                <div style={{ fontFamily: 'var(--font-title)', fontSize: 20, color: 'var(--ink-900)' }}>{p.name}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>{p.role}</div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-8) var(--grid-gap)' }}>
          {filtered.map((a, i) => (
            <ArticleCard key={i} category={a.category} title={a.title} standfirst={a.standfirst} image={a.image} author={a.author} date={a.date} onClick={(e) => { e.preventDefault(); onNavigate('article'); }} />
          ))}
        </div>
      )}
    </main>
  );
}
Object.assign(window, { ListingScreen });
