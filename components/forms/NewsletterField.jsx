import React from 'react';

/**
 * Renacimiento — NewsletterField
 * Inline email + submit for the boletín. `tone="inverse"` for use on the indigo
 * newsletter panel; default for paper.
 */
export function NewsletterField({
  placeholder = 'tu@correo.com',
  buttonLabel = 'Suscribirme',
  tone = 'default',     // 'default' | 'inverse'
  onSubmit,
  style = {},
  ...rest
}) {
  const [email, setEmail] = React.useState('');
  const inverse = tone === 'inverse';

  const submit = (e) => {
    e.preventDefault();
    onSubmit && onSubmit(email);
  };

  return (
    <form
      onSubmit={submit}
      style={{
        display: 'flex',
        gap: '8px',
        background: inverse ? 'rgba(255,255,255,0.08)' : 'var(--paper-0)',
        border: `1px solid ${inverse ? 'rgba(255,255,255,0.25)' : 'var(--color-border-strong)'}`,
        borderRadius: 'var(--radius-md)',
        padding: '6px 6px 6px 16px',
        maxWidth: 420,
        ...style,
      }}
      {...rest}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          border: 'none',
          outline: 'none',
          background: 'transparent',
          fontFamily: 'var(--font-body)',
          fontSize: '15px',
          color: inverse ? 'var(--paper-1)' : 'var(--ink-900)',
          minWidth: 0,
        }}
      />
      <button
        type="submit"
        style={{
          flex: '0 0 auto',
          border: 'none',
          cursor: 'pointer',
          background: 'var(--coral-600)',
          color: '#fff',
          fontFamily: 'var(--font-title)',
          fontSize: '14px',
          letterSpacing: 'var(--ls-label)',
          padding: '10px 18px',
          borderRadius: 'var(--radius-sm)',
          transition: 'background var(--dur-fast) var(--ease-out)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--coral-700)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--coral-600)')}
      >
        {buttonLabel}
      </button>
    </form>
  );
}
