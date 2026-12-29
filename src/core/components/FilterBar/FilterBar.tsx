import { ReactElement } from 'react';
import clsx from 'clsx';
import { ArrowDownWideNarrow, ArrowUpNarrowWide } from 'lucide-react';

import { ElementIntent, ElementVariant } from '../../types';
import { Button, ButtonProps } from '../Button';
import { ScrollArea } from '../ScrollArea';
import { Select } from '../Select';
import { Toggle } from '../Toggle';
import { ToggleGroup } from '../ToggleGroup';
import {
  FilterDefinition,
  FilterState,
  SortField,
} from './FilterBar.types';
import { getToggledValues } from './FilterBar.utils';

import styles from './FilterBar.module.scss';

export interface FilterBarProps extends Pick<ButtonProps,
  'border' |
  'corners' |
  'intent' |
  'rounded' |
  'size' |
  'variant'
> {
  activeIntent?: ElementIntent;
  activeVariant?: ElementVariant;
  className?: string;
  filters?: FilterDefinition[];
  onChange: (value: FilterState) => void;
  sortFields?: SortField[];
  value: FilterState;
}

/* ToggleGroup treats an undefined value as uncontrolled, so a value matching no option is passed
 * to keep it controlled with nothing selected.
 */
const NO_SELECTION = '';

export const FilterBar = ({
  activeIntent = 'primary',
  activeVariant = 'shaded',
  border = true,
  className,
  corners,
  filters = [],
  intent = 'secondary',
  onChange,
  rounded,
  size = 'small',
  sortFields = [],
  value,
  variant = 'ghost',
}: FilterBarProps): ReactElement => {
  const defaultCorners = rounded === false ? 'normal' : 'round';
  const buttonProps = {
    border,
    corners: rounded ? 'round' : corners ?? defaultCorners,
    intent,
    size,
  };
  const order = value.order ?? 'asc';

  const handleFilterChange = (id: string, values: string[]): void => {
    onChange({ ...value, filters: { ...value.filters, [id]: values } });
  };

  return (
    <div className={clsx(styles.filterBar, className)}>
      <ScrollArea hideScrollbars orientation="horizontal" overflowStyle="fade">
        <div className={styles.filterBarContent}>
          {filters.map((filter) => {
            const values = value.filters[filter.id] ?? [];
            return (
              <div key={filter.id} className={styles.filterBarFilter} role="group" aria-label={filter.label}>
                {filter.render ? filter.render({
                  onChange: (next) => handleFilterChange(filter.id, next),
                  value: values,
                }) : filter.multiple ? filter.options.map((option) => {
                  const selected = values.includes(option.value);
                  return (
                    <Toggle
                      key={option.value}
                      {...buttonProps}
                      activeIntent={activeIntent}
                      activeVariant={activeVariant}
                      onPressedChange={() => handleFilterChange(filter.id, getToggledValues(values, option.value))}
                      pressed={selected}
                      text={option.label}
                      variant={variant}
                    />
                  );
                }) : (
                  <ToggleGroup
                    {...buttonProps}
                    activeIntent={activeIntent}
                    activeVariant={activeVariant}
                    onChange={(next) => handleFilterChange(filter.id, next === undefined ? [] : [next])}
                    options={filter.options.map((option) => ({ value: option.value, text: option.label }))}
                    value={values[0] ?? NO_SELECTION}
                    variant={variant}
                  />
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
      {sortFields.length > 0 && (
        <div className={styles.filterBarSort} role="group" aria-label="Sort">
          <Button
            {...buttonProps}
            aria-label={order === 'asc' ? 'Sort ascending' : 'Sort descending'}
            disabled={value.sortBy === undefined}
            icon={order === 'asc' ? <ArrowUpNarrowWide /> : <ArrowDownWideNarrow />}
            onClick={() => onChange({
              ...value,
              order: order === 'asc' ? 'desc' : 'asc',
            })}
            variant={variant}
          />
          <Select
            {...buttonProps}
            aria-label="Sort by"
            onChange={(sortBy) => onChange({
              ...value,
              sortBy: sortBy === null ? undefined : String(sortBy),
            })}
            options={[
              { value: null, label: 'Default' },
              ...sortFields,
            ]}
            value={value.sortBy ?? null}
            variant={variant}
          />
        </div>
      )}
    </div>
  );
};
