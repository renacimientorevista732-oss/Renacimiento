// Renacimiento UI kit — Edition detail (individual edition + integrated flipbook)
const FLIP_PAGES = (() => {
  const lorem = 'En cada edición reunimos historias, personas e iniciativas que demuestran que las buenas acciones, sostenidas en el tiempo, transforman comunidades enteras. El pensamiento vitalista nos recuerda que renacer no es empezar de cero, sino volver a creer en lo que podemos construir juntos, con paciencia y esperanza compartida.';
  const ph = (id, w=480) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
  return [
    { cover: true, num: '' , img: ph('1490750967868-88aa4486c946', 700) },
    { kicker: 'Editorial', title: 'Volver a creer', body: lorem, num: '2', img: ph('1518495973542-4542c06a5843') },
    { kicker: 'Personas que inspiran', title: 'La maestra del páramo', body: lorem, num: '3', img: ph('1509062522246-3755977927d7') },
    { kicker: 'Iniciativas', title: 'Huertas que alimentan barrios', body: lorem, num: '4', img: ph('1416879595882-3373a0480b5b') },
    { kicker: 'Reportaje', title: 'El bosque que volvió', body: lorem, num: '5', img: ph('1500382017468-9049fed747ef') },
    { kicker: 'Opinión', title: 'Una economía del cuidado', body: lorem, num: '6', img: ph('1473773508845-188df298d2d1') },
    { kicker: 'Galería', title: 'Rostros del cambio', body: lorem, num: '7', img: ph('1506794778202-cad84cf45f1d') },
    { kicker: 'Cierre', title: 'Sembrar futuro', body: lorem, num: '8', img: ph('1444703686981-a3abbc4d4fe3') },
  ];
})();

function EditionDetailScreen({ onNavigate }) {
  const { Button } = window.RENA;
  const { Flipbook } = window;
  const ed = window.RENA_DATA.editions[0];
  const prev = window.RENA_DATA.editions[1];
  return (
    <main style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-7) var(--gutter) 0' }}>
      {/* breadcrumb */}
      <div style={{ display: 'flex', gap: 8, fontFamily: 'var(--font-title)', fontSize: 12, letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--ink-400)', marginBottom: 'var(--space-5)' }}>
        <a href="#" onClick={(e)=>{e.preventDefault();onNavigate('Ediciones');}} style={{ color: 'var(--ink-400)' }}>Ediciones</a>
        <span>/</span><span style={{ color: 'var(--ink-700)' }}>Edición 04</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 'var(--space-8)', alignItems: 'start' }}>
        {/* left: meta */}
        <div style={{ position: 'sticky', top: 96 }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)' }}>Edición {String(ed.number).padStart(2,'0')} · {ed.date}</span>
          <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h2)', margin: '12px 0 16px', color: 'var(--ink-900)', lineHeight: 1.05 }}>{ed.title}</h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.6, color: 'var(--ink-700)', margin: '0 0 24px' }}>
            Una edición completa dedicada a la fuerza de lo colectivo: cooperativas que restauran territorios, maestras que reinventan la escuela y comunidades que demuestran que la esperanza, cuando se comparte, se multiplica.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
            <Button variant="primary" icon={<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight:2}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>}>Descargar PDF</Button>
            <Button variant="secondary">Compartir</Button>
          </div>
          <dl style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 20px', margin: 0, fontFamily: 'var(--font-body)', fontSize: 14 }}>
            {[['Número','04'],['Fecha','Junio 2026'],['Páginas','48'],['Idioma','Español']].map(([k,v])=>(
              <React.Fragment key={k}>
                <dt style={{ color: 'var(--ink-400)', textTransform: 'uppercase', fontSize: 11, letterSpacing: 'var(--ls-label)', fontFamily: 'var(--font-title)' }}>{k}</dt>
                <dd style={{ margin: 0, color: 'var(--ink-900)' }}>{v}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>

        {/* right: flipbook */}
        <div>
          <div style={{ marginBottom: 'var(--space-3)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: 'var(--font-title)', fontSize: 12, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--ink-400)' }}>Visor · flipbook</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--ink-400)' }}>← → para pasar página</span>
          </div>
          <Flipbook pages={FLIP_PAGES} />
        </div>
      </div>

      {/* prev / next edition nav */}
      <nav style={{ marginTop: 'var(--space-9)', borderTop: '1.5px solid var(--ink-900)', paddingTop: 'var(--space-5)', display: 'flex', justifyContent: 'space-between' }}>
        <a href="#" onClick={(e)=>{e.preventDefault();onNavigate('edition');}} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 11, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--ink-400)' }}>← Edición anterior</span>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 18, color: 'var(--ink-900)' }}>Edición {String(prev.number).padStart(2,'0')} · {prev.title}</span>
        </a>
        <a href="#" onClick={(e)=>{e.preventDefault();onNavigate('Ediciones');}} style={{ display: 'flex', flexDirection: 'column', gap: 4, textAlign: 'right' }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 11, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--ink-400)' }}>Todas las ediciones →</span>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 18, color: 'var(--ink-900)' }}>Archivo histórico</span>
        </a>
      </nav>
    </main>
  );
}
Object.assign(window, { EditionDetailScreen });
