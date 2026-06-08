// Renacimiento UI kit — Article (individual)
function ArticleScreen({ onNavigate }) {
  const { Kicker, PullQuote, Avatar, ArticleCard } = window.RENA;
  const f = window.RENA_DATA.featured;
  const related = window.RENA_DATA.recent.slice(0, 3);
  return (
    <main>
      {/* Header */}
      <article>
        <header style={{ maxWidth: 'var(--container-text)', margin: '0 auto', padding: 'var(--space-8) var(--gutter) var(--space-6)', textAlign: 'center' }}>
          <Kicker color="var(--cat-iniciativas)" style={{ display: 'inline-block' }}>Iniciativas · Impacto positivo</Kicker>
          <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h1)', lineHeight: 1.04, margin: '16px 0 18px', color: 'var(--ink-900)', textWrap: 'balance' }}>{f.title}</h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-lead)', fontWeight: 300, lineHeight: 1.5, color: 'var(--ink-700)', maxWidth: '54ch', margin: '0 auto var(--space-5)' }}>{f.standfirst}</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <Avatar name={f.author} src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=70&auto=format&fit=crop" size={40} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--ink-500)' }}>
              <strong style={{ color: 'var(--ink-900)', fontWeight: 700 }}>{f.author}</strong> · {f.date} · {f.read} de lectura
            </span>
          </div>
        </header>

        {/* Hero image full-bleed-ish */}
        <figure style={{ margin: '0 auto var(--space-7)', maxWidth: 'var(--container)', padding: '0 var(--gutter)' }}>
          <div style={{ aspectRatio: '21 / 9', overflow: 'hidden', borderRadius: 'var(--radius-md)' }}>
            <img src={f.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <figcaption style={{ fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 13, color: 'var(--ink-400)', marginTop: 10, textAlign: 'center' }}>El páramo recuperado, hoy un corredor de vida. Fotografía: archivo Renacimiento.</figcaption>
        </figure>

        {/* Body */}
        <div style={{ maxWidth: 'var(--container-text)', margin: '0 auto', padding: '0 var(--gutter)', fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body)', lineHeight: 'var(--lh-body)', color: 'var(--ink-900)' }}>
          <p style={{ margin: '0 0 1.2em' }}><span style={{ float: 'left', fontFamily: 'var(--font-title)', fontSize: 76, lineHeight: 0.78, paddingRight: 12, paddingTop: 6, color: 'var(--coral-600)' }}>C</span>uando llegaron, el terreno era apenas una ladera erosionada y silenciosa. Hoy, veinte familias caminan entre frailejones jóvenes y arroyos que volvieron a correr. La historia de esta cooperativa es, sobre todo, una historia de paciencia colectiva.</p>
          <p style={{ margin: '0 0 1.2em' }}>"No plantamos un árbol, plantamos una manera de mirar el futuro", dice una de sus fundadoras mientras señala el horizonte. La frase resume el espíritu vitalista que anima cada jornada: la convicción de que renacer es posible cuando se hace en comunidad.</p>
          <PullQuote cite="Ana, fundadora de la cooperativa" style={{ margin: 'var(--space-7) 0', maxWidth: '100%' }}>No plantamos un árbol, plantamos una manera de mirar el futuro.</PullQuote>
          <p style={{ margin: '0 0 1.2em' }}>El proyecto comenzó con una pregunta sencilla: ¿qué pasaría si en lugar de esperar la ayuda, la construyéramos nosotros mismos? La respuesta tomó años, pero cada temporada de lluvias trajo nuevas señales de vida. Las semillas, recolectadas a mano, se convirtieron en viveros; los viveros, en bosques jóvenes.</p>
          <h3 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h3)', margin: 'var(--space-6) 0 0.5em', color: 'var(--ink-900)' }}>Una economía del cuidado</h3>
          <p style={{ margin: '0 0 1.2em' }}>Más allá de la restauración ecológica, la cooperativa ha tejido una economía basada en el cuidado mutuo. El excedente se reinvierte en la escuela rural, en la salud comunitaria y en becas para los jóvenes que quieran quedarse a sembrar futuro en su propia tierra.</p>
          <p style={{ margin: '0 0 1.2em' }}>La lección, dicen, es replicable. Y por eso abren sus puertas a quien quiera aprender: porque la esperanza, cuando se comparte, se multiplica.</p>
        </div>
      </article>

      {/* Related */}
      <section style={{ maxWidth: 'var(--container)', margin: 'var(--space-9) auto 0', padding: '0 var(--gutter)' }}>
        <div style={{ borderTop: '1.5px solid var(--ink-900)', paddingTop: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)' }}>Seguir leyendo</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--grid-gap)' }}>
          {related.map((a, i) => (
            <ArticleCard key={i} category={a.category} title={a.title} standfirst={a.standfirst} image={a.image} author={a.author} date={a.date} size="sm" onClick={(e)=>{e.preventDefault();onNavigate('article');}} />
          ))}
        </div>
      </section>
    </main>
  );
}
Object.assign(window, { ArticleScreen });
