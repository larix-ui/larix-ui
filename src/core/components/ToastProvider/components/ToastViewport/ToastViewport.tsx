import { CSSProperties, ReactElement } from 'react';
import { Toast } from '@base-ui/react/toast';

import { getCssValue } from '../../../../utils/getCssValue';
import { ToastData, ToastPosition } from '../../ToastProvider.store';
import { ToastItem } from '../ToastItem';

import styles from './ToastViewport.module.scss';

export interface ToastViewportProps {
  position: ToastPosition;
  glass?: boolean;
  dismissible?: boolean;
  offset?: Partial<Record<'top' | 'bottom' | 'left' | 'right', string | number>>;
}

export const ToastViewport = ({
  position,
  glass,
  dismissible,
  offset,
}: ToastViewportProps): ReactElement => {
  const { toasts } = Toast.useToastManager<ToastData>();
  return (
    <Toast.Portal>
      <Toast.Viewport
        className={styles.toastViewport}
        data-position={position}
        style={{
          '--toast-viewport-offset-top': getCssValue(offset?.top),
          '--toast-viewport-offset-bottom': getCssValue(offset?.bottom),
          '--toast-viewport-offset-left': getCssValue(offset?.left),
          '--toast-viewport-offset-right': getCssValue(offset?.right),
        } as CSSProperties}
      >
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            position={position}
            glass={glass}
            dismissible={dismissible}
          />
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
};
