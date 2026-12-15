import { ReactElement, useState } from 'react';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { FilterDefinition, FilterState } from '../FilterBar';
import { SearchPanel, SearchPanelProps } from './SearchPanel';

interface Item {
  id: string;
  title: string;
}

const ITEMS: Item[] = Array.from({ length: 7 }, (_, i) => ({ id: `item-${i}`, title: `Item ${i}` }));

type TestSearchPanelProps = Partial<Omit<SearchPanelProps<Item>, 'value'>> & {
  initialFilters?: FilterState['filters'];
  initialQuery?: string;
  onQueryChange?: (query: string) => void;
};

const TestSearchPanel = ({
  initialFilters = {},
  initialQuery = '',
  onChange,
  onQueryChange,
  ...props
}: TestSearchPanelProps): ReactElement => {
  const [value, setValue] = useState<FilterState>({ query: initialQuery, filters: initialFilters });
  const handleChange = (next: FilterState): void => {
    setValue(next);
    onChange?.(next);
    if (next.query !== value.query) {
      onQueryChange?.(next.query);
    }
  };
  return (
    <SearchPanel<Item>
      groups={[{ items: ITEMS }]}
      onSelect={() => undefined}
      {...props}
      onChange={handleChange}
      value={value}
    />
  );
};

const TYPE_FILTER: FilterDefinition = {
  id: 'type',
  label: 'Type',
  multiple: true,
  options: [
    { value: 'docs', label: 'Docs' },
    { value: 'blog', label: 'Blog' },
  ],
};

const getTrigger = (): HTMLElement => screen.getByPlaceholderText('Search...');

const getSearchInput = (): HTMLElement => screen.getByRole('combobox');

const openPanel = async (): Promise<void> => {
  await act(async () => {
    fireEvent.click(getTrigger());
  });
};

const pressKey = async (key: string): Promise<void> => {
  await act(async () => {
    fireEvent.keyDown(getSearchInput(), { key });
  });
};

const getHighlighted = (): string | null | undefined => (
  document.querySelector('[data-highlighted]')?.textContent
);

