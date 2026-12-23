import {
  describe,
  expect,
  it,
} from 'vitest';

import { getLineWidths } from './SkeletonLines.utils';

describe('getLineWidths', () => {
  it('should render a fraction below one as a single partial line.', () => {
    expect(getLineWidths(0.5)).toEqual([50]);
  });
  it('should render a whole number as full lines.', () => {
    expect(getLineWidths(1)).toEqual([100]);
    expect(getLineWidths(3)).toEqual([100, 100, 100]);
  });
  it('should render the remainder as the width of the final line.', () => {
    expect(getLineWidths(4.75)).toEqual([100, 100, 100, 100, 75]);
  });
  it('should be empty for zero, negative or non-finite values.', () => {
    expect(getLineWidths(0)).toEqual([]);
    expect(getLineWidths(-1)).toEqual([]);
    expect(getLineWidths(NaN)).toEqual([]);
  });
});
