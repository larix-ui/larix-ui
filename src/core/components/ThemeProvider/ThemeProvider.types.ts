import { ThemeColor, ThemeSurface } from '../../types';

export type ThemeRegistryEntry = {
  theme: Theme;
  vars: Record<string, string>;
};

export type Theme = {
  displayName: string;
  dark: boolean;
  shadowStrength: number;
  colors: Record<ThemeColor, {
    bg: string;
    text: string;
    focus: string;
  }>;
  surface: Record<ThemeSurface, {
    bg: string;
    bgBlur?: number;

    /** Opacity of the background, from 0 to 1. Defaults to the opacity of `bg` itself. */
    bgOpacity?: number;
    border?: string;
  }>;
  variants?: Partial<Record<'ghost' | 'shaded' | 'solid', {

    /**
     * Opacity of the background, from 0 to 1. Hover and active are a fixed amount more opaque. For
     * ghost elements, this is the opacity on hover. Defaults to 1 for solid elements, and to more
     * for lighter colors for the others.
     */
    bgOpacity?: number;
  }>>;
  skeleton: {
    bg: string;
    animation: 'pulse' | 'wave';

    /** Height of a skeleton text line as a proportion of the font size, from 0 to 1. */
    textProportion: number;
  };
  text: {
    header: string;
    body: string;
    ui: string;
    muted: string;
    link: string;
  };
};
