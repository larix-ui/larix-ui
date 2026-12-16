import { ChangeEvent, useState } from 'react';

import {
  formatNumber,
  isNumberText,
  parseNumber,
} from './InputNumber.utils';

type UseNumberTextOptions = {
  defaultValue?: number;
  onChange?: (value: number | undefined) => void;
  value?: number;
};

type UseNumberTextResult = {
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  value: string;
};

export const useNumberText = ({
  defaultValue,
  onChange,
  value,
}: UseNumberTextOptions): UseNumberTextResult => {

  /* The text as typed, so a partly typed number (e.g. "-" or "1.") is kept
   * while the value is still empty or unchanged. When the value is changed from
   * outside, its own text is shown.
   */
  const [text, setText] = useState(formatNumber(value ?? defaultValue));
  const shownText = value === undefined || parseNumber(text) === value ? text : formatNumber(value);

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    if (!isNumberText(e.target.value)) {
      return;
    }
    setText(e.target.value);
    onChange?.(parseNumber(e.target.value));
  };

  return { onChange: handleChange, value: shownText };
};
