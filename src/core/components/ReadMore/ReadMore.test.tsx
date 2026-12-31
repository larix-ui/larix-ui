import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { ReadMore } from './ReadMore';

let resize: () => void = () => {};

// jsdom has no layout, so every element gets the same height
const mockHeight = (height: number): void => {
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(height);
};

const getButton = (): HTMLElement | null => screen.queryByRole('button', { name: /^Read/ });

describe('ReadMore', () => {
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class {
      constructor(callback: () => void) {
        resize = callback;
      }

      observe(): void {}

      disconnect(): void {}
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each([
    [40, false],
    [60, false],
    [80, true],
  ])('given content of %ipx of which 60px is visible, shows a button: %s.', (height, expected) => {
    mockHeight(height);
    render(<ReadMore height={60}>Hello</ReadMore>);
    expect(!!getButton()).toBe(expected);
  });

  it('shows or hides the button when the height of the content changes.', () => {
    mockHeight(80);
    render(<ReadMore height={60}>Hello</ReadMore>);
    mockHeight(60);
    act(() => resize());
    expect(getButton()).toBeNull();
    mockHeight(80);
    act(() => resize());
    expect(getButton()).not.toBeNull();
  });

  it('expands and collapses.', () => {
    mockHeight(80);
    render(<ReadMore height={60}>Hello</ReadMore>);
    const button = screen.getByRole('button', { name: 'Read More' });
    expect(button.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(button);
    expect(button.textContent).toBe('Read Less');
    expect(button.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(button);
    expect(button.textContent).toBe('Read More');
  });

  it('uses custom labels.', () => {
    mockHeight(80);
    render(<ReadMore height={60} expandLabel="Lees meer" collapseLabel="Lees minder">Hello</ReadMore>);
    const button = screen.getByRole('button');
    expect(button.textContent).toBe('Lees meer');
    fireEvent.click(button);
    expect(button.textContent).toBe('Lees minder');
  });

  it.each([
    ['hidden', 70, 'true'],
    ['visible', 50, 'false'],
  ])('when something in the %s part gets focus, sets expanded to the right value.', (_, bottom, expected) => {
    mockHeight(80);
    render(<ReadMore height={60}><a href="/">Link</a></ReadMore>);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return { bottom: this.tagName === 'A' ? bottom : 60 } as DOMRect;
    });
    fireEvent.focus(screen.getByRole('link'));
    expect(getButton()?.getAttribute('aria-expanded')).toBe(expected);
  });
});
