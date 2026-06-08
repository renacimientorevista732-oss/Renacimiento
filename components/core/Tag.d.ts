import * as React from 'react';

export interface TagProps {
  children?: React.ReactNode;
  /** Section color coding. @default 'neutral' */
  category?: 'personas' | 'iniciativas' | 'opinion' | 'ediciones' | 'neutral';
  /** Render as a rounded filter chip instead of an inline dotted label. */
  pill?: boolean;
  /** Filled state for pill filters. */
  active?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

/**
 * Category label / filter chip. Inline mode shows a colored dot + uppercase
 * label; `pill` mode is a tappable filter that fills with the category color
 * when active.
 */
export function Tag(props: TagProps): JSX.Element;
