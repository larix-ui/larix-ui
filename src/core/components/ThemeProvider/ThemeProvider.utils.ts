import Color from 'colorjs.io';

import { ElementIntent, ThemeColor } from '../../types';
import { Theme } from './ThemeProvider.types';

export const shift = (color: string, value: number): string => {
  const c = new Color(color).to('oklch');
  const lightness = c.coords[0] ?? 0;
  const delta = value * (1 - lightness);
  c.coords[0] = lightness > 0.5 ? Math.max(0, lightness - delta) : Math.min(1, lightness + delta);
  return c.to('srgb').toString({ format: 'hex' }).toUpperCase();
};

export const alpha = (color: string, value: number): string => {
  const c = new Color(color).to('srgb');
  c.alpha = value;
  return c.toString({ format: 'hex' }).toUpperCase();
};

/** Blends the second color into the first one, by a proportion from 0 to 1. */
export const mix = (base: string, color: string, value: number): string => (
  new Color(base).mix(color, value, {
    space: 'srgb',
    outputSpace: 'srgb',
  }).toString({ format: 'hex' }).toUpperCase()
);

export const intentColorMap: Record<ElementIntent, ThemeColor> = {
  primary: 'accent',
  secondary: 'neutral',
  danger: 'red',
  warning: 'yellow',
  success: 'green',
  info: 'blue',
};

export const buildThemeVars = (theme: Theme): Record<string, string> => {
  const vars: Record<string, string> = {
    '--lx-color-card-bg': theme.surface.card.bg,
    '--lx-color-card-border': theme.surface.card.border,
    '--lx-color-glass-bg': theme.surface.glass.bg,
    '--lx-color-page-bg': theme.surface.page.bg,
    '--lx-color-skeleton-bg': theme.surface.skeleton.bg,
    '--lx-color-text-body': theme.text.body,
    '--lx-color-text-header': theme.text.header,
    '--lx-color-text-link': theme.text.link,
    '--lx-color-text-muted': theme.text.muted,
    '--lx-color-text-ui': theme.text.ui,
    '--lx-overlay-strength': String(theme.overlayStrength),
    '--lx-shadow-strength': String(theme.shadowStrength),
    '--lx-glass-opacity': String(theme.glassOpacity),
    '--lx-glass-blur': `${theme.glassBlur}px`,
    '--lx-skeleton-animation': `lx-skeleton-${theme.skeletonAnimation}`,
    '--lx-skeleton-text-proportion': String(theme.skeletonTextProportion),
    '--lx-scroll-indicator-shadow': `rgb(0 0 0 / ${theme.shadowStrength * 0.8})`,
    '--lx-modal-backdrop-bg': `rgb(0 0 0 / ${theme.overlayStrength})`,
    '--lx-modal-backdrop-nested-bg': `rgb(0 0 0 / ${theme.overlayStrength * 0.5})`,
  };

  for (const [color, { bg, text }] of Object.entries(theme.colors)) {
    Object.assign(vars, {
      [`--lx-color-${color}-bg`]: bg,
      [`--lx-color-${color}-text`]: text,
    });
  }

  for (const [intent, color] of Object.entries(intentColorMap)) {
    const { bg, text, focus } = theme.colors[color];

    // Make the alpha increases on hover more strong for lighter colors:
    const offset = (new Color(bg).to('oklch').coords[0] ?? 0) * 0.2;

    Object.assign(vars, {

      // Solid
      [`--lx-color-solid-${intent}-bg`]: bg,
      [`--lx-color-solid-${intent}-bg-hover`]: shift(bg, 0.35),
      [`--lx-color-solid-${intent}-bg-active`]: shift(bg, 0.60),
      [`--lx-color-solid-${intent}-text`]: text,
      [`--lx-color-solid-${intent}-text-hover`]: text,
      [`--lx-color-solid-${intent}-text-active`]: text,
      [`--lx-color-solid-${intent}-border`]: bg,
      [`--lx-color-solid-${intent}-border-hover`]: shift(bg, 0.35),
      [`--lx-color-solid-${intent}-border-active`]: shift(bg, 0.60),
      [`--lx-color-solid-${intent}-focus-outline`]: alpha(focus ?? bg, 0.65),

      // Shaded
      [`--lx-color-shaded-${intent}-bg`]: alpha(bg, 0.10 + offset),
      [`--lx-color-shaded-${intent}-bg-hover`]: alpha(bg, 0.25 + offset),
      [`--lx-color-shaded-${intent}-bg-active`]: alpha(bg, 0.40 + offset),
      [`--lx-color-shaded-${intent}-text`]: bg,
      [`--lx-color-shaded-${intent}-text-hover`]: bg,
      [`--lx-color-shaded-${intent}-text-active`]: bg,
      [`--lx-color-shaded-${intent}-border`]: alpha(bg, 0.40 + offset),
      [`--lx-color-shaded-${intent}-border-hover`]: alpha(bg, 0.55 + offset),
      [`--lx-color-shaded-${intent}-border-active`]: alpha(bg, 0.70 + offset),
      [`--lx-color-shaded-${intent}-focus-outline`]: alpha(focus ?? bg, 0.55),

      // Ghost
      [`--lx-color-ghost-${intent}-bg`]: 'transparent',
      [`--lx-color-ghost-${intent}-bg-hover`]: alpha(bg, offset),
      [`--lx-color-ghost-${intent}-bg-active`]: alpha(bg, 0.05 + offset),
      [`--lx-color-ghost-${intent}-text`]: bg,
      [`--lx-color-ghost-${intent}-text-hover`]: bg,
      [`--lx-color-ghost-${intent}-text-active`]: bg,
      [`--lx-color-ghost-${intent}-border`]: alpha(bg, 0.05 + offset),
      [`--lx-color-ghost-${intent}-border-hover`]: alpha(bg, 0.10 + offset),
      [`--lx-color-ghost-${intent}-border-active`]: alpha(bg, 0.15 + offset),
      [`--lx-color-ghost-${intent}-focus-outline`]: alpha(focus ?? bg, 0.45),

      // Glass
      [`--lx-color-glass-${intent}-bg`]: alpha(theme.surface.glass.bg, theme.glassOpacity),
      [`--lx-color-glass-${intent}-bg-hover`]: alpha(mix(theme.surface.glass.bg, bg, offset), theme.glassOpacity),
      [`--lx-color-glass-${intent}-bg-active`]: alpha(mix(theme.surface.glass.bg, bg, 0.05 + offset), theme.glassOpacity),
      [`--lx-color-glass-${intent}-text`]: bg,
      [`--lx-color-glass-${intent}-text-hover`]: bg,
      [`--lx-color-glass-${intent}-text-active`]: bg,
      [`--lx-color-glass-${intent}-border`]: alpha(bg, 0.05 + offset),
      [`--lx-color-glass-${intent}-border-hover`]: alpha(bg, 0.10 + offset),
      [`--lx-color-glass-${intent}-border-active`]: alpha(bg, 0.15 + offset),
      [`--lx-color-glass-${intent}-focus-outline`]: alpha(focus ?? bg, 0.45),
    });
  }

  return vars;
};
