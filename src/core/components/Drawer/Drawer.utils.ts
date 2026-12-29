import { CSSProperties } from 'react';

import { Side } from '../../types';
import { getCssValue } from '../../utils';

type PaddingValue = string | number;

export type DrawerPadding = PaddingValue | Partial<Record<Side, PaddingValue>>;

const getInnerPadding = (value: PaddingValue | undefined): string | undefined => {
  const cssValue = getCssValue(value);
  return cssValue === undefined ? undefined : `max(0px, ${cssValue} - var(--lx-border-width))`;
};

export const getPaddingStyle = (padding: DrawerPadding | undefined): CSSProperties => {
  const sides = typeof padding === 'object' ? padding : {
    top: padding,
    right: padding,
    bottom: padding,
    left: padding,
  };
  return {
    '--drawer-user-padding-top': getInnerPadding(sides.top),
    '--drawer-user-padding-right': getInnerPadding(sides.right),
    '--drawer-user-padding-bottom': getInnerPadding(sides.bottom),
    '--drawer-user-padding-left': getInnerPadding(sides.left),
  } as CSSProperties;
};
