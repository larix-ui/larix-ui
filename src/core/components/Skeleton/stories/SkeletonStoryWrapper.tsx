import { CSSProperties, ReactElement } from 'react';
import clsx from 'clsx';

import { lx } from '../../../utils/lx';
import { Text } from '../../Text';
import { Skeleton, SkeletonProps } from '../Skeleton';

import styles from './SkeletonStoryWrapper.module.scss';

const ANIMATIONS = ['pulse', 'wave'] as const;

/**
 * Themes choose the animation with `skeleton.animation`. This wrapper overrides the resulting
 * `--lx-skeleton-animation` variable per skeleton to show every animation side by side.
 */
export const SkeletonStoryWrapper = (
  props: SkeletonProps,
): ReactElement => (
  <div className={styles.skeletonStoryWrapper}>
    <Text as="h2" className={styles.skeletonStoryWrapperLabelHeader}>
      Animation
    </Text>
    {ANIMATIONS.map((animation) => (
      <span key={animation} className={clsx(lx({
        variant: 'shaded',
      }), styles.skeletonStoryWrapperLabel)}>
        {animation}
      </span>
    ))}
    {ANIMATIONS.map((animation) => (
      <div
        key={animation}
        className={styles.skeletonStoryWrapperSkeleton}
        style={{ '--lx-skeleton-animation': `lx-skeleton-${animation}` } as CSSProperties}
      >
        <Skeleton {...props} />
      </div>
    ))}
  </div>
);
