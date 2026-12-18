import type { ReactNode } from 'react';

type CellOptions = {
  text: ReactNode;
  rowSpan?: number;
  colSpan?: number;
  scope?: 'col' | 'colgroup' | 'row' | 'rowgroup';
  className?: string;
};

export type TableCell = string | number | CellOptions;
type Row = readonly TableCell[];

export type TableData = {
  headers?: Row | readonly Row[];
  rows: readonly Row[];
  footer?: Row;
};

/* 제목이 한 줄이면 한 행으로 감싸서 여러 줄과 같은 방식으로 표시 */
function headerRows(headers: Row | readonly Row[]): readonly Row[] {
  if (!headers.length) return [];
  return Array.isArray(headers[0]) ? (headers as readonly Row[]) : [headers as Row];
}

/* 일반 값과 병합 셀을 같은 형식으로 읽기 */
function cellOptions(cell: TableCell): CellOptions {
  return typeof cell === 'object' ? cell : { text: cell };
}

/* 제목의 범위가 있는 칸은 th로, 나머지는 td로 표시 */
function renderRow(row: Row, index: number, section: 'head' | 'body' | 'foot', rowTitle = false) {
  return (
    <tr key={index}>
      {row.map((cell, column) => {
        const { text, rowSpan, colSpan, scope, className } = cellOptions(cell);
        let headerScope = scope;
        if (!headerScope && section === 'head')
          headerScope = (colSpan ?? 1) > 1 ? 'colgroup' : 'col';
        if (!headerScope && column === 0 && (rowTitle || section === 'foot')) {
          headerScope = (rowSpan ?? 1) > 1 ? 'rowgroup' : 'row';
        }
        const Tag = headerScope ? 'th' : 'td';
        return (
          <Tag
            key={column}
            scope={headerScope}
            rowSpan={rowSpan}
            colSpan={colSpan}
            className={className}
          >
            {text}
          </Tag>
        );
      })}
    </tr>
  );
}

/* 세로형에서 왼쪽 제목이 여러 행에 걸치면 해당 행만 같은 tbody에 묶기 */
function renderBody(rows: readonly Row[], vertical: boolean) {
  const bodies: ReactNode[] = [];
  let start = 0;

  /* 병합된 제목의 다음 행부터는 첫 칸도 본문으로 표시 */
  function addBody(end: number, merged = false) {
    const group = rows.slice(start, end);
    bodies.push(
      <tbody key={start}>
        {group.map((row, index) =>
          renderRow(row, index, 'body', vertical && (!merged || index === 0)),
        )}
      </tbody>,
    );
    start = end;
  }

  if (vertical) {
    for (let i = 0; i < rows.length; i++) {
      const first = rows[i][0];
      const span = typeof first === 'object' ? first.rowSpan : undefined;
      if (!span || span <= 1 || !Number.isInteger(span)) continue;
      if (start < i) addBody(i);
      addBody(i + span, true);
      i += span - 1;
    }
  }
  if (start < rows.length || !rows.length) addBody(rows.length);
  return bodies;
}

/* 배열로 전달한 제목, 본문, 합계 행 표시 */
export default function TableContent({
  headers = [],
  rows,
  footer,
  vertical,
}: TableData & { vertical: boolean }) {
  return (
    <>
      {headers.length > 0 && (
        <thead>{headerRows(headers).map((row, index) => renderRow(row, index, 'head'))}</thead>
      )}
      {renderBody(rows, vertical)}
      {footer && footer.length > 0 && <tfoot>{renderRow(footer, 0, 'foot')}</tfoot>}
    </>
  );
}
