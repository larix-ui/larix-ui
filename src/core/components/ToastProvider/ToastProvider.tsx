import { ReactElement, ReactNode } from 'react';
import { Toast } from '@base-ui/react/toast';

import { ToastViewport } from './components/ToastViewport';
import { toastManager, ToastPosition } from './ToastProvider.store';

export interface ToastProviderProps {
  children: ReactNode;
  dismissible?: boolean;
  glass?: boolean;
  limit?: number;

  /** Extra space between the toasts and the edges of the screen, such as for an app bar. */
  offset?: Partial<Record<'top' | 'bottom' | 'left' | 'right', string | number>>;
  position?: ToastPosition;
}

export const ToastProvider = ({
  children,
  dismissible = false,
  glass = false,
  limit = 3,
  offset,
  position = 'bottom-right',
}: ToastProviderProps): ReactElement => (
  <Toast.Provider toastManager={toastManager} limit={limit}>
    {children}
    <ToastViewport position={position} glass={glass} dismissible={dismissible} offset={offset} />
  </Toast.Provider>
);
