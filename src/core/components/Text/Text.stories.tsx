import type { Meta, StoryObj } from '@storybook/react';
import {
  useArgs,
  useEffect,
  useRef,
  useState,
} from 'storybook/preview-api';

import { LoadingProvider } from '../LoadingProvider';
import { Text, TextProps } from './Text';

type TextStoryArgs = TextProps & {
  loading: boolean;
  fade?: number;
};

const meta: Meta<TextStoryArgs> = {
  title: 'Core/Text',
  component: Text,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
    as: {
      control: { type: 'select' },
      options: ['span', 'p', 'label'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'normal', 'large'],
      table: { category: 'Appearance' },
    },
    loading: {
      control: 'boolean',
      description: 'Wraps the story in a `LoadingProvider` with this `loading` value.',
      table: { category: 'Loading' },
    },
    lines: {
      control: { type: 'number', step: 0.25, min: 0 },
      description: 'Number of skeleton lines while loading. Fractions set the width of the final line.',
      table: { category: 'Loading' },
    },
  },
  render: ({ loading, ...args }) => (
    <LoadingProvider loading={loading}>
      <Text {...args} />
    </LoadingProvider>
  ),
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'The quick brown fox jumps over the lazy dog.',
    loading: false,
    size: 'normal',
  },
};

export const Loading: Story = {
  args: {
    children: 'Tournament organizers can set up pairings, track results and publish standings from a single page. Players see their next opponent, table number and current ranking as soon as each round is confirmed.',
    lines: 3.3,
    loading: true,
    size: 'normal',
    fade: 100,
  },
  argTypes: {
    loading: {
      control: 'boolean',
      description: 'Snaps `fade` to 100 when on and to 0 when off.',
      table: { category: 'Loading' },
    },
    fade: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'Crossfades from the text (0) to the skeleton (100).',
      table: { category: 'Loading' },
    },
  },
  render: function Render({ loading, fade = 100, ...args }) {
    const [, updateArgs] = useArgs<TextStoryArgs>();
    const ref = useRef<HTMLDivElement | null>(null);
    const [size, setSize] = useState({ width: 0, height: 0 });
    useEffect(() => {
      updateArgs({ fade: loading ? 100 : 0 });
    }, [loading, updateArgs]);
    useEffect(() => {
      if (!ref.current) {
        return;
      }
      const observer = new ResizeObserver(([entry]) => setSize({
        width: Math.round(entry.contentRect.width),
        height: Math.round(entry.contentRect.height),
      }));
      observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 400 }}>
        <div
          ref={ref}
          style={{
            display: 'grid',
            outline: '1px dashed var(--lx-color-card-border)',
            outlineOffset: 4,
            borderRadius: 'var(--lx-border-radius-normal)',
          }}
        >
          <div style={{ gridArea: '1 / 1', opacity: 1 - fade / 100 }}>
            <Text {...args} />
          </div>
          <div style={{ gridArea: '1 / 1', opacity: fade / 100 }}>
            <LoadingProvider loading>
              <Text {...args} />
            </LoadingProvider>
          </div>
        </div>
        <Text as="span" size="small" style={{ marginTop: 4, color: 'var(--lx-color-text-muted)' }}>
          {`${size.width} × ${size.height} px`}
        </Text>
      </div>
    );
  },
};
