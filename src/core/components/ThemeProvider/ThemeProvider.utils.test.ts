import {
  describe,
  expect,
  it,
} from 'vitest';

import { light } from './themes/light';
import { ELEMENT_INTENTS } from '../../types';
import { buildThemeVars, mix } from './ThemeProvider.utils';

const GLASS_TOKENS = [
  'bg',
  'bg-hover',
  'bg-active',
  'text',
  'text-hover',
  'text-active',
  'border',
  'border-hover',
  'border-active',
  'focus-outline',
];

describe('mix', () => {
  it('returns the base color for a proportion of 0.', () => {
    expect(mix('#12AB34', '#FEDCBA', 0)).toBe('#12AB34');
  });

  it('returns the other color for a proportion of 1.', () => {
    expect(mix('#12AB34', '#FEDCBA', 1)).toBe('#FEDCBA');
  });

  it('returns uppercase hex for lowercase colors.', () => {
    expect(mix('#12ab34', '#fedcba', 0.5)).toBe('#88C377');
  });
});

describe('buildThemeVars', () => {
  it.each(ELEMENT_INTENTS)('sets every glass token for the %s intent.', (intent) => {
    const vars = buildThemeVars(light);
    for (const token of GLASS_TOKENS) {
      expect(vars[`--lx-color-glass-${intent}-${token}`], token).toBeTruthy();
    }
  });
});
