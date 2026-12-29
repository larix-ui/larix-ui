import type { Meta, StoryObj } from '@storybook/react';

import { SkeletonStoryWrapper } from './stories/SkeletonStoryWrapper';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Core/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
    style: { table: { disable: true } },
    corners: {
      control: { type: 'select' },
      options: ['tight', 'normal', 'wide', 'round'],
      table: { category: 'Appearance' },
    },
    width: {
      control: 'text',
      table: { category: 'Appearance' },
    },
    height: {
      control: 'text',
      table: { category: 'Appearance' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    width: '240px',
    height: '120px',
    corners: 'normal',
  },
};

export const Circle: Story = {
  args: {
    width: '48px',
    height: '48px',
    corners: 'round',
  },
};

export const Pill: Story = {
  args: {
    width: '8rem',
    height: '2rem',
    corners: 'round',
  },
};

/**
 * Themes choose the animation with `skeleton.animation`. This story overrides the resulting
 * `--lx-skeleton-animation` variable on each column to show both side by side.
 */
export const Animations: Story = {
  args: {
    width: '240px',
    height: '120px',
    corners: 'normal',
  },
  render: (args) => <SkeletonStoryWrapper {...args} />,
};
