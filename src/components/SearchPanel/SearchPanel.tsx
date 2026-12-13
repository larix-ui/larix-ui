import {
  CSSProperties,
  KeyboardEvent,
  ReactElement,
  ReactNode,
  useRef,
  useState,
} from 'react';
import { Autocomplete } from '@base-ui/react/autocomplete';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Search } from 'lucide-react';

import { SearchPanelEmptyState } from './components/SearchPanelEmptyState';
import { SearchPanelGroup } from './components/SearchPanelGroup';
import { ModalProps } from '../../types';
import { getCssValue } from '../../utils/getCssValue';
import { sx } from '../../utils/getStyleClassNames';
import { InputText } from '../InputText';
import { ScrollArea } from '../ScrollArea';
import { Spinner } from '../Spinner';

import styles from './SearchPanel.module.scss';

export interface SearchPanelGroupData<T> {
  items: T[];
  label?: string;
}

export interface SearchPanelItem {
  description?: ReactNode;
  title: ReactNode;
}

export type SearchPanelRenderItemArgs<T> = { loading: true } | { item: T; loading: false };

export interface SearchPanelProps<T> extends Omit<ModalProps, 'disablePadding' | 'disableScroll'> {
  className?: string;
  columns?: number;
  emptyState?: ReactNode;
  gap?: CSSProperties['gap'];
  groups: SearchPanelGroupData<T>[];
  icon?: ReactElement<{ className?: string }>;
  itemToKey: (item: T) => string;
  loading?: boolean;
  loadingState?: ReactNode;
  onQueryChange: (query: string) => void;
  onSelect: (item: T) => void;
  placeholder?: string;
  query: string;
  renderItem: (args: SearchPanelRenderItemArgs<T>) => ReactElement;
}

export const SearchPanel = <T,>({
  className,
  columns = 1,
  emptyState = <SearchPanelEmptyState />,
  fullHeight = false,
  fullWidth = false,
  gap,
  glass = false,
  groups,
  icon = <Search />,
  itemToKey,
  loading = false,
  loadingState,
  maxHeight,
  maxWidth,
  onQueryChange,
  onSelect,
  placeholder = 'Search...',
  query,
  renderItem,
}: SearchPanelProps<T>): ReactElement => {
  const [open, setOpen] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasQuery = query.trim().length > 0;
  const hasResults = groups.some((group) => group.items.length > 0);
  const showLoadingState = loading && !hasResults;
  const showEmptyState = hasQuery && !hasResults && !loading;

  const handleSelect = (item: T): void => {
    setOpen(false);
    onSelect(item);
  };

  const handleOpenChangeComplete = (isOpen: boolean): void => {
    if (!isOpen) {
      onQueryChange('');
    }
  };

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key.trim().length !== 1 || e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }
    e.preventDefault();
    onQueryChange(e.key);
    setOpen(true);
  };

  return (
    <BaseDialog.Root
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <BaseDialog.Trigger
        nativeButton={false}
        render={(
          <InputText
            className={className}
            icon={icon}
            onKeyDown={handleTriggerKeyDown}
            placeholder={placeholder}
            readOnly
          />
        )}
      />
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={styles.searchPanelBackdrop} />
        <BaseDialog.Popup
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
          <Autocomplete.Root
            inline
            filter={null}
            grid={columns > 1}
            items={groups}
            itemToStringValue={itemToKey}
            mode="none"
            onValueChange={(value) => onQueryChange(value)}
            value={query}
          >
            <Autocomplete.Input
              ref={inputRef}
              render={(
                <InputText
                  className={styles.searchPanelInput}
                  corners={false}
                  icon={loading ? (
                    <span>
                      <Spinner size={16} />
                    </span>
                  ) : icon}
                  placeholder={placeholder}
                  type="search"
                />
              )}
            />
            <Autocomplete.Status className={styles.searchPanelStatus}>
              {hasQuery && !loading && (
                hasResults ? `${groups.reduce((n, group) => n + group.items.length, 0)} results` : emptyState
              )}
            </Autocomplete.Status>
            {(showLoadingState || showEmptyState || hasResults) && (
              <ScrollArea className={sx({ border: 'top' }, styles.searchPanelScrollArea)}>
                {showLoadingState && (loadingState ? (
                  <div className={styles.searchPanelLoading}>
                    {loadingState}
                  </div>
                ) : (
                  <SearchPanelGroup
                    columns={columns}
                    itemToKey={itemToKey}
                    loading
                    onSelect={handleSelect}
                    renderItem={renderItem}
                  />
                ))}
                {showEmptyState && (
                  <div className={styles.searchPanelEmpty}>
                    {emptyState}
                  </div>
                )}
                {hasResults && (
                  <Autocomplete.List className={styles.searchPanelList}>
                    {(group: SearchPanelGroupData<T>, i: number) => (
                      <SearchPanelGroup
                        key={group.label ?? i}
                        columns={columns}
                        group={group}
                        itemToKey={itemToKey}
                        onSelect={handleSelect}
                        renderItem={renderItem}
                      />
                    )}
                  </Autocomplete.List>
                )}
              </ScrollArea>
            )}
          </Autocomplete.Root>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};
