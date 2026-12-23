import { ReactNode } from 'react';
import { cleanup, renderHook } from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';

import { LoadingProvider } from './LoadingProvider';
import { useLoading } from './LoadingProvider.hooks';

const renderNested = (parentLoading: boolean, childLoading: boolean) => renderHook(() => useLoading(), {
  wrapper: ({ children }: { children: ReactNode }) => (
    <LoadingProvider loading={parentLoading}>
      <LoadingProvider loading={childLoading}>
        {children}
      </LoadingProvider>
    </LoadingProvider>
  ),
});

describe('LoadingProvider', () => {
  afterEach(() => {
    cleanup();
  });

  it('should not be loading without a provider.', () => {
    const { result } = renderHook(() => useLoading());
    expect(result.current).toBe(false);
  });
  it('should be loading inside a loading provider.', () => {
    const { result } = renderHook(() => useLoading(), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <LoadingProvider loading>{children}</LoadingProvider>
      ),
    });
    expect(result.current).toBe(true);
  });
  it('should inherit loading from the parent when not loading itself.', () => {
    expect(renderNested(true, false).result.current).toBe(true);
  });
  it('should be loading when nested inside a provider that is not loading.', () => {
    expect(renderNested(false, true).result.current).toBe(true);
  });
  it('should not be loading when neither provider is loading.', () => {
    expect(renderNested(false, false).result.current).toBe(false);
  });
});
