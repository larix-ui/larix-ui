import type { Meta, StoryObj } from '@storybook/react';
import { Heart } from 'lucide-react';

import { Toggle } from './Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Core/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
    icon: {
      control: false,
      table: { disable: true },
    },
    text: {
      control: 'text',
      description: 'The text content of the toggle.',
      table: { category: 'Content' },
    },
    variant: {
      control: 'select',
      options: ['solid', 'shaded', 'ghost', 'surface', 'glass'],
      description: 'The variant of the toggle while not pressed.',
      table: { category: 'Appearance' },
    },
    activeVariant: {
      control: 'select',
      options: ['solid', 'shaded', 'ghost', 'surface', 'glass'],
      description: 'The variant of the toggle while pressed. Defaults to `variant`.',
      table: { category: 'Appearance' },
    },
    intent: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'warning', 'success', 'info'],
      description: 'The color of the toggle while not pressed.',
      table: { category: 'Appearance' },
    },
    activeIntent: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'warning', 'success', 'info'],
      description: 'The color of the toggle while pressed. Defaults to `primary`.',
      table: { category: 'Appearance' },
    },
    size: {
      control: 'select',
      options: ['small', 'normal', 'large'],
      description: 'The size of the toggle.',
      table: { category: 'Appearance' },
    },
    border: {
      control: 'boolean',
      description: 'Whether the toggle has a visible border.',
      table: { category: 'Appearance' },
    },
    corners: {
      control: 'select',
      options: ['tight', 'normal', 'wide', 'round'],
      description: 'The corner radius of the toggle.',
      table: { category: 'Appearance' },
    },
    rounded: {
      control: 'boolean',
      description: 'Whether the toggle has rounded ends.',
      table: { category: 'Appearance' },
    },
    defaultPressed: {
      control: 'boolean',
      description: 'Whether the toggle starts pressed, when uncontrolled.',
      table: { category: 'State' },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the toggle is disabled.',
      table: { category: 'State' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  name: 'Text',
  args: {
    activeVariant: 'solid',
    border: false,
    corners: 'normal',
    defaultPressed: false,
    disabled: false,
    intent: 'secondary',
    rounded: false,
    size: 'normal',
    text: 'Favorite',
    variant: 'ghost',
  },
};

export const Icon: Story = {
  name: 'Icon',
  args: {
    'aria-label': 'Favorite',
    activeVariant: 'shaded',
    border: false,
    corners: 'normal',
    defaultPressed: false,
    disabled: false,
    icon: <Heart />,
    intent: 'secondary',
    rounded: false,
    size: 'normal',
    variant: 'ghost',
  },
};
