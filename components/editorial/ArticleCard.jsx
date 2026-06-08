import React from 'react';

/**
 * Renacimiento — ArticleCard
 * The core editorial unit: image, category kicker, headline, standfirst, byline.
 * `layout="horizontal"` puts the image beside the text (feature rows).
 */
const CAT = {
  personas: { c: 'var(--cat-personas)', label: 'Personas' },
  iniciativas: { c: 'var(--cat-iniciativas)', label: 'Iniciativas' },
  opinion: { c: 'var(--cat-opinion)', label: 'Opinión' },
  ediciones: { c: 'var(--cat-ediciones)', label: 'Ediciones' },
  neutral: { c: 'var(--ink-700)', label: '' },
};

function Img({ src, ratio = '4 / 3' }) {
  return (
    <div style={{ aspectRatio: ratio, overflow: 'hidden', background: 'var(--paper-2)', borderRadius: 'var(--radius-md)', position: 'relative' }}>
      {src ? (
        <img className="ac-img" src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform var(--dur-slow) var(--ease-out)' }} />
      ) : (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-300)', fontFamily: 'var(--font-title)', fontSize: 13, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase' }}>Imagen</div>
      )}
    </div>
  );
}

export function ArticleCard({
  title,
  standfirst = '',
  category = 'neutral',
  categoryLabel = null,
  image = null,
  author = '',
  date = '',
  href = '#',
  layout = 'vertical',  // 'vertical' | 'horizontal'
  size = 'md',          // 'sm' | 'md' | 'lg'
  style = {},
  ...rest
}) {
  const cat = CAT[category] || CAT.neutral;
  const label = categoryLabel || cat.label;
  const horizontal = layout === 'horizontal';
  const titleSize = size === 'lg' ? '30px' : size === 'sm' ? '19px' : '23px';

  const onEnter = (e) => {
    const img = e.currentTarget.querySelector('.ac-img');
    if (img) img.style.transform = 'scale(1.04)';
    const h = e.currentTarget.querySelector('.ac-title');
    if (h) h.style.color = 'var(--coral-700)';
  };
  const onLeave = (e) => {
    const img = e.currentTarget.querySelector('.ac-img');
    if (img) img.style.transform = 'scale(1)';
    const h = e.currentTarget.querySelector('.ac-title');
    if (h) h.style.color = 'var(--ink-900)';
  };

  return (
    <a
      href={href}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        display: horizontal ? 'grid' : 'flex',
        gridTemplateColumns: horizontal ? '1.1fr 1fr' : undefined,
        flexDirection: horizontal ? undefined : 'column',
        gap: horizontal ? 'var(--space-5)' : 'var(--space-4)',
        textDecoration: 'none',
        color: 'inherit',
        ...style,
      }}
      {...rest}
    >
      {image !== false && <Img src={image} ratio={horizontal ? '4 / 3' : (size === 'lg' ? '16 / 10' : '4 / 3')} />}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: horizontal ? 'center' : 'flex-start' }}>
        {label && (
          <span style={{ fontFamily: 'var(--font-title)', fontSize: 'var(--fs-kicker)', fontWeight: 700, letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: cat.c }}>
            {label}
          </span>
        )}
        <h3 className="ac-title" style={{ fontFamily: 'var(--font-title)', fontSize: titleSize, lineHeight: 1.1, margin: 0, color: 'var(--ink-900)', transition: 'color var(--dur-fast) var(--ease-out)', textWrap: 'balance' }}>
          {title}
        </h3>
        {standfirst && (
          <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.5, color: 'var(--ink-500)', maxWidth: '46ch' }}>
            {standfirst}
          </p>
        )}
        {(author || date) && (
          <p style={{ margin: '4px 0 0', fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--ink-400)', letterSpacing: 'var(--ls-label)' }}>
            {author}{author && date ? '  ·  ' : ''}{date}
          </p>
        )}
      </div>
    </a>
  );
}
