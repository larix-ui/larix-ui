import { ReactElement, ReactNode } from 'react';
import clsx from 'clsx';
import { ChevronRight } from 'lucide-react';

import { ElementCorners } from '../../types';
import { handleNavigationClick } from '../../utils/handleNavigationClick';
import { lx } from '../../utils/lx';

import styles from './Breadcrumbs.module.scss';

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

export interface BreadcrumbsProps {
  className?: string;
  corners?: boolean | ElementCorners;
  items: BreadcrumbItem[];
  onNavigate?: (path: string) => void;

  /** @deprecated Use `corners="round"`. */
  rounded?: boolean;
}

export const Breadcrumbs = ({
  className,
  corners = 'normal',
  items,
  onNavigate,
  rounded = false,
}: BreadcrumbsProps): ReactElement => (
  <nav className={clsx(styles.breadcrumbs, className)} aria-label="Breadcrumb">
    <ol className={styles.breadcrumbsList}>
      {items.map(({ label, href }, i) => {
        const isCurrent = i === items.length - 1;
        return (
          <li key={i} className={styles.breadcrumbsItem}>
            {i > 0 && (
              <ChevronRight aria-hidden />
            )}
            {href ? (
              <a
                className={lx({
                  variant: 'ghost',
                  size: 'small',
                  corners: rounded ? 'round' : corners,
                  collapsePadding: true,
                }, styles.breadcrumbsLink)}
                href={href}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => handleNavigationClick(e, href, onNavigate)}
              >
                {label}
              </a>
            ) : (
              <span aria-current={isCurrent ? 'page' : undefined}>
                {label}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
