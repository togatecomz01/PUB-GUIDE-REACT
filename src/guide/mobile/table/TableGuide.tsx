import { useState } from 'react';
import { PageTitle, CodeBlock, PropTable, SourceFiles } from '../../ui/GuideUi.tsx';
import ui from '../../ui/GuideUi.module.scss';
import styles from './TableGuide.module.scss';
import ScrollExample from './examples/ScrollExample.tsx';
import scrollCode from './examples/ScrollExample.tsx?raw';
import ScrollPropsExample from './examples/ScrollPropsExample.tsx';
import scrollPropsCode from './examples/ScrollPropsExample.tsx?raw';
import EqualExample from './examples/EqualExample.tsx';
import equalCode from './examples/EqualExample.tsx?raw';
import EqualPropsExample from './examples/EqualPropsExample.tsx';
import equalPropsCode from './examples/EqualPropsExample.tsx?raw';
import RatioExample from './examples/RatioExample.tsx';
import ratioCode from './examples/RatioExample.tsx?raw';
import RatioPropsExample from './examples/RatioPropsExample.tsx';
import ratioPropsCode from './examples/RatioPropsExample.tsx?raw';
import RowExample from './examples/RowExample.tsx';
import rowCode from './examples/RowExample.tsx?raw';
import RowPropsExample from './examples/RowPropsExample.tsx';
import rowPropsCode from './examples/RowPropsExample.tsx?raw';

const examples = [
  {
    label: '상단 제목 · 가로 스크롤',
    Example: ScrollExample,
    code: scrollCode,
    PropsExample: ScrollPropsExample,
    propsCode: scrollPropsCode,
  },
  {
    label: '상단 제목 · 5:5',
    Example: EqualExample,
    code: equalCode,
    PropsExample: EqualPropsExample,
    propsCode: equalPropsCode,
  },
  {
    label: '상단 제목 · 3:7',
    Example: RatioExample,
    code: ratioCode,
    PropsExample: RatioPropsExample,
    propsCode: ratioPropsCode,
  },
  {
    label: '왼쪽 제목 · 5:5',
    Example: RowExample,
    code: rowCode,
    PropsExample: RowPropsExample,
    propsCode: rowPropsCode,
  },
];

/* 실제 페이지에서 복사해 쓸 수 있도록 가져오기 경로 변경 */
function pageCode(code: string) {
  return code.replace('../../../../components/', '../components/');
}

/* 같은 표를 값 또는 태그로 미리 보고 두 코드 비교 */
export default function TableGuide() {
  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(false);
  const [method, setMethod] = useState('props');
  const item = examples[index];
  const Example = method === 'props' ? item.PropsExample : item.Example;
  return (
    <>
      <PageTitle
        title="<Table>"
        description="값을 넣는 props 방식과 직접 태그를 쓰는 children 방식을 비교하고 각각 복사해 보세요."
        node="798:167"
      />
      <section className={ui.workbench} aria-label="테이블 실행 예제">
        <div className={`${ui.liveStage} ${styles.preview}`}>
          <span className={ui.stageLabel}>미리보기</span>
          <div className={wide ? styles.wide : styles.mobile}>
            <Example />
          </div>
        </div>
        <div className={`${ui.controls} ${styles.settings}`}>
          <h2>미리보기 설정</h2>
          <label>
            표 종류
            <select value={index} onChange={(e) => setIndex(Number(e.target.value))}>
              {examples.map(({ label }, i) => (
                <option key={label} value={i}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            작성 방식
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="props">props · 값 입력</option>
              <option value="children">children · 태그 입력</option>
            </select>
          </label>
          <label>
            표 너비
            <select
              value={wide ? 'wide' : 'mobile'}
              onChange={(e) => setWide(e.target.value === 'wide')}
            >
              <option value="mobile">모바일 본문 327px</option>
              <option value="wide">가용 영역 전체</option>
            </select>
          </label>
          <p className={ui.muted}>
            {index === 0
              ? '마지막 열까지 보이면 그라데이션이 사라집니다.'
              : '두 열의 기본 비율은 5:5입니다.'}
          </p>
        </div>
      </section>
      <CodeBlock label={item.label + ' · props · src/pages 기준'} code={pageCode(item.propsCode)} />
      <CodeBlock label={item.label + ' · children · src/pages 기준'} code={pageCode(item.code)} />
      <details className={ui.disclosure}>
        <summary>사용 옵션과 스크롤 방법</summary>
        <p className={ui.muted}>
          첫 행에 셀이 3개 이상이면 첫 열은 98px, 나머지 열은 각각 229px 이상 확보합니다. 표가 넘칠
          때만 가로로 이동할 수 있습니다. 키보드는 Tab으로 표에 들어가 좌우 방향키로 이동합니다.
        </p>
        <p className={ui.muted}>
          한 표에서는 한 방식만 사용하세요. props는 headers에 위쪽 제목을, rows에 본문을 한 행씩
          넣습니다. 왼쪽 제목은 variant="vertical"로 지정합니다. children은 제목을 th, 내용을 td로
          작성하고 위쪽 제목에는 scope="col", 왼쪽 제목에는 scope="row"를 넣습니다.
        </p>
        <PropTable
          rows={[
            {
              name: 'caption',
              type: 'string',
              defaultValue: '필수',
              description: '화면 읽기 프로그램에서 읽을 표 제목',
            },
            {
              name: 'ratio',
              type: "'5:5' | '3:7'",
              defaultValue: '5:5',
              description: '두 열일 때의 너비 비율',
            },
            {
              name: 'headers',
              type: '한 행',
              defaultValue: '생략',
              description: '위쪽 제목 한 줄',
            },
            {
              name: 'rows',
              type: '행 배열',
              defaultValue: 'props 방식 필수',
              description:
                '본문을 한 행씩 배열로 전달합니다. 각 칸에 글자, 숫자, JSX 또는 null을 넣을 수 있습니다.',
            },
            {
              name: 'variant',
              type: 'horizontal | vertical',
              defaultValue: 'horizontal',
              description: 'props 방식에서 vertical로 지정하면 본문 첫 칸이 각 행의 제목이 됩니다.',
            },
            {
              name: 'footer',
              type: '한 행',
              defaultValue: '생략',
              description: '아래쪽에 합계 등을 한 줄로 표시합니다. 첫 칸은 행 제목입니다.',
            },
            {
              name: 'children',
              type: 'ReactNode',
              defaultValue: '태그 방식 필수',
              description: '표 안에 직접 작성하는 thead, tbody, tfoot 등',
            },
            {
              name: 'className',
              type: 'string',
              defaultValue: '생략',
              description: '표 바깥의 여백이나 너비를 조정할 때 추가할 클래스',
            },
          ]}
        />
      </details>
      <SourceFiles
        files={[
          'src/components/mobile/Table/Table.tsx',
          'src/components/mobile/Table/Table.module.scss',
          'src/hooks/useHorizontalDrag.ts',
          'src/utils/cx.ts',
        ]}
      />
    </>
  );
}
