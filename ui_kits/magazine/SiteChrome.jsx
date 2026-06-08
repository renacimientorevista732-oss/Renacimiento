// Renacimiento UI kit — shared site chrome (header + footer)
const ISO = '../../assets/logos/renacimiento-isotipo-transparent.png';

function SiteHeader({ active = 'Inicio', onNavigate }) {
  const nav = window.RENA_DATA.nav;
  const [q, setQ] = React.useState('');
  return (
    <React.Fragment>
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(250,247,242,0.88)', backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--color-border)',
    }}>
      {/* Row 1 — navigation menu + utilities */}
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '0 var(--gutter)', display: 'flex', alignItems: 'center', gap: 'var(--space-6)', height: 56, borderBottom: '1px solid var(--color-border)' }}>
        <nav style={{ display: 'flex', gap: 'var(--space-5)', flex: 1 }}>
          {nav.map((n) => (
            <a key={n} href="#" onClick={(e)=>{e.preventDefault();onNavigate&&onNavigate(n);}}
              style={{
                fontFamily: 'var(--font-title)', fontSize: 15, letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase', color: n === active ? 'var(--ink-900)' : 'var(--ink-500)',
                paddingBottom: 2, borderBottom: n === active ? '2px solid var(--coral-600)' : '2px solid transparent',
              }}>{n}</a>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: '0 0 auto' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1.5px solid var(--color-border-strong)', paddingBottom: 4 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-400)" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Buscar"
              style={{ border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 14, width: 84, color: 'var(--ink-900)' }} />
          </span>
          <button style={{
            border: 'none', cursor: 'pointer', background: 'var(--coral-600)', color: '#fff',
            fontFamily: 'var(--font-title)', fontSize: 13, letterSpacing: 'var(--ls-label)',
            padding: '9px 16px', borderRadius: 'var(--radius-sm)',
          }}>Suscribirme</button>
        </div>
      </div>
      {/* Row 2 — centered logotipo masthead */}
    </header>
    </React.Fragment>
  );
}

function SiteFooter({ onNavigate }) {
  return (
    <footer style={{ background: 'var(--indigo-700)', color: 'var(--paper-1)', marginTop: 'var(--space-10)' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-9) var(--gutter) var(--space-7)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr', gap: 'var(--space-7)', paddingBottom: 'var(--space-7)', borderBottom: '1px solid rgba(255,255,255,0.18)' }}>
          <div>
            <img src={ISO} alt="" style={{ height: 56, marginBottom: 'var(--space-4)' }} />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.6, color: 'rgba(250,247,242,0.8)', maxWidth: '34ch', margin: 0 }}>
              Revista digital dedicada al pensamiento vitalista y a las historias que construyen una sociedad más esperanzadora.
            </p>
          </div>
          {[
            { h: 'Secciones', items: ['Artículos', 'Personas', 'Iniciativas', 'Ediciones'] },
            { h: 'Revista', items: ['Última edición', 'Archivo histórico', 'Nosotros', 'Contacto'] },
          ].map((col) => (
            <div key={col.h}>
              <h5 style={{ fontFamily: 'var(--font-title)', fontSize: 12, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--yellow-400)', margin: '0 0 16px' }}>{col.h}</h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.items.map((it) => (
                  <li key={it}><a href="#" onClick={(e)=>{e.preventDefault();onNavigate&&onNavigate(it);}} style={{ color: 'rgba(250,247,242,0.85)', fontFamily: 'var(--font-body)', fontSize: 15 }}>{it}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h5 style={{ fontFamily: 'var(--font-title)', fontSize: 12, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--yellow-400)', margin: '0 0 16px' }}>Boletín</h5>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(250,247,242,0.8)', margin: '0 0 14px', lineHeight: 1.5 }}>Recibe cada edición en tu correo. Sin ruido, solo lo que inspira.</p>
            <window.RENA.NewsletterField tone="inverse" buttonLabel="Recibir" />
          </div>
        </div>
        <div style={{ paddingTop: 'var(--space-5)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(250,247,242,0.6)' }}>
          <span>© 2026 Renacimiento · Expresión del pensamiento vitalista</span>
          <span>Bogotá · Colombia</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { SiteHeader, SiteFooter });
