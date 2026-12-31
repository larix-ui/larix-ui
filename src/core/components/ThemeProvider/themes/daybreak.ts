import type { Theme } from '../ThemeProvider.types';
import { brandPrimary, brandSecondary } from './shared';

export const daybreak: Theme = {
  displayName: 'Daybreak',
  dark: false,
  shadowStrength: 0.05,
  surface: {
    glass: {
      bg: brandSecondary(100),
      bgBlur: 15,
      bgOpacity: 0.65,
      border: brandSecondary(45, 0.15),
    },
    page: {
      bg: brandSecondary(95),
    },
    card: {
      bg: brandSecondary(100),
      border: brandSecondary(90),
    },
    backdrop: {
      bg: 'hsl(0, 0%, 0%)',
      bgBlur: 1.5,
      bgOpacity: 0.45,
    },
  },
  variants: {
    ghost: {
      bgOpacity: 0.05,
    },
  },
  skeleton: {
    animation: 'pulse',
    textProportion: 0.75,
    bg: brandSecondary(45, 0.15),
  },
  text: {
    body: brandSecondary(45),
    header: brandSecondary(30),
    ui: brandSecondary(35),
    muted: brandSecondary(60),
    link: brandPrimary(),
  },
  colors: {
    accent: {
      bg: brandPrimary(),
      focus: brandPrimary(),
      text: 'hsl(0, 0%, 100%)',
    },
    neutral: {
      bg: brandSecondary(45),
      focus: brandPrimary(),
      text: brandSecondary(100),
    },
    red: {
      bg: 'hsl(5, 90%, 60%)',
      focus: 'hsl(5, 90%, 60%)',
      text: 'hsl(0, 0%, 100%)',
    },
    yellow: {
      bg: 'hsl(40, 100%, 70%)',
      focus: 'hsl(40, 100%, 70%)',
      text: 'hsl(40, 100%, 15%)',
    },
    green: {
      bg: 'hsl(130, 35%, 50%)',
      focus: 'hsl(130, 35%, 50%)',
      text: 'hsl(0, 0%, 100%)',
    },
    blue: {
      bg: 'hsl(220, 65%, 60%)',
      focus: 'hsl(220, 65%, 60%)',
      text: 'hsl(0, 0%, 100%)',
    },
    orange: {
      bg: 'hsl(28, 95%, 58%)',
      focus: 'hsl(28, 95%, 58%)',
      text: 'hsl(0, 0%, 100%)',
    },
    teal: {
      bg: 'hsl(175, 50%, 42%)',
      focus: 'hsl(175, 50%, 42%)',
      text: 'hsl(0, 0%, 100%)',
    },
    purple: {
      bg: 'hsl(270, 55%, 62%)',
      focus: 'hsl(270, 55%, 62%)',
      text: 'hsl(0, 0%, 100%)',
    },
    magenta: {
      bg: 'hsl(330, 75%, 60%)',
      focus: 'hsl(330, 75%, 60%)',
      text: 'hsl(0, 0%, 100%)',
    },
  },
};
