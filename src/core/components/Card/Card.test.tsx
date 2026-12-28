import {
  cleanup,
  render,
  screen,
} from '@testing-library/react';
import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';

import { LoadingProvider } from '../LoadingProvider';
import { Text } from '../Text';
import { Card } from './Card';

describe('Card', () => {
  afterEach(() => {
    cleanup();
  });

  it('shows a string title while its content is loading.', () => {
    render(
      <LoadingProvider loading>
        <Card title="Recent Results">
          <Text>Content</Text>
        </Card>
      </LoadingProvider>,
    );
    expect(screen.getByRole('heading', { name: 'Recent Results' })).toBeTruthy();
    expect(screen.queryByText('Content')).toBeNull();
  });

  it('shows a skeleton for a text element title while loading.', () => {
    render(
      <LoadingProvider loading>
        <Card title={<Text as="h2">Player Name</Text>} />
      </LoadingProvider>,
    );
    expect(screen.queryByText('Player Name')).toBeNull();
  });
});
