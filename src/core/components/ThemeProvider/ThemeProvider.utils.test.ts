import {
  describe,
  expect,
  it,
} from 'vitest';

import { light } from './themes/light';
import { ELEMENT_INTENTS, THEME_SURFACES } from '../../types';
import { buildThemeVars, mix } from './ThemeProvider.utils';

const GLASS_TOKENS = [
  'bg',
  'bg-hover',
  'bg-active',
  'border',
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
  it('sets every glass token.', () => {
    const vars = buildThemeVars(light);
    for (const token of GLASS_TOKENS) {
      expect(vars[`--lx-color-glass-${token}`], token).toBeTruthy();
    }
  });

  it('does not set glass tokens for intents.', () => {
    const vars = buildThemeVars(light);
    for (const intent of ELEMENT_INTENTS) {
      expect(vars).not.toHaveProperty(`--lx-color-glass-${intent}-bg`);
    }
  });

  it('keeps the opacity of the glass background when hovered or active.', () => {
    const vars = buildThemeVars({
      ...light,
      surface: {
        ...light.surface,
        glass: { ...light.surface.glass, bg: '#F0F0F080' },
      },
    });
    expect(vars['--lx-color-glass-bg-hover']).toMatch(/^#[0-9A-F]{6}80$/);
    expect(vars['--lx-color-glass-bg-active']).toMatch(/^#[0-9A-F]{6}80$/);
  });

  it.each(THEME_SURFACES)('sets the background, blur and border of the %s surface.', (surface) => {
    const vars = buildThemeVars({
      ...light,
      surface: {
        ...light.surface,
        [surface]: { bg: '#12AB34', bgBlur: 5, border: '#FEDCBA' },
      },
    });
    expect(vars[`--lx-color-${surface}-bg`]).toBe('#12AB34');
    expect(vars[`--lx-${surface}-bg-blur`]).toBe('blur(5px)');
    expect(vars[`--lx-color-${surface}-border`]).toBe('#FEDCBA');
  });

  it.each(THEME_SURFACES)('sets no blur and a transparent border if the %s surface has none.', (surface) => {
    const vars = buildThemeVars({
      ...light,
      surface: {
        ...light.surface,
        [surface]: { bg: '#12AB34' },
      },
    });
    expect(vars[`--lx-${surface}-bg-blur`]).toBe('none');
    expect(vars[`--lx-color-${surface}-border`]).toBe('transparent');
  });

  it('gives nested backdrops half the opacity of the backdrop.', () => {
    const vars = buildThemeVars({
      ...light,
      surface: {
        ...light.surface,
        backdrop: { bg: '#12AB3480' },
      },
    });
    expect(vars['--lx-color-backdrop-bg-nested']).toBe('#12AB3440');
  });
});
