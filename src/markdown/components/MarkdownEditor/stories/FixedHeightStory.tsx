import { ReactElement } from 'react';

import { MarkdownEditor, MarkdownEditorProps } from '../MarkdownEditor';

/**
 * Renders the editor in a parent as tall as the controlled story's value preview at its largest.
 */
export const FixedHeightStory = (
  props: MarkdownEditorProps,
): ReactElement => (
  <div style={{ height: 240 }}>
    <MarkdownEditor {...props} />
  </div>
);
