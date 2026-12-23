import { ReactElement } from 'react';
import clsx from 'clsx';

import { lx } from '../../../utils/lx';
import { Text } from '../../Text';
import { Button, ButtonProps } from '../Button';

import styles from './ButtonStoryWrapper.module.scss';

const VARIANTS = ['solid', 'shaded', 'ghost'] as const;
const INTENTS = ['primary', 'secondary', 'danger', 'warning', 'success', 'info'] as const;

export const ButtonStoryWrapper = (
  props: ButtonProps,
): ReactElement => (
  <div className={styles.buttonStoryWrapper}>
    <div className={styles.buttonStoryWrapperLabelsX}>
      <Text as="h2" className={styles.buttonStoryWrapperLabelHeader}>
        Variant
      </Text>
      {VARIANTS.map((variant) => (
        <span key={variant} className={clsx(lx({
          variant: 'shaded',
        }), styles.buttonStoryWrapperLabel)}>
          {variant}
        </span>
      ))}
    </div>
    <div className={styles.buttonStoryWrapperLabelsY}>
      <Text as="h2" className={styles.buttonStoryWrapperLabelHeader}>
        Intent
      </Text>
      {INTENTS.map((intent) => (
        <span key={intent} className={clsx(lx({
          variant: 'shaded',
        }), styles.buttonStoryWrapperLabel)}>
          {intent}
        </span>
      ))}
    </div>
    <div className={styles.buttonStoryWrapperButtons}>
      {INTENTS.map((intent) => (
        VARIANTS.map((variant) => (
          <Button key={`${intent}_${variant}`} {...props} variant={variant} intent={intent} />
        ))
      ))}
    </div>
  </div>
);
