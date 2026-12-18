import { ReactElement } from 'react';
import clsx from 'clsx';

import { lx } from '../../../utils/lx';
import { Button, ButtonProps } from '../Button';

import styles from './ButtonStoryWrapper.module.scss';

const VARIANTS = ['solid', 'shaded', 'ghost'] as const;
const INTENTS = ['primary', 'secondary', 'danger', 'warning', 'success', 'info'] as const;

export const ButtonStoryWrapper = (
  props: ButtonProps,
): ReactElement => (
  <div className={styles.buttonStoryWrapper}>
    <div className={styles.buttonStoryWrapperLabelsX}>
      <h2 className={styles.buttonStoryWrapperLabelHeader}>
        Variant
      </h2>
      {VARIANTS.map((variant) => (
        <span key={variant} className={clsx(lx({
          variant: 'shaded',
        }), styles.buttonStoryWrapperLabel)}>
          {variant}
        </span>
      ))}
    </div>
    <div className={styles.buttonStoryWrapperLabelsY}>
      <h2 className={styles.buttonStoryWrapperLabelHeader}>
        Intent
      </h2>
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
