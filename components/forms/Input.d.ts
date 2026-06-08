import * as React from 'react';

export interface InputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  /** @default 'box' */
  variant?: 'box' | 'underline';
  /** Uppercase field label above the input. */
  label?: string;
  /** Leading node (e.g. a Lucide search icon). */
  icon?: React.ReactNode;
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
}

/** Quiet editorial text field — bordered box or underline, indigo focus ring. */
export function Input(props: InputProps): JSX.Element;
