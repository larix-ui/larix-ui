import {
  CSSProperties,
  ReactElement,
  ReactNode,
  useEffect,
  useState,
} from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SearchX } from 'lucide-react';

import { lx } from '../../utils';
import { FilterState } from '../FilterBar';
import { Spinner } from '../Spinner';
import {
  SearchPanel,
  SearchPanelGroupData,
  SearchPanelProps,
  SearchPanelRenderItemArgs,
} from './SearchPanel';

interface StoryItemData {
  description: string;
  id: string;
  title: string;
  type: 'Docs' | 'Blog';
}

interface StoryItem extends Omit<StoryItemData, 'description'> {
  description: ReactNode;
}

const EMPTY_FILTER_STATE: FilterState = { query: '', filters: {} };

const ITEMS: StoryItemData[] = [
  { id: 'creating-pairings', type: 'Docs', title: 'Creating Pairings', description: 'Generate a round automatically or build the pairings by hand.' },
  { id: 'pairing', type: 'Docs', title: 'Pairing', description: 'How pairing methods and alignments decide who plays whom.' },
  { id: 'managing-rounds', type: 'Docs', title: 'Managing Rounds', description: 'Start, time and close rounds during an event.' },
  { id: 'submitting-results', type: 'Docs', title: 'Submitting Match Results', description: 'Report the outcome of a match from its pairing.' },
  { id: 'faq', type: 'Docs', title: 'FAQ', description: 'Answers to common questions about running events.' },
  { id: 'new-pairing-workflow', type: 'Blog', title: 'A Better Way to Pair', description: 'The rebuilt pairing page generates a whole round in a few clicks.' },
  { id: 'round-timers', type: 'Blog', title: 'Round Timers You Can Adjust', description: 'Pause, extend and skip round phases from the tournament timer.' },
  { id: 'tournament-awards', type: 'Blog', title: 'Introducing Tournament Awards', description: 'Recognize best painted, best sport and more.' },
];

const highlight = (text: string, query: string): ReactNode => {
  const pattern = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.split(pattern).map((part, i) => (i % 2 === 1 ? <mark key={i}>{part}</mark> : part));
};

const filterItems = (query: string): StoryItem[] => {
  const q = query.trim().toLowerCase();
  if (!q) {
    return [];
  }
  return ITEMS.filter((item) => (
    item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
  )).map((item) => ({ ...item, description: highlight(item.description, query.trim()) }));
};

const search = (query: string): SearchPanelGroupData<StoryItem>[] => {
  const matches = filterItems(query);
  return (['Docs', 'Blog'] as const)
    .map((type) => ({ label: type, items: matches.filter((item) => item.type === type) }))
    .filter((group) => group.items.length > 0);
};

const searchUngrouped = (query: string): SearchPanelGroupData<StoryItem>[] => {
  const matches = filterItems(query);
  return matches.length > 0 ? [{ items: matches }] : [];
};

interface StoryPhoto {
  author: string;
  id: string;
  picsumId: number;
  title: string;
  type: 'Nature' | 'City';
}

const PHOTOS: StoryPhoto[] = [
  { id: 'forest-above-the-bay', type: 'Nature', title: 'Forest Above the Bay', author: 'Paul Jarvis', picsumId: 10 },
  { id: 'misty-river-valley', type: 'Nature', title: 'Misty River Valley', author: 'Paul Jarvis', picsumId: 11 },
  { id: 'waterfall-gorge', type: 'Nature', title: 'Waterfall Gorge', author: 'Paul Jarvis', picsumId: 15 },
  { id: 'driftwood-shore', type: 'Nature', title: 'Driftwood Shore', author: 'Paul Jarvis', picsumId: 16 },
  { id: 'park-path', type: 'Nature', title: 'Park Path', author: 'Paul Jarvis', picsumId: 17 },
  { id: 'rocky-creek', type: 'Nature', title: 'Rocky Creek', author: 'Jerry Adney', picsumId: 28 },
  { id: 'snowy-peaks', type: 'Nature', title: 'Snowy Peaks', author: 'Go Wild', picsumId: 29 },
  { id: 'coastal-headland', type: 'Nature', title: 'Coastal Headland', author: 'Austin Neill', picsumId: 37 },
  { id: 'summit-hikers', type: 'Nature', title: 'Summit Hikers', author: 'Nicholas Swanson', picsumId: 54 },
  { id: 'cafe-table', type: 'City', title: 'Café Table', author: 'Luke Chesser', picsumId: 42 },
  { id: 'laptop-on-a-desk', type: 'City', title: 'Laptop on a Desk', author: 'Luke Chesser', picsumId: 48 },
  { id: 'cobblestone-street', type: 'City', title: 'Cobblestone Street', author: 'Nicholas Swanson', picsumId: 57 },
  { id: 'green-bicycle', type: 'City', title: 'Green Bicycle', author: 'Alexander Shustov', picsumId: 76 },
  { id: 'bridge-at-night', type: 'City', title: 'Bridge at Night', author: 'Johnny Lam', picsumId: 84 },
];

