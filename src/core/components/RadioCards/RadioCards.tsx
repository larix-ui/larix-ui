import {
  ElementRef,
  forwardRef,
  InputHTMLAttributes,
  ReactElement,
  ReactNode,
  useState,
} from 'react';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import clsx from 'clsx';

import { lx } from '../../utils/lx';

import styles from './RadioCards.module.scss';

type RadioGroupRef = ElementRef<typeof RadioGroup>;

export type RadioCardsValue = string | number;

export type RadioCardOption = {
  value: RadioCardsValue | null;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
};

export interface RadioCardsProps extends Omit<InputHTMLAttributes<HTMLDivElement>,
  'defaultValue' |
  'onChange' |
  'value'
> {
  defaultValue?: RadioCardsValue;
  disabled?: boolean;
  onChange?: (value: RadioCardsValue) => void;
  options: RadioCardOption[];
  value?: RadioCardsValue;
}

export const RadioCards = forwardRef<RadioGroupRef, RadioCardsProps>(({
  className,
  defaultValue,
  id,
  onChange,
  options,
  value,
  ...props
}, ref): ReactElement => {
  const [internalValue, setInternalValue] = useState<RadioCardsValue | null>(defaultValue ?? null);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleValueChange = (v: RadioCardsValue) => {
    if (!isControlled) {
      setInternalValue(v);
    }
    onChange?.(v);
  };

  return (
    <RadioGroup
      ref={ref}
      className={clsx(styles.radioCards, className)}
      aria-labelledby={id}
      value={currentValue}
      onValueChange={(v) => handleValueChange(v as RadioCardsValue)}
      {...props}
    >
      {options.map(({ value: v, label, description, disabled: optionDisabled }) => (
        <label
          key={v}
          className={clsx(
            lx({
              variant: v === currentValue ? 'shaded' : 'ghost',
              intent: v === currentValue ? 'primary' : 'secondary',
              border: true,
              corners: 'normal',
            }),
            styles.radioCardsItem,
          )}
          aria-disabled={props.disabled || optionDisabled}
        >
          <div className={styles.radioCardsItemContent}>
            {label && <span className={styles.radioCardsItemLabel}>{label}</span>}
            {description && <span className={styles.radioCardsItemDescription}>{description}</span>}
          </div>
          <BaseRadio.Root
            className={clsx(lx({
              variant: 'ghost',
              intent: 'secondary',
              border: true,
            }), styles.radioCardsItemControl)}
            value={v}
            disabled={props.disabled || optionDisabled}
          />
        </label>
      ))}
    </RadioGroup>
  );
});

RadioCards.displayName = 'RadioCards';
