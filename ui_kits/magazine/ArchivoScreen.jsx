// Renacimiento UI kit — Archivo histórico / Ediciones (hemeroteca)
function ArchivoScreen({ onNavigate }) {
  const { EditionCover, Input } = window.RENA;
  const base = window.RENA_DATA.editions;
  // build a richer archive grouped by year
  const archive = {
    2026: base,
    2025: [
      { number: 12, title: 'Manos que reconstruyen', date: 'Dic 2025', cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=70&auto=format&fit=crop' },
      { number: 11, title: 'El valor de lo simple', date: 'Nov 2025', cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=70&auto=format&fit=crop' },
      { number: 10, title: 'Comunidad', date: 'Oct 2025', cover: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=70&auto=format&fit=crop' },
      { number: 9, title: 'Semillas', date: 'Sep 2025', cover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=70&auto=format&fit=crop' },
    ],
  };
  const years = Object.keys(archive).map(Number).sort((a, b) => b - a);
  const [year, setYear] = React.useState('Todos');
  const [q, setQ] = React.useState('');
  const shown = years.filter((y) => year === 'Todos' || y === year);

  return (
    <main style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-8) var(--gutter) 0' }}>
      <header style={{ textAlign: 'center', marginBottom: 'var(--space-7)' }}>
        <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)' }}>Hemeroteca digital</span>
        <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h1)', margin: '12px 0 14px', color: 'var(--ink-900)' }}>Archivo histórico</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-lead)', fontWeight: 300, color: 'var(--ink-500)', maxWidth: '50ch', margin: '0 auto' }}>Cada edición de Renacimiento, conservada para siempre. Léelas en el visor o descárgalas en PDF.</p>
      </header>

      {/* toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-5)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-4)', marginBottom: 'var(--space-7)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-5)' }}>
          {['Todos', ...years].map((y) => (
            <button key={y} onClick={() => setYear(y)} style={{
              appearance: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '0 0 14px', marginBottom: -17,
              fontFamily: 'var(--font-title)', fontSize: 16, letterSpacing: 'var(--ls-label)',
              color: y === year ? 'var(--ink-900)' : 'var(--ink-400)',
              borderBottom: `2px solid ${y === year ? 'var(--coral-600)' : 'transparent'}`,
            }}>{y}</button>
          ))}
        </div>
        <div style={{ width: 240 }}>
          <Input variant="underline" placeholder="Buscar por título o número…" value={q} onChange={(e) => setQ(e.target.value)}
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-400)" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>} />
        </div>
      </div>

      {/* grouped grid */}
      {shown.map((y) => {
        const eds = archive[y].filter((e) => !q || (e.title + ' ' + e.number).toLowerCase().includes(q.toLowerCase()));
        if (!eds.length) return null;
        return (
          <section key={y} style={{ marginBottom: 'var(--space-8)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, color: 'var(--ink-900)', margin: 0 }}>{y}</h2>
              <span style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--ink-400)' }}>{eds.length} ediciones</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--grid-gap)' }}>
              {eds.map((e) => (
                <EditionCover key={e.number} number={e.number} title={e.title} date={e.date} cover={e.cover} onClick={(ev) => { ev.preventDefault(); onNavigate('edition'); }} />
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
Object.assign(window, { ArchivoScreen });
