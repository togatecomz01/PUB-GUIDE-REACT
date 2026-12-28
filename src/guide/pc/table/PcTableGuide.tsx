import { useState } from 'react';
import { pcTable } from '../../catalog/catalogData.ts';
import { pcFigmaLink } from '../../colors/foundations.ts';
import {
  PageTitle,
  CodeBlock,
  PropTable,
  SourceFiles,
  CodeReadingGuide,
} from '../../ui/GuideUi.tsx';
import tableContentSource from '../../../components/pc/Table/TableContent.tsx?raw';
import tableSource from '../../../components/pc/Table/Table.tsx?raw';
import ui from '../../ui/GuideUi.module.scss';
import styles from './PcTableGuide.module.scss';
import PcHorizontalExample from './examples/PcHorizontalExample.tsx';
import PcHorizontalPropsExample from './examples/PcHorizontalPropsExample.tsx';
import horizontalPropsCode from './examples/PcHorizontalPropsExample.tsx?raw';
import horizontalCode from './examples/PcHorizontalExample.tsx?raw';
import PcTotalExample from './examples/PcTotalExample.tsx';
import PcTotalPropsExample from './examples/PcTotalPropsExample.tsx';
import totalPropsCode from './examples/PcTotalPropsExample.tsx?raw';
import totalCode from './examples/PcTotalExample.tsx?raw';
import PcVerticalExample from './examples/PcVerticalExample.tsx';
import PcVerticalPropsExample from './examples/PcVerticalPropsExample.tsx';
import verticalPropsCode from './examples/PcVerticalPropsExample.tsx?raw';
import verticalCode from './examples/PcVerticalExample.tsx?raw';
import PcVerticalGroupExample from './examples/PcVerticalGroupExample.tsx';
import PcVerticalGroupPropsExample from './examples/PcVerticalGroupPropsExample.tsx';
import verticalGroupPropsCode from './examples/PcVerticalGroupPropsExample.tsx?raw';
import verticalGroupCode from './examples/PcVerticalGroupExample.tsx?raw';
import verticalGroupStyle from './examples/PcVerticalGroupExample.module.scss?raw';
import PcMergedRowsExample from './examples/PcMergedRowsExample.tsx';
import PcMergedRowsPropsExample from './examples/PcMergedRowsPropsExample.tsx';
import mergedRowsPropsCode from './examples/PcMergedRowsPropsExample.tsx?raw';
import mergedRowsCode from './examples/PcMergedRowsExample.tsx?raw';
import mergedRowsStyle from './examples/PcMergedRowsExample.module.scss?raw';
import PcMergedHeadExample from './examples/PcMergedHeadExample.tsx';
import PcMergedHeadPropsExample from './examples/PcMergedHeadPropsExample.tsx';
import mergedHeadPropsCode from './examples/PcMergedHeadPropsExample.tsx?raw';
import mergedHeadCode from './examples/PcMergedHeadExample.tsx?raw';
import mergedHeadStyle from './examples/PcMergedHeadExample.module.scss?raw';

