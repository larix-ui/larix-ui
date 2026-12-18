import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  formatNumber,
  isNumberText,
  parseNumber,
} from './InputNumber.utils';

describe('InputNumber.utils', () => {
  describe('isNumberText', () => {
    it('should allow numbers and the start of one.', () => {
      expect(isNumberText('')).toBe(true);
      expect(isNumberText('-')).toBe(true);
      expect(isNumberText('1.')).toBe(true);
      expect(isNumberText('-12.5')).toBe(true);
      expect(isNumberText('.5')).toBe(true);
    });

    it('should not allow other text.', () => {
      expect(isNumberText('a')).toBe(false);
      expect(isNumberText('1-')).toBe(false);
      expect(isNumberText('1.2.3')).toBe(false);
      expect(isNumberText('1e5')).toBe(false);
    });
  });

  describe('parseNumber', () => {
    it('should read a number.', () => {
      expect(parseNumber('3')).toBe(3);
      expect(parseNumber('-12.5')).toBe(-12.5);
      expect(parseNumber('1.')).toBe(1);
      expect(parseNumber('.5')).toBe(0.5);
    });

    it('should give undefined for empty text or the start of a number.', () => {
      expect(parseNumber('')).toBeUndefined();
      expect(parseNumber('-')).toBeUndefined();
      expect(parseNumber('.')).toBeUndefined();
      expect(parseNumber('-.')).toBeUndefined();
    });
  });

  describe('formatNumber', () => {
    it('should write a number.', () => {
      expect(formatNumber(3)).toBe('3');
      expect(formatNumber(-12.5)).toBe('-12.5');
      expect(formatNumber(0)).toBe('0');
    });

    it('should give an empty string when there is no number.', () => {
      expect(formatNumber(undefined)).toBe('');
      expect(formatNumber(NaN)).toBe('');
    });
  });
});