describe('SearchPanel', () => {

  /* jsdom doesn't implement scrolling. */
  beforeAll(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
  });

  describe('trigger', () => {
    it('opens with the typed character as the query.', async () => {
      const onQueryChange = vi.fn();
      render(<TestSearchPanel onQueryChange={onQueryChange} />);
      await act(async () => {
        fireEvent.keyDown(getTrigger(), { key: 'a' });
      });
      expect(onQueryChange).toHaveBeenCalledWith('a');
      expect(screen.getByRole('dialog')).toBeTruthy();
      expect((getSearchInput() as HTMLInputElement).value).toBe('a');
    });

    it.each([
      'ctrlKey',
      'metaKey',
      'altKey',
    ])('ignores a character typed with %s held.', async (modifier) => {
      const onQueryChange = vi.fn();
      render(<TestSearchPanel onQueryChange={onQueryChange} />);
      await act(async () => {
        fireEvent.keyDown(getTrigger(), { key: 'a', [modifier]: true });
      });
      expect(onQueryChange).not.toHaveBeenCalled();
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it.each([
      'Enter',
      ' ',
    ])('opens with an empty query on %j.', async (key) => {
      const onQueryChange = vi.fn();
      render(<TestSearchPanel onQueryChange={onQueryChange} />);
      await act(async () => {
        fireEvent.keyDown(getTrigger(), { key });
        fireEvent.keyUp(getTrigger(), { key });
      });
      expect(onQueryChange).not.toHaveBeenCalled();
      expect(screen.getByRole('dialog')).toBeTruthy();
    });
  });

  describe('labeling', () => {
    it('names the dialog "Search" by default.', async () => {
      render(<TestSearchPanel />);
      await openPanel();
      expect(screen.getByRole('dialog', { name: 'Search' })).toBeTruthy();
    });

    it('marks the search box as opening a grid.', async () => {
      render(<TestSearchPanel initialQuery="item" />);
      await openPanel();
      expect(getSearchInput().getAttribute('aria-haspopup')).toBe('grid');
    });

    it('names the dialog with the label.', async () => {
      render(<TestSearchPanel label="Search photos" />);
      await openPanel();
      expect(screen.getByRole('dialog', { name: 'Search photos' })).toBeTruthy();
    });
  });

  describe('closing', () => {
    it('resets the query after closing.', async () => {
      const onQueryChange = vi.fn();
      const onSelect = vi.fn();
      render(<TestSearchPanel initialQuery="item" onQueryChange={onQueryChange} onSelect={onSelect} />);
      await openPanel();
      await act(async () => {
        fireEvent.click(screen.getByText('Item 2'));
      });
      expect(onSelect).toHaveBeenCalledWith(ITEMS[2]);
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(onQueryChange).toHaveBeenLastCalledWith('');
    });

    it('closes and resets the query on Escape.', async () => {
      const onQueryChange = vi.fn();
      render(<TestSearchPanel initialQuery="item" onQueryChange={onQueryChange} />);
      await openPanel();
      await pressKey('Escape');
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(onQueryChange).toHaveBeenLastCalledWith('');
    });
  });

  describe('selecting', () => {
    it('selects the top result with Enter.', async () => {
      const onSelect = vi.fn();
      render(<TestSearchPanel initialQuery="item" onSelect={onSelect} />);
      await openPanel();
      await pressKey('Enter');
      expect(onSelect).toHaveBeenCalledWith(ITEMS[0]);
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('selects the highlighted result with Enter.', async () => {
      const onSelect = vi.fn();
      render(<TestSearchPanel initialQuery="item" onSelect={onSelect} />);
      await openPanel();
      await pressKey('ArrowDown');
      await pressKey('Enter');
      expect(onSelect).toHaveBeenCalledWith(ITEMS[1]);
    });

    it('highlights the result under the pointer.', async () => {
      render(<TestSearchPanel initialQuery="item" />);
      await openPanel();
      await act(async () => {
        fireEvent.mouseMove(screen.getAllByRole('gridcell')[2]);
      });
      expect(getHighlighted()).toBe('Item 2');
    });

    it('highlights the top result again when the query changes.', async () => {
      render(<TestSearchPanel initialQuery="item" />);
      await openPanel();
      await pressKey('ArrowDown');
      await act(async () => {
        fireEvent.change(getSearchInput(), { target: { value: 'items' } });
      });
      expect(getHighlighted()).toBe('Item 0');
    });

    it('points the search box at the highlighted result.', async () => {
      render(<TestSearchPanel initialQuery="item" />);
      await openPanel();
      await pressKey('ArrowDown');
      const highlighted = document.querySelector('[data-highlighted]');
      expect(getSearchInput().getAttribute('aria-activedescendant')).toBe(highlighted?.id);
    });
  });

  describe('columns', () => {
    it.each([
      0,
      -2,
      1.5,
    ])('treats %s columns as one column.', async (columns) => {
      render(<TestSearchPanel columns={columns} initialQuery="item" />);
      await openPanel();
      expect(screen.getAllByRole('row')).toHaveLength(ITEMS.length);
    });

    it('chunks each group into rows of the column count.', async () => {
      render(<TestSearchPanel columns={3} initialQuery="item" />);
      await openPanel();
      const rows = screen.getAllByRole('row');
      expect(rows.map((row) => row.textContent)).toEqual([
        'Item 0Item 1Item 2',
        'Item 3Item 4Item 5',
        'Item 6',
      ]);
    });

    it('moves the highlight one item at a time with a single column.', async () => {
      render(<TestSearchPanel initialQuery="item" />);
      await openPanel();
      expect(getHighlighted()).toBe('Item 0');
      await pressKey('ArrowDown');
      expect(getHighlighted()).toBe('Item 1');
      await pressKey('ArrowUp');
      expect(getHighlighted()).toBe('Item 0');
    });

    it('moves the highlight across and between rows with the arrow keys.', async () => {
      render(<TestSearchPanel columns={3} initialQuery="item" />);
      await openPanel();
      await pressKey('ArrowDown');
      expect(getHighlighted()).toBe('Item 3');
      await pressKey('ArrowRight');
      expect(getHighlighted()).toBe('Item 4');
      await pressKey('ArrowDown');
      expect(getHighlighted()).toBe('Item 6');
      await pressKey('ArrowLeft');
      expect(getHighlighted()).toBe('Item 5');
      await pressKey('ArrowUp');
      expect(getHighlighted()).toBe('Item 2');
    });

    it('moves the highlight right with the caret at the end of the query.', async () => {
      render(<TestSearchPanel columns={3} initialQuery="item" />);
      await openPanel();
      await pressKey('ArrowRight');
      expect(getHighlighted()).toBe('Item 1');
    });

    it('leaves left and right to the caret while it can still move.', async () => {
      render(<TestSearchPanel columns={3} initialQuery="item" />);
      await openPanel();
      (getSearchInput() as HTMLInputElement).setSelectionRange(2, 2);
      await pressKey('ArrowRight');
      expect(getHighlighted()).toBe('Item 0');
    });
  });

  describe('states', () => {
    it('renders skeleton results while loading without results.', async () => {
      render(<TestSearchPanel columns={2} groups={[]} initialQuery="item" loading />);
      await openPanel();
      expect(document.querySelectorAll('[data-loading]')).toHaveLength(6);
      expect(screen.queryByText('No results found.')).toBeNull();
    });

    it('renders the custom loading state in place of skeleton results.', async () => {
      render(<TestSearchPanel groups={[]} initialQuery="item" loading loadingState="Loading..." />);
      await openPanel();
      expect(screen.getByText('Loading...')).toBeTruthy();
      expect(document.querySelectorAll('[data-loading]')).toHaveLength(0);
    });

    it('keeps showing results while loading more.', async () => {
      render(<TestSearchPanel initialQuery="item" loading />);
      await openPanel();
      expect(screen.getAllByRole('gridcell')).toHaveLength(ITEMS.length);
      expect(document.querySelectorAll('[data-loading]')).toHaveLength(0);
    });

    it('renders the empty state for a query without results.', async () => {
      render(<TestSearchPanel groups={[]} initialQuery="item" emptyState="Nothing here." />);
      await openPanel();
      expect(screen.getByText('Nothing here.')).toBeTruthy();
    });

    it('renders neither state without a query.', async () => {
      render(<TestSearchPanel groups={[]} />);
      await openPanel();
      expect(screen.queryByText('No results found.')).toBeNull();
      expect(document.querySelectorAll('[data-loading]')).toHaveLength(0);
    });
  });

  describe('filters', () => {
    it('renders no filter bar without filters or sort fields.', async () => {
      render(<TestSearchPanel />);
      await openPanel();
      expect(screen.queryByRole('group', { name: 'Type' })).toBeNull();
    });

    it('renders a filter bar for the filters.', async () => {
      render(<TestSearchPanel filters={[TYPE_FILTER]} />);
      await openPanel();
      expect(screen.getByRole('group', { name: 'Type' })).toBeTruthy();
    });

    it('changes the filters and keeps the query.', async () => {
      const onChange = vi.fn();
      render(<TestSearchPanel filters={[TYPE_FILTER]} initialQuery="item" onChange={onChange} />);
      await openPanel();
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Blog' }));
      });
      expect(onChange).toHaveBeenCalledWith({ query: 'item', filters: { type: ['blog'] } });
    });

    it('renders no results without a query, whatever the filters.', async () => {
      render(<TestSearchPanel filters={[TYPE_FILTER]} initialFilters={{ type: ['docs'] }} />);
      await openPanel();
      expect(screen.queryAllByRole('gridcell')).toHaveLength(0);
    });
  });
});
