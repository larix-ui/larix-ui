import { createContext } from 'react';

export const loadingContext = createContext<boolean>(false);

export const {
  Provider: LoadingContextProvider,
} = loadingContext;
