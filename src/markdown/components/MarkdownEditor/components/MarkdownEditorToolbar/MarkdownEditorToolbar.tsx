import { ReactElement } from 'react';
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar';
import { Editor, useEditorState } from '@tiptap/react';
import clsx from 'clsx';
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  RemoveFormatting,
} from 'lucide-react';

import { Button, ButtonProps } from '../../../../../core/components/Button';
import { Select, SelectValue } from '../../../../../core/components/Select';
import { Toggle } from '../../../../../core/components/Toggle';
import { lx } from '../../../../../core/utils/lx';
import { MarkdownEditorLinkPopover } from '../MarkdownEditorLinkPopover';

import styles from './MarkdownEditorToolbar.module.scss';

type MarkdownEditorFormat = {
  value: string;
  ariaLabel: string;
  icon: ReactElement;
  isActive: (editor: Editor) => boolean;
  toggle: (editor: Editor) => void;
};

const HEADING_LEVELS = [1, 2, 3] as const;

const BLOCK_OPTIONS = [
  { value: 0, label: 'Regular text' },
  ...HEADING_LEVELS.map((level) => ({ value: level, label: `Heading ${level}` })),
];

const MARK_FORMATS: MarkdownEditorFormat[] = [
  {
    value: 'bold',
    ariaLabel: 'Bold',
    icon: <Bold />,
    isActive: (editor) => editor.isActive('bold'),
    toggle: (editor) => editor.chain().focus().toggleBold().run(),
  },
  {
    value: 'italic',
    ariaLabel: 'Italic',
    icon: <Italic />,
    isActive: (editor) => editor.isActive('italic'),
    toggle: (editor) => editor.chain().focus().toggleItalic().run(),
  },
];

const LIST_FORMATS: MarkdownEditorFormat[] = [
  {
    value: 'bulletList',
    ariaLabel: 'Bulleted list',
    icon: <List />,
    isActive: (editor) => editor.isActive('bulletList'),
    toggle: (editor) => editor.chain().focus().toggleBulletList().run(),
  },
  {
    value: 'orderedList',
    ariaLabel: 'Numbered list',
    icon: <ListOrdered />,
    isActive: (editor) => editor.isActive('orderedList'),
    toggle: (editor) => editor.chain().focus().toggleOrderedList().run(),
  },
];

const FORMATS = [...MARK_FORMATS, ...LIST_FORMATS];

export interface MarkdownEditorToolbarProps extends Pick<ButtonProps,
  'border' |
  'corners' |
  'intent' |
  'rounded' |
  'size' |
  'variant'
> {
  className?: string;
  disabled?: boolean;
  editor: Editor | null;
}

export const MarkdownEditorToolbar = ({
  border = false,
  className,
  corners = 'normal',
  disabled = false,
  editor,
  intent = 'secondary',
  rounded = false,
  size = 'normal',
  variant = 'ghost',
}: MarkdownEditorToolbarProps): ReactElement => {
  const { headingLevel, active } = useEditorState({
    editor,
    selector: ({ editor }) => ({
      headingLevel: HEADING_LEVELS.find((level) => editor?.isActive('heading', { level })) ?? 0,
      active: FORMATS.filter((format) => editor && format.isActive(editor)).map((format) => format.value),
    }),
  }) ?? { headingLevel: 0, active: [] };

  // Like "Regular text" in other editors, this turns the selected blocks into plain ones, lists included
  const handleBlockChange = (value: SelectValue | null): void => {
    const level = HEADING_LEVELS.find((level) => level === value);
    if (level) {
      editor?.chain().focus().clearNodes().setHeading({ level }).run();
    } else {
      editor?.chain().focus().clearNodes().run();
    }
  };

  const handleClearFormatting = (): void => {
    editor?.chain().focus().clearNodes().unsetAllMarks().run();
  };

  // The controls share the bar's size class for their padding; the toolbar's styles set their height
  const itemStyle = { corners, intent, rounded, size };

  const renderFormat = (format: MarkdownEditorFormat): ReactElement => {
    const pressed = active.includes(format.value);
    return (
      <BaseToolbar.Button
        aria-label={format.ariaLabel}
        key={format.value}
        render={(
          <Toggle
            {...itemStyle}
            activeVariant="shaded"
            className={styles.markdownEditorToolbarItem}
            icon={format.icon}
            onPressedChange={() => editor && format.toggle(editor)}
            pressed={pressed}
            variant="ghost"
          />
        )}
      />
    );
  };

  return (
    <BaseToolbar.Root
      className={lx({
        border,
        corners,
        intent,
        variant,
      }, styles.markdownEditorToolbar, className)}
      data-border={border}
      data-corners={corners === true ? 'normal' : corners || undefined}
      data-rounded={rounded}
      data-size={size}
      disabled={disabled || !editor}
    >
      <BaseToolbar.Button
        aria-label="Text style"
        render={(
          <Select
            {...itemStyle}
            border={false}
            className={clsx(styles.markdownEditorToolbarItem, styles.markdownEditorToolbarBlock)}
            onChange={handleBlockChange}
            options={BLOCK_OPTIONS}
            value={headingLevel}
            variant="ghost"
          />
        )}
      />
      <BaseToolbar.Separator className={styles.markdownEditorToolbarSeparator} />
      {MARK_FORMATS.map(renderFormat)}
      <BaseToolbar.Separator className={styles.markdownEditorToolbarSeparator} />
      {LIST_FORMATS.map(renderFormat)}
      <BaseToolbar.Separator className={styles.markdownEditorToolbarSeparator} />
      <MarkdownEditorLinkPopover
        {...itemStyle}
        className={styles.markdownEditorToolbarItem}
        editor={editor}
      />
      <BaseToolbar.Separator className={styles.markdownEditorToolbarSeparator} />
      <BaseToolbar.Button
        render={(
          <Button
            {...itemStyle}
            aria-label="Clear formatting"
            className={styles.markdownEditorToolbarItem}
            icon={<RemoveFormatting />}
            onClick={handleClearFormatting}
            variant="ghost"
          />
        )}
      />
    </BaseToolbar.Root>
  );
};
