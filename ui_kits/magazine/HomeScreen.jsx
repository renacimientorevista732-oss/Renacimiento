// Renacimiento UI kit — Home (Inicio)
function HomeHero({ onNavigate }) {
  const f = window.RENA_DATA.featured;
  const { Kicker, Button } = window.RENA;
  return (
    <section style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-8) var(--gutter) var(--space-7)', fontSize: "18px" }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 'var(--space-7)', alignItems: 'center' }}>
        <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)' }}>
          <img src={f.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        <div>
          <Kicker rule color="var(--cat-iniciativas)">{f.kicker} · Artículo destacado</Kicker>
          <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h1)', lineHeight: 1.04, margin: '14px 0 16px', color: 'var(--ink-900)', textWrap: 'balance' }}>{f.title}</h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-lead)', fontWeight: 300, lineHeight: 1.5, color: 'var(--ink-700)', maxWidth: '46ch', margin: '0 0 22px' }}>{f.standfirst}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <Button variant="primary" onClick={() => onNavigate && onNavigate('article')}>Leer artículo</Button>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--ink-400)' }}>{f.author} · {f.read} de lectura</span>
          </div>
        </div>
      </div>
    </section>);

}

function SectionHead({ kicker, title, color, action, onAction }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1.5px solid var(--ink-900)', paddingTop: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
      <div>
        <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: color || 'var(--coral-600)' }}>{kicker}</span>
        <h2 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h3)', margin: '4px 0 0', color: 'var(--ink-900)' }}>{title}</h2>
      </div>
      {action && <a href="#" onClick={(e) => {e.preventDefault();onAction && onAction();}} style={{ fontFamily: 'var(--font-title)', fontSize: 13, letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--coral-700)', whiteSpace: 'nowrap' }}>{action} →</a>}
    </div>);

}

function RecentSection({ onNavigate }) {
  const { ArticleCard } = window.RENA;
  const items = window.RENA_DATA.recent;
  return (
    <section style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '0 var(--gutter)' }}>
      <SectionHead kicker="Lo más reciente" title="Artículos recientes" action="Ver todos" onAction={() => onNavigate('Artículos')} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--grid-gap)' }}>
        {items.map((a, i) =>
        <ArticleCard key={i} category={a.category} title={a.title} standfirst={a.standfirst} image={a.image} author={a.author} date={a.date} size="sm" onClick={(e) => {e.preventDefault();onNavigate('article');}} />
        )}
      </div>
    </section>);

}

function PeopleSection({ onNavigate }) {
  const { Avatar } = window.RENA;
  const people = window.RENA_DATA.people;
  return (
    <section style={{ background: 'var(--paper-2)', marginTop: 'var(--space-9)' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-8) var(--gutter)' }}>
        <SectionHead kicker="Personas que inspiran" title="Rostros del cambio" color="var(--cat-personas)" action="Conocer a todos" onAction={() => onNavigate('Personas')} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--grid-gap)' }}>
          {people.map((p, i) =>
          <a key={i} href="#" onClick={(e) => {e.preventDefault();onNavigate('article');}} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, textDecoration: 'none' }}>
              <Avatar name={p.name} src={p.image} size={108} ring />
              <div>
                <div style={{ fontFamily: 'var(--font-title)', fontSize: 19, color: 'var(--ink-900)' }}>{p.name}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>{p.role}</div>
              </div>
            </a>
          )}
        </div>
      </div>
    </section>);

}

function OpinionInitiatives({ onNavigate }) {
  const { ArticleCard, PullQuote } = window.RENA;
  const init = window.RENA_DATA.recent[1];
  return (
    <section style={{ maxWidth: 'var(--container)', margin: 'var(--space-9) auto 0', padding: '0 var(--gutter)', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 'var(--space-8)' }}>
      <div>
        <SectionHead kicker="Iniciativas" title="Acciones que transforman" color="var(--cat-iniciativas)" action="Ver iniciativas" onAction={() => onNavigate('Iniciativas')} />
        <ArticleCard layout="horizontal" category="iniciativas" title={init.title} standfirst={init.standfirst} image={init.image} author={init.author} date={init.date} onClick={(e) => {e.preventDefault();onNavigate('article');}} />
      </div>
      <div>
        <SectionHead kicker="Opinión y reflexión" title="Pensamiento vitalista" color="var(--cat-opinion)" />
        <PullQuote cite="Editorial Renacimiento">Renacer no es empezar de cero; es volver a creer en lo que podemos construir juntos.</PullQuote>
        <a href="#" onClick={(e) => {e.preventDefault();onNavigate('article');}} style={{ display: 'inline-block', marginTop: 'var(--space-5)', fontFamily: 'var(--font-title)', fontSize: 13, letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--coral-700)' }}>Leer la columna →</a>
      </div>
    </section>);

}

function LastEdition({ onNavigate }) {
  const { Button, Badge } = window.RENA;
  const ed = window.RENA_DATA.editions[0];
  return (
    <section style={{ background: 'var(--indigo-700)', color: 'var(--paper-1)', marginTop: 'var(--space-9)' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-9) var(--gutter)', display: 'grid', gridTemplateColumns: '300px 1fr', gap: 'var(--space-8)', alignItems: 'center' }}>
        <div style={{ aspectRatio: '3 / 4', borderRadius: 'var(--radius-sm)', overflow: 'hidden', boxShadow: 'var(--shadow-cover)' }}>
          <img src={ed.cover} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--yellow-400)' }}>Última edición · Edición {String(ed.number).padStart(2, '0')}</span>
          <h2 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h2)', margin: '12px 0 14px', color: 'var(--paper-1)' }}>{ed.title}</h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-lead)', fontWeight: 300, lineHeight: 1.55, color: 'rgba(250,247,242,0.82)', maxWidth: '50ch', margin: '0 0 24px' }}>
            {ed.date} · Una edición completa sobre la fuerza de lo colectivo, lista para leer en nuestro visor tipo flipbook o descargar en PDF.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button variant="primary" onClick={() => onNavigate('edition')}>Leer la edición</Button>
            <button onClick={() => onNavigate('Ediciones')} style={{ border: '1px solid rgba(255,255,255,0.4)', background: 'transparent', color: 'var(--paper-1)', cursor: 'pointer', fontFamily: 'var(--font-title)', fontSize: 15, letterSpacing: 'var(--ls-label)', padding: '12px 24px', borderRadius: 'var(--radius-md)' }}>Ver el archivo histórico</button>
          </div>
        </div>
      </div>
    </section>);

}

function Mission() {
  return (
    <section style={{ maxWidth: 'var(--container-text)', margin: 'var(--space-9) auto 0', padding: '0 var(--gutter)', textAlign: 'center' }}>
      <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)' }}>Nuestra misión</span>
      <p style={{ fontFamily: 'var(--font-title)', fontSize: 'clamp(1.6rem, 1.1rem + 2vw, 2.6rem)', lineHeight: 1.18, color: 'var(--ink-900)', margin: '16px 0 0', textWrap: 'balance' }}>
        Visibilizar a quienes generan un impacto positivo y promover una visión constructiva de la realidad, con humanidad, credibilidad y esperanza.
      </p>
    </section>);

}

function HomeScreen({ onNavigate }) {
  return (
    <main>
      <HomeHero onNavigate={onNavigate} />
      <RecentSection onNavigate={onNavigate} />
      <PeopleSection onNavigate={onNavigate} />
      <OpinionInitiatives onNavigate={onNavigate} />
      <LastEdition onNavigate={onNavigate} />
      <Mission />
    </main>);

}

Object.assign(window, { HomeScreen });