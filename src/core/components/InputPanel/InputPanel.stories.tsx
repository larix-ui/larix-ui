import { ReactElement, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { InputText } from '../InputText';
import { ScrollArea } from '../ScrollArea';
import {
  InputPanel,
  InputPanelContentProps,
  InputPanelProps,
} from './InputPanel';

const meta: Meta<typeof InputPanel> = {
  title: 'Core/InputPanel',
  component: InputPanel,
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
    className: { table: { disable: true } },
    defaultValue: { table: { disable: true } },
    icon: { table: { disable: true } },
    renderContent: { table: { disable: true } },
    serialize: { table: { disable: true } },
    value: { table: { disable: true } },
    onChange: { table: { disable: true } },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled.',
      table: { category: 'Behavior' },
    },
    readOnly: {
      control: 'boolean',
      description: 'Whether the input is read-only (no border, panel cannot be opened).',
      table: { category: 'Behavior' },
    },
    mobile: {
      control: 'boolean',
      description: 'Renders a bottom drawer instead of an anchored popover.',
      table: { category: 'Behavior' },
    },
    closeOnChange: {
      control: 'boolean',
      description: 'Whether the panel closes automatically when a value is selected.',
      table: { category: 'Behavior' },
    },
    disablePadding: {
      control: 'boolean',
      description: 'Remove padding from the panel content area.',
      table: { category: 'Appearance' },
    },
    fullHeight: {
      control: 'boolean',
      description: 'Expand the panel to the full usable viewport height.',
      table: { category: 'Appearance' },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Expand the panel to the full usable viewport width.',
      table: { category: 'Appearance' },
    },
    glass: {
      control: 'boolean',
      description: 'Whether the panel background is translucent and blurred.',
      table: { category: 'Appearance' },
    },
    maxHeight: {
      control: 'text',
      description: 'Maximum height of the panel.',
      table: { category: 'Appearance' },
    },
    maxWidth: {
      control: 'text',
      description: 'Maximum width of the panel.',
      table: { category: 'Appearance' },
    },
    size: {
      control: 'select',
      options: ['small', 'normal', 'large'],
      description: 'The size of the input.',
      table: { category: 'Appearance' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ITEMS = Array.from({ length: 60 }, (_, i) => `Item ${i + 1}`);

const TallContent = ({ onChange, value }: InputPanelContentProps<string>) => (
  <div>
    {ITEMS.map((item) => (
      <button
        key={item}
        onClick={() => onChange(item)}
        style={{
          display: 'block',
          width: '100%',
          padding: '0.5rem 0.75rem',
          textAlign: 'left',
          background: value === item ? 'var(--lx-color-accent-bg)' : 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'inherit',
          font: 'inherit',
        }}
      >
        {item}
      </button>
    ))}
  </div>
);

export const TallContent_: Story = {
  name: 'Tall Content',
  args: {
    disabled: false,
    readOnly: false,
    mobile: false,
    closeOnChange: true,
    placeholder: 'Select an item...',
    size: 'normal',
  },
  render: (args) => (
    <InputPanel<string>
      {...(args as InputPanelProps<string>)}
      fullHeight
      disablePadding
      renderValue={(v) => v}
      renderContent={(props) => <TallContent {...props} />}
    />
  ),
};

const GrowToFullHeightStory = (args: InputPanelProps<string>): ReactElement => {
  const [query, setQuery] = useState<string>('');
  const matches = ITEMS.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
  return (
    <InputPanel<string>
      {...args}
      disableScroll
      fullHeight={query.length > 0}
      renderValue={(v) => v}
      renderContent={({ onChange }) => (
        <div style={{ display: 'flex', flex: '1 1 auto', flexDirection: 'column', gap: '0.5rem', minHeight: 0 }}>
          <InputText
            data-initial-focus
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to filter..."
            value={query}
          />
          {query && (
            <ScrollArea style={{ flex: '1 1 0', minHeight: 0 }}>
              {matches.map((item) => (
                <button
                  key={item}
                  onClick={() => onChange(item)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'inherit',
                    font: 'inherit',
                  }}
                >
                  {item}
                </button>
              ))}
            </ScrollArea>
          )}
        </div>
      )}
    />
  );
};

export const GrowToFullHeight: Story = {
  name: 'Grow to Full Height',
  parameters: {
    docs: {
      description: {
        story: 'The panel opens at the size of its content. Typing in it sets `fullHeight`, which animates the panel to the full usable height. Use this for search-style panels that start as a single input and grow once results appear.',
      },
    },
  },
  argTypes: {
    fullHeight: { table: { disable: true } },
  },
  args: {
    disabled: false,
    readOnly: false,
    mobile: false,
    fullWidth: true,
    maxWidth: '32rem',
    placeholder: 'Open, then type to grow the panel',
  },
  render: (args) => (
    <GrowToFullHeightStory {...(args as InputPanelProps<string>)} />
  ),
};

const COLORS = ['Red', 'Green', 'Blue', 'Yellow', 'Purple'];

const ColorContent = ({ onChange, value }: InputPanelContentProps<string>) => (
  <div>
    {COLORS.map((color) => (
      <button
        key={color}
        onClick={() => onChange(color)}
        style={{
          display: 'block',
          width: '100%',
          padding: '0.5rem 0.75rem',
          textAlign: 'left',
          background: value === color ? 'var(--lx-color-accent-bg)' : 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'inherit',
          font: 'inherit',
        }}
      >
        {color}
      </button>
    ))}
  </div>
);

export const ReadOnly_: Story = {
  name: 'Read Only',
  args: {
    disabled: false,
    readOnly: true,
    placeholder: 'Select a color...',
  },
  render: (args) => (
    <InputPanel<string>
      {...(args as InputPanelProps<string>)}
      defaultValue="Blue"
      renderValue={(v) => v}
      renderContent={(props) => <ColorContent {...props} />}
    />
  ),
};
