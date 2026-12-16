import {
  ComponentPropsWithoutRef,
  CSSProperties,
  forwardRef,
  Ref,
} from 'react';
import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area';
import clsx from 'clsx';

import { lx } from '../../utils';
import { getCssValue } from '../../utils/getCssValue';

import styles from './ScrollArea.module.scss';

export type ScrollAreaProps = ComponentPropsWithoutRef<'div'> & {
  disabled?: boolean;
  focusable?: boolean;
  hideScrollbars?: boolean;

  // TODO: Rename to 'inset' before a major version
  offset?: Partial<Record<'top' | 'bottom' | 'left' | 'right', string | number | undefined>>;
  orientation?: 'horizontal' | 'vertical';
  overflowStyle?: 'none' | 'shadow' | 'fade';

  /** A ref to the element which scrolls, to read or set its scroll position. */
  viewportRef?: Ref<HTMLDivElement>;
};

export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(({
  className,
  children,
  disabled = false,
  focusable = true,
  hideScrollbars = false,
  onScroll,
  offset,
  orientation,
  overflowStyle = 'shadow',
  style,
  viewportRef,
  ...props
}, ref) => (
  <BaseScrollArea.Root
    className={clsx(styles.scrollArea, className)}
    ref={ref}
    style={{
      ...style,
      '--scroll-area-offset-top': getCssValue(offset?.top),
      '--scroll-area-offset-bottom': getCssValue(offset?.bottom),
      '--scroll-area-offset-left': getCssValue(offset?.left),
      '--scroll-area-offset-right': getCssValue(offset?.right),
    } as CSSProperties}
    data-disabled={disabled || undefined}
    data-orientation={orientation}
    data-overflow-style={overflowStyle}
    {...props}
  >
    <BaseScrollArea.Viewport
      className={styles.scrollAreaViewport}
      onScroll={onScroll}
      ref={viewportRef}
      style={disabled ? (
        { overflow: 'hidden' }
      ) : (
        {
          overflowX: orientation === 'vertical' ? 'hidden' : 'scroll',
          overflowY: orientation === 'horizontal' ? 'hidden' : 'scroll',
        }
      )}
      {...((disabled || !focusable) && { tabIndex: -1 })}
    >
      <BaseScrollArea.Content>
        {children}
      </BaseScrollArea.Content>
    </BaseScrollArea.Viewport>
    {!disabled && !hideScrollbars && (
      <>
        {orientation !== 'horizontal' && (
          <BaseScrollArea.Scrollbar
            className={styles.scrollAreaScrollbar}
            orientation="vertical"
          >
            <BaseScrollArea.Thumb
              className={lx({
                variant: 'shaded',
                intent: 'secondary',
              }, styles.scrollAreaThumb)}
              data-interactive
            />
          </BaseScrollArea.Scrollbar>
        )}
        {orientation !== 'vertical' && (
          <BaseScrollArea.Scrollbar
            className={styles.scrollAreaScrollbar}
            orientation="horizontal"
          >
            <BaseScrollArea.Thumb
              className={lx({
                variant: 'shaded',
                intent: 'secondary',
              }, styles.scrollAreaThumb)}
              data-interactive
            />
          </BaseScrollArea.Scrollbar>
        )}
        {!orientation && (
          <BaseScrollArea.Corner />
        )}
      </>
    )}
  </BaseScrollArea.Root>
));

ScrollArea.displayName = 'ScrollArea';
