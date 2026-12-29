import clsx, { ClassValue } from 'clsx';

import {
  ElementCorners,
  ElementElevation,
  ElementIntent,
  ElementSize,
  ElementVariant,
  Side,
} from '../types';

import borders from '../style/borders.module.scss';
import corners from '../style/corners.module.scss';
import shadows from '../style/shadows.module.scss';
import sizes from '../style/sizes.module.scss';
import variants from '../style/variants.module.scss';

const camelKey = (keys: string[]) => keys.map((key, i) => (
  i === 0 ? key : key.charAt(0).toUpperCase() + key.slice(1)
)).join('');

type LxConfig = {
  intent?: ElementIntent;
  variant?: ElementVariant;

  /** @deprecated Use `variant="glass"`. */
  glass?: boolean;
  size?: ElementSize;
  elevation?: ElementElevation;
  collapsePadding?: boolean;

  /** @deprecated Use `corners="round"`. */
  rounded?: boolean;
  square?: boolean;
  border?: boolean | Side | Side[];
  corners?: boolean | ElementCorners;
};

export const lx = (
  config: LxConfig,
  ...args: ClassValue[]
): string => {
  const classNames: Set<string> = new Set();
  const variant = config.glass ? 'glass' : config.variant;

  if (config.intent && !variant) {
    classNames.add(variants.ghost);
    classNames.add(variants[config.intent]);
  }

  if (variant) {
    classNames.add(variants[variant]);
    if (config.intent) {
      classNames.add(variants[config.intent]);
    } else {
      if (variant !== 'surface' && variant !== 'glass') {
        classNames.add(variants.secondary);
      }
    }
  }

  if (config.border && !(variant === 'solid')) {
    if (Array.isArray(config.border)) {
      for (const side of config.border) {
        const key = camelKey(['border', side]) as keyof typeof borders;
        classNames.add(borders[key]);
      }
    } else if (typeof config.border === 'string') {
      const key = camelKey(['border', config.border]) as keyof typeof borders;
      classNames.add(borders[key]);
    } else {
      classNames.add(borders.border);
    }
    if (config.intent || variant !== 'glass') {
      classNames.add(variants[config.intent ?? 'secondary']);
    }
  }

  const resolvedCorners = config.rounded ? 'round' : config.corners;
  if (resolvedCorners) {
    if (typeof resolvedCorners === 'string') {
      const key = camelKey(['corners', resolvedCorners]) as keyof typeof corners;
      classNames.add(corners[key]);
    } else {
      classNames.add(corners.corners);
    }
  }

  if (config.size) {
    const key = camelKey(['size', config.size]) as keyof typeof sizes;
    classNames.add(sizes[key]);

    if (resolvedCorners === 'round') {
      classNames.add(sizes.rounded);
    }

    if (config.square) {
      classNames.add(sizes.square);
    }

    if (config.collapsePadding) {
      classNames.add(sizes.collapsePadding);
    }
  }

  if (config.elevation) {
    const key = `elevation${config.elevation}` as keyof typeof shadows;
    classNames.add(shadows[key]);
  }

  return clsx(Array.from(classNames), ...args);
};

/**
 * @deprecated Use `lx`.
 */
export const sx = lx;
