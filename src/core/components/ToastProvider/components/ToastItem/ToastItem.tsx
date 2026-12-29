import { ReactElement } from 'react';
import { Toast } from '@base-ui/react/toast';
import clsx from 'clsx';
import {
  CircleCheck,
  Info,
  OctagonAlert,
  TriangleAlert,
  X,
} from 'lucide-react';

import { lx } from '../../../../utils/lx';
import { Button } from '../../../Button';
import {
  ToastData,
  ToastIntent,
  toastManager,
  ToastPosition,
} from '../../ToastProvider.store';

import styles from './ToastItem.module.scss';

type SwipeDirection = 'up' | 'down' | 'left' | 'right';

const intentIcons: Record<ToastIntent, ReactElement> = {
  danger: <OctagonAlert />,
  warning: <TriangleAlert />,
  success: <CircleCheck />,
  info: <Info />,
};

const isToastIntent = (value?: string): value is ToastIntent => (
  value !== undefined && value in intentIcons
);

const swipeDirections: Record<ToastPosition, SwipeDirection[]> = {
  'top-left': ['up', 'left'],
  'top-center': ['up'],
  'top-right': ['up', 'right'],
  'bottom-left': ['down', 'left'],
  'bottom-center': ['down'],
  'bottom-right': ['down', 'right'],
};

export interface ToastItemProps {
  position: ToastPosition;
  toast: Toast.Root.ToastObject<ToastData>;
  glass?: boolean;
  dismissible?: boolean;
}

export const ToastItem = ({
  position,
  toast,
  glass = false,
  dismissible = false,
}: ToastItemProps): ReactElement => {
  const { action, icon, render } = toast.data ?? {};
  const close = (): void => toastManager.close(toast.id);
  return (
    <Toast.Root
      className={clsx(lx({
        corners: 'wide',
        variant: glass ? 'glass' : 'surface',
        border: true,
      }), styles.toast)}
      toast={toast}
      swipeDirection={swipeDirections[position]}
    >
      <Toast.Content className={styles.toastContent}>
        {render ? (
          <div className={styles.toastCustom}>
            {render({ id: toast.id, close })}
          </div>
        ) : (
          <>
            <span className={styles.toastIcon}>
              {icon ?? intentIcons[isToastIntent(toast.type) ? toast.type : 'info']}
            </span>
            <div className={styles.toastText}>
              <Toast.Title className={styles.toastTitle} />
              <Toast.Description className={styles.toastDescription} />
            </div>
            {action && (
              <Button
                className={styles.toastAction}
                text={action.text}
                size="small"
                variant="shaded"
                intent="secondary"
                onClick={() => {
                  action.onClick();
                  close();
                }}
              />
            )}
          </>
        )}
        {dismissible && (
          <Toast.Close render={(props) => (
            <Button {...props} className={styles.toastClose} icon={<X />} size="small" variant="ghost" intent="secondary" aria-label="Close" />
          )} />
        )}
      </Toast.Content>
    </Toast.Root>
  );
};