const examples = [
  {
    label: '가로형',
    note: '제목은 thead에, 내용은 tbody에 작성합니다.',
    Example: PcHorizontalExample,
    PropsExample: PcHorizontalPropsExample,
    propsCode: horizontalPropsCode,
    propsNote: '한 줄 제목은 headers에, 본문은 rows에 한 행씩 적습니다.',
    code: horizontalCode,
  },
  {
    label: '가로형 · 합계',
    note: 'tfoot에 합계 행을 넣으면 파란 배경과 굵은 글씨가 적용됩니다.',
    Example: PcTotalExample,
    PropsExample: PcTotalPropsExample,
    propsCode: totalPropsCode,
    propsNote: 'footer에 합계 한 줄을 넣습니다. 합계 금액은 화면에서 계산하세요.',
    code: totalCode,
  },
  {
    label: '세로형 · 3:7',
    note: '왼쪽 제목은 th에 scope="row"를 지정합니다. 본문은 왼쪽에 맞춰집니다.',
    Example: PcVerticalExample,
    PropsExample: PcVerticalPropsExample,
    propsCode: verticalPropsCode,
    propsNote: '세로형은 각 행의 첫 칸을 제목으로 표시합니다.',
    code: verticalCode,
  },
  {
    label: '세로형 · 제목 병합',
    note: '시안의 병합 예제에서는 왼쪽 제목을 178px과 141px로 나눕니다. 나머지 881px은 본문입니다.',
    Example: PcVerticalGroupExample,
    PropsExample: PcVerticalGroupPropsExample,
    propsCode: verticalGroupPropsCode,
    propsNote: '왼쪽 제목은 rowSpan으로 묶고, 안쪽 제목은 scope로 지정합니다.',
    code: verticalGroupCode,
    style: verticalGroupStyle,
    styleFile: 'PcVerticalGroupExample.module.scss',
  },
  {
    label: '혼합형 · 본문 병합',
    note: '여러 행에 걸친 내용은 rowSpan으로 묶습니다. 열 너비는 화면에 맞춰 조정하세요.',
    Example: PcMergedRowsExample,
    PropsExample: PcMergedRowsPropsExample,
    propsCode: mergedRowsPropsCode,
    propsNote: 'rowSpan으로 합친 칸은 다음 행에서 생략합니다.',
    code: mergedRowsCode,
    style: mergedRowsStyle,
    styleFile: 'PcMergedRowsExample.module.scss',
  },
  {
    label: '혼합형 · 제목 두 줄',
    note: '여러 열의 제목은 colSpan으로 묶고 아래 줄에 각 열의 제목을 넣습니다.',
    Example: PcMergedHeadExample,
    PropsExample: PcMergedHeadPropsExample,
    propsCode: mergedHeadPropsCode,
    propsNote: 'headers에 두 줄을 넣고, 연 금리 제목은 colSpan으로 세 칸을 합칩니다.',
    code: mergedHeadCode,
    style: mergedHeadStyle,
    styleFile: 'PcMergedHeadExample.module.scss',
  },
];

