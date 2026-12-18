import {
  ComponentPropsWithoutRef,
  ElementRef,
  forwardRef,
  ReactElement,
} from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import clsx from 'clsx';
import { Check, Minus } from 'lucide-react';

import { ElementSize } from '../../types';
import { lx } from '../../utils/lx';

import styles from './Checkbox.module.scss';

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof BaseCheckbox.Root>,
  'checked' | 'defaultChecked' | 'onCheckedChange' | 'value'
> {
  defaultValue?: boolean;
  onChange?: (checked: boolean) => void;
  size?: ElementSize;
  value?: boolean;
}

export const Checkbox = forwardRef<ElementRef<typeof BaseCheckbox.Root>, CheckboxProps>(({
  className,
  defaultValue = false,
  indeterminate = false,
  onChange,
  size = 'normal',
  value,
  ...props
}, ref): ReactElement => (
  <BaseCheckbox.Root
    ref={ref}
    {...props}
    data-size={size}
    className={(state) => clsx(lx({
      variant: state.checked || state.indeterminate ? 'solid' : 'ghost',
      intent: state.checked || state.indeterminate ? 'primary' : 'secondary',
      border: true,
      corners: 'tight',
    }), styles.checkboxControl, className)}
    checked={value}
    defaultChecked={defaultValue}
    indeterminate={indeterminate}
    onCheckedChange={onChange}
  >
    <BaseCheckbox.Indicator keepMounted className={styles.checkboxIndicator}>
      {indeterminate ? <Minus /> : <Check />}
    </BaseCheckbox.Indicator>
  </BaseCheckbox.Root>
));

Checkbox.displayName = 'Checkbox';
