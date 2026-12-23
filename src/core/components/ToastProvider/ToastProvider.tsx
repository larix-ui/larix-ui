import { ReactElement, ReactNode } from 'react';
import { Toast } from '@base-ui/react/toast';

import { ToastViewport } from './components/ToastViewport';
import { toastManager, ToastPosition } from './ToastProvider.store';

export interface ToastProviderProps {
  children: ReactNode;
  dismissible?: boolean;
  glass?: boolean;
  limit?: number;
  position?: ToastPosition;
}

export const ToastProvider = ({
  children,
  dismissible = false,
  glass = false,
  limit = 3,
  position = 'bottom-right',
}: ToastProviderProps): ReactElement => (
  <Toast.Provider toastManager={toastManager} limit={limit}>
    {children}
    <ToastViewport position={position} glass={glass} dismissible={dismissible} />
  </Toast.Provider>
);
