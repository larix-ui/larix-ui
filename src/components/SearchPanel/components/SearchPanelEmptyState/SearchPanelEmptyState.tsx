import { ReactElement } from 'react';

import styles from './SearchPanelEmptyState.module.scss';

export const SearchPanelEmptyState = (): ReactElement => (
  <div className={styles.searchPanelEmptyState}>
    No results found.
  </div>
);

SearchPanelEmptyState.displayName = 'SearchPanelEmptyState';
