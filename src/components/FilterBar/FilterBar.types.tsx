import { ReactElement } from 'react';

export interface FilterState {
  filters: Record<string, string[]>;
  order?: 'asc' | 'desc';
  query: string;
  sortBy?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterRenderArgs {
  onChange: (value: string[]) => void;
  value: string[];
}

export interface FilterDefinition {
  id: string;
  label: string;
  multiple?: boolean;
  options: FilterOption[];
  render?: (args: FilterRenderArgs) => ReactElement;
}

export interface SortField {
  label: string;
  value: string;
}
