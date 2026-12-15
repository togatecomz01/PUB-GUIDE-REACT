import type { ReactNode } from 'react';
import { cx } from '../../../../utils/cx.ts';
import styles from './SelectionGroup.module.scss';

export type SelectionGroupProps = {
  legend: ReactNode;
  layout?: 'horizontal' | 'vertical';
  className?: string;
  children: ReactNode;
};

/* 제목과 선택 항목을 하나의 그룹으로 배치 */
export default function SelectionGroup({
  legend,
  layout = 'horizontal',
  className,
  children,
}: SelectionGroupProps) {
  return (
    <fieldset className={cx(styles['selection-group'], className)}>
      <legend>{legend}</legend>
      <div className={styles.options} data-layout={layout}>
        {children}
      </div>
    </fieldset>
  );
}
