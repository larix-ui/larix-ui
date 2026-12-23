import { cleanup, render } from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';

import { LoadingProvider } from '../LoadingProvider';
import { Text } from './Text';

describe('Text', () => {
  afterEach(() => {
    cleanup();
  });

  it('should render its children when not loading.', () => {
    const { container } = render(<Text lines={2.5}>Hello</Text>);
    const element = container.querySelector('p');
    expect(element?.textContent).toBe('Hello');
    expect(element?.hasAttribute('aria-busy')).toBe(false);
    expect(container.querySelectorAll('[aria-hidden]')).toHaveLength(0);
  });
  it('should render skeleton lines instead of its children when loading.', () => {
    const { container } = render(
      <LoadingProvider loading>
        <Text lines={2.5}>Hello</Text>
      </LoadingProvider>,
    );
    const element = container.querySelector('p');
    expect(element?.textContent).toBe('Loading');
    expect(element?.getAttribute('aria-busy')).toBe('true');
    expect(container.querySelectorAll('[aria-hidden]')).toHaveLength(3);
  });
  it('should render the loading label in place of its children when loading.', () => {
    const { container } = render(
      <LoadingProvider loading>
        <Text loadingLabel="Tournament description">Hello</Text>
      </LoadingProvider>,
    );
    expect(container.querySelector('p')?.textContent).toBe('Tournament description');
  });
});
