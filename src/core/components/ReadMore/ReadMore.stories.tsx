import type { Meta, StoryObj } from '@storybook/react';

import { Text } from '../Text';
import { ReadMore } from './ReadMore';

const meta: Meta<typeof ReadMore> = {
  title: 'Core/ReadMore',
  component: ReadMore,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: { table: { disable: true } },
    height: {
      control: 'text',
      description: 'How much of the content is visible at first. Any CSS length, such as `3lh` for three lines.',
    },
    expandLabel: {
      control: 'text',
      description: 'Label of the button which shows all content.',
    },
    collapseLabel: {
      control: 'text',
      description: 'Label of the button which hides the rest of the content.',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 400 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Text>
        Tournament organizers can set up pairings, track results and publish standings from a single page. Players see their next opponent, table number and current ranking as soon as each round is confirmed. Once the last round has ended, the final standings and awards stay available on the same page.
      </Text>
    ),
    height: '5rem',
  },
};

/**
 * Content which is not higher than the visible height has no button, and does not fade out.
 */
export const ShortContent: Story = {
  args: {
    children: <Text>Two printed copies, please.</Text>,
    height: '5rem',
  },
};
