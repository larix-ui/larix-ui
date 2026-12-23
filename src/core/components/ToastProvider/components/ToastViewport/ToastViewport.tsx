import { ReactElement } from 'react';
import { Toast } from '@base-ui/react/toast';

import { ToastData, ToastPosition } from '../../ToastProvider.store';
import { ToastItem } from '../ToastItem';

import styles from './ToastViewport.module.scss';

export interface ToastViewportProps {
  position: ToastPosition;
  glass?: boolean;
  dismissible?: boolean;
}

export const ToastViewport = ({
  position,
  glass,
  dismissible,
}: ToastViewportProps): ReactElement => {
  const { toasts } = Toast.useToastManager<ToastData>();
  return (
    <Toast.Portal>
      <Toast.Viewport className={styles.toastViewport} data-position={position}>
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
