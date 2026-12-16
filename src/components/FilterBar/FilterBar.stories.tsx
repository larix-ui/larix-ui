import { ReactElement, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { sx } from '../../utils';
import { ScrollArea } from '../ScrollArea';
import { Select } from '../Select';
import { FilterBar, FilterBarProps } from './FilterBar';
import {
  FilterDefinition,
  FilterState,
  SortField,
} from './FilterBar.types';

const TYPE_FILTER: FilterDefinition = {
  id: 'type',
  label: 'Type',
  multiple: true,
  options: [
    { value: 'docs', label: 'Docs' },
    { value: 'blog', label: 'Blog' },
    { value: 'changelog', label: 'Changelog' },
  ],
};

const STATUS_FILTER: FilterDefinition = {
  id: 'status',
  label: 'Status',
  options: [
    { value: 'draft', label: 'Draft' },
    { value: 'published', label: 'Published' },
  ],
};

const YEAR_FILTER: FilterDefinition = {
  id: 'year',
  label: 'Year',
  options: [],
  render: ({ onChange, value }) => (
    <Select
      aria-label="Year"
      onChange={(year) => onChange(year === null ? [] : [String(year)])}
      options={[
        { value: null, label: 'Any year' },
        { value: '2026', label: '2026' },
        { value: '2025', label: '2025' },
      ]}
      value={value[0] ?? null}
    />
  ),
};

const SORT_FIELDS: SortField[] = [
  { value: 'date', label: 'Date' },
  { value: 'title', label: 'Title' },
];

type StoryArgs = Omit<FilterBarProps, 'className' | 'onChange' | 'value'>;

const FilterBarStory = (args: StoryArgs): ReactElement => {
  const [value, setValue] = useState<FilterState>({ query: '', filters: { type: ['docs'] } });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem' }}>
      <FilterBar {...args} onChange={setValue} value={value} />
      <ScrollArea
        className={sx({ variant: 'shaded', border: true, corners: 'wide' })}
        style={{ height: '16rem' }}
      >
        <pre style={{ margin: 0, padding: '1rem' }}>{JSON.stringify(value, null, 2)}</pre>
      </ScrollArea>
    </div>
  );
};

const meta: Meta<StoryArgs> = {
  title: 'Components/FilterBar',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    activeIntent: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'warning', 'success', 'info'],
      description: 'The color of selected pills. Defaults to `primary`.',
      table: { category: 'Appearance' },
    },
    activeVariant: {
      control: 'select',
      options: ['solid', 'shaded', 'ghost', 'surface'],
      description: 'The variant applied to selected pills.',
      table: { category: 'Appearance' },
    },
    variant: {
      control: 'select',
      options: ['solid', 'shaded', 'ghost', 'surface'],
      description: 'The variant applied to unselected pills and the sort order button.',
      table: { category: 'Appearance' },
    },
    intent: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'warning', 'success', 'info'],
      description: 'The color of the pills and buttons.',
      table: { category: 'Appearance' },
    },
    size: {
      control: 'select',
      options: ['small', 'normal', 'large'],
      description: 'The size of the pills and controls.',
      table: { category: 'Appearance' },
    },
    border: {
      control: 'boolean',
      description: 'Whether the pills and buttons have a visible border.',
      table: { category: 'Appearance' },
    },
    corners: {
      control: 'select',
      options: ['tight', 'normal', 'wide'],
      description: 'The corner radius of the pills and buttons.',
      table: { category: 'Appearance' },
    },
    rounded: {
      control: 'boolean',
      description: 'Whether the pills and buttons have rounded ends.',
      table: { category: 'Appearance' },
    },
    filters: {
      table: { disable: true },
    },
    sortFields: {
      table: { disable: true },
    },
  },
  args: {
    activeVariant: 'shaded',
    border: true,
    corners: 'normal',
    intent: 'secondary',
    rounded: true,
    size: 'small',
    variant: 'ghost',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Default',
  parameters: {
    docs: {
      description: {
        story: 'Pills toggle the options of each filter. "Type" allows several options; "Status" allows one. The sort field control starts at the default order, and the order button is enabled once a field is picked.',
      },
    },
  },
  args: {
    filters: [TYPE_FILTER, STATUS_FILTER],
    sortFields: SORT_FIELDS,
  },
  render: (args) => <FilterBarStory {...args} />,
};

export const CustomControl: Story = {
  name: 'Custom Control',
  parameters: {
    docs: {
      description: {
        story: 'A filter with `render` replaces its pills with any control. Here "Year" is a select.',
      },
    },
  },
  args: {
    filters: [TYPE_FILTER, YEAR_FILTER],
  },
  render: (args) => <FilterBarStory {...args} />,
};
