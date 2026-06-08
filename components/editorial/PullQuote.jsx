import React from 'react';

/**
 * Renacimiento — PullQuote
 * Large editorial quote in Franklin Gothic Condensed, with a coral lead rule.
 */
export function PullQuote({
  children,
  cite = null,
  align = 'left',     // 'left' | 'center'
  style = {},
  ...rest
}) {
  const centered = align === 'center';
  return (
    <figure
      style={{
        margin: 0,
        maxWidth: '24ch',
        ...(centered ? { textAlign: 'center', maxWidth: '20ch', marginInline: 'auto' } : {}),
        ...style,
      }}
      {...rest}
    >
      {!centered && (
        <span style={{ display: 'block', width: 48, height: 3, background: 'var(--coral-600)', marginBottom: 'var(--space-4)' }} />
      )}
      <blockquote
        style={{
          margin: 0,
          fontFamily: 'var(--font-title)',
          fontSize: 'clamp(1.6rem, 1.2rem + 1.8vw, 2.4rem)',
          lineHeight: 1.12,
          color: 'var(--ink-900)',
          textWrap: 'balance',
        }}
      >
        {children}
      </blockquote>
      {cite && (
        <figcaption
          style={{
            marginTop: 'var(--space-4)',
            fontFamily: 'var(--font-title)',
            fontSize: 'var(--fs-kicker)',
            letterSpacing: 'var(--ls-kicker)',
            textTransform: 'uppercase',
            color: 'var(--coral-700)',
            fontWeight: 700,
          }}
        >
          {cite}
        </figcaption>
      )}
    </figure>
  );
}
