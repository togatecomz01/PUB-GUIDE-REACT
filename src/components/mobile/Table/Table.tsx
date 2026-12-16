import type { ReactNode } from 'react';
import { useHorizontalDrag } from '../../../hooks/useHorizontalDrag.ts';
import { cx } from '../../../utils/cx.ts';
import styles from './Table.module.scss';

export type TableProps = {
  caption: string;
  ratio?: '5:5' | '3:7';
  children: ReactNode;
  className?: string;
};

/* 두 열은 비율에 맞춰 배치하고 표가 넘칠 때만 가로 스크롤 안내 표시 */
export default function Table({ caption, ratio = '5:5', children, className }: TableProps) {
  const { 'data-more': hasMore, ...drag } = useHorizontalDrag(children, { trackEnd: true });
  const scrollable = drag['data-scrollable'];

  return (
    <div className={cx(styles.table, className)} data-ratio={ratio} data-more={hasMore}>
      <div
        {...drag}
        className={styles.viewport}
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'region' : undefined}
        aria-label={scrollable ? caption + ' 가로 스크롤' : undefined}
      >
        <table>
          <caption>{caption}</caption>
          {children}
        </table>
      </div>
    </div>
  );
}
