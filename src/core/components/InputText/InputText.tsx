import {
  cloneElement,
  forwardRef,
  InputHTMLAttributes,
  ReactElement,
} from 'react';
import clsx from 'clsx';

import {
  ElementCorners,
  ElementIntent,
  ElementSize,
  ElementVariant,
} from '../../types';
import { lx } from '../../utils';

import sizes from '../../style/sizes.module.scss';
import styles from './InputText.module.scss';

export interface InputTextProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  border?: boolean;
  icon?: ReactElement<{ className?: string }>;
  loading?: boolean;
  corners?: boolean | ElementCorners;
  intent?: ElementIntent;
  size?: ElementSize;
  variant?: ElementVariant;
}

export const InputText = forwardRef<HTMLInputElement, InputTextProps>(({
  border = true,
  children,
  className,
  corners = 'normal',
  icon,
  loading = false, // TODO: Implement skeleton loading state
  disabled,
  intent = 'secondary',
  size = 'normal',
  variant = 'ghost',
  ...props
}, ref): ReactElement => (
  <div
    className={lx({ corners, size }, styles.inputText, className)}
    data-corners={corners === true ? 'normal' : corners || undefined}
    data-has-icon={icon ? true : undefined}
    data-size={size}
  >
    {icon && (
      <div className={styles.inputTextIconWrapper}>
        {cloneElement(icon, {
          className: clsx(sizes.icon, icon.props.className),
        })}
      </div>
    )}
    <input
      ref={ref}
      className={lx({
        corners,
        intent,
        variant,
        border,
      })}
      disabled={loading || disabled}
      {...props}
    />
    {children}
  </div>
));

InputText.displayName = 'InputText';
