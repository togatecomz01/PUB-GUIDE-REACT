import type { ComponentPropsWithRef } from 'react';

import { cx } from '../../../../utils/cx.ts';
import styles from './PcFormButton.module.scss';

export type FormButtonProps = ComponentPropsWithRef<'button'>;

/* 입력창·선택창 옆의 보조 버튼 표시 */
export default function FormButton({
  type = 'button',
  className,
  children = '버튼명',
  ...props
}: FormButtonProps) {
  const isPlainLabel = typeof children === 'string' || typeof children === 'number';

  return (
    <button {...props} type={type} className={cx(styles['form-button'], className)}>
      {isPlainLabel ? <span className={styles.label}>{children}</span> : children}
    </button>
  );
}
