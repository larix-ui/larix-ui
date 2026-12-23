import { ReactNode } from 'react';

import { LoadingContextProvider } from './LoadingProvider.context';
import { useLoading } from './LoadingProvider.hooks';

export interface LoadingProviderProps {

  /** Puts the sub-tree into a loading state. When false, the parent provider's state is inherited. */
  loading?: boolean;
  children: ReactNode;
}

export const LoadingProvider = ({
  loading = false,
  children,
}: LoadingProviderProps) => {
  const parentLoading = useLoading();
  return (
    <LoadingContextProvider value={loading || parentLoading}>
      {children}
    </LoadingContextProvider>
  );
};
