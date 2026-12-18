import {
  ReactElement,
  SubmitEvent,
  useRef,
  useState,
} from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar';
import { Editor, useEditorState } from '@tiptap/react';
import { find } from 'linkifyjs';
import { Link } from 'lucide-react';

import { Button } from '../../../../../core/components/Button';
import { InputText } from '../../../../../core/components/InputText';
import { Toggle, ToggleProps } from '../../../../../core/components/Toggle';
import { lx } from '../../../../../core/utils/lx';

import styles from './MarkdownEditorLinkPopover.module.scss';

export interface MarkdownEditorLinkPopoverProps extends Pick<ToggleProps,
  'corners' |
  'intent' |
  'rounded' |
  'size'
> {
  className?: string;
  editor: Editor | null;
}

type LinkRange = {
  from: number;
  to: number;
  text: string;
};

export const MarkdownEditorLinkPopover = ({
  className,
  editor,
  ...itemStyle
}: MarkdownEditorLinkPopoverProps): ReactElement => {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const rangeRef = useRef<LinkRange>({ from: 0, to: 0, text: '' });
  const textRef = useRef<HTMLInputElement>(null);
  const urlRef = useRef<HTMLInputElement>(null);
  const appliedRef = useRef(false);

  const isLink = useEditorState({
    editor,
    selector: ({ editor }) => editor?.isActive('link'),
  }) ?? false;

  const typedUrl = url.trim();

  /* `find` also matches a link inside the input, like `https://example.com/my`
   * in `https://example.com/my page`. Only a link that is the whole input
   * counts, so a partly valid URL disables Apply instead of silently linking to
   * part of it.
   */
  const [foundLink] = find(typedUrl, { defaultProtocol: 'https' });
  const href = foundLink?.value === typedUrl ? foundLink.href : undefined;
  const valid = !!href && !!editor?.can().setLink({ href });

  const handleOpenChange = (nextOpen: boolean): void => {
    if (!editor) {
      return;
    }
    if (nextOpen) {
      const linked = editor.isActive('link');
      if (linked) {
        editor.commands.extendMarkRange('link');
      }
      const { from, to } = editor.state.selection;
      const selectedText = editor.state.doc.textBetween(from, to);
      rangeRef.current = { from, to, text: selectedText };
      appliedRef.current = false;
      setEditing(linked);
      setText(selectedText);
      setUrl(linked ? (editor.getAttributes('link').href ?? '') : '');
    }
    setOpen(nextOpen);
  };

  const close = (): void => {
    appliedRef.current = true;
    setOpen(false);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!editor || !href || !valid) {
      return;
    }
    const { from, to, text: originalText } = rangeRef.current;
    const displayText = text || href;
    if (from !== to && displayText === originalText) {
      editor.chain().focus().setTextSelection({ from, to }).setLink({ href }).run();
    } else {
      const end = from + displayText.length;
      editor.chain().focus()
        .insertContentAt({ from, to }, { type: 'text', text: displayText })
        .setTextSelection({ from, to: end })
        .setLink({ href })
        .setTextSelection(end)
        .run();
    }
    close();
  };

  const handleRemove = (): void => {
    const { from, to } = rangeRef.current;
    editor?.chain().focus().setTextSelection({ from, to }).unsetLink().run();
    close();
  };

  return (
    <BasePopover.Root open={open} onOpenChange={handleOpenChange}>
      <BasePopover.Trigger
        render={(
          <BaseToolbar.Button
            aria-label="Link"
            render={(
              <Toggle
                {...itemStyle}
                activeVariant="shaded"
                className={className}
                icon={<Link />}
                pressed={isLink}
                variant="ghost"
              />
            )}
          />
        )}
      />
      <BasePopover.Portal>
        <BasePopover.Positioner sideOffset={8}>
          <BasePopover.Popup
            className={lx({
              border: true,
              corners: 'normal',
              elevation: 5,
              intent: 'secondary',
              variant: 'surface',
            }, styles.markdownEditorLinkPopoverPopup)}
            finalFocus={() => (appliedRef.current && editor ? editor.view.dom : true)}
            initialFocus={() => (editing ? textRef.current : urlRef.current)}
          >
            <form className={styles.markdownEditorLinkPopoverForm} onSubmit={handleSubmit}>
              <label className={styles.markdownEditorLinkPopoverField}>
                <span className={styles.markdownEditorLinkPopoverLabel}>Display text</span>
                <InputText
                  ref={textRef}
                  onChange={(e) => setText(e.target.value)}
                  value={text}
                />
              </label>
              <label className={styles.markdownEditorLinkPopoverField}>
                <span className={styles.markdownEditorLinkPopoverLabel}>URL</span>
                <InputText
                  ref={urlRef}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://"
                  value={url}
                />
              </label>
              <div className={styles.markdownEditorLinkPopoverActions}>
                {editing && (
                  <Button
                    intent="danger"
                    onClick={handleRemove}
                    text="Remove"
                    variant="ghost"
                    size="small"
                  />
                )}
                <Button
                  disabled={!valid}
                  intent="primary"
                  text="Apply"
                  type="submit"
                  size="small"
                />
              </div>
            </form>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
};
