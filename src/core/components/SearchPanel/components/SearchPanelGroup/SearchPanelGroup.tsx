import {
  cloneElement,
  Fragment,
  HTMLAttributes,
  ReactElement,
  useId,
} from 'react';
import { mergeProps } from '@base-ui/react/merge-props';

import type {
  SearchPanelGroupData,
  SearchPanelItem,
  SearchPanelRenderItemArgs,
} from '../../SearchPanel';
import { getSearchPanelRows } from '../../SearchPanel.utils';
import { SearchPanelResult } from '../SearchPanelResult';

import styles from './SearchPanelGroup.module.scss';

export interface SearchPanelGroupProps<T extends SearchPanelItem> {
  columns: number;
  getItemId?: (id: string) => string;
  group?: SearchPanelGroupData<T>;
  highlightedId?: string | null;
  loading?: boolean;
  onHighlight?: (id: string) => void;
  onSelect?: (item: T) => void;
  renderItem?: (args: SearchPanelRenderItemArgs<T>) => ReactElement;
}

export const SearchPanelGroup = <T extends SearchPanelItem>({
  columns,
  getItemId,
  group,
  highlightedId,
  loading = false,
  onHighlight,
  onSelect,
  renderItem,
}: SearchPanelGroupProps<T>): ReactElement => {
  const labelId = useId();

  if (loading || !group) {
    return (
      <div className={styles.searchPanelGroup}>
        <div className={styles.searchPanelGroupLabelSkeleton} />
        <div className={styles.searchPanelGroupRow}>
          {Array.from({ length: 3 * columns }, (_, i) => (
            <Fragment key={i}>
              {renderItem ? renderItem({ loading: true }) : (
                <SearchPanelResult loading />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-labelledby={group.label ? labelId : undefined}
      className={styles.searchPanelGroup}
      role="rowgroup"
    >
      {group.label && (
        <div id={labelId} className={styles.searchPanelGroupLabel}>
          {group.label}
        </div>
      )}
      {getSearchPanelRows(group.items, columns).map((row, i) => (
        <div key={i} className={styles.searchPanelGroupRow} role="row">
          {row.map((item) => {
            const highlighted = item.id === highlightedId;
            const element = (renderItem ? renderItem({ highlighted, item, loading: false }) : (
              <SearchPanelResult
                description={item.description}
                highlighted={highlighted}
                title={item.title}
              />
            )) as ReactElement<HTMLAttributes<HTMLElement>>;
            return cloneElement(element, {
              key: item.id,
              ...mergeProps<'div'>(element.props, {
                'aria-selected': highlighted,
                id: getItemId?.(item.id),
                onClick: () => onSelect?.(item),
                onMouseMove: () => !highlighted && onHighlight?.(item.id),
                role: 'gridcell',
              }),
            });
          })}
        </div>
      ))}
    </div>
  );
};

SearchPanelGroup.displayName = 'SearchPanelGroup';
