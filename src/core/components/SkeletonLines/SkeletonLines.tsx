import { ReactElement } from 'react';

import { Skeleton } from '../Skeleton';
import { getLineWidths } from './SkeletonLines.utils';

import styles from './SkeletonLines.module.scss';

export interface SkeletonLinesProps {

  /** Number of lines. Fractions set the width of the final line. */
  lines: number;
}

/**
 * Renders skeleton lines sized to the surrounding text's line height, for use
 * inside text elements.
 */
export const SkeletonLines = ({
  lines,
}: SkeletonLinesProps): ReactElement => (
  <>
    {getLineWidths(lines).map((width, i) => (
      <span key={i} className={styles.skeletonLinesLine}>
        <Skeleton
          className={styles.skeletonLinesSkeleton}
          width={`${width}%`}
          corners="tight"
        />
      </span>
    ))}
  </>
);
