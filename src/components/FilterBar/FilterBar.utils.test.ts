import {
  describe,
  expect,
  it,
} from 'vitest';

import { getToggledValues } from './FilterBar.utils';

describe('getToggledValues', () => {
  it('adds an unselected value.', () => {
    expect(getToggledValues(['docs'], 'blog')).toEqual(['docs', 'blog']);
  });

  it('removes a selected value.', () => {
    expect(getToggledValues(['docs', 'blog'], 'docs')).toEqual(['blog']);
  });
});
