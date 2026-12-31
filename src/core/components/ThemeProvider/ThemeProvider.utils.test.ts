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
        glass: { ...light.surface.glass, bg: '#F0F0F0', bgOpacity: 0.5 },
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

  it.each([
    ['ghost', { 'bg-hover': 0.5, 'bg-active': 0.55 }],
    ['shaded', { 'bg': 0.5, 'bg-hover': 0.65, 'bg-active': 0.8 }],
    ['solid', { 'bg': 0.5, 'bg-hover': 0.65, 'bg-active': 0.8 }],
  ])('uses the background opacity of the %s variant for its backgrounds only.', (variant, opacities) => {
    const defaultVars = buildThemeVars(light);
    const vars = buildThemeVars({ ...light, variants: { [variant]: { bgOpacity: 0.5 } } });
    const expected = ELEMENT_INTENTS.flatMap((intent) => (
      Object.entries(opacities).map(([token, opacity]) => ({
        key: `--lx-color-${variant}-${intent}-${token}`,
        opacity,
      }))
    ));
    expect(Object.keys(vars).filter((key) => vars[key] !== defaultVars[key])).toEqual(expected.map(({ key }) => key));
    for (const { key, opacity } of expected) {
      expect(parseInt(vars[key].slice(7), 16) / 255, key).toBeCloseTo(opacity, 2);
    }
  });

  it.each(THEME_SURFACES)('replaces the opacity of the background of the %s surface, if it is set.', (surface) => {
    const getBg = (bg: string, bgOpacity?: number): string => buildThemeVars({
      ...light,
      surface: {
        ...light.surface,
        [surface]: { bg, bgOpacity },
      },
    })[`--lx-color-${surface}-bg`];
    expect(getBg('#12AB34', 0.5)).toBe('#12AB3480');
    expect(getBg('#12AB3480', 0.25)).toBe('#12AB3440');
    expect(getBg('#12AB3480')).toBe('#12AB3480');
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
