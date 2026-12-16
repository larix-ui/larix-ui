import { forwardRef, ReactElement } from 'react';

import { InputText, InputTextProps } from '../InputText';
import { useNumberText } from './InputNumber.hooks';

export interface InputNumberProps extends Omit<InputTextProps,
  'defaultValue' |
  'inputMode' |
  'onChange' |
  'type' |
  'value'
> {

  // Un-Controlled usage:

  /** The default value. */
  defaultValue?: number;

  // Controlled Usage:

  /** The current value. */
  value?: number;

  /** Handles the value change (undefined when the input is empty). */
  onChange?: (value: number | undefined) => void;
}

export const InputNumber = forwardRef<HTMLInputElement, InputNumberProps>(({
  defaultValue,
  onChange,
  value,
  ...props
}, ref): ReactElement => {
  const numberTextProps = useNumberText({ defaultValue, onChange, value });
  return (
    <InputText
      {...props}
      ref={ref}
      inputMode="decimal"
      type="number"
      {...numberTextProps}
    />
  );
});

InputNumber.displayName = 'InputNumber';
