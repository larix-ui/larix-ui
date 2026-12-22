import {
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from 'react';
import clsx from 'clsx';

import { ElementSize } from '../../types';
import { useLoading } from '../LoadingProvider';
import { Skeleton } from '../Skeleton';
import { getLineWidths } from './Text.utils';

import styles from './Text.module.scss';

export type TextElement = 'span' | 'p' | 'label';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: TextElement;
  children?: ReactNode;

  /** Number of skeleton lines to show while loading. Fractions set the width of the final line. */
  lines?: number;
  size?: ElementSize;
}

export const Text = ({
  as: Component = 'p',
  children,
  className,
  lines = 1,
  size = 'normal',
  ...props
}: TextProps): ReactElement => {
  const loading = useLoading();
  if (loading) {
    return (
      <Component {...props} className={clsx(styles.text, className)} data-size={size} aria-busy>
        {getLineWidths(lines).map((width, i) => (
          <span key={i} className={styles.textLine}>
            <Skeleton className={styles.textSkeleton} width={`${width}%`} corners="tight" />
          </span>
        ))}
      </Component>
    );
  }
  return (
    <Component {...props} className={clsx(styles.text, className)} data-size={size}>
      {children}
    </Component>
  );
};
