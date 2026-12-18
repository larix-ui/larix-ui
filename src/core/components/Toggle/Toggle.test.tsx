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

import { Toggle } from './Toggle';

import variants from '../../style/variants.module.scss';

const click = async (name: string): Promise<void> => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name }));
  });
};

describe('Toggle', () => {
  afterEach(() => {
    cleanup();
  });

  it('toggles its pressed state when uncontrolled.', async () => {
    render(<Toggle defaultPressed={false} text="Favorite" />);
    expect(screen.getByRole('button', { name: 'Favorite' }).getAttribute('aria-pressed')).toBe('false');
    await click('Favorite');
    expect(screen.getByRole('button', { name: 'Favorite' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('reports the next pressed state when controlled.', async () => {
    const onPressedChange = vi.fn();
    render(<Toggle onPressedChange={onPressedChange} pressed={false} text="Favorite" />);
    await click('Favorite');
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Favorite' }).getAttribute('aria-pressed')).toBe('false');
  });

  it('uses the intent and variant while not pressed.', () => {
    render(<Toggle intent="secondary" pressed={false} text="Favorite" variant="ghost" />);
    const toggle = screen.getByRole('button', { name: 'Favorite' });
    expect(toggle.classList.contains(variants.secondary)).toBe(true);
    expect(toggle.classList.contains(variants.ghost)).toBe(true);
  });

  it('uses the active intent and variant while pressed.', () => {
    render(<Toggle activeIntent="danger" activeVariant="solid" pressed text="Favorite" variant="ghost" />);
    const toggle = screen.getByRole('button', { name: 'Favorite' });
    expect(toggle.classList.contains(variants.danger)).toBe(true);
    expect(toggle.classList.contains(variants.solid)).toBe(true);
    expect(toggle.classList.contains(variants.ghost)).toBe(false);
  });

  it('keeps the variant while pressed when no active variant is given.', () => {
    render(<Toggle pressed text="Favorite" variant="shaded" />);
    const toggle = screen.getByRole('button', { name: 'Favorite' });
    expect(toggle.classList.contains(variants.primary)).toBe(true);
    expect(toggle.classList.contains(variants.shaded)).toBe(true);
  });

  it('is labeled by aria-label when it only has an icon.', () => {
    render(<Toggle aria-label="Favorite" icon={<svg />} />);
    expect(screen.getByRole('button', { name: 'Favorite' })).toBeTruthy();
  });
});
