import { ReactElement } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Bell } from 'lucide-react';

import { Button } from '../Button';
import { ToastProvider } from './ToastProvider';
import { toast } from './ToastProvider.store';

const meta: Meta<typeof ToastProvider> = {
  title: 'Core/Toast',
  component: ToastProvider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: { table: { disable: true } },
    limit: {
      control: 'number',
      description: 'The maximum number of toasts shown at once. The oldest toast is removed to make room for a new one.',
    },
    position: {
      control: 'select',
      options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'],
      description: 'The edge and corner of the screen the toasts are stacked in.',
    },
    offset: {
      control: 'object',
      description: 'Extra space between the toasts and each edge of the screen, such as for an app bar.',
    },
    dismissible: {
      control: 'boolean',
      description: 'Whether each toast shows a close button.',
    },
    glass: {
      control: 'boolean',
      description: 'Whether the toast background is translucent and blurred.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const IntentButtons = (): ReactElement => (
  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
    <Button text="Success" onClick={() => toast.success('Saved changes!')} />
    <Button text="Info" onClick={() => toast.info('Round 2 starts in 5 minutes.')} />
    <Button text="Warning" onClick={() => toast.warning('Some lists are not yet approved.')} />
    <Button
      text="Error"
      intent="danger"
      onClick={() => toast.error('Error', { description: 'Please check the form for errors.' })}
    />
    <Button
      text="Custom Icon"
      onClick={() => toast.info('New notification', { icon: <Bell />, description: 'You have a new message.' })}
    />
    <Button
      text="With Action"
      onClick={() => toast.success('Match result deleted.', { action: { text: 'Undo', onClick: () => toast.info('Restored!') } })}
    />
    <Button
      text="Custom"
      onClick={() => toast.custom(({ close }) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <span>Round 3 pairings are ready.</span>
          <Button text="View" size="small" onClick={close} />
        </div>
      ))}
    />
  </div>
);

export const Default: Story = {
  name: 'Default',
  args: {
    limit: 3,
    position: 'bottom-right',
    dismissible: false,
    glass: false,
  },
  render: (args) => (
    <ToastProvider {...args}>
      <IntentButtons />
    </ToastProvider>
  ),
};
