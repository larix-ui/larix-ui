import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { MarkdownEditor } from '../../MarkdownEditor';

const click = async (name: string): Promise<void> => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name }));
  });
};

const openPopover = async (): Promise<void> => {
  await screen.findByRole('textbox', { name: 'Notes' });
  await click('Link');
};

const type = (name: string, value: string): void => {
  fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } });
};

describe('MarkdownEditorLinkPopover', () => {

  /* jsdom has no layout, so ranges have no rects. ProseMirror measures them to scroll the selection
   * into view after the editor is focused.
   */
  beforeAll(() => {
    Range.prototype.getClientRects = () => document.createElement('div').getClientRects();
    Range.prototype.getBoundingClientRect = () => new DOMRect();
  });

  afterEach(() => {
    cleanup();
  });

  describe('adding a link', () => {
    it('opens with empty fields and no remove button.', async () => {
      render(<MarkdownEditor aria-label="Notes" value="" />);
      await openPopover();
      expect((screen.getByRole('textbox', { name: 'Display text' }) as HTMLInputElement).value).toBe('');
      expect((screen.getByRole('textbox', { name: 'URL' }) as HTMLInputElement).value).toBe('');
      expect(screen.queryByRole('button', { name: 'Remove' })).toBeNull();
    });

    it('disables apply until a URL is entered.', async () => {
      render(<MarkdownEditor aria-label="Notes" value="" />);
      await openPopover();
      expect(screen.getByRole('button', { name: 'Apply' }).hasAttribute('disabled')).toBe(true);
      type('URL', 'https://example.com');
      expect(screen.getByRole('button', { name: 'Apply' }).hasAttribute('disabled')).toBe(false);
    });

    it('inserts the URL as the text when no display text is given.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value="" />);
      await openPopover();
      type('URL', 'https://example.com');
      await click('Apply');
      expect(onChange).toHaveBeenLastCalledWith('[https://example.com](https://example.com)');
    });

    it('inserts the display text as the link text.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value="" />);
      await openPopover();
      type('Display text', 'Example');
      type('URL', 'https://example.com');
      await click('Apply');
      expect(onChange).toHaveBeenLastCalledWith('[Example](https://example.com)');
    });

    it('adds https:// to a URL without a scheme.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value="" />);
      await openPopover();
      type('Display text', 'Example');
      type('URL', 'example.com');
      await click('Apply');
      expect(onChange).toHaveBeenLastCalledWith('[Example](https://example.com)');
    });

    it.each([
      ['another protocol', 'javascript:alert(1)'],
      ['a protocol the editor does not allow', 'ftp://example.com'],
      ['text that is not an address', 'hello'],
    ])('disables apply for %s.', async (_, url) => {
      render(<MarkdownEditor aria-label="Notes" value="" />);
      await openPopover();
      type('URL', url);
      expect(screen.getByRole('button', { name: 'Apply' }).hasAttribute('disabled')).toBe(true);
    });

    it('adds mailto: to an email address.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value="" />);
      await openPopover();
      type('Display text', 'Email');
      type('URL', 'someone@example.com');
      await click('Apply');
      expect(onChange).toHaveBeenLastCalledWith('[Email](mailto:someone@example.com)');
    });

    it('inserts a tel link.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value="" />);
      await openPopover();
      type('Display text', 'Call');
      type('URL', 'tel:911');
      await click('Apply');
      expect(onChange).toHaveBeenLastCalledWith('[Call](tel:911)');
    });
  });

  describe('editing a link', () => {
    const LINK = '[Example](https://example.com)';

    it('opens with the link filled in and a remove button.', async () => {
      render(<MarkdownEditor aria-label="Notes" value={LINK} />);
      await openPopover();
      expect((screen.getByRole('textbox', { name: 'Display text' }) as HTMLInputElement).value).toBe('Example');
      expect((screen.getByRole('textbox', { name: 'URL' }) as HTMLInputElement).value).toBe('https://example.com');
      expect(screen.getByRole('button', { name: 'Remove' })).toBeTruthy();
    });

    it('changes only the URL when the display text is unchanged.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value={LINK} />);
      await openPopover();
      type('URL', 'https://example.org');
      await click('Apply');
      expect(onChange).toHaveBeenLastCalledWith('[Example](https://example.org)');
    });

    it('replaces the text when the display text is changed.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value={LINK} />);
      await openPopover();
      type('Display text', 'Other');
      await click('Apply');
      expect(onChange).toHaveBeenLastCalledWith('[Other](https://example.com)');
    });

    it('removes the link and keeps the text.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value={LINK} />);
      await openPopover();
      await click('Remove');
      expect(onChange).toHaveBeenLastCalledWith('Example');
    });
  });
});
