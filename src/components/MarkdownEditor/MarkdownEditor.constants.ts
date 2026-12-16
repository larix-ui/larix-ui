import { Markdown } from '@tiptap/markdown';
import StarterKit from '@tiptap/starter-kit';

export const MARKDOWN_EDITOR_EXTENSIONS = [
  StarterKit.configure({
    link: {
      isAllowedUri: (url) => /^(https?|mailto|tel):/i.test(url),
      openOnClick: false,
    },
  }),
  Markdown,
];
