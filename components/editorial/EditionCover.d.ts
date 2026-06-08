import * as React from 'react';

/**
 * Props for the EditionCover.
 * @startingPoint section="Editorial" subtitle="Magazine edition cover card" viewport="320x520"
 */
export interface EditionCoverProps {
  /** Edition number (zero-padded automatically). */
  number: number | string;
  title: string;
  date?: string;
  /** Cover image URL. Omits to a generated indigo placeholder cover. */
  cover?: string;
  href?: string;
  width?: string | number;
  style?: React.CSSProperties;
}

/**
 * Magazine-cover card for the Ediciones grid and Archivo histórico (hemeroteca).
 */
export function EditionCover(props: EditionCoverProps): JSX.Element;