const searchPhotos = (query: string): SearchPanelGroupData<StoryPhoto>[] => {
  const q = query.trim().toLowerCase();
  const matches = PHOTOS.filter((photo) => (
    photo.title.toLowerCase().includes(q) || photo.author.toLowerCase().includes(q)
  ));
  return (['Nature', 'City'] as const)
    .map((type) => ({ label: type, items: matches.filter((photo) => photo.type === type) }))
    .filter((group) => group.items.length > 0);
};

const renderPhotoCard = (args: SearchPanelRenderItemArgs<StoryPhoto>): ReactElement => (args.loading ? (
  <div style={{ aspectRatio: '4 / 3', borderRadius: 8, background: 'rgba(128, 128, 128, 0.2)' }} />
) : (
  <div
    className={lx({ variant: 'ghost', intent: 'secondary', corners: 'wide' })}
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem',
      padding: '0.5rem',
      cursor: 'pointer',
      '--variant-bg': args.highlighted ? 'var(--lx-color-ghost-secondary-bg-hover)' : undefined,
    } as CSSProperties}
  >
    <img
      alt=""
      src={`https://picsum.photos/id/${args.item.picsumId}/400/300`}
      style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', marginBottom: '0.25rem', borderRadius: 8, objectFit: 'cover' }}
    />
    <strong>{args.item.title}</strong>
    <small style={{ opacity: 0.6 }}>{args.item.author}</small>
  </div>
));

type StoryArgs = Pick<SearchPanelProps<StoryItem>, 'columns' | 'emptyState' | 'gap' | 'loadingState' | 'fullHeight' | 'fullWidth' | 'glass' | 'maxHeight' | 'maxWidth' | 'placeholder'>;

interface StaticDataStoryProps extends StoryArgs {
  getGroups?: (query: string) => SearchPanelGroupData<StoryItem>[];
}

const StaticDataStory = ({
  getGroups = search,
  ...args
}: StaticDataStoryProps): ReactElement => {
  const [value, setValue] = useState<FilterState>(EMPTY_FILTER_STATE);
  return (
    <SearchPanel<StoryItem>
      {...args}
      groups={getGroups(value.query)}
      onChange={setValue}
      onSelect={(item) => alert(`Selected ${item.title}`)}
      value={value}
    />
  );
};

const PhotoStory = (args: StoryArgs): ReactElement => {
  const [value, setValue] = useState<FilterState>(EMPTY_FILTER_STATE);
  return (
    <SearchPanel<StoryPhoto>
      {...args}
      groups={searchPhotos(value.query)}
      onChange={setValue}
      onSelect={(photo) => alert(`Selected ${photo.title}`)}
      renderItem={renderPhotoCard}
      value={value}
    />
  );
};

const SimulatedBackendStory = (args: StoryArgs): ReactElement => {
  const [value, setValue] = useState<FilterState>(EMPTY_FILTER_STATE);
  const { query } = value;
  const [groups, setGroups] = useState<SearchPanelGroupData<StoryItem>[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!query.trim()) {
      setGroups([]);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    const timeout = setTimeout(() => {
      setGroups(search(query));
      setLoading(false);
    }, 600);
    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <SearchPanel<StoryItem>
      {...args}
      groups={groups}
      loading={loading}
      onChange={setValue}
      onSelect={(item) => alert(`Selected ${item.title}`)}
      value={value}
    />
  );
};

const FilteredStory = (args: StoryArgs): ReactElement => {
  const [value, setValue] = useState<FilterState>({ query: '', filters: { type: ['Docs'] } });
  const types = value.filters.type ?? [];
  const groups = search(value.query)
    .filter((group) => types.length === 0 || types.includes(group.label ?? ''))
    .map((group) => ({
      ...group,
      items: value.sortBy === 'title' ? (
        [...group.items].sort((a, b) => a.title.localeCompare(b.title) * (value.order === 'desc' ? -1 : 1))
      ) : (
        group.items
      ),
    }));
  return (
    <SearchPanel<StoryItem>
      {...args}
      filters={[{
        id: 'type',
        label: 'Type',
        multiple: true,
        options: [
          { value: 'Docs', label: 'Docs' },
          { value: 'Blog', label: 'Blog' },
        ],
      }]}
      groups={groups}
      onChange={setValue}
      onSelect={(item) => alert(`Selected ${item.title}`)}
      corners="round"
      size="small"
      sortFields={[{ value: 'title', label: 'Title' }]}
      value={value}
    />
  );
};

