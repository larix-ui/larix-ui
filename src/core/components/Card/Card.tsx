import {
  ComponentPropsWithoutRef,
  ReactElement,
  ReactNode,
} from 'react';
import clsx from 'clsx';

import { ElementCorners, ElementElevation } from '../../types';
import { lx } from '../../utils/lx';
import { LoadingContextProvider } from '../LoadingProvider/LoadingProvider.context';
import { Text } from '../Text';

import styles from './Card.module.scss';

export interface CardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  border?: boolean;
  classNameContent?: string;
  classNameFooter?: string;
  classNameHeader?: string;
  corners?: ElementCorners;
  disablePadding?: boolean;
  elevation?: ElementElevation;
  footerActions?: ReactNode;
  headerActions?: ReactNode;

  /** Strings are always shown, even while loading. Use a `Text` element for a title which loads. */
  title?: ReactNode;
}

export const Card = ({
  border = true,
  children,
  className,
  classNameContent,
  classNameFooter,
  classNameHeader,
  corners = 'normal',
  disablePadding = false,
  elevation = 1,
  footerActions,
  headerActions,
  title,
  ...props
}: CardProps): ReactElement => (
  <div
    {...props}
    className={lx({
      variant: 'surface',
      elevation,
      border,
      corners,
    }, styles.card, className)}
  >
    {(title || headerActions) && (
      <div className={lx({ border: border ? 'bottom' : undefined }, styles.cardHeader, classNameHeader)}>
        {typeof title === 'string' ? (
          <LoadingContextProvider value={false}>
            <Text as="h2">{title}</Text>
          </LoadingContextProvider>
        ) : title}
        <div className={styles.cardHeaderActions}>
          {headerActions}
        </div>
      </div>
    )}
    <div className={clsx(styles.cardContent, classNameContent)} data-padding={!disablePadding}>
      {children}
    </div>
    {footerActions && (
      <div className={lx({ border: border ? 'top' : undefined }, styles.cardFooter, classNameFooter)}>
        {footerActions}
      </div>
    )}
  </div>
);
