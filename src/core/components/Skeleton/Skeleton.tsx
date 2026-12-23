import {
  CSSProperties,
  ReactElement,
  useState,
} from 'react';

import { ElementCorners } from '../../types';
import { getCssValue, lx } from '../../utils';
import { SKELETON_PULSE_DURATION_MS } from './Skeleton.constants';

import styles from './Skeleton.module.scss';

export interface SkeletonProps {
  className?: string;

  /** Corner radius. `round` gives fully rounded ends, for circles and pills. */
  corners?: ElementCorners;

  /** Any CSS length. Numbers are treated as pixels. */
  height?: string | number;
  style?: CSSProperties;

  /** Any CSS length. Numbers are treated as pixels. */
  width?: string | number;
}

/* The pulse phase comes from a shared clock rather than mount time, so every skeleton is in sync
 * regardless of when it mounted or which provider started the load. It is read during the first
 * render so no frame is ever painted out of phase.
 */
const getPulseDelay = (): string => `-${performance.now() % SKELETON_PULSE_DURATION_MS}ms`;

export const Skeleton = ({
  className,
  corners = 'normal',
  height,
  style,
  width,
}: SkeletonProps): ReactElement => {
  const [animationDelay] = useState(getPulseDelay);
  return (
    <span
      aria-hidden
      className={lx({ corners }, styles.skeleton, className)}
      style={{
        width: getCssValue(width),
        height: getCssValue(height),
        animationDuration: `${SKELETON_PULSE_DURATION_MS}ms`,
        animationDelay,
        ...style,
      }}
    />
  );
};
