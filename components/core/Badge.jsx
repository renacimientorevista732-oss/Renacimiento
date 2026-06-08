import React from 'react';

/**
 * Renacimiento — Badge
 * Compact marker. `edition` renders the magazine's "EDICIÓN 01" number badge;
 * `tone` variants for small status/metadata pills.
 */
export function Badge({
  children,
  edition = null,       // when set, renders "EDICIÓN {n}" style
  tone = 'ink',         // 'ink' | 'coral' | 'indigo' | 'yellow'
  style = {},
  ...rest
}) {
  if (edition != null) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'baseline',
          gap: '6px',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          color: 'var(--ink-900)',
          ...style,
        }}
        {...rest}
      >
        <span style={{ fontSize: '11px', letterSpacing: 'var(--ls-kicker)', fontFamily: 'var(--font-title)', color: 'var(--coral-600)' }}>
          EDICIÓN
        </span>
        <span style={{ fontSize: '20px', lineHeight: 1 }}>
          {String(edition).padStart(2, '0')}
        </span>
      </span>
    );
  }

  const tones = {
    ink:    { bg: 'var(--ink-900)', fg: 'var(--paper-1)' },
    coral:  { bg: 'var(--coral-100)', fg: 'var(--coral-700)' },
    indigo: { bg: 'var(--indigo-100)', fg: 'var(--indigo-700)' },
    yellow: { bg: 'var(--yellow-100)', fg: 'var(--orange-600)' },
  };
  const t = tones[tone] || tones.ink;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 9px',
        borderRadius: 'var(--radius-sm)',
        fontFamily: 'var(--font-title)',
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: 'var(--ls-label)',
        textTransform: 'uppercase',
        background: t.bg,
        color: t.fg,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
