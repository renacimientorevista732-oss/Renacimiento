// Renacimiento UI kit — Nosotros + Contacto
function AboutScreen({ onNavigate }) {
  const { PullQuote, Button, Input, NewsletterField } = window.RENA;
  const principles = [
    ['Humanidad', 'Las personas en el centro de cada historia.'],
    ['Esperanza', 'Una mirada constructiva, nunca ingenua, de la realidad.'],
    ['Credibilidad', 'Rigor editorial y respeto por quienes protagonizan los hechos.'],
    ['Construcción colectiva', 'Creemos en lo que se hace en comunidad.'],
  ];
  return (
    <main>
      {/* Hero */}
      <section style={{ maxWidth: 'var(--container-text)', margin: '0 auto', padding: 'var(--space-9) var(--gutter) var(--space-7)', textAlign: 'center' }}>
        <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)' }}>Nosotros</span>
        <h1 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h1)', margin: '14px 0 18px', color: 'var(--ink-900)', textWrap: 'balance' }}>Una revista para volver a creer</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--fs-lead)', fontWeight: 300, lineHeight: 1.55, color: 'var(--ink-700)' }}>
          Renacimiento difunde el pensamiento vitalista y visibiliza a las personas, organizaciones e iniciativas que generan un impacto positivo en la sociedad. Creemos en el periodismo como un acto de esperanza.
        </p>
      </section>

      {/* Pull quote band */}
      <section style={{ background: 'var(--paper-2)' }}>
        <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--space-8) var(--gutter)' }}>
          <PullQuote align="center" cite="Manifiesto Renacimiento">Renacer no es empezar de cero; es volver a creer en lo que podemos construir juntos.</PullQuote>
        </div>
      </section>

      {/* Principles */}
      <section style={{ maxWidth: 'var(--container)', margin: 'var(--space-9) auto 0', padding: '0 var(--gutter)' }}>
        <div style={{ borderTop: '1.5px solid var(--ink-900)', paddingTop: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)' }}>Principios editoriales</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--grid-gap)' }}>
          {principles.map(([h, b], i) => (
            <div key={i}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--coral-600)', marginBottom: 8 }}>{String(i + 1).padStart(2, '0')}</div>
              <h3 style={{ fontFamily: 'var(--font-title)', fontSize: 22, margin: '0 0 8px', color: 'var(--ink-900)' }}>{h}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.55, color: 'var(--ink-500)', margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section style={{ maxWidth: 'var(--container)', margin: 'var(--space-9) auto 0', padding: '0 var(--gutter)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', alignItems: 'start', background: 'var(--indigo-700)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--yellow-400)' }}>Contacto</span>
            <h2 style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-h3)', margin: '12px 0 14px', color: 'var(--paper-1)' }}>Escríbenos</h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.6, color: 'rgba(250,247,242,0.82)', margin: '0 0 24px' }}>¿Conoces una historia que merezca ser contada? ¿Una persona o iniciativa que inspira? Cuéntanos.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--paper-1)' }}>
              <span>hola@renacimiento.co</span>
              <span>Bogotá · Colombia</span>
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Input label="Nombre" placeholder="Tu nombre" />
              <Input label="Correo" placeholder="tu@correo.com" type="email" />
            </div>
            <label style={{ display: 'block' }}>
              <span style={{ display: 'block', fontFamily: 'var(--font-title)', fontSize: 12, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--indigo-300)', marginBottom: 8 }}>Mensaje</span>
              <textarea rows={4} placeholder="Cuéntanos la historia…" style={{ width: '100%', resize: 'vertical', border: '1px solid var(--color-border-strong)', borderRadius: 'var(--radius-md)', padding: '12px 14px', fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--ink-900)', background: 'var(--paper-0)', outline: 'none' }} />
            </label>
            <Button variant="primary" type="submit" style={{ alignSelf: 'flex-start' }}>Enviar mensaje</Button>
          </form>
        </div>
      </section>
    </main>
  );
}
Object.assign(window, { AboutScreen });
