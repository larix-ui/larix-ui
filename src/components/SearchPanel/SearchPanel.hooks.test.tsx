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

import { useSearchPanel } from './SearchPanel.hooks';

/* With two columns: [a b] [c d] [e] in the first group, then [f g]. */
const toItems = (ids: string[]): { id: string; title: string }[] => ids.map((id) => ({ id, title: id }));

const GROUPS = [
  { items: toItems(['a', 'b', 'c', 'd', 'e']) },
  { items: toItems(['f', 'g']) },
];

interface TestComponentProps {
  columns?: number;
  onQueryChange?: (query: string) => void;
  onSelect?: (id: string) => void;
}

const TestComponent = ({
  columns = 2,
  onQueryChange,
  onSelect,
}: TestComponentProps): ReactElement => {
  const [query, setQuery] = useState('query');
  const {
    dialogProps,
    groupProps,
    inputProps,
    triggerProps,
  } = useSearchPanel({
    columns,
    groups: GROUPS,
    onQueryChange: (value) => {
      setQuery(value);
      onQueryChange?.(value);
    },
    onSelect: (item) => onSelect?.(item.id),
  });
  return (
    <>
      <input {...triggerProps} data-testid="trigger" readOnly />
      <input {...inputProps} data-testid="search" value={query} />
      <button onClick={() => dialogProps.onOpenChangeComplete(false)} type="button">close</button>
      <span data-testid="active">{groupProps.highlightedId}</span>
      <span data-testid="open">{String(dialogProps.open)}</span>
    </>
  );
};

const getActive = (): string | null => screen.getByTestId('active').textContent;

const getOpen = (): string | null => screen.getByTestId('open').textContent;

const pressKey = (key: string, init: Record<string, boolean> = {}, testId = 'search'): void => {
  act(() => {
    fireEvent.keyDown(screen.getByTestId(testId), { key, ...init });
  });
};

describe('useSearchPanel', () => {

  /* jsdom doesn't implement scrolling. */
  beforeAll(() => {
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
  });

  describe('highlight', () => {
    it('highlights the first item by default.', () => {
      render(<TestComponent />);
      expect(getActive()).toBe('a');
    });

    it('moves down and up by row, across groups.', () => {
      render(<TestComponent />);
      pressKey('ArrowDown');
      expect(getActive()).toBe('c');
      pressKey('ArrowDown');
      expect(getActive()).toBe('e');
      pressKey('ArrowDown');
      expect(getActive()).toBe('f');
      pressKey('ArrowUp');
      expect(getActive()).toBe('e');
    });

    it('moves right and left with the caret at the end of the query.', () => {
      render(<TestComponent />);
      pressKey('ArrowRight');
      expect(getActive()).toBe('b');
      pressKey('ArrowLeft');
      expect(getActive()).toBe('a');
    });

    it('leaves right to the caret while it can still move.', () => {
      render(<TestComponent />);
      (screen.getByTestId('search') as HTMLInputElement).setSelectionRange(1, 1);
      pressKey('ArrowRight');
      expect(getActive()).toBe('a');
    });

    it('highlights the first item again when the query changes.', () => {
      render(<TestComponent />);
      pressKey('ArrowDown');
      act(() => {
        fireEvent.change(screen.getByTestId('search'), { target: { value: 'other' } });
      });
      expect(getActive()).toBe('a');
    });
  });

  describe('selecting', () => {
    it('selects the highlighted item with Enter.', () => {
      const onSelect = vi.fn();
      render(<TestComponent onSelect={onSelect} />);
      pressKey('ArrowDown');
      pressKey('Enter');
      expect(onSelect).toHaveBeenCalledWith('c');
      expect(getOpen()).toBe('false');
    });
  });

  describe('trigger', () => {
    it('opens with the typed character as the query.', () => {
      const onQueryChange = vi.fn();
      render(<TestComponent onQueryChange={onQueryChange} />);
      pressKey('a', {}, 'trigger');
      expect(onQueryChange).toHaveBeenCalledWith('a');
      expect(getOpen()).toBe('true');
    });

    it.each([
      'ctrlKey',
      'metaKey',
      'altKey',
    ])('ignores a character typed with %s held.', (modifier) => {
      const onQueryChange = vi.fn();
      render(<TestComponent onQueryChange={onQueryChange} />);
      pressKey('a', { [modifier]: true }, 'trigger');
      expect(onQueryChange).not.toHaveBeenCalled();
      expect(getOpen()).toBe('false');
    });

    it.each([
      'Enter',
      ' ',
    ])('ignores %j.', (key) => {
      const onQueryChange = vi.fn();
      render(<TestComponent onQueryChange={onQueryChange} />);
      pressKey(key, {}, 'trigger');
      expect(onQueryChange).not.toHaveBeenCalled();
    });
  });

  describe('closing', () => {
    it('clears the query and the highlight once closed.', () => {
      const onQueryChange = vi.fn();
      render(<TestComponent onQueryChange={onQueryChange} />);
      pressKey('ArrowDown');
      act(() => {
        fireEvent.click(screen.getByText('close'));
      });
      expect(onQueryChange).toHaveBeenLastCalledWith('');
      expect(getActive()).toBe('a');
    });
  });
});
