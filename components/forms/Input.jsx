import React from 'react';

/**
 * Renacimiento — Input
 * Quiet editorial text field. Underline style by default; `box` for a bordered
 * field. Indigo focus.
 */
export function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  variant = 'box',      // 'box' | 'underline'
  label = null,
  icon = null,          // leading node
  size = 'md',          // 'sm' | 'md' | 'lg'
  style = {},
  inputStyle = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const pads = { sm: '8px 12px', md: '12px 14px', lg: '15px 16px' };
  const fonts = { sm: '14px', md: '16px', lg: '17px' };

  const fieldBase = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: variant === 'box' ? 'var(--paper-0)' : 'transparent',
    border: variant === 'box'
      ? `1px solid ${focus ? 'var(--indigo-500)' : 'var(--color-border-strong)'}`
      : 'none',
    borderBottom: variant === 'underline'
      ? `1.5px solid ${focus ? 'var(--indigo-700)' : 'var(--color-border-strong)'}`
      : undefined,
    borderRadius: variant === 'box' ? 'var(--radius-md)' : 0,
    padding: variant === 'box' ? pads[size] : '10px 0',
    boxShadow: focus && variant === 'box' ? '0 0 0 3px rgba(56,56,128,0.12)' : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
  };

  return (
    <label style={{ display: 'block', ...style }}>
      {label && (
        <span style={{ display: 'block', fontFamily: 'var(--font-title)', fontSize: '12px', letterSpacing: 'var(--ls-kicker)', textTransform: 'uppercase', color: 'var(--ink-500)', marginBottom: '8px' }}>
          {label}
        </span>
      )}
      <span style={fieldBase}>
        {icon}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'var(--font-body)',
            fontSize: fonts[size],
            color: 'var(--ink-900)',
            minWidth: 0,
            ...inputStyle,
          }}
          {...rest}
        />
      </span>
    </label>
  );
}
