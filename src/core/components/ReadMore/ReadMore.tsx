import {
  ComponentPropsWithoutRef,
  CSSProperties,
  ReactElement,
  ReactNode,
} from 'react';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';

import { getCssValue } from '../../utils/getCssValue';
import { Button } from '../Button';
import { useReadMore } from './ReadMore.hooks';

import styles from './ReadMore.module.scss';

export interface ReadMoreProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;

  /** Label of the button which hides the rest of the content. Defaults to "Read Less". */
  collapseLabel?: string;

  /** Label of the button which shows all content. Defaults to "Read More". */
  expandLabel?: string;

  /**
   * How much of the content is visible at first. Any CSS length, and numbers are treated as pixels.
   * The `lh` unit is a number of lines, in the line height which this component inherits.
   */
  height: string | number;
}

export const ReadMore = ({
  children,
  className,
  collapseLabel = 'Read Less',
  expandLabel = 'Read More',
  height,
  ...props
}: ReadMoreProps): ReactElement => {
  const {
    clipRef,
    contentHeight,
    contentRef,
    expanded,
    handleFocus,
    isOverflowing,
    toggle,
  } = useReadMore(height);
  const clipStyle: CSSProperties & Record<`--read-more-${'content-height' | 'height'}`, string | undefined> = {
    '--read-more-content-height': `${contentHeight}px`,
    '--read-more-height': getCssValue(height),
  };
  return (
    <div {...props} className={clsx(styles.readMore, className)}>
      <div
        ref={clipRef}
        className={styles.readMoreClip}
        style={clipStyle}
        data-expanded={expanded || undefined}
        data-overflowing={isOverflowing || undefined}
        onFocus={handleFocus}
      >
        <div ref={contentRef} className={styles.readMoreContent}>
          {children}
        </div>
      </div>
      {isOverflowing && (
        <Button
          className={styles.readMoreButton}
          aria-expanded={expanded}
          collapsePadding
          icon={<ChevronDown />}
          iconPosition="end"
          onClick={toggle}
          size="small"
          text={expanded ? collapseLabel : expandLabel}
          variant="ghost"
        />
      )}
    </div>
  );
};
