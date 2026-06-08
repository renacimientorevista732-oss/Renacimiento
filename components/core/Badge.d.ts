import * as React from 'react';

export interface BadgeProps {
  children?: React.ReactNode;
  /** When set, renders the magazine "EDICIÓN NN" number badge. */
  edition?: number | string;
  /** Pill color for non-edition badges. @default 'ink' */
  tone?: 'ink' | 'coral' | 'indigo' | 'yellow';
  style?: React.CSSProperties;
}

/** Compact marker — the "EDICIÓN 01" number badge, or a small status pill. */
export function Badge(props: BadgeProps): JSX.Element;
