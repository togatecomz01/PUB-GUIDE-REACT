import type { ReactNode } from 'react';
import { cx } from '../../../utils/cx.ts';
import styles from './SelectionGroup.module.scss';

export type SelectionLayout = 'horizontal' | 'vertical';

export type SelectionGroupProps = {
  legend: ReactNode;
  layout?: SelectionLayout;
  className?: string;
  children: ReactNode;
};

/* 제목 아래 체크박스나 라디오를 가로 또는 세로로 배치 */
export default function SelectionGroup({
  legend,
  layout = 'horizontal',
  className,
  children,
}: SelectionGroupProps) {
  return (
    <fieldset className={cx(styles['selection-group'], className)}>
      <legend>{legend}</legend>
      <div className={cx(styles.options, styles[layout])}>{children}</div>
    </fieldset>
  );
}
