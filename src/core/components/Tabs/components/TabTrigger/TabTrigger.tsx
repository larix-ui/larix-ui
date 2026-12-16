import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  ReactElement,
} from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import clsx from 'clsx';

import { lx } from '../../../../utils';

import sizes from '../../../../style/sizes.module.scss';
import styles from './TabTrigger.module.scss';

export interface TabTriggerProps extends Omit<ComponentPropsWithoutRef<typeof BaseTabs.Tab>, 'content'> {
  icon?: ReactElement;
  iconOnly?: boolean;
  title?: string;
}

export const TabTrigger = forwardRef<ElementRef<typeof BaseTabs.Tab>, TabTriggerProps>(({
  className,
  icon,
  iconOnly = false,
  title,
  ...props
}, ref): ReactElement => (
  <BaseTabs.Tab
    ref={ref}
    className={clsx(lx({ variant: 'ghost', corners: 'tight' }), styles.tab, className)}
    {...props}
  >
    {icon && (
      <span className={sizes.icon}>{icon}</span>
    )}
    {title && !iconOnly && (
      <span className={styles.tabText}>{title}</span>
    )}
  </BaseTabs.Tab>
));

TabTrigger.displayName = 'TabTrigger';
