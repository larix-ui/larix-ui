import {
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from 'react';
import clsx from 'clsx';

import { useLoading } from '../LoadingProvider';
import { SkeletonLines } from '../SkeletonLines';

import styles from './Text.module.scss';

export type TextAs = 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'ui-small' | 'ui' | 'ui-large';

const ELEMENTS: Record<TextAs, 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'span'> = {
  p: 'p',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  'ui-small': 'span',
  ui: 'span',
  'ui-large': 'span',
};

export interface TextProps extends HTMLAttributes<HTMLElement> {

  /** Sets the style and the element. `ui` values render a `span`. */
  as?: TextAs;
  children?: ReactNode;

  /** Number of skeleton lines to show while loading. Fractions set the width of the final line. */
  lines?: number;

  /** Read by assistive technology in place of the skeleton lines while loading. */
  loadingLabel?: string;
}

export const Text = ({
  as = 'p',
  children,
  className,
  lines = 1,
  loadingLabel,
  ...props
}: TextProps): ReactElement => {
  const loading = useLoading();
  const Component = ELEMENTS[as];
  if (loading) {
    return (
      <Component {...props} className={clsx(styles.text, className)} data-as={as} aria-busy>
        {loadingLabel && (
          <span className={styles.textLoadingLabel}>{loadingLabel}</span>
        )}
        <SkeletonLines lines={lines} />
      </Component>
    );
  }
  return (
    <Component {...props} className={clsx(styles.text, className)} data-as={as}>
      {children}
    </Component>
  );
};
