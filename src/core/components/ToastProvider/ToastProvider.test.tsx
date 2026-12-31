import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { ToastProvider } from './ToastProvider';
import { toast } from './ToastProvider.store';

describe('ToastProvider', () => {
  afterEach(() => {
    act(() => toast.close());
    cleanup();
  });

  it('should render a toast with its title and description.', () => {
    render(<ToastProvider>{null}</ToastProvider>);
    act(() => {
      toast.error('Error', { description: 'Please check the form for errors.' });
    });
    const root = document.querySelector('[data-type="danger"]');
    expect(root?.textContent).toContain('Error');
    expect(root?.textContent).toContain('Please check the form for errors.');
  });
  it('should set the intent as the toast type.', () => {
    render(<ToastProvider>{null}</ToastProvider>);
    act(() => {
      toast.success('Saved changes!');
    });
    expect(screen.getByText('Saved changes!').closest('[data-type]')?.getAttribute('data-type')).toBe('success');
  });
  it('should show no more toasts than the limit.', () => {
    render(<ToastProvider limit={2}>{null}</ToastProvider>);
    act(() => {
      toast.info('First');
      toast.info('Second');
      toast.info('Third');
    });
    expect(screen.getByText('First').closest('[data-limited]')).not.toBeNull();
    expect(screen.getByText('Third').closest('[data-limited]')).toBeNull();
  });
  it('should call the action and close the toast when the action is clicked.', () => {
    const onClick = vi.fn();
    render(<ToastProvider>{null}</ToastProvider>);
    act(() => {
      toast.success('Deleted', { action: { text: 'Undo', onClick } });
    });
    const root = document.querySelector('[data-type="success"]');
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    });
    expect(onClick).toHaveBeenCalledOnce();
    expect(root?.isConnected).toBe(false);
  });
  it('should render custom content with its own close.', () => {
    render(<ToastProvider>{null}</ToastProvider>);
    act(() => {
      toast.custom(({ close }) => (
        <button type="button" onClick={close}>Custom content</button>
      ));
    });
    const root = document.querySelector('[data-type="custom"]');
    expect(root?.textContent).toContain('Custom content');
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Custom content' }));
    });
    expect(root?.isConnected).toBe(false);
  });
  it('should pass the offset on to the viewport.', () => {
    const offset = { top: 'var(--lx-app-bar-height)', bottom: 16, left: '2rem', right: 8 };
    render(<ToastProvider position="top-right" offset={offset}>{null}</ToastProvider>);
    const viewport = document.querySelector<HTMLElement>('[data-position="top-right"]');
    expect(viewport?.style.getPropertyValue('--toast-viewport-offset-top')).toBe('var(--lx-app-bar-height)');
    expect(viewport?.style.getPropertyValue('--toast-viewport-offset-bottom')).toBe('16px');
    expect(viewport?.style.getPropertyValue('--toast-viewport-offset-left')).toBe('2rem');
    expect(viewport?.style.getPropertyValue('--toast-viewport-offset-right')).toBe('8px');
  });
  it('should not show a close button by default.', () => {
    render(<ToastProvider>{null}</ToastProvider>);
    act(() => {
      toast.info('Hello');
    });
    expect(document.querySelector('button[aria-label="Close"]')).toBeNull();
  });
  it('should show a close button when dismissible.', () => {
    render(<ToastProvider dismissible>{null}</ToastProvider>);
    act(() => {
      toast.info('Hello');
    });
    expect(document.querySelector('button[aria-label="Close"]')).not.toBeNull();
  });
  it('should close only the toast with the given ID.', () => {
    render(<ToastProvider>{null}</ToastProvider>);
    let firstId = '';
    act(() => {
      firstId = toast.info('First');
      toast.success('Second');
    });
    const first = document.querySelector('[data-type="info"]');
    const second = document.querySelector('[data-type="success"]');
    act(() => toast.close(firstId));
    expect(first?.isConnected).toBe(false);
    expect(second?.isConnected).toBe(true);
  });
  it('should render a custom icon in place of the intent icon.', () => {
    render(<ToastProvider>{null}</ToastProvider>);
    act(() => {
      toast.info('Hello', { icon: <svg data-testid="custom-icon" /> });
    });
    const root = document.querySelector('[data-type="info"]');
    expect(root?.querySelector('[data-testid="custom-icon"]')).not.toBeNull();
    expect(root?.querySelectorAll('svg')).toHaveLength(1);
  });
  it('should keep a toast with a timeout of 0 open.', () => {
    vi.useFakeTimers();
    try {
      render(<ToastProvider>{null}</ToastProvider>);
      act(() => {
        toast.info('Stays', { timeout: 0 });
        toast.success('Goes', { timeout: 1000 });
      });
      const stays = document.querySelector('[data-type="info"]');
      const goes = document.querySelector('[data-type="success"]');
      act(() => {
        vi.advanceTimersByTime(10000);
      });
      expect(goes?.isConnected).toBe(false);
      expect(stays?.isConnected).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
