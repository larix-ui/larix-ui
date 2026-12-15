import {
  CSSProperties,
  ReactElement,
  ReactNode,
  useRef,
} from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Search } from 'lucide-react';

import { SearchPanelEmptyState } from './components/SearchPanelEmptyState';
import { SearchPanelGroup } from './components/SearchPanelGroup';
import { ModalProps } from '../../types';
import { getCssValue } from '../../utils/getCssValue';
import { sx } from '../../utils/getStyleClassNames';
import { FilterBar, FilterBarProps } from '../FilterBar';
import { InputText } from '../InputText';
import { ScrollArea } from '../ScrollArea';
import { Spinner } from '../Spinner';
import { useSearchPanel } from './SearchPanel.hooks';

import styles from './SearchPanel.module.scss';

export interface SearchPanelGroupData<T> {
  items: T[];
  label?: string;
}

export interface SearchPanelItem {
  description?: ReactNode;
  id: string;
  title: ReactNode;
}

export type SearchPanelRenderItemArgs<T> = { loading: true } | { highlighted: boolean; item: T; loading: false };

export interface SearchPanelProps<T extends SearchPanelItem> extends Omit<ModalProps, 'disablePadding' | 'disableScroll'>, Pick<FilterBarProps,
  'activeVariant' |
  'border' |
  'corners' |
  'filters' |
  'intent' |
  'onChange' |
  'rounded' |
  'size' |
  'sortFields' |
  'value' |
  'variant'
> {
  className?: string;
  columns?: number;
  emptyState?: ReactNode;
  gap?: CSSProperties['gap'];
  groups: SearchPanelGroupData<T>[];
  icon?: ReactElement<{ className?: string }>;
  label?: string;
  loading?: boolean;
  loadingState?: ReactNode;
  onSelect: (item: T) => void;
  placeholder?: string;
  renderItem?: (args: SearchPanelRenderItemArgs<T>) => ReactElement;
}

export const SearchPanel = <T extends SearchPanelItem>({
  activeVariant,
  border,
  className,
  columns: columnsProp = 1,
  corners,
  emptyState = <SearchPanelEmptyState />,
  filters = [],
  fullHeight = false,
  fullWidth = false,
  gap,
  glass = false,
  groups,
  icon = <Search />,
  intent,
  label = 'Search',
  loading = false,
  loadingState,
  maxHeight,
  maxWidth,
  onChange,
  onSelect,
  placeholder = 'Search...',
  renderItem,
  rounded,
  size,
  sortFields = [],
  value,
  variant,
}: SearchPanelProps<T>): ReactElement => {
  const columns = Math.max(1, Math.floor(columnsProp) || 1);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasQuery = value.query.trim().length > 0;
  const visibleGroups = hasQuery ? groups : [];
  const {
    dialogProps,
    groupProps,
    inputProps,
    itemCount,
    listProps,
    triggerProps,
  } = useSearchPanel({
    columns,
    groups: visibleGroups,
    onChange,
    onSelect,
    value,
  });

  const hasResults = visibleGroups.some((group) => group.items.length > 0);
  const hasFilterBar = filters.length > 0 || sortFields.length > 0;
  const showLoadingState = loading && !hasResults;
  const showEmptyState = hasQuery && !hasResults && !loading;

  return (
    <BaseDialog.Root {...dialogProps}>
      <BaseDialog.Trigger
        nativeButton={false}
        render={(
          <InputText
            {...triggerProps}
            className={className}
            icon={icon}
            placeholder={placeholder}
            readOnly
          />
        )}
      />
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={styles.searchPanelBackdrop} />
        <BaseDialog.Popup
          aria-label={label}
          className={sx({ variant: 'surface', border: true, glass }, styles.searchPanelPopup)}
          initialFocus={inputRef}
          onKeyDown={(e) => e.key === 'Escape' && e.preventDefault()}
          data-expanded={hasQuery || fullHeight || undefined}
          data-full-width={fullWidth || undefined}
          style={{
            '--search-panel-columns': columns,
            '--search-panel-gap': getCssValue(gap),
            '--search-panel-user-max-height': getCssValue(maxHeight),
            '--search-panel-user-max-width': getCssValue(maxWidth),
          } as CSSProperties}
        >
          <InputText
            {...inputProps}
            ref={inputRef}
            className={styles.searchPanelInput}
            corners={false}
            icon={loading ? (
              <span>
                <Spinner size={16} />
              </span>
            ) : icon}
            placeholder={placeholder}
            type="search"
            value={value.query}
          />
          {hasFilterBar && (
            <FilterBar
              activeVariant={activeVariant}
              border={border}
              className={sx({ border: 'top' }, styles.searchPanelFilterBar)}
              corners={corners}
              filters={filters}
              intent={intent}
              onChange={onChange}
              rounded={rounded}
              size={size}
              sortFields={sortFields}
              value={value}
              variant={variant}
            />
          )}
          <div className={styles.searchPanelStatus} role="status">
            {hasQuery && !loading && (
              hasResults ? `${itemCount} ${itemCount === 1 ? 'result' : 'results'}` : 'No results found.'
            )}
          </div>
          {(showLoadingState || showEmptyState || hasResults) && (
            <ScrollArea className={sx({ border: 'top' }, styles.searchPanelScrollArea)}>
              {showLoadingState && (loadingState ? (
                <div className={styles.searchPanelLoading}>
                  {loadingState}
                </div>
              ) : (
                <SearchPanelGroup
                  columns={columns}
                  loading
                  renderItem={renderItem}
                />
              ))}
              {showEmptyState && (
                <div className={styles.searchPanelEmpty}>
                  {emptyState}
                </div>
              )}
              {hasResults && (
                <div {...listProps} className={styles.searchPanelList}>
                  {visibleGroups.map((group, i) => (
                    <SearchPanelGroup
                      {...groupProps}
                      key={group.label ?? i}
                      columns={columns}
                      group={group}
                      renderItem={renderItem}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};
