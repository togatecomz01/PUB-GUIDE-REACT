import type { ReactElement, ReactNode } from 'react';
import { useHorizontalDrag } from '../../../hooks/useHorizontalDrag.ts';
import { cx } from '../../../utils/cx.ts';
import styles from './Table.module.scss';

type Row = readonly (string | number | ReactElement | null)[];

type DataProps = {
  headers?: Row;
  rows: readonly Row[];
  footer?: Row;
  variant?: 'horizontal' | 'vertical';
  children?: never;
};

type MarkupProps = {
  children: ReactNode;
  headers?: never;
  rows?: never;
  footer?: never;
  variant?: never;
};

export type TableProps = {
  caption: string;
  ratio?: '5:5' | '3:7';
  className?: string;
} & (DataProps | MarkupProps);

/* 왼쪽 제목이 있는 행은 첫 칸을 행 제목으로 표시 */
function renderRow(row: Row, index: number, rowTitle: boolean) {
  return (
    <tr key={index}>
      {row.map((cell, column) =>
        rowTitle && column === 0 ? (
          <th key={column} scope="row">
            {cell}
          </th>
        ) : (
          <td key={column}>{cell}</td>
        ),
      )}
    </tr>
  );
}

/* 두 열은 비율에 맞춰 배치하고 표가 넘칠 때만 가로 스크롤 안내 표시 */
export default function Table({
  caption,
  ratio = '5:5',
  className,
  variant = 'horizontal',
  headers,
  rows,
  footer,
  children,
}: TableProps) {
  const { 'data-more': hasMore, ...drag } = useHorizontalDrag(rows ?? children, { trackEnd: true });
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
          {rows !== undefined ? (
            <>
              {headers && headers.length > 0 && (
                <thead>
                  <tr>
                    {headers.map((header, column) => (
                      <th key={column} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {rows.map((row, index) => renderRow(row, index, variant === 'vertical'))}
              </tbody>
              {footer && footer.length > 0 && <tfoot>{renderRow(footer, 0, true)}</tfoot>}
            </>
          ) : (
            children
          )}
        </table>
      </div>
    </div>
  );
}
