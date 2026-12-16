import {
  ChangeEvent,
  KeyboardEvent,
  useId,
  useState,
} from 'react';

import type { FilterState } from '../FilterBar';
import type { SearchPanelGroupData, SearchPanelItem } from './SearchPanel';
import {
  getNextHighlightedKey,
  getSearchPanelRows,
  SearchPanelDirection,
} from './SearchPanel.utils';

const ARROW_KEY_DIRECTIONS: Record<string, SearchPanelDirection> = {
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
};

export interface UseSearchPanelArgs<T extends SearchPanelItem> {
  columns: number;
  groups: SearchPanelGroupData<T>[];
  onChange: (value: FilterState) => void;
  onSelect: (item: T) => void;
  value: FilterState;
}

export interface UseSearchPanelResult<T extends SearchPanelItem> {
  dialogProps: {
    onOpenChange: (open: boolean) => void;
    onOpenChangeComplete: (open: boolean) => void;
    open: boolean;
  };
  groupProps: {
    getItemId: (id: string) => string;
    highlightedId: string | null;
    onHighlight: (id: string) => void;
    onSelect: (item: T) => void;
  };
  inputProps: {
    'aria-activedescendant': string | undefined;
    'aria-autocomplete': 'list';
    'aria-controls': string | undefined;
    'aria-expanded': boolean;
    'aria-haspopup': 'grid';
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
    role: 'combobox';
  };
  itemCount: number;
  listProps: {
    id: string;
    role: 'grid';
  };
  triggerProps: {
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
  };
}

export const useSearchPanel = <T extends SearchPanelItem>({
  columns,
  groups,
  onChange,
  onSelect,
  value,
}: UseSearchPanelArgs<T>): UseSearchPanelResult<T> => {
  const [open, setOpen] = useState<boolean>(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const listId = useId();

  const rows = groups.flatMap((group) => (
    getSearchPanelRows(group.items.map((item) => item.id), columns)
  ));
  const ids = rows.flat();
  const activeId = highlightedId !== null && ids.includes(highlightedId) ? (
    highlightedId
  ) : (
    ids[0] ?? null
  );

  const getItemId = (id: string): string => `${listId}-${encodeURIComponent(id)}`;

  const handleQueryChange = (query: string): void => {
    onChange({ ...value, query });
  };

  const handleSelect = (item: T): void => {
    setOpen(false);
    onSelect(item);
  };

  const handleOpenChangeComplete = (isOpen: boolean): void => {
    if (!isOpen) {
      setHighlightedId(null);
      handleQueryChange('');
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setHighlightedId(null);
    handleQueryChange(e.target.value);
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      const activeItem = groups.flatMap((group) => group.items).find((item) => item.id === activeId);
      if (activeItem) {
        e.preventDefault();
        handleSelect(activeItem);
      }
      return;
    }
    const direction = ARROW_KEY_DIRECTIONS[e.key];
    if (!direction) {
      return;
    }
    const { selectionEnd, selectionStart, value } = e.currentTarget;
    const caretEnd = direction === 'right' ? value.length : 0;
    const caretAtEnd = selectionStart === selectionEnd && selectionStart === caretEnd;

    /* Left and right move the caret while it can still move, until the user moves into the
     * results.
     */
    if ((direction === 'left' || direction === 'right') && highlightedId === null && !caretAtEnd) {
      return;
    }
    e.preventDefault();
    const nextId = getNextHighlightedKey(rows, activeId, direction);
    setHighlightedId(nextId);
    if (nextId !== null) {
      document.getElementById(getItemId(nextId))?.scrollIntoView({ block: 'nearest' });
    }
  };

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key.trim().length !== 1 || e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }
    e.preventDefault();
    handleQueryChange(e.key);
    setOpen(true);
  };

  return {
    dialogProps: {
      onOpenChange: setOpen,
      onOpenChangeComplete: handleOpenChangeComplete,
      open,
    },
    groupProps: {
      getItemId,
      highlightedId: activeId,
      onHighlight: setHighlightedId,
      onSelect: handleSelect,
    },
    inputProps: {
      'aria-activedescendant': activeId !== null ? getItemId(activeId) : undefined,
      'aria-autocomplete': 'list',
      'aria-controls': ids.length > 0 ? listId : undefined,
      'aria-expanded': ids.length > 0,
      'aria-haspopup': 'grid',
      onChange: handleInputChange,
      onKeyDown: handleInputKeyDown,
      role: 'combobox',
    },
    itemCount: ids.length,
    listProps: {
      id: listId,
      role: 'grid',
    },
    triggerProps: {
      onKeyDown: handleTriggerKeyDown,
    },
  };
};
