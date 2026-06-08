import * as React from 'react';

export interface PullQuoteProps {
  children?: React.ReactNode;
  /** Attribution line (uppercase coral). */
  cite?: string;
  /** @default 'left' */
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}

/** Large editorial pull-quote in Franklin Gothic Cond with a coral lead rule. */
export function PullQuote(props: PullQuoteProps): JSX.Element;
