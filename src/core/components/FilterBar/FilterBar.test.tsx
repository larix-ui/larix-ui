import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { FilterBar } from './FilterBar';
import { FilterDefinition, FilterState } from './FilterBar.types';

const TYPE_FILTER: FilterDefinition = {
  id: 'type',
  label: 'Type',
  multiple: true,
  options: [
    { value: 'docs', label: 'Docs' },
    { value: 'blog', label: 'Blog' },
  ],
};

const YEAR_FILTER: FilterDefinition = {
  id: 'year',
  label: 'Year',
  options: [
    { value: '2025', label: '2025' },
    { value: '2026', label: '2026' },
  ],
};

const VALUE: FilterState = { query: 'pairing', filters: { type: ['docs'], year: ['2025'] } };

const click = async (name: string): Promise<void> => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name }));
  });
};

const selectSortOption = async (name: string): Promise<void> => {
  await act(async () => {
    fireEvent.click(screen.getByRole('combobox', { name: 'Sort by' }));
  });
  const option = screen.getByRole('option', { name });
  await act(async () => {
    fireEvent.mouseMove(option);
  });
  await act(async () => {
    fireEvent.click(option);
  });
};

describe('FilterBar', () => {
  afterEach(() => {
    cleanup();
  });

  describe('pills', () => {
    it('renders a pill per option.', () => {
      render(<FilterBar filters={[TYPE_FILTER]} onChange={vi.fn()} value={VALUE} />);
      expect(screen.getByRole('button', { name: 'Docs' }).getAttribute('aria-pressed')).toBe('true');
      expect(screen.getByRole('button', { name: 'Blog' }).getAttribute('aria-pressed')).toBe('false');
    });

    it('adds a pill to the selection when multiple, keeping the query.', async () => {
      const onChange = vi.fn();
      render(<FilterBar filters={[TYPE_FILTER]} onChange={onChange} value={VALUE} />);
      await click('Blog');
      expect(onChange).toHaveBeenCalledWith({ ...VALUE, filters: { ...VALUE.filters, type: ['docs', 'blog'] } });
    });

    it('deselects the other pills when not multiple.', async () => {
      const onChange = vi.fn();
      render(<FilterBar filters={[YEAR_FILTER]} onChange={onChange} value={VALUE} />);
      await click('2026');
      expect(onChange).toHaveBeenCalledWith({ ...VALUE, filters: { ...VALUE.filters, year: ['2026'] } });
    });

    it('deselects a selected pill.', async () => {
      const onChange = vi.fn();
      render(<FilterBar filters={[YEAR_FILTER]} onChange={onChange} value={VALUE} />);
      await click('2025');
      expect(onChange).toHaveBeenCalledWith({ ...VALUE, filters: { ...VALUE.filters, year: [] } });
    });
  });

  describe('custom controls', () => {
    it('replaces the pills with the rendered control.', async () => {
      const onChange = vi.fn();
      const filter: FilterDefinition = {
        ...YEAR_FILTER,
        render: ({ onChange: onFilterChange, value }) => (
          <button onClick={() => onFilterChange([...value, '2026'])} type="button">
            Custom
          </button>
        ),
      };
      render(<FilterBar filters={[filter]} onChange={onChange} value={VALUE} />);
      expect(screen.queryByRole('button', { name: '2025' })).toBeNull();
      await click('Custom');
      expect(onChange).toHaveBeenCalledWith({ ...VALUE, filters: { ...VALUE.filters, year: ['2025', '2026'] } });
    });
  });

  describe('sorting', () => {
    const SORT_FIELDS = [{ value: 'date', label: 'Date' }];

    it('renders no sort controls without sort fields.', () => {
      render(<FilterBar filters={[TYPE_FILTER]} onChange={vi.fn()} value={VALUE} />);
      expect(screen.queryByRole('group', { name: 'Sort' })).toBeNull();
    });

    it('disables the order control in the default order.', () => {
      render(<FilterBar onChange={vi.fn()} sortFields={SORT_FIELDS} value={VALUE} />);
      expect(screen.getByRole('button', { name: 'Sort ascending' }).hasAttribute('disabled')).toBe(true);
    });

    it('toggles the order.', async () => {
      const onChange = vi.fn();
      render(<FilterBar onChange={onChange} sortFields={SORT_FIELDS} value={{ ...VALUE, sortBy: 'date' }} />);
      await click('Sort ascending');
      expect(onChange).toHaveBeenCalledWith({ ...VALUE, sortBy: 'date', order: 'desc' });
    });

    it('sorts by the selected field.', async () => {
      const onChange = vi.fn();
      render(<FilterBar onChange={onChange} sortFields={SORT_FIELDS} value={VALUE} />);
      await selectSortOption('Date');
      expect(onChange).toHaveBeenCalledWith({ ...VALUE, sortBy: 'date' });
    });

    it('clears the sort field with the default option.', async () => {
      const onChange = vi.fn();
      render(<FilterBar onChange={onChange} sortFields={SORT_FIELDS} value={{ ...VALUE, sortBy: 'date' }} />);
      await selectSortOption('Default');
      expect(onChange).toHaveBeenCalledWith({ ...VALUE, sortBy: undefined });
    });

    it('shows the descending order.', () => {
      render(<FilterBar onChange={vi.fn()} sortFields={SORT_FIELDS} value={{ ...VALUE, sortBy: 'date', order: 'desc' }} />);
      expect(screen.getByRole('button', { name: 'Sort descending' })).toBeTruthy();
    });
  });
});
