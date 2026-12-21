import {
  CSSProperties,
  ElementRef,
  forwardRef,
  HTMLAttributes,
  ReactElement,
} from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import clsx from 'clsx';

import { ElementIntent, ElementSize } from '../../types';
import { lx } from '../../utils';

import styles from './Switch.module.scss';

export interface SwitchProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'defaultValue'> {
  defaultValue?: boolean;
  disabled?: boolean;
  intent?: ElementIntent;
  name?: string;
  onChange?: (value: boolean) => void;
  size?: ElementSize;
  value?: boolean;
}

export const Switch = forwardRef<ElementRef<typeof BaseSwitch.Root>, SwitchProps>(({
  className,
  defaultValue = false,
  disabled = false,
  intent = 'primary',
  onChange,
  size = 'large',
  style,
  value,
  ...props
}, ref): ReactElement => (
  <BaseSwitch.Root
    ref={ref}
    {...props}
    data-size={size}
    className={clsx(lx({
      variant: 'shaded',
      intent: 'secondary',
    }), styles.switchControl, className)}
    style={{
      ...style,
      '--switch-checked-track': `var(--lx-color-solid-${!disabled ? intent : 'secondary'}-bg)`,
      '--switch-checked-thumb': `var(--lx-color-solid-${!disabled ? intent : 'secondary'}-text)`,
    } as CSSProperties}
    checked={value}
    defaultChecked={defaultValue}
    disabled={disabled}
    onCheckedChange={onChange}
  >
    <BaseSwitch.Thumb className={styles.switchThumb} />
  </BaseSwitch.Root>
));

Switch.displayName = 'Switch';
