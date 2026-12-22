import type { Meta, StoryObj } from '@storybook/react';

import { Card } from '../Card';
import { Skeleton } from '../Skeleton';
import { Text } from '../Text';
import { LoadingProvider } from './LoadingProvider';
import { useLoading } from './LoadingProvider.hooks';

const meta: Meta<typeof LoadingProvider> = {
  title: 'Core/LoadingProvider',
  component: LoadingProvider,
  parameters: {
    layout: 'padded',
    bodyBackground: 'var(--lx-color-page-bg)',
  },
  tags: ['autodocs'],
  argTypes: {
    children: { table: { disable: true } },
    loading: {
      control: 'boolean',
      description: 'Puts the sub-tree into a loading state. When false, the parent provider\'s state is inherited.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const Avatar = () => {
  const loading = useLoading();
  return loading ? (
    <Skeleton width={40} height={40} corners="round" />
  ) : (
    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--lx-color-accent-bg)' }} />
  );
};

const Profile = ({ name }: { name: string }) => (
  <Card style={{ display: 'flex', gap: '1rem', padding: '1rem', width: 320 }}>
    <Avatar />
    <div style={{ flex: 1 }}>
      <Text size="large" lines={0.6} style={{ margin: 0 }}>{name}</Text>
      <Text size="small" lines={2.4} style={{ margin: 0 }}>
        Tournament organizer and painter of far too many tanks.
      </Text>
    </div>
  </Card>
);

/**
 * The outer provider covers the whole page. The first section has its own provider, which is
 * always loading; the second inherits the page's state. Toggle `loading` to load everything.
 */
export const NestedTiers: Story = {
  args: {
    loading: false,
  },
  render: ({ loading }) => (
    <LoadingProvider loading={loading}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <LoadingProvider loading>
          <Profile name="Always Loading" />
        </LoadingProvider>
        <LoadingProvider>
          <Profile name="Inherits Page State" />
        </LoadingProvider>
      </div>
    </LoadingProvider>
  ),
};
