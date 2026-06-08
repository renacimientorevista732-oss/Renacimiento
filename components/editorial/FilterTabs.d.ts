import * as React from 'react';

export interface FilterTabOption { value: string; label: string; }

export interface FilterTabsProps {
  /** Tab options — strings or {value,label}. */
  options: (string | FilterTabOption)[];
  /** Active value. */
  value: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}

/** Underline-style category filter row for the Artículos listing. */
export function FilterTabs(props: FilterTabsProps): JSX.Element;
