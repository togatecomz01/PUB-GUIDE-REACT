import type { ComponentPropsWithRef } from 'react';

import { cx } from '../../../../utils/cx.ts';
import styles from './PcBodyButton.module.scss';

export type BodyButtonProps = ComponentPropsWithRef<'button'>;

/* 본문에서 보조 동작을 실행하는 버튼 표시 */
export default function BodyButton({
  type = 'button',
  className,
  children = '버튼명',
  ...props
}: BodyButtonProps) {
  const isPlainLabel = typeof children === 'string' || typeof children === 'number';

  return (
    <button {...props} type={type} className={cx(styles['body-button'], className)}>
      {isPlainLabel ? <span className={styles.label}>{children}</span> : children}
    </button>
  );
}
