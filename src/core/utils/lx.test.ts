import {
  describe,
  expect,
  it,
} from 'vitest';

import { lx } from './lx';

import borders from '../style/borders.module.scss';
import sizes from '../style/sizes.module.scss';
import variants from '../style/variants.module.scss';

const getClasses = (...args: Parameters<typeof lx>): string[] => lx(...args).split(' ').sort();

describe('lx', () => {
  it('does not color the content of glass without an intent, even if it has a border.', () => {
    expect(getClasses({ variant: 'glass', border: true })).not.toContain(variants.secondary);
  });

  it('treats the glass option as the glass variant.', () => {
    expect(getClasses({ variant: 'surface', glass: true, border: true })).toEqual(
      getClasses({ variant: 'glass', border: true }),
    );
  });

  it('gives solid elements a border, so that they are as large as in other variants.', () => {
    expect(getClasses({ variant: 'solid', border: true })).toContain(borders.border);
    expect(getClasses({ variant: 'solid' })).not.toContain(borders.border);
  });

  it('gives only round corners the rounded size class.', () => {
    expect(getClasses({ corners: 'round', size: 'large' })).toContain(sizes.rounded);
    expect(getClasses({ corners: 'normal', size: 'large' })).not.toContain(sizes.rounded);
  });
});
