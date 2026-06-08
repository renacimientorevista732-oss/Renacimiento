import * as React from 'react';

/**
 * Props for the ArticleCard.
 * @startingPoint section="Editorial" subtitle="Article preview card" viewport="700x420"
 */
export interface ArticleCardProps {
  title: string;
  /** Standfirst / dek under the headline. */
  standfirst?: string;
  /** Section color coding. @default 'neutral' */
  category?: 'personas' | 'iniciativas' | 'opinion' | 'ediciones' | 'neutral';
  /** Override the auto category label. */
  categoryLabel?: string;
  /** Image URL. Omit for a placeholder; pass `false` for a text-only card. */
  image?: string | false;
  author?: string;
  date?: string;
  href?: string;
  /** @default 'vertical' */
  layout?: 'vertical' | 'horizontal';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

/**
 * The core editorial unit — image, category kicker, headline, standfirst,
 * byline. Image scales and headline turns coral on hover.
 */
export function ArticleCard(props: ArticleCardProps): JSX.Element;
