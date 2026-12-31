import {
  FocusEvent,
  RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

export type ReadMoreState = {

  /** For the element which cuts off the content. */
  clipRef: RefObject<HTMLDivElement | null>;

  /** Height of all content in pixels. */
  contentHeight: number;

  /** For the element around the content, inside the one which cuts it off. */
  contentRef: RefObject<HTMLDivElement | null>;
  expanded: boolean;

  /** Expands the content if something in the hidden part of it gets focus. */
  handleFocus: (event: FocusEvent) => void;

  /** Whether the content is higher than what is visible while collapsed. */
  isOverflowing: boolean;
  toggle: () => void;
};

/**
 * Measures content, and keeps track of whether all of it is visible.
 *
 * @param height - Height which is visible while collapsed, to measure again when it changes
 */
export const useReadMore = (height: string | number): ReadMoreState => {
  const clipRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [{ contentHeight, isOverflowing }, setSize] = useState({ contentHeight: 0, isOverflowing: false });

  // A layout effect, so that the content is never painted at its full height first
  useLayoutEffect(() => {
    const clip = clipRef.current;
    const content = contentRef.current;
    if (!clip || !content) {
      return;
    }
    const measure = (): void => {

      // The property is registered as a length, so the browser converts it to pixels
      const visibleHeight = parseFloat(getComputedStyle(clip).getPropertyValue('--read-more-height'));
      setSize({
        contentHeight: content.offsetHeight,
        isOverflowing: content.offsetHeight > visibleHeight + 1, // Allow for rounding
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, [height]);

  return {
    clipRef,
    contentHeight,
    contentRef,
    expanded,
    handleFocus: ({ target }) => {
      const clip = clipRef.current;
      if (clip && isOverflowing && target.getBoundingClientRect().bottom > clip.getBoundingClientRect().bottom) {
        setExpanded(true);
      }
    },
    isOverflowing,
    toggle: () => setExpanded(!expanded),
  };
};