/* 선택한 표를 실행하고 같은 파일을 실제 페이지 경로에 맞춰 복사 */
export default function PcTableGuide() {
  const [index, setIndex] = useState(0);
  const [fixedWidth, setFixedWidth] = useState(true);
  const [method, setMethod] = useState('props');
  const item = examples[index];
  const { label, style, styleFile } = item;
  const Example = method === 'props' ? item.PropsExample : item.Example;

  /* 실행 예제를 페이지에 복사할 때 경로와 선택한 너비 적용 */
  function pageCode(code: string) {
    return code
      .replace('../../../../components/', '../components/')
      .replace('fixedWidth = false', 'fixedWidth = ' + fixedWidth);
  }

  return (
    <>
      <PageTitle
        title="PC 테이블"
        description="props로 값을 전달하거나 children으로 표 태그를 직접 작성하세요. 두 방식의 코드를 각각 확인하고 복사할 수 있습니다."
        sourceUrl={pcFigmaLink(pcTable.node)}
      />
      <section className={styles.preview} aria-label="PC 테이블 실행 예제">
        <div className={styles.settings}>
          <label>
            표 종류
            <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
              {examples.map((item, i) => (
                <option key={item.label} value={i}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            작성 방식
            <select value={method} onChange={(event) => setMethod(event.target.value)}>
              <option value="props">props · 값으로 작성</option>
              <option value="children">children · 태그로 작성</option>
            </select>
          </label>
          <label>
            표 너비
            <select
              value={fixedWidth ? 'fixed' : 'fit'}
              onChange={(event) => setFixedWidth(event.target.value === 'fixed')}
            >
              <option value="fixed">시안 기준 1200px</option>
              <option value="fit">가용 영역 전체</option>
            </select>
          </label>
        </div>
        <p className={ui.muted}>{method === 'props' ? item.propsNote : item.note}</p>
        <div className={styles.stage}>
          <Example key={index} fixedWidth={fixedWidth} />
        </div>
      </section>
      <CodeBlock label={label + ' · props · src/pages 기준'} code={pageCode(item.propsCode)} />
      <CodeBlock label={label + ' · children · src/pages 기준'} code={pageCode(item.code)} />
      {style && (
        <>
          <p className={ui.muted}>두 방식 모두 아래 SCSS를 TSX와 같은 폴더에 저장하세요.</p>
          <CodeBlock label={styleFile} language="SCSS" code={style} />
        </>
      )}
      <details className={ui.disclosure}>
        <summary>사용 옵션과 표 작성 방법</summary>
        <p className={ui.muted}>
          기본 행 높이는 62px이며 긴 문구는 줄바꿈됩니다. 표가 영역보다 넓으면 드래그하거나 Tab으로
          표에 들어가 좌우 방향키로 이동하세요.
        </p>
        <p className={ui.muted}>
          props 방식은 글자나 숫자를 그대로 넣습니다. 병합할 칸은{' '}
          <code>{"{ text: '조회', rowSpan: 3 }"}</code>처럼 적고, 합쳐진 칸은 생략하세요. 가로
          병합에는 colSpan을 씁니다. 칸에 줄바꿈이나 버튼이 필요하면 text에 JSX를 넣을 수 있습니다.
        </p>
        <p className={ui.muted}>
          children 방식에서는 제목을 th, 내용을 td로 작성합니다. 위쪽 제목에는 scope="col", 왼쪽
          제목에는 scope="row"를 지정하세요. 여러 행은 rowSpan, 여러 열은 colSpan으로 합칩니다.
        </p>
        <PropTable
          rows={[
            {
              name: 'caption',
              type: 'string',
              defaultValue: '필수',
              description: '화면 읽기 프로그램이 읽을 표 제목',
            },
            {
              name: 'variant',
              type: 'horizontal | vertical',
              defaultValue: 'horizontal',
              description:
                '가로형과 혼합형은 상단 제목, 세로형은 왼쪽 제목과 본문을 기본 3:7로 배치합니다. colgroup으로 비율을 바꿀 수 있습니다.',
            },
            {
              name: 'fixedWidth',
              type: 'boolean',
              defaultValue: 'false',
              description: 'true면 1200px로 표시합니다. 생략하면 부모 너비에 맞춥니다.',
            },
            {
              name: 'headers',
              type: '한 행 또는 여러 행',
              defaultValue: '생략',
              description: '위쪽 제목. 한 줄은 배열 하나, 여러 줄은 줄마다 배열 하나씩 넣습니다.',
            },
            {
              name: 'rows',
              type: '행 배열',
              defaultValue: 'props 방식 필수',
              description:
                '본문. 세로형은 첫 칸이 제목입니다. 추가 제목은 scope, 칸에 적용할 스타일은 className으로 지정하세요.',
            },
            {
              name: 'footer',
              type: '한 행',
              defaultValue: '생략',
              description: '합계 행. 첫 칸은 제목으로 표시합니다.',
            },
            {
              name: 'colgroup',
              type: 'ReactNode',
              defaultValue: '생략',
              description: 'props 방식에서 열 너비나 묶음을 직접 지정할 때 쓰는 colgroup 태그',
            },
            {
              name: 'children',
              type: 'ReactNode',
              defaultValue: '태그 방식 필수',
              description: 'thead·tbody·tfoot과 열 너비를 지정할 때 쓰는 colgroup',
            },
            {
              name: 'className',
              type: 'string',
              defaultValue: '생략',
              description: '표 바깥 영역에 추가할 클래스',
            },
          ]}
        />
      </details>
      <CodeReadingGuide
        note="rows를 주면 TableContent가 표의 각 행을 만듭니다. children을 쓰면 전달한 태그를 그대로 표시합니다. 한 표에서는 한 방식만 사용하세요."
        sources={[
          { name: 'Table.tsx', code: tableSource },
          { name: 'TableContent.tsx', code: tableContentSource },
        ]}
      />
      <SourceFiles
        files={[
          'src/components/pc/Table/Table.tsx',
          'src/components/pc/Table/TableContent.tsx',
          'src/components/pc/Table/PcTable.module.scss',
          'src/hooks/useHorizontalDrag.ts',
          'src/utils/cx.ts',
          'src/assets/styles/',
          'src/assets/fonts/',
        ]}
      />
    </>
  );
}
