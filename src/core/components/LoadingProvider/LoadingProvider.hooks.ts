import { useContext } from 'react';

import { loadingContext } from './LoadingProvider.context';

/**
 * Returns the effective loading state from the nearest `LoadingProvider`.
 */
export const useLoading = (): boolean => useContext(loadingContext);
