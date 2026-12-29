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
    border?: string;
  }>;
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
