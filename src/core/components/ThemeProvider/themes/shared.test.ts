import {
  describe,
  expect,
  it,
} from 'vitest';

import { brandSecondary } from './shared';

describe('brandSecondary', () => {
  it('is opaque by default.', () => {
    expect(brandSecondary(55)).toBe('hsl(220, 22.5%, 55%, 1)');
  });

  it('uses the given opacity.', () => {
    expect(brandSecondary(55, 0.15)).toBe('hsl(220, 22.5%, 55%, 0.15)');
  });

  it('limits the lightness to between 0 and 100.', () => {
    expect(brandSecondary(-10)).toBe('hsl(220, 22.5%, 0%, 1)');
    expect(brandSecondary(110)).toBe('hsl(220, 22.5%, 100%, 1)');
  });

  it('limits the opacity to between 0 and 1.', () => {
    expect(brandSecondary(55, -0.5)).toBe('hsl(220, 22.5%, 55%, 0)');
    expect(brandSecondary(55, 1.5)).toBe('hsl(220, 22.5%, 55%, 1)');
  });
});
