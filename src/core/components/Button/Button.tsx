import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  forwardRef,
  MouseEventHandler,
  ReactElement,
  Ref,
} from 'react';
import clsx from 'clsx';

import {
  ElementCorners,
  ElementIntent,
  ElementSize,
  ElementVariant,
} from '../../types';
import { handleNavigationClick } from '../../utils/handleNavigationClick';
import { lx } from '../../utils/lx';
import { Spinner } from '../Spinner';

import sizes from '../../style/sizes.module.scss';
import styles from './Button.module.scss';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'children'> {
  align?: 'start' | 'center' | 'end';
  border?: boolean;
  className?: string;
  collapsePadding?: boolean;
  corners?: boolean | ElementCorners;
  href?: string;
  icon?: ReactElement;
  iconPosition?: 'start' | 'end';
  intent?: ElementIntent;
  loading?: boolean;
  onNavigate?: (path: string) => void;
  rel?: string;

  /** @deprecated Use `corners="round"`. */
  rounded?: boolean;
  size?: ElementSize;
  target?: string;
  text?: string;
  variant?: ElementVariant;
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(({
  align = 'center',
  border = false,
  className,
  collapsePadding,
  corners = 'normal',
  href,
  icon,
  iconPosition,
  intent = 'secondary',
  loading = false,
  onNavigate,
  rel,
  rounded,
  size = 'normal',
  target,
  text,
  type = 'button',
  variant = 'solid',
  ...props
}, ref): ReactElement => {
  const resolvedClassName = clsx(lx({
    border,
    collapsePadding,
    corners,
    intent,
    rounded,
    size,
    square: icon && !text,
    variant,
  }), styles.button, className);

  const content = (
    <>
      {icon && !loading && (
        <span className={sizes.icon}>{icon}</span>
      )}
      {loading && (
        <span className={sizes.icon}>
          <Spinner size={16} />
        </span>
      )}
      {text && (
        <span className={styles.buttonText}>{text}</span>
      )}
    </>
  );

  if (href != null) {
    return (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        className={resolvedClassName}
        data-align={align}
        data-reverse={iconPosition === 'end'}
        href={href}
        rel={rel}
        target={target}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        onClick={(e) => {
          (props.onClick as MouseEventHandler<HTMLAnchorElement> | undefined)?.(e);
          handleNavigationClick(e, href, onNavigate);
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      className={resolvedClassName}
      data-align={align}
      data-reverse={iconPosition === 'end'}
      type={type}
      {...props}
    >
      {content}
    </button>
  );
});

Button.displayName = 'Button';
