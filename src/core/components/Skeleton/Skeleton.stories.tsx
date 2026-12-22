import type { Meta, StoryObj } from '@storybook/react';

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
    width: 240,
    height: 120,
    corners: 'normal',
  },
};

export const Circle: Story = {
  args: {
    width: 48,
    height: 48,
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
