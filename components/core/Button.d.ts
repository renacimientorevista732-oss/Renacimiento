import * as React from 'react';

/**
 * Props for the editorial Button.
 * @startingPoint section="Core" subtitle="Coral / outline / ghost / link actions" viewport="700x200"
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual style. @default 'primary' */
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Optional leading node (e.g. a Lucide <img>). */
  icon?: React.ReactNode;
  /** Optional trailing node. */
  iconRight?: React.ReactNode;
  disabled?: boolean;
  /** Render as an anchor instead of a button. */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

/**
 * Editorial button for Renacimiento. Primary = coral; secondary = ink outline;
 * ghost = quiet; link = inline coral underline. No lift on hover, only darken.
 */
export function Button(props: ButtonProps): JSX.Element;
