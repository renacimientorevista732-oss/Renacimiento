import * as React from 'react';

export interface NewsletterFieldProps {
  placeholder?: string;
  buttonLabel?: string;
  /** 'inverse' for the indigo newsletter panel. @default 'default' */
  tone?: 'default' | 'inverse';
  onSubmit?: (email: string) => void;
  style?: React.CSSProperties;
}

/** Inline email + coral submit for the boletín subscription. */
export function NewsletterField(props: NewsletterFieldProps): JSX.Element;
