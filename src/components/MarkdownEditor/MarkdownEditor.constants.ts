import { Markdown } from '@tiptap/markdown';
import StarterKit from '@tiptap/starter-kit';

export const MARKDOWN_EDITOR_EXTENSIONS = [
  StarterKit.configure({
    link: {
      openOnClick: false,
    },
  }),
  Markdown,
];
