import { Editor } from '@tiptap/react';
import {
  describe,
  expect,
  it,
} from 'vitest';

import { MARKDOWN_EDITOR_EXTENSIONS } from './MarkdownEditor.constants';

const roundTrip = (markdown: string): string => {
  const editor = new Editor({
    extensions: MARKDOWN_EDITOR_EXTENSIONS,
    content: markdown,
    contentType: 'markdown',
  });
  const result = editor.getMarkdown();
  editor.destroy();
  return result;
};

describe('MARKDOWN_EDITOR_EXTENSIONS', () => {
  it.each([
    ['headings', '# Schedule\n\n## Round 1\n\n### Notes'],
    ['bold and italic', 'Bring **painted** models and *two* copies of your list.'],
    ['unordered lists', '- Dice\n- Tape measure\n- Templates'],
    ['ordered lists', '1. Check in\n2. Pairings\n3. Round 1'],
    ['links', 'See the [event rules](https://example.com/rules) for details.'],
  ])('round-trips %s without losing formatting', (_, markdown) => {
    expect(roundTrip(markdown)).toBe(markdown);
  });

  it('round-trips a full tournament description', () => {
    const markdown = [
      '## Format',
      '',
      'Three rounds of **100 points** each.',
      '',
      '- Lists due *one week* before the event',
      '- Painting is required',
      '',
      '## Schedule',
      '',
      '1. Registration',
      '2. Round 1',
      '3. Lunch',
      '',
      'Questions? [Contact the organizer](mailto:organizer@example.com).',
    ].join('\n');
    expect(roundTrip(markdown)).toBe(markdown);
  });
});
