import type { ComponentPropsWithRef, ReactNode } from 'react';
import Icon from '../../../common/Icon/Icon.tsx';
import { cx } from '../../../../utils/cx.ts';
import styles from './PcCheckbox.module.scss';

export type CheckboxVariant = 'fill' | 'outline' | 'line' | 'box';

export type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'size' | 'children'> & {
  variant?: CheckboxVariant;
  label?: ReactNode;
};

/* 체크 표시와 레이블을 함께 눌러 선택하거나 해제 */
export default function Checkbox({
  variant = 'fill',
  label,
  className,
  disabled,
  ...input
}: CheckboxProps) {
  const iconSize = variant === 'line' ? 20 : 16;
  const text = variant === 'box' ? (label ?? 'Check Box') : label;

  return (
    <label
      className={cx(styles.root, styles[variant], className)}
      data-disabled={disabled || undefined}
    >
      <input {...input} className={styles.input} type="checkbox" disabled={disabled} />
      <span className={styles.visual}>
        <span className={styles.mark} aria-hidden="true">
          <Icon name="check" size={iconSize} />
        </span>
        {text != null && <span className={styles.label}>{text}</span>}
      </span>
    </label>
  );
}
