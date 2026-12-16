import { ReactElement, useEffect } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import clsx from 'clsx';

import { MarkdownEditorToolbar } from './components/MarkdownEditorToolbar';
import { sx } from '../../utils/getStyleClassNames';
import { ScrollArea } from '../ScrollArea';
import { MARKDOWN_EDITOR_EXTENSIONS } from './MarkdownEditor.constants';

import styles from './MarkdownEditor.module.scss';

export interface MarkdownEditorProps {
  className?: string;
  disabled?: boolean;

  // Un-Controlled usage:

  /** The default value (markdown text). */
  defaultValue?: string;

  // Controlled Usage:

  /** The current value (markdown text). */
  value?: string;

  /** Handles the value change (markdown text). */
  onChange?: (value: string) => void;
}

export const MarkdownEditor = ({
  className,
  defaultValue,
  disabled = false,
  onChange,
  value,
}: MarkdownEditorProps): ReactElement => {
  const editor = useEditor({
    extensions: MARKDOWN_EDITOR_EXTENSIONS,
    content: value ?? defaultValue ?? '',
    contentType: 'markdown',
    editable: !disabled,
    onUpdate: ({ editor }) => onChange?.(editor.getMarkdown()),
  });

  // Only replace the document when the value changed from outside, so typing keeps the cursor
  useEffect(() => {
    if (!editor || value === undefined || value === editor.getMarkdown()) {
      return;
    }
    editor.commands.setContent(value, { contentType: 'markdown', emitUpdate: false });
  }, [editor, value]);

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [editor, disabled]);

  return (
    <div className={clsx(styles.markdownEditor, className)}>
      {editor && (
        <MarkdownEditorToolbar
          border
          disabled={disabled}
          editor={editor}
          variant="ghost"
        />
      )}
      <div
        className={sx({
          intent: 'secondary',
          variant: 'ghost',
          border: true,
          corners: 'normal',
        }, styles.markdownEditorBody)}
        data-disabled={disabled || undefined}
      >
        <ScrollArea className={styles.markdownEditorScrollArea} focusable={false} orientation="vertical">
          <EditorContent className={styles.markdownEditorContent} editor={editor} />
        </ScrollArea>
      </div>
    </div>
  );
};
