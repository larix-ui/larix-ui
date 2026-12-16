import { ReactElement } from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import clsx from 'clsx';
import { Check } from 'lucide-react';

import { lx } from '../../../../utils';
import { TransferListItemProps } from '../../TransferList.types';

import checkboxStyles from '../../../Checkbox/Checkbox.module.scss';
import styles from './TransferListItem.module.scss';

export const TransferListItem = ({
  children,
  disabled = false,
  value,
}: TransferListItemProps): ReactElement => (
  <label
    className={lx({
      variant: 'ghost',
      intent: 'secondary',
      corners: 'tight',
      size: 'small',
    }, styles.transferListItem)}
    data-disabled={disabled || undefined}
    data-interactive
  >
    <BaseCheckbox.Root
      className={(state) => clsx(lx({
        variant: state.checked ? 'solid' : 'ghost',
        intent: state.checked ? 'primary' : 'secondary',
        border: true,
        corners: 'tight',
      }), checkboxStyles.checkboxControl)}
      value={value}
      disabled={disabled}
    >
      <BaseCheckbox.Indicator keepMounted className={checkboxStyles.checkboxIndicator}>
        <Check />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
    <span>{children ?? value}</span>
  </label>
);

TransferListItem.displayName = 'TransferListItem';
