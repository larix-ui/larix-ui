import { ReactElement, ReactNode } from 'react';
import { Toast } from '@base-ui/react/toast';

import { ElementIntent } from '../../types';

export type ToastIntent = Extract<ElementIntent, 'danger' | 'warning' | 'success' | 'info'>;

export type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface ToastAction {
  text: string;
  onClick: () => void;
}

export interface ToastRenderProps {
  id: string;
  close: () => void;
}

export interface ToastData {
  action?: ToastAction;
  icon?: ReactElement;
  render?: (props: ToastRenderProps) => ReactNode;
}

export interface ToastOptions {
  action?: ToastAction;
  description?: string;
  icon?: ReactElement;
  timeout?: number;
}

export interface CustomToastOptions {
  priority?: 'low' | 'high';
  timeout?: number;
}

const intentTimeouts: Record<ToastIntent, number> = {
  danger: 5000,
  warning: 3000,
  success: 2000,
  info: 5000,
};

export const toastManager = Toast.createToastManager<ToastData>();

const addToast = (intent: ToastIntent, title: string, {
  action,
  description,
  icon,
  timeout,
}: ToastOptions = {}): string => toastManager.add({
  title,
  description,
  type: intent,
  timeout: timeout ?? intentTimeouts[intent],
  priority: intent === 'danger' ? 'high' : 'low',
  data: { action, icon },
});

const addCustomToast = (render: (props: ToastRenderProps) => ReactNode, {
  priority = 'low',
  timeout = 5000,
}: CustomToastOptions = {}): string => toastManager.add({
  type: 'custom',
  timeout,
  priority,
  data: { render },
});

export const toast = {
  success: (title: string, options?: ToastOptions): string => addToast('success', title, options),
  info: (title: string, options?: ToastOptions): string => addToast('info', title, options),
  warning: (title: string, options?: ToastOptions): string => addToast('warning', title, options),
  error: (title: string, options?: ToastOptions): string => addToast('danger', title, options),
  custom: addCustomToast,
  close: (id?: string): void => toastManager.close(id),
};
