/**
 * Converts a fractional line count into the width of each skeleton line, as a percentage.
 * Each whole line is full width and the fractional remainder sets the width of the final line.
 *
 * @param lines - Number of lines, e.g. `4.75` for three full lines plus one at 75%.
 * @returns The width of each line, from 0 to 100.
 */
export const getLineWidths = (lines: number): number[] => {
  if (!Number.isFinite(lines) || lines <= 0) {
    return [];
  }
  const fullLines = Math.floor(lines);
  const remainder = Math.round((lines - fullLines) * 100);
  const widths: number[] = Array(fullLines).fill(100);
  if (remainder > 0) {
    widths.push(remainder);
  }
  return widths;
};
