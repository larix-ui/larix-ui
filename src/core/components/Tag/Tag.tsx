import {
  AnchorHTMLAttributes,
  forwardRef,
  ReactElement,
  Ref,
} from 'react';
import clsx from 'clsx';
import { X } from 'lucide-react';

import { handleNavigationClick } from '../../utils/handleNavigationClick';
import { lx } from '../../utils/lx';
import { ButtonProps } from '../Button';

import styles from './Tag.module.scss';

export interface TagProps extends Omit<ButtonProps, 'align' | 'collapsePadding' | 'iconPosition' | 'loading'> {
  onRemove?: () => void;
}

export const Tag = forwardRef<HTMLSpanElement | HTMLAnchorElement, TagProps>(({
  border = false,
  className,
  corners = 'normal',
  href,
  icon,
  intent = 'secondary',
  onClick,
  onNavigate,
  onRemove,
  rel,
  size = 'normal',
  target,
  text,
  variant = 'solid',
  rounded,
  ...props
}, ref): ReactElement => {
  const resolvedCorners = rounded ? 'round' : corners;
  const resolvedClassName = clsx(lx({
    border,
    corners: resolvedCorners,
    intent,
    variant,
  }), styles.tag, className);

  const content = (
    <>
      {icon && (
        <span className={styles.tagIcon}>{icon}</span>
      )}
      {text && (
        <span>{text}</span>
      )}
      {onRemove && (
        <button
          type="button"
          className={styles.tagRemove}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label="Remove"
        >
          <X />
        </button>
      )}
    </>
  );

  if (href != null) {
    return (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        className={resolvedClassName}
        data-corners={resolvedCorners === true ? 'normal' : resolvedCorners || undefined}
        data-size={size}
        href={href}
        rel={rel}
        target={target}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
        onClick={(e) => handleNavigationClick(e, href, onNavigate)}
      >
        {content}
      </a>
    );
  }

  return (
    <span
      ref={ref as Ref<HTMLSpanElement>}
      className={resolvedClassName}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-corners={resolvedCorners === true ? 'normal' : resolvedCorners || undefined}
      data-size={size}
      onClick={onClick}
      {...props}
    >
      {content}
    </span>
  );
});

Tag.displayName = 'Tag';
