import React from 'react';

/**
 * Renacimiento — Avatar
 * Round portrait for people (Personas). Falls back to initials on warm paper.
 */
export function Avatar({
  src = null,
  name = '',
  size = 48,
  ring = false,        // coral ring for featured people
  style = {},
  ...rest
}) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        flex: '0 0 auto',
        background: 'var(--indigo-100)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: ring ? '0 0 0 2px var(--paper-1), 0 0 0 4px var(--coral-600)' : 'none',
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <span
          style={{
            fontFamily: 'var(--font-title)',
            fontWeight: 700,
            color: 'var(--indigo-700)',
            fontSize: size * 0.38,
            letterSpacing: '0.02em',
          }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}
