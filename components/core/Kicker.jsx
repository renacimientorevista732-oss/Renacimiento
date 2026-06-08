import React from 'react';

/**
 * Renacimiento — Kicker
 * The editorial eyebrow above a headline: optional ink top-rule + uppercase
 * wide-spaced label in the accent color.
 */
export function Kicker({
  children,
  color = 'var(--color-primary)',
  rule = false,        // show the 1.5px ink top-rule
  style = {},
  ...rest
}) {
  return (
    <div
      style={{
        borderTop: rule ? '1.5px solid var(--ink-900)' : 'none',
        paddingTop: rule ? '10px' : 0,
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          fontFamily: 'var(--font-title)',
          fontSize: 'var(--fs-kicker)',
          fontWeight: 700,
          letterSpacing: 'var(--ls-kicker)',
          textTransform: 'uppercase',
          color,
        }}
      >
        {children}
      </span>
    </div>
  );
}
