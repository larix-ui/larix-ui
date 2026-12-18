/**
 * Whether the text is a number, or the start of one (e.g. "-" or "1."), as it
 * could be typed.
 *
 * @param text - The input's text
 * @returns Whether the text can be typed
 */
export const isNumberText = (text: string): boolean => /^-?\d*\.?\d*$/.test(text);

/**
 * Reads a number from the input's text.
 *
 * @param text - The input's text
 * @returns The number, or undefined when the text is empty or only the start of
 *   one
 */
export const parseNumber = (text: string): number | undefined => {
  if (!/\d/.test(text)) {
    return undefined;
  }
  const value = Number(text);
  return isNaN(value) ? undefined : value;
};

/**
 * Writes a number as the input's text.
 *
 * @param value - The number
 * @returns The text, or an empty string when there is no number
 */
export const formatNumber = (value?: number): string => (
  value === undefined || isNaN(value) ? '' : `${value}`
);
