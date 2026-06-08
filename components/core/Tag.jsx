import React from 'react';

const CAT = {
  personas: 'var(--cat-personas)',
  iniciativas: 'var(--cat-iniciativas)',
  opinion: 'var(--cat-opinion)',
  ediciones: 'var(--cat-ediciones)',
  neutral: 'var(--ink-700)',
};

/**
 * Renacimiento — Tag
 * Category label / filter chip. `pill` for filters, default for inline labels.
 */
export function Tag({
  children,
  category = 'neutral',  // personas | iniciativas | opinion | ediciones | neutral
  pill = false,
  active = false,
  onClick,
  style = {},
  ...rest
}) {
  const color = CAT[category] || CAT.neutral;
  const interactive = !!onClick;

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: 'var(--font-title)',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: 'var(--ls-kicker)',
    textTransform: 'uppercase',
    lineHeight: 1,
    cursor: interactive ? 'pointer' : 'default',
    transition: 'all var(--dur-fast) var(--ease-out)',
    ...style,
  };

  if (pill) {
    return (
      <span
        onClick={onClick}
        style={{
          ...base,
          padding: '7px 14px',
          borderRadius: 'var(--radius-pill)',
          color: active ? '#fff' : color,
          background: active ? color : 'transparent',
          border: `1px solid ${active ? color : 'var(--color-border-strong)'}`,
        }}
        {...rest}
      >
        {children}
      </span>
    );
  }

  // inline label with a leading dot
  return (
    <span
      onClick={onClick}
      style={{ ...base, color }}
      {...rest}
    >
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: color, display: 'inline-block' }} />
      {children}
    </span>
  );
}
