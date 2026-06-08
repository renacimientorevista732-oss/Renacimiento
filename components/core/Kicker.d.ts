import * as React from 'react';

export interface KickerProps {
  children?: React.ReactNode;
  /** Accent color of the label. @default coral */
  color?: string;
  /** Show the 1.5px ink editorial top-rule above the label. */
  rule?: boolean;
  style?: React.CSSProperties;
}

/**
 * Editorial eyebrow above a headline — uppercase, wide-spaced, accent-colored,
 * with an optional ink top-rule.
 */
export function Kicker(props: KickerProps): JSX.Element;
