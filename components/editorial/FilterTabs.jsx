import React from 'react';

/**
 * Renacimiento — FilterTabs
 * Horizontal category filter for the Artículos listing. Underline-style tabs;
 * the active tab gets a coral underline + ink label.
 */
export function FilterTabs({
  options = [],          // [{ value, label }] or ['Todos', ...]
  value,
  onChange,
  style = {},
  ...rest
}) {
  const items = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));

  return (
    <div
      role="tablist"
      style={{
        display: 'flex',
        gap: 'var(--space-6)',
        borderBottom: '1px solid var(--color-border)',
        ...style,
      }}
      {...rest}
    >
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange && onChange(it.value)}
            style={{
              appearance: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0 0 14px',
              marginBottom: '-1px',
              fontFamily: 'var(--font-title)',
              fontSize: '15px',
              letterSpacing: 'var(--ls-label)',
              textTransform: 'uppercase',
              color: active ? 'var(--ink-900)' : 'var(--ink-400)',
              borderBottom: `2px solid ${active ? 'var(--coral-600)' : 'transparent'}`,
              transition: 'color var(--dur-fast) var(--ease-out)',
            }}
            onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = 'var(--ink-700)'; }}
            onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = 'var(--ink-400)'; }}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
