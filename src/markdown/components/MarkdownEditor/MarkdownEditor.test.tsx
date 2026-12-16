import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { MarkdownEditor } from './MarkdownEditor';

const getTextbox = (): Promise<HTMLElement> => screen.findByRole('textbox', { name: 'Notes' });

const click = async (name: string): Promise<void> => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name }));
  });
};

describe('MarkdownEditor', () => {
  afterEach(() => {
    cleanup();
  });

  describe('value', () => {
    it('renders the markdown value.', async () => {
      render(<MarkdownEditor aria-label="Notes" value="# Title" />);
      const heading = (await getTextbox()).querySelector('h1');
      expect(heading?.textContent).toBe('Title');
    });

    it('replaces the document when the value changes from outside.', async () => {
      const onChange = vi.fn();
      const { rerender } = render(<MarkdownEditor aria-label="Notes" onChange={onChange} value="First" />);
      await getTextbox();
      rerender(<MarkdownEditor aria-label="Notes" onChange={onChange} value="**Second**" />);
      expect((await getTextbox()).querySelector('strong')?.textContent).toBe('Second');
      expect(onChange).not.toHaveBeenCalled();
    });

    it('reports changes made with the toolbar as markdown.', async () => {
      const onChange = vi.fn();
      render(<MarkdownEditor aria-label="Notes" onChange={onChange} value="# Title" />);
      await getTextbox();
      await click('Clear formatting');
      expect(onChange).toHaveBeenLastCalledWith('Title');
    });
  });

  describe('disabled', () => {
    it('makes the text read-only.', async () => {
      render(<MarkdownEditor aria-label="Notes" disabled value="Text" />);
      expect((await getTextbox()).getAttribute('contenteditable')).toBe('false');
    });

    it('disables the toolbar.', async () => {
      render(<MarkdownEditor aria-label="Notes" disabled value="Text" />);
      await getTextbox();
      expect(screen.getByRole('button', { name: 'Bold' }).getAttribute('aria-disabled')).toBe('true');
      expect(screen.getByRole('button', { name: 'Clear formatting' }).getAttribute('aria-disabled')).toBe('true');
    });

    it('becomes editable again when re-enabled.', async () => {
      const { rerender } = render(<MarkdownEditor aria-label="Notes" disabled value="Text" />);
      await getTextbox();
      rerender(<MarkdownEditor aria-label="Notes" value="Text" />);
      expect((await getTextbox()).getAttribute('contenteditable')).toBe('true');
    });
  });

  describe('accessibility', () => {
    it('labels the text by aria-labelledby.', async () => {
      render(
        <>
          <span id="notes-label">Notes</span>
          <MarkdownEditor aria-labelledby="notes-label" value="Text" />
        </>,
      );
      expect(await getTextbox()).toBeTruthy();
    });

    it('sets the id on the text.', async () => {
      render(<MarkdownEditor aria-label="Notes" id="notes" value="Text" />);
      expect((await getTextbox()).id).toBe('notes');
    });
  });
});
