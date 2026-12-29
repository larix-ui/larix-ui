import {
  CSSProperties,
  ReactElement,
  ReactNode,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Drawer as BaseDrawer, DrawerRootProps } from '@base-ui/react/drawer';
import clsx from 'clsx';
import { X } from 'lucide-react';

import { ModalProps, Side } from '../../types';
import { getCssValue, lx } from '../../utils';
import { Button } from '../Button';
import { ScrollArea } from '../ScrollArea';
import { DrawerContext, DrawerContextProvider } from './Drawer.context';
import { DrawerPadding, getPaddingStyle } from './Drawer.utils';

import styles from './Drawer.module.scss';

const SIDE_TO_SWIPE_DIRECTION: Record<Side, DrawerRootProps['swipeDirection']> = {
  top: 'up',
  bottom: 'down',
  left: 'left',
  right: 'right',
};

// TODO: Next breaking change, include these on drawers:
type SingleSideModalProps = Omit<ModalProps, 'fullHeight' | 'fullWidth' | 'maxHeight' | 'maxWidth'>;

export interface DrawerProps extends SingleSideModalProps {
  children: ReactNode;
  className?: string;
  fullSize?: boolean;
  maxSize?: CSSProperties['maxWidth'];
  onClose?: (dirty: boolean) => void;
  onOpenChangeComplete?: (open: boolean) => void;
  open?: boolean;
  padding?: DrawerPadding;
  side?: Side;
  title?: string;
  trigger?: ReactElement;
}

export const Drawer = ({
  children,
  className,
  disablePadding = false,
  disableScroll = false,
  fullSize = false,
  glass = false,
  maxSize,
  onClose,
  onOpenChangeComplete,
  open,
  padding,
  side = 'bottom',
  title,
  trigger,
}: DrawerProps): ReactElement => {
  const actionsRef = useRef<BaseDrawer.Root.Actions>(null);
  const [dirty, setDirty] = useState(false);

  const handleOpenChange = (nextOpen: boolean): void => {
    if (!nextOpen) {
      onClose?.(dirty);
    } else {
      setDirty(false);
    }
  };

  const context = useMemo<DrawerContext>(() => ({
    close: () => actionsRef.current?.close(),
    dirty,
    setDirty,
  }), [dirty, setDirty]);

  const orientationProps = ['left', 'right'].includes(side) ? {
    ['data-full-width']: fullSize || undefined,
    style: {
      '--drawer-user-max-width': getCssValue(maxSize),
      ...getPaddingStyle(padding),
    } as CSSProperties,
  } : {
    ['data-full-height']: fullSize || undefined,
    style: {
      '--drawer-user-max-height': getCssValue(maxSize),
      ...getPaddingStyle(padding),
    } as CSSProperties,
  };

  return (
    <BaseDrawer.Root
      actionsRef={actionsRef}
      open={open}
      onOpenChange={handleOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
      swipeDirection={SIDE_TO_SWIPE_DIRECTION[side]}
    >
      {trigger && <BaseDrawer.Trigger render={trigger} />}
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className={styles.drawerBackdrop} />
        <BaseDrawer.Viewport className={styles.drawerViewport}>
          <BaseDrawer.Popup
            className={clsx(lx({ variant: glass ? 'glass' : 'surface', border: true }), styles.drawerPopup, className)}
            {...orientationProps}
          >
            <BaseDrawer.Content className={styles.drawerInner}>
              {title && (
                <div className={styles.drawerHeader}>
                  <BaseDrawer.Title>{title}</BaseDrawer.Title>
                  <BaseDrawer.Close render={(props) => (
                    <Button {...props} className={styles.drawerHeaderClose} icon={<X />} variant="ghost" />
                  )} />
                </div>
              )}
              <DrawerContextProvider value={context}>
                {disableScroll ? (
                  <div className={styles.drawerContent} data-padding={!disablePadding}>
                    {children}
                  </div>
                ) : (
                  <ScrollArea className={styles.drawerScrollArea}>
                    <div className={styles.drawerContent} data-padding={!disablePadding}>
                      {children}
                    </div>
                  </ScrollArea>
                )}
              </DrawerContextProvider>
            </BaseDrawer.Content>
            <div className={styles.drawerHandle}>
              <div className={clsx(lx({ variant: 'shaded' }), styles.drawerHandleIndicator)} />
            </div>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
};

Drawer.displayName = 'Drawer';
