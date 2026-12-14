import {
  ComponentPropsWithoutRef,
  forwardRef,
  ReactNode,
} from 'react';
import clsx from 'clsx';

import { sx } from '../../../../utils/getStyleClassNames';

import styles from './SearchPanelResult.module.scss';

export interface SearchPanelResultProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  description?: ReactNode;
  highlighted?: boolean;
  loading?: boolean;
  title?: ReactNode;
}

export const SearchPanelResult = forwardRef<HTMLDivElement, SearchPanelResultProps>(({
  className,
  description,
  highlighted = false,
  loading = false,
  title,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={loading ? (
      clsx(styles.searchPanelResult, className)
    ) : (
      sx({ variant: 'ghost', intent: 'secondary', corners: 'normal' }, styles.searchPanelResult, className)
    )}
    data-highlighted={highlighted || undefined}
    data-interactive={!loading || undefined}
    data-loading={loading || undefined}
    {...props}
  >
    {loading ? (
      <>
        <div className={styles.searchPanelResultTitleSkeleton} />
        <div className={styles.searchPanelResultDescriptionSkeleton} />
      </>
    ) : (
      <>
        <span className={styles.searchPanelResultTitle}>
          {title}
        </span>
        {description && (
          <span className={styles.searchPanelResultDescription}>
            {description}
          </span>
        )}
      </>
    )}
  </div>
));

SearchPanelResult.displayName = 'SearchPanelResult';
