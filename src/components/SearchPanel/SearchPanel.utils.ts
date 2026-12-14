export type SearchPanelDirection = 'up' | 'down' | 'left' | 'right';

export const getSearchPanelRows = <T>(items: T[], columns: number): T[][] => (
  Array.from({ length: Math.ceil(items.length / columns) }, (_, row) => (
    items.slice(row * columns, (row + 1) * columns)
  ))
);

/* Left and right step through the results in reading order. Up and down move to the same column
 * of the neighboring row, or its last result when that row is shorter.
 */
export const getNextHighlightedKey = (
  rows: string[][],
  key: string | null,
  direction: SearchPanelDirection,
): string | null => {
  const keys = rows.flat();
  if (key === null) {
    return keys[0] ?? null;
  }
  const row = rows.findIndex((rowKeys) => rowKeys.includes(key));
  if (row === -1) {
    return keys[0] ?? null;
  }
  if (direction === 'left' || direction === 'right') {
    const index = keys.indexOf(key) + (direction === 'right' ? 1 : -1);
    return keys[Math.min(Math.max(index, 0), keys.length - 1)];
  }
  const nextRow = rows[row + (direction === 'down' ? 1 : -1)];
  if (!nextRow) {
    return key;
  }
  return nextRow[Math.min(rows[row].indexOf(key), nextRow.length - 1)];
};
