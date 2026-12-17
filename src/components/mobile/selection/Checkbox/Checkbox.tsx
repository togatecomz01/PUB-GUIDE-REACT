import type { ComponentPropsWithRef, ReactNode } from 'react';
import Icon from '../../../common/Icon/Icon.tsx';
import { cx } from '../../../../utils/cx.ts';
import styles from './Checkbox.module.scss';

export type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'size' | 'children'> & {
  variant?: 'square' | 'line' | 'box';
  size?: 's' | 'm';
  label?: ReactNode;
};

/* 사각형·라인·박스 형태의 체크박스 표시 */
export default function Checkbox({
  variant = 'square',
  size = 's',
  label,
  className,
  disabled,
  ...input
}: CheckboxProps) {
  const lineSize = size === 's' ? 20 : 24;
  const iconSize = variant === 'line' ? lineSize : 16;
  return (
    <label
      className={cx(styles.root, styles[variant], styles[size], className)}
      data-disabled={disabled || undefined}
    >
      <input {...input} className={styles.input} type="checkbox" disabled={disabled} />
      <span className={styles.visual} aria-hidden="true">
        {variant !== 'box' && <Icon name="check" className={styles.mark} size={iconSize} />}
      </span>
      {label != null && <span className={styles.label}>{label}</span>}
    </label>
  );
}
