import {
  describe,
  expect,
  it,
} from 'vitest';

import { getNextHighlightedKey, getSearchPanelRows } from './SearchPanel.utils';

/* Two groups of three columns: [a b c] [d e] then [f g h] [i]. */
const ROWS = [
  ['a', 'b', 'c'],
  ['d', 'e'],
  ['f', 'g', 'h'],
  ['i'],
];

describe('getSearchPanelRows', () => {
  it('chunks the items into rows of the column count.', () => {
    expect(getSearchPanelRows([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('puts each item on its own row with a single column.', () => {
    expect(getSearchPanelRows([1, 2], 1)).toEqual([[1], [2]]);
  });

  it('returns no rows without items.', () => {
    expect(getSearchPanelRows([], 3)).toEqual([]);
  });
});

describe('getNextHighlightedKey', () => {
  it('returns the first key without a current key.', () => {
    expect(getNextHighlightedKey(ROWS, null, 'down')).toBe('a');
  });

  it('returns the first key when the current key is gone.', () => {
    expect(getNextHighlightedKey(ROWS, 'z', 'right')).toBe('a');
  });

  it('returns null without rows.', () => {
    expect(getNextHighlightedKey([], null, 'down')).toBeNull();
  });

  it('moves right and left in reading order across rows.', () => {
    expect(getNextHighlightedKey(ROWS, 'c', 'right')).toBe('d');
    expect(getNextHighlightedKey(ROWS, 'd', 'left')).toBe('c');
  });

  it('stops at the first and last keys.', () => {
    expect(getNextHighlightedKey(ROWS, 'a', 'left')).toBe('a');
    expect(getNextHighlightedKey(ROWS, 'i', 'right')).toBe('i');
  });

  it('keeps the column when moving down and up.', () => {
    expect(getNextHighlightedKey(ROWS, 'b', 'down')).toBe('e');
    expect(getNextHighlightedKey(ROWS, 'e', 'up')).toBe('b');
  });

  it('moves to the last key of a shorter row.', () => {
    expect(getNextHighlightedKey(ROWS, 'c', 'down')).toBe('e');
    expect(getNextHighlightedKey(ROWS, 'h', 'down')).toBe('i');
  });

  it('moves between groups.', () => {
    expect(getNextHighlightedKey(ROWS, 'e', 'down')).toBe('g');
  });

  it('stays put at the top and bottom rows.', () => {
    expect(getNextHighlightedKey(ROWS, 'b', 'up')).toBe('b');
    expect(getNextHighlightedKey(ROWS, 'i', 'down')).toBe('i');
  });
});
