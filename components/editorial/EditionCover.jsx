import React from 'react';

/**
 * Renacimiento — EditionCover
 * The magazine-cover card for the Ediciones grid / archive. A lifted portrait
 * cover, then edition number, title and date below.
 */
export function EditionCover({
  number,
  title,
  date = '',
  cover = null,        // cover image URL
  href = '#',
  width = 'auto',
  style = {},
  ...rest
}) {
  const onEnter = (e) => {
    const c = e.currentTarget.querySelector('.ec-cover');
    if (c) c.style.transform = 'translateY(-4px)';
  };
  const onLeave = (e) => {
    const c = e.currentTarget.querySelector('.ec-cover');
    if (c) c.style.transform = 'translateY(0)';
  };

  return (
    <a
      href={href}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ display: 'block', textDecoration: 'none', color: 'inherit', width, ...style }}
      {...rest}
    >
      <div
        className="ec-cover"
        style={{
          aspectRatio: '3 / 4',
          background: cover ? 'var(--ink-900)' : 'var(--indigo-700)',
          borderRadius: 'var(--radius-sm)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-cover)',
          transition: 'transform var(--dur-base) var(--ease-out)',
          position: 'relative',
        }}
      >
        {cover ? (
          <img src={cover} alt={`Portada — ${title}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        ) : (
          <div style={{ position: 'absolute', inset: 0, padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: 'var(--paper-1)' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px', letterSpacing: '-0.01em' }}>RENACIMIENTO</span>
            <span style={{ fontFamily: 'var(--font-title)', fontSize: '13px', letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--yellow-400)' }}>Edición {String(number).padStart(2, '0')}</span>
          </div>
        )}
      </div>
      <div style={{ marginTop: 'var(--space-3)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontFamily: 'var(--font-title)', fontSize: '11px', letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--coral-600)', fontWeight: 700 }}>Edición {String(number).padStart(2, '0')}</span>
          {date && <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--ink-400)' }}>· {date}</span>}
        </span>
        <h4 style={{ margin: '4px 0 0', fontFamily: 'var(--font-title)', fontSize: '19px', lineHeight: 1.1, color: 'var(--ink-900)' }}>{title}</h4>
      </div>
    </a>
  );
}
