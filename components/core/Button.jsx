import React from 'react';

/**
 * Renacimiento — Button
 * Editorial, square-ish, no lift on hover (darkens to the -700 step).
 */
export function Button({
  children,
  variant = 'primary',   // 'primary' | 'secondary' | 'ghost' | 'link'
  size = 'md',           // 'sm' | 'md' | 'lg'
  icon = null,           // optional leading node (e.g. <img> lucide)
  iconRight = null,
  disabled = false,
  href = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { fontSize: '13px', padding: '8px 16px', gap: '6px' },
    md: { fontSize: '15px', padding: '12px 24px', gap: '8px' },
    lg: { fontSize: '17px', padding: '15px 32px', gap: '10px' },
  };
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-title)',
    letterSpacing: 'var(--ls-label)',
    lineHeight: 1,
    border: '1px solid transparent',
    borderRadius: 'var(--radius-md)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)',
    whiteSpace: 'nowrap',
    opacity: disabled ? 0.5 : 1,
    ...sizes[size],
  };
  const variants = {
    primary: {
      background: 'var(--color-primary)',
      color: 'var(--color-primary-ink)',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--ink-900)',
      borderColor: 'var(--ink-900)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--ink-700)',
    },
    link: {
      background: 'transparent',
      color: 'var(--link)',
      padding: 0,
      borderRadius: 0,
      textTransform: 'none',
    },
  };

  const hoverEnter = (e) => {
    if (disabled) return;
    if (variant === 'primary') e.currentTarget.style.background = 'var(--color-primary-hover)';
    if (variant === 'secondary') { e.currentTarget.style.background = 'var(--ink-900)'; e.currentTarget.style.color = 'var(--paper-1)'; }
    if (variant === 'ghost') e.currentTarget.style.background = 'var(--paper-3)';
    if (variant === 'link') e.currentTarget.style.color = 'var(--link-hover)';
  };
  const hoverLeave = (e) => {
    if (disabled) return;
    const v = variants[variant];
    e.currentTarget.style.background = v.background;
    e.currentTarget.style.color = v.color;
  };

  const Tag = href ? 'a' : 'button';
  const tagProps = href ? { href } : { type, disabled };

  return (
    <Tag
      {...tagProps}
      onClick={onClick}
      onMouseEnter={hoverEnter}
      onMouseLeave={hoverLeave}
      style={{ ...base, ...variants[variant], ...style }}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </Tag>
  );
}
