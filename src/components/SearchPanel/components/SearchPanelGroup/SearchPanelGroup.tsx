import { Fragment, ReactElement } from 'react';
import { Autocomplete } from '@base-ui/react/autocomplete';

import type { SearchPanelGroupData, SearchPanelRenderItemArgs } from '../../SearchPanel';

import styles from './SearchPanelGroup.module.scss';

export interface SearchPanelGroupProps<T> {
  columns: number;
  group?: SearchPanelGroupData<T>;
  itemToKey: (item: T) => string;
  loading?: boolean;
  onSelect: (item: T) => void;
  renderItem: (args: SearchPanelRenderItemArgs<T>) => ReactElement;
}

export const SearchPanelGroup = <T,>({
  columns,
  group,
  itemToKey,
  loading = false,
  onSelect,
  renderItem,
}: SearchPanelGroupProps<T>): ReactElement => {
  if (loading || !group) {
    return (
      <div className={styles.searchPanelGroup}>
        <div className={styles.searchPanelGroupLabelSkeleton} />
        <div className={styles.searchPanelGroupRow}>
          {Array.from({ length: 3 * columns }, (_, i) => (
            <Fragment key={i}>
              {renderItem({ loading: true })}
            </Fragment>
          ))}
        </div>
      </div>
    );
  }

  const renderResult = (item: T): ReactElement => (
    <Autocomplete.Item
      key={itemToKey(item)}
      onClick={() => onSelect(item)}
      render={renderItem({ item, loading: false })}
      value={item}
    />
  );

  return (
    <Autocomplete.Group className={styles.searchPanelGroup} items={group.items}>
      {group.label && (
        <Autocomplete.GroupLabel className={styles.searchPanelGroupLabel}>
          {group.label}
        </Autocomplete.GroupLabel>
      )}
      {columns > 1 ? (
        Array.from({ length: Math.ceil(group.items.length / columns) }, (_, row) => (
          <Autocomplete.Row key={row} className={styles.searchPanelGroupRow}>
            {group.items.slice(row * columns, (row + 1) * columns).map(renderResult)}
          </Autocomplete.Row>
        ))
      ) : (
        <Autocomplete.Collection>
          {renderResult}
        </Autocomplete.Collection>
      )}
    </Autocomplete.Group>
  );
};

SearchPanelGroup.displayName = 'SearchPanelGroup';
