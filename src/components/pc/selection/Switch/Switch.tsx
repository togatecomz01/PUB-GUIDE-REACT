import type { ComponentPropsWithRef } from 'react';
import { cx } from '../../../../utils/cx.ts';
import styles from './PcSwitch.module.scss';

export type SwitchProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'role' | 'children'
> &
  ({ 'aria-label': string } | { 'aria-labelledby': string });

/* 클릭하거나 Space 키를 누르면 설정을 켜고 끕니다. */
export default function Switch({ className, disabled, ...input }: SwitchProps) {
  return (
    <label className={cx(styles.root, className)} data-disabled={disabled || undefined}>
      <input
        {...input}
        className={styles.input}
        type="checkbox"
        role="switch"
        disabled={disabled}
      />
      <span className={styles.visual} aria-hidden="true" />
    </label>
  );
}
