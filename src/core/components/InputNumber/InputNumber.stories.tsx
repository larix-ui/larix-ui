import type { Meta, StoryObj } from '@storybook/react';
import { Hash } from 'lucide-react';

import { ControlledStory } from './stories/ControlledStory';
import { InputNumber } from './InputNumber';

const meta: Meta<typeof InputNumber> = {
  title: 'Core/Inputs/InputNumber',
  component: InputNumber,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  argTypes: {
    border: {
      control: 'boolean',
      description: 'Whether the input has a border.',
      table: { category: 'Appearance' },
    },
    defaultValue: { table: { disable: true } },
    icon: { table: { disable: true } },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled.',
      table: { category: 'Behavior' },
    },
    intent: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'warning', 'success', 'info'],
      description: 'The color of the input.',
      table: { category: 'Appearance' },
    },
    onChange: { table: { disable: true } },
    size: {
      control: 'select',
      options: ['small', 'normal', 'large'],
      description: 'The size of the input.',
      table: { category: 'Appearance' },
    },
    value: { table: { disable: true } },
    variant: {
      control: 'select',
      options: ['solid', 'shaded', 'ghost', 'surface', 'glass'],
      description: 'The variant of the input.',
      table: { category: 'Appearance' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Default',
  args: {
    border: true,
    disabled: false,
    intent: 'secondary',
    placeholder: 'Enter a number...',
    size: 'normal',
    variant: 'ghost',
  },
  render: (args) => <ControlledStory {...args} />,
};

export const WithIcon: Story = {
  name: 'With Icon',
  args: {
    ...Default.args,
    icon: <Hash />,
  },
  render: (args) => <ControlledStory {...args} />,
};

export const Disabled: Story = {
  name: 'Disabled',
  args: {
    ...Default.args,
    disabled: true,
  },
  render: (args) => <ControlledStory {...args} />,
};
