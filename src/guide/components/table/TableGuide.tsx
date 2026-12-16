import { useState } from 'react';
import { PageTitle, CodeBlock, PropTable, SourceFiles } from '../../ui/GuideUi.tsx';
import ui from '../../ui/GuideUi.module.scss';
import styles from './TableGuide.module.scss';
import ScrollExample from './ScrollExample.tsx';
import scrollCode from './ScrollExample.tsx?raw';
import EqualExample from './EqualExample.tsx';
import equalCode from './EqualExample.tsx?raw';
import RatioExample from './RatioExample.tsx';
import ratioCode from './RatioExample.tsx?raw';
import RowExample from './RowExample.tsx';
import rowCode from './RowExample.tsx?raw';

const examples = [
  { label: '상단 제목 · 가로 스크롤', Example: ScrollExample, code: scrollCode },
  { label: '상단 제목 · 5:5', Example: EqualExample, code: equalCode },
  { label: '상단 제목 · 3:7', Example: RatioExample, code: ratioCode },
  { label: '왼쪽 제목 · 5:5', Example: RowExample, code: rowCode },
];

/* 표 종류와 미리보기 폭을 바꾸고 선택한 표의 사용 코드 표시 */
export default function TableGuide() {
  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(false);
  const { label, Example, code } = examples[index];
  const pageCode = code.replace('../../../components/', '../components/');
  return (
    <>
      <PageTitle
        title="<Table>"
        description="표의 열 비율과 제목 위치를 선택합니다."
        node="798:167"
      />
      <section className={ui.workbench} aria-label="테이블 실행 예제">
        <div className={`${ui.liveStage} ${styles.preview}`}>
          <span className={ui.stageLabel}>미리보기</span>
          <div className={wide ? styles.wide : styles.mobile}>
            <Example />
          </div>
        </div>
        <div className={ui.controls}>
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
              ? '표를 왼쪽으로 밀거나 드래그해 보세요. 마지막 열까지 보이면 오른쪽 흰색 그라데이션이 사라집니다.'
              : '제목은 th, 내용은 td로 작성합니다. 제목이 위에 있으면 scope="col", 왼쪽이면 scope="row"를 씁니다.'}
          </p>
        </div>
      </section>
      <CodeBlock label={label + ' · src/pages 기준'} code={pageCode} />
      <details className={ui.disclosure}>
        <summary>사용 옵션과 스크롤 방법</summary>
        <p className={ui.muted}>
          첫 행에 셀이 3개 이상이면 첫 열은 98px, 나머지 열은 각각 229px 이상 확보합니다. 표가 넘칠
          때만 가로로 이동할 수 있습니다. 키보드는 Tab으로 표에 들어가 좌우 방향키로 이동합니다.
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
              name: 'children',
              type: 'ReactNode',
              defaultValue: '필수',
              description: 'thead와 tbody 또는 왼쪽 제목이 있는 tbody',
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
