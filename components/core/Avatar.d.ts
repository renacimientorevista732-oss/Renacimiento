import * as React from 'react';

export interface AvatarProps {
  /** Portrait image URL. Falls back to initials when omitted. */
  src?: string;
  /** Full name — used for initials + alt text. */
  name?: string;
  /** Pixel diameter. @default 48 */
  size?: number;
  /** Coral ring for featured people. */
  ring?: boolean;
  style?: React.CSSProperties;
}

/** Round portrait for Personas, with an initials fallback on warm paper. */
export function Avatar(props: AvatarProps): JSX.Element;
