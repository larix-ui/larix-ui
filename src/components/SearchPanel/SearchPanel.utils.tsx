import { ReactElement } from 'react';

import { SearchPanelResult } from './components/SearchPanelResult';
import { SearchPanelItem, SearchPanelRenderItemArgs } from './SearchPanel';

export const renderSearchPanelResult = <T extends SearchPanelItem>(
  args: SearchPanelRenderItemArgs<T>,
): ReactElement => (args.loading ? (
  <SearchPanelResult loading />
) : (
  <SearchPanelResult description={args.item.description} title={args.item.title} />
));