const meta: Meta<StoryArgs> = {
  title: 'Core/SearchPanel',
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
    placeholder: {
      control: 'text',
      description: 'Placeholder shown in the trigger and the search input.',
      table: { category: 'Content' },
    },
    emptyState: {
      table: { disable: true },
    },
    columns: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Number of columns the results are laid out in. Arrow keys move across rows and columns.',
      table: { category: 'Appearance' },
    },
    gap: {
      control: 'text',
      description: 'Space between results, as any CSS length. Numbers are read as pixels. Defaults to 1.5rem.',
      table: { category: 'Appearance' },
    },
    fullHeight: {
      control: 'boolean',
      description: 'Keep the panel at full height even before there is a query.',
      table: { category: 'Appearance' },
    },
    fullWidth: {
      control: 'boolean',
      description: 'Use the full usable viewport width instead of the 40rem default.',
      table: { category: 'Appearance' },
    },
    glass: {
      control: 'boolean',
      description: 'Whether the panel background is translucent and blurred.',
      table: { category: 'Appearance' },
    },
    maxHeight: {
      control: 'text',
      description: 'Maximum height the panel grows to once there is a query.',
      table: { category: 'Appearance' },
    },
    maxWidth: {
      control: 'text',
      description: 'Maximum width of the panel. Defaults to 40rem.',
      table: { category: 'Appearance' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const StaticData: Story = {
  name: 'Static Data',
  parameters: {
    docs: {
      description: {
        story: 'Filters a local list as you type. The panel opens as just the search input and grows to full height once there is a query. Use the arrow keys to move through results and Enter to select one.',
      },
    },
  },
  args: {
    placeholder: 'Search docs and blog',
  },
  render: (args) => <StaticDataStory {...args} />,
};

export const SimulatedBackend: Story = {
  name: 'Simulated Backend',
  parameters: {
    docs: {
      description: {
        story: 'Results arrive 600ms after typing, as they would from a backend query. The consumer passes `loading` while waiting. Before the first results arrive, placeholder results take the place of the results. After that, the previous results stay visible and the search icon becomes a spinner until new ones arrive.',
      },
    },
  },
  args: {
    placeholder: 'Search docs and blog',
  },
  render: (args) => <SimulatedBackendStory {...args} />,
};

export const Ungrouped: Story = {
  name: 'Ungrouped',
  parameters: {
    docs: {
      description: {
        story: 'Pass a single group without a `label` to show results as one plain list.',
      },
    },
  },
  args: {
    placeholder: 'Search docs and blog',
  },
  render: (args) => <StaticDataStory {...args} getGroups={searchUngrouped} />,
};

export const Filtered: Story = {
  name: 'Filtered',
  parameters: {
    docs: {
      description: {
        story: 'Pass `filters` and `sortFields` to render a `FilterBar` under the search input. The search starts scoped to docs; toggle the pills to change which types are searched, and pick a sort field to sort the results. Filtering and sorting are done by the consumer.',
      },
    },
  },
  args: {
    placeholder: 'Search docs and blog',
  },
  render: (args) => <FilteredStory {...args} />,
};

export const CustomItems: Story = {
  name: 'Custom Items',
  parameters: {
    docs: {
      description: {
        story: '`renderItem` can return any content, as long as it is a DOM element or a component that spreads its props onto one. The item should style itself when `highlighted` is true. Here each result is a photo card, laid out in three columns. Use the arrow keys to move across and between rows, and Enter to select a photo.',
      },
    },
  },
  args: {
    columns: 3,
    placeholder: 'Search photos',
  },
  render: (args) => <PhotoStory {...args} />,
};

export const CustomEmptyState: Story = {
  name: 'Custom Empty State',
  parameters: {
    docs: {
      description: {
        story: '`emptyState` can be any content. It takes the place of the results area when a search finds nothing. Try searching for "zzz".',
      },
    },
  },
  args: {
    placeholder: 'Search docs and blog',
    emptyState: (
      <div style={{ display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textAlign: 'center' }}>
        <SearchX size={32} />
        <strong>Nothing matches that search</strong>
        <span>Try a shorter or different term.</span>
      </div>
    ),
  },
  render: (args) => <StaticDataStory {...args} />,
};

export const CustomLoadingState: Story = {
  name: 'Custom Loading State',
  parameters: {
    docs: {
      description: {
        story: '`loadingState` can be any content. The default is skeleton results; here it is a centered spinner.',
      },
    },
  },
  args: {
    placeholder: 'Search docs and blog',
    loadingState: (
      <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Spinner size={24} />
      </div>
    ),
  },
  render: (args) => <SimulatedBackendStory {...args} />,
};
