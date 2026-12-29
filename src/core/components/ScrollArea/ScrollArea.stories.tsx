import type { Meta, StoryObj } from '@storybook/react';

import { longContent } from '../../fixtures';
import { Tag } from '../Tag';
import { ScrollArea, ScrollAreaProps } from './ScrollArea';

type StoryArgs = Pick<ScrollAreaProps, 'disabled' | 'hideScrollbars' | 'overflowStyle'> & {
  topOffset: number;
  bottomOffset: number;
};

const TAGS = [
  'Pairing',
  'Rounds',
  'Results',
  'Rankings',
  'Registration',
  'Timers',
  'Awards',
  'Lists',
  'Missions',
  'Scoring',
];

const meta: Meta<StoryArgs> = {
  title: 'Core/ScrollArea',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    overflowStyle: {
      control: 'select',
      options: ['none', 'shadow', 'fade'],
      description: 'How edges with more content past them are shown.',
      table: { category: 'Appearance' },
    },
    topOffset: {
      control: { type: 'range', min: 0, max: 100, step: 4 },
      description: 'Space at the top that the shadow or fade starts below, such as for a sticky header.',
      table: { category: 'Appearance' },
    },
    bottomOffset: {
      control: { type: 'range', min: 0, max: 100, step: 4 },
      description: 'Space at the bottom that the shadow or fade ends above, such as for a sticky footer.',
      table: { category: 'Appearance' },
    },
    hideScrollbars: {
      control: 'boolean',
      description: 'Hide the scrollbars. The content can still be scrolled with a wheel, trackpad or touch.',
      table: { category: 'Appearance' },
    },
    disabled: {
      control: 'boolean',
      description: 'Stop the content from scrolling and hide the scrollbars.',
      table: { category: 'Behavior' },
    },
  },
  args: {
    disabled: false,
    hideScrollbars: false,
    overflowStyle: 'shadow',
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  name: 'Default',
  args: {
    topOffset: 0,
    bottomOffset: 0,
  },
  render: ({ topOffset, bottomOffset, ...args }) => (
    <ScrollArea {...args} style={{ height: 300, width: 400 }} offset={{ top: topOffset, bottom: bottomOffset }}>
      {longContent}
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  name: 'Horizontal',
  parameters: {
    docs: {
      description: {
        story: 'With `orientation="horizontal"`, the content only scrolls sideways and only the horizontal scrollbar is rendered.',
      },
    },
  },
  args: {
    hideScrollbars: true,
    overflowStyle: 'fade',
  },
  argTypes: {
    topOffset: { table: { disable: true } },
    bottomOffset: { table: { disable: true } },
  },
  render: ({ topOffset: _topOffset, bottomOffset: _bottomOffset, ...args }) => (
    <ScrollArea {...args} orientation="horizontal" style={{ width: 320 }}>
      <div style={{ display: 'flex', gap: '0.25rem', width: 'max-content' }}>
        {TAGS.map((tag) => (
          <Tag key={tag} text={tag} corners="round" />
        ))}
      </div>
    </ScrollArea>
  ),
};
