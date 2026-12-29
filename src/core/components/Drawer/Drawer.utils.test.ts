import {
  describe,
  expect,
  it,
} from 'vitest';

import { getPaddingStyle } from './Drawer.utils';

describe('getPaddingStyle', () => {
  it('leaves every side unset without a padding.', () => {
    expect(Object.values(getPaddingStyle(undefined))).toEqual([undefined, undefined, undefined, undefined]);
  });

  it('applies a single value to every side, minus the border.', () => {
    const value = 'max(0px, 2rem - var(--lx-border-width))';
    expect(getPaddingStyle('2rem')).toEqual({
      '--drawer-user-padding-top': value,
      '--drawer-user-padding-right': value,
      '--drawer-user-padding-bottom': value,
      '--drawer-user-padding-left': value,
    });
  });

  it('only sets the given sides, including 0.', () => {
    expect(getPaddingStyle({ left: 40, right: 0 })).toEqual({
      '--drawer-user-padding-top': undefined,
      '--drawer-user-padding-right': 'max(0px, 0px - var(--lx-border-width))',
      '--drawer-user-padding-bottom': undefined,
      '--drawer-user-padding-left': 'max(0px, 40px - var(--lx-border-width))',
    });
  });
});
