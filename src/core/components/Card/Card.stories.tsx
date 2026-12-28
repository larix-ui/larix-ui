import type { Meta, StoryObj } from '@storybook/react';
import { ChevronRight, Trophy } from 'lucide-react';

import { Button } from '../Button';
import { Text } from '../Text';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Core/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    bodyBackground: 'var(--lx-color-page-bg)',
  },
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
    classNameContent: { table: { disable: true } },
    classNameFooter: { table: { disable: true } },
    classNameHeader: { table: { disable: true } },
    children: { table: { disable: true } },
    footerActions: { control: false },
    headerActions: { control: false },
    elevation: {
      control: { type: 'select' },
      options: [1, 2, 3, 4, 5],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <p style={{ margin: 0 }}>Card content goes here.</p>,
  },
};

export const Title: Story = {
  args: {
    title: 'Card Title',
    children: <p style={{ margin: 0 }}>Card content goes here.</p>,
  },
};

export const CustomHeaderAndFooter: Story = {
  argTypes: {
    title: { control: false },
  },
  args: {
    title: (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Trophy />
        <Text as="h3">Recent Tournaments</Text>
      </div>
    ),
    headerActions: (
      <Button icon={<ChevronRight />} iconPosition="end" text="View All" variant="ghost" />
    ),
    footerActions: (
      <>
        <Button text="Cancel" />
        <Button intent="primary" text="Save" />
      </>
    ),
    children: <p style={{ margin: 0 }}>Card content goes here.</p>,
  },
};
