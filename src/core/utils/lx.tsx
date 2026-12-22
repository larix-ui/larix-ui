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
  glass?: boolean;
  size?: ElementSize;
  elevation?: ElementElevation;
  collapsePadding?: boolean;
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

  if (config.intent && !config.variant) {
    classNames.add(variants.ghost);
    classNames.add(variants[config.intent]);
  }

  if (config.variant) {
    classNames.add(variants[config.variant]);
    if (config.intent) {
      classNames.add(variants[config.intent]);
    } else {
      if (config.variant !== 'surface') {
        classNames.add(variants.secondary);
      }
    }
  }

  if (config.glass) {
    classNames.add(variants.glass);
  }

  if (config.border && !(config.variant === 'solid')) {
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
    classNames.add(variants[config.intent ?? 'secondary']);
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

    if (config.rounded) {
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
