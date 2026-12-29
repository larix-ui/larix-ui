import {
  ElementRef,
  forwardRef,
  ReactElement,
} from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import clsx from 'clsx';

import { ElementCorners, ElementSize } from '../../../../types';
import { lx } from '../../../../utils';
import { useTabsContext } from '../../Tabs.hooks';
import { TabTrigger } from '../TabTrigger';
import { useAsFooter } from './TabsList.hooks';

import styles from './TabsList.module.scss';

export interface TabsListProps extends React.ComponentPropsWithoutRef<typeof BaseTabs.List> {
  asFooter?: boolean;
  border?: boolean;
  corners?: boolean | ElementCorners;
  glass?: boolean;
  iconOnly?: boolean;
  maxWidth?: number | string;

  /** @deprecated Use `corners="round"`. */
  rounded?: boolean;
  size?: ElementSize;
}

export const TabsList = forwardRef<ElementRef<typeof BaseTabs.List>, TabsListProps>(({
  asFooter = false,
  border = false,
  className,
  corners = 'normal',
  glass = false,
  iconOnly = false,
  maxWidth,
  rounded = false,
  size = 'normal',
  ...props
}, ref): ReactElement => {
  const { tabs } = useTabsContext();
  const wrapFooter = useAsFooter(asFooter, maxWidth);
  const resolvedCorners = rounded ? 'round' : corners;
  return wrapFooter(
    <div
      className={clsx(lx({
        variant: glass && !asFooter ? 'glass' : undefined,
        border: border && !asFooter,
        corners: asFooter ? undefined : resolvedCorners,
        size: asFooter ? 'large' : size,
      }), styles.tabsListWrapper, className)}
      data-as-footer={asFooter || undefined}
      data-border={border}
      data-corners={resolvedCorners === true ? 'normal' : resolvedCorners || undefined}
      data-glass={glass}
      data-size={size}
    >
      <BaseTabs.List
        ref={ref}
        className={styles.tabsList}
        data-icon-only={iconOnly || undefined}
        data-as-footer={asFooter || undefined}
        style={!asFooter && maxWidth ? { maxWidth } : undefined}
        {...props}
      >
        {tabs.map(({ content: _, ...tab }) => (
          <TabTrigger
            key={tab.value}
            className={clsx(lx({ variant: 'ghost', corners: 'tight' }), styles.tabsListItem)}
            iconOnly={iconOnly}
            {...tab}
          />
        ))}
        <BaseTabs.Indicator className={clsx(lx({
          variant: asFooter ? undefined : 'surface',
          corners: 'tight',
          elevation: asFooter ? undefined : 1,
        }), styles.tabsListIndicator, styles.tabsListItem)} />
      </BaseTabs.List>
    </div>,
  );
});

TabsList.displayName = 'TabsList';
