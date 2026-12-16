import { forwardRef, ReactElement } from 'react';
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import clsx from 'clsx';

import { ElementIntent, ElementVariant } from '../../types';
import { getStyleClassNames } from '../../utils/getStyleClassNames';
import { ButtonProps } from '../Button';
import { Spinner } from '../Spinner';

import sizes from '../../style/sizes.module.scss';
import buttonStyles from '../Button/Button.module.scss';

export interface ToggleProps extends Omit<ButtonProps, 'href' | 'onNavigate' | 'rel' | 'target' | 'value'> {
  activeIntent?: ElementIntent;
  activeVariant?: ElementVariant;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  pressed?: boolean;
}

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(({
  activeIntent = 'primary',
  activeVariant,
  align = 'center',
  border = false,
  className,
  collapsePadding,
  corners = 'normal',
  icon,
  iconPosition,
  intent = 'secondary',
  loading = false,
  onPressedChange,
  rounded,
  size = 'normal',
  text,
  variant = 'solid',
  ...props
}, ref): ReactElement => (
  <BaseToggle
    ref={ref}
    {...props}
    className={(state) => clsx(getStyleClassNames({
      border,
      collapsePadding,
      corners,
      intent: state.pressed ? activeIntent : intent,
      rounded,
      size,
      square: icon && !text,
      variant: state.pressed ? (activeVariant ?? variant) : variant,
    }), buttonStyles.button, className)}
    data-align={align}
    data-reverse={iconPosition === 'end'}
    onPressedChange={(pressed) => onPressedChange?.(pressed)}
  >
    {icon && !loading && (
      <span className={sizes.icon}>{icon}</span>
    )}
    {loading && (
      <span className={sizes.icon}>
        <Spinner size={16} />
      </span>
    )}
    {text && (
      <span className={buttonStyles.buttonText}>{text}</span>
    )}
  </BaseToggle>
));

Toggle.displayName = 'Toggle';
