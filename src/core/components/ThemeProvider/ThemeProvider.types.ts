import { ThemeColor } from '../../types';

export type ThemeRegistryEntry = {
  theme: Theme;
  vars: Record<string, string>;
};

export type Theme = {
  displayName: string;
  dark: boolean;
  overlayStrength: number;
  shadowStrength: number;

  skeletonAnimation: 'pulse' | 'wave';

  /** Height of a skeleton text line as a proportion of the font size, from 0 to 1. */
  skeletonTextProportion: number;
  colors: Record<ThemeColor, {
    bg: string;
    text: string;
    focus: string;
  }>;
  surface: {
    glass: {

      /** Should be translucent. */
      bg: string;

      /** Blur of whatever is behind the glass, in pixels. */
      bgBlur: number;
      border: string;
    };
    page: {
      bg: string;
    };
    card: {
      bg: string;
      border: string;
    };
    skeleton: {
      bg: string;
    };
  };
  text: {
    header: string;
    body: string;
    ui: string;
    muted: string;
    link: string;
  };
};
