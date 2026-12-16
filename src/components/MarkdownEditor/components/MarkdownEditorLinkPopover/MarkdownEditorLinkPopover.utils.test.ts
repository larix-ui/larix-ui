import {
  describe,
  expect,
  it,
} from 'vitest';

import { normalizeUrl } from './MarkdownEditorLinkPopover.utils';

describe('normalizeUrl', () => {
  it('keeps a URL with an allowed protocol as typed, trimmed.', () => {
    expect(normalizeUrl(' https://example.com ')).toBe('https://example.com');
    expect(normalizeUrl('http://example.com/a?b=c')).toBe('http://example.com/a?b=c');
    expect(normalizeUrl('mailto:someone@example.com')).toBe('mailto:someone@example.com');
    expect(normalizeUrl('tel:+31201234567')).toBe('tel:+31201234567');
  });

  it('adds https:// to a URL without a scheme.', () => {
    expect(normalizeUrl('example.com')).toBe('https://example.com');
    expect(normalizeUrl('www.example.com/path')).toBe('https://www.example.com/path');
  });

  it('reads a colon followed by a digit as a port.', () => {
    expect(normalizeUrl('localhost:3000')).toBe('https://localhost:3000');
    expect(normalizeUrl('example.com:8080/path')).toBe('https://example.com:8080/path');
  });

  it('rejects other protocols.', () => {
    expect(normalizeUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeUrl('JavaScript:alert(1)')).toBeNull();
    expect(normalizeUrl('data:text/html,<script></script>')).toBeNull();
    expect(normalizeUrl('ftp://example.com')).toBeNull();
  });

  it('rejects an empty or malformed URL.', () => {
    expect(normalizeUrl('')).toBeNull();
    expect(normalizeUrl('   ')).toBeNull();
    expect(normalizeUrl('exa mple.com')).toBeNull();
  });
});
