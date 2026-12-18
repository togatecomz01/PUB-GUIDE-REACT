import { Children, isValidElement, type ReactNode } from 'react';
import { useHorizontalDrag } from '../../../hooks/useHorizontalDrag.ts';
import { cx } from '../../../utils/cx.ts';
import TableContent, { type TableData } from './TableContent.tsx';
import styles from './PcTable.module.scss';

export type { TableCell, TableData } from './TableContent.tsx';

type MarkupProps = {
  children: ReactNode;
  headers?: never;
  rows?: never;
  footer?: never;
  colgroup?: never;
};

type DataProps = TableData & {
  children?: never;
  colgroup?: ReactNode;
};

export type TableProps = {
  caption: string;
  variant?: 'horizontal' | 'vertical';
  fixedWidth?: boolean;
  className?: string;
} & (MarkupProps | DataProps);

/* 제목 위치에 맞춰 표를 표시하고 영역을 넘을 때만 가로 이동 허용 */
export default function Table({
  caption,
  variant = 'horizontal',
  fixedWidth = false,
  children,
  headers,
  rows,
  footer,
  colgroup,
  className,
}: TableProps) {
  const drag = useHorizontalDrag(rows ?? children);
  const scrollable = drag['data-scrollable'];
  const vertical = variant === 'vertical';
  const hasColumns =
    rows !== undefined
      ? Boolean(colgroup)
      : Children.toArray(children).some(
          (child) => isValidElement(child) && child.type === 'colgroup',
        );

  return (
    <div
      {...drag}
      className={cx(styles.table, styles[variant], fixedWidth && styles.fixed, className)}
      tabIndex={scrollable ? 0 : undefined}
      role={scrollable ? 'region' : undefined}
      aria-label={scrollable ? caption + ' 가로 스크롤' : undefined}
    >
      <table>
        <caption>{caption}</caption>
        {vertical && !hasColumns && (
          <colgroup>
            <col className={styles.title} />
            <col />
          </colgroup>
        )}
        {rows !== undefined ? (
          <>
            {colgroup}
            <TableContent headers={headers} rows={rows} footer={footer} vertical={vertical} />
          </>
        ) : (
          children
        )}
      </table>
    </div>
  );
}
