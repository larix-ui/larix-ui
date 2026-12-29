import {
  describe,
  expect,
  it,
} from 'vitest';

import { lx } from './lx';

import sizes from '../style/sizes.module.scss';
import variants from '../style/variants.module.scss';

const getClasses = (...args: Parameters<typeof lx>): string[] => lx(...args).split(' ').sort();

describe('lx', () => {
  it('gives glass the colors of its intent.', () => {
    expect(getClasses({ variant: 'glass', intent: 'danger' })).toEqual([variants.danger, variants.glass].sort());
  });

  it('does not color the content of glass without an intent, even if it has a border.', () => {
    expect(getClasses({ variant: 'glass', border: true })).not.toContain(variants.secondary);
  });

  it('treats the glass option as the glass variant.', () => {
    expect(getClasses({ variant: 'surface', glass: true, border: true })).toEqual(
      getClasses({ variant: 'glass', border: true }),
    );
  });

  it('gives round corners the same result as rounded.', () => {
    const classes = getClasses({ corners: 'round', size: 'large' });
    expect(classes).toContain(sizes.rounded);
    expect(classes).toEqual(getClasses({ corners: 'normal', rounded: true, size: 'large' }));
  });
});
