import type { Meta, StoryObj } from '@storybook/react';

import { FixedHeightStory } from './stories/FixedHeightStory';
import { ControlledStory } from '../../../core/utils/stories/ControlledStory';
import { MarkdownEditor, MarkdownEditorProps } from './MarkdownEditor';

const SAMPLE = [
  '## Tournament Rules',
  '',
  'Welcome to the **Autumn Championship**. Please read the following before registering.',
  '',
  '- Lists must be submitted *48 hours* in advance.',
  '- All models must be painted to a 3-color standard.',
  '',
  '1. Registration',
  '2. Round 1',
  '3. Lunch',
  '',
  'Questions? [Contact the organizer](mailto:organizer@example.com).',
].join('\n');

const meta: Meta<typeof MarkdownEditor> = {
  title: 'Markdown/MarkdownEditor',
  component: MarkdownEditor,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    className: { table: { disable: true } },
    defaultValue: {
      control: 'text',
      description: 'The initial markdown text, for uncontrolled usage.',
      table: { category: 'Content' },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the editor is disabled.',
      table: { category: 'Behavior' },
    },
    onChange: { table: { disable: true } },
    value: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: SAMPLE,
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: SAMPLE,
    disabled: true,
  },
};

export const Controlled: Story = {
  render: (args) => (
    <ControlledStory<string, MarkdownEditorProps>
      component={FixedHeightStory}
      props={args}
      initialValue={SAMPLE}
      renderValue={(value) => (
        <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{value}</pre>
      )}
      actions={[
        { label: 'Reset', value: SAMPLE },
        { label: 'Clear', value: '' },
      ]}
    />
  ),
};
