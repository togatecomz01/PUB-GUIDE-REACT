import checkboxSource from '../../../components/mobile/selection/Checkbox/Checkbox.tsx?raw';
import { CodeReadingGuide, CodeBlock } from '../../ui/GuideUi.tsx';
import { choiceNames, choiceOptions, switchPage, choiceStyles } from './choiceExamples.ts';
import type { ChoiceKind } from './choiceExamples.ts';
import ui from '../../ui/GuideUi.module.scss';

export default function ChoiceUsageGuide({ kind }: { kind: ChoiceKind }) {
  const name = choiceNames[kind];
  return (
    <section className={ui.section} aria-labelledby="choice-usage">
      <h2 id="choice-usage">실제 페이지에서 사용하기</h2>
      {kind === 'checkbox' && (
        <CodeReadingGuide
          note="Square와 Line은 공통 check 아이콘을 사용하고 Box는 문구만 표시합니다. 선택과 비활성 상태에 따라 SCSS에서 색과 테두리를 바꿉니다."
          sources={[{ name: 'Checkbox.tsx', code: checkboxSource }]}
        />
      )}
      <p className={ui.muted}>
        필요한 코드만 펼쳐서 복사하세요. <a href="#styles">가져올 파일 보기 →</a>
      </p>

      {kind === 'switch' && (
        <details className={ui.disclosure}>
          <summary>선택값 관리까지 포함한 페이지 전체 예제</summary>
          <CodeBlock label="Switch 페이지 전체 예제" code={switchPage} />
          <p className={ui.muted}>
            checked는 현재 선택 상태입니다. onChange에서 event.target.checked를 받아 화면의 값을
            바꿉니다.
          </p>
        </details>
      )}
      <details className={ui.disclosure}>
        <summary>{kind === 'checkbox' ? '종류 3종·크기 2종 바꾸기' : '크기 S·M 바꾸기'}</summary>
        <p className={ui.muted}>
          아래 코드는 return 안에 넣는 호출 예제입니다.
          {kind === 'checkbox'
            ? ' variant는 square·line·box, size는 s·m입니다. 생략하면 square·s입니다.'
            : kind === 'radio'
              ? ' size는 s·m이며 기본은 s입니다. 같은 그룹에서는 크기를 맞춰주세요.'
              : ' size는 s·m이며 기본은 m입니다.'}
        </p>
        <div className={ui.twoColumn}>
          {choiceStyles(kind).map(({ title, code }) => (
            <CodeBlock key={title} label={`${name} · ${title}`} code={code} />
          ))}
        </div>
      </details>
      <details className={ui.disclosure}>
        <summary>레이블 생략·초기 선택·비활성화 예시</summary>
        <p className={ui.muted}>
          실제 input은 아이콘과 문구를 감싼 label 전체에 맞춰집니다. 문구를 생략할 때는 aria-label로
          선택 목적을 알려주세요. defaultChecked는 처음 상태만 정하며, 이후 선택은 기본 input이
          관리합니다. 페이지에서 단일 항목의 선택값을 관리하려면 checked·onChange를 사용합니다.
        </p>
        <div className={ui.twoColumn}>
          {choiceOptions(kind).map(({ title, code }) => (
            <CodeBlock key={title} label={`${name} · ${title}`} code={code} />
          ))}
        </div>
        {kind === 'radio' && (
          <p className={ui.muted}>
            위 호출은 각각 따로 쓰는 예시입니다. 실제 그룹에서는 name을 동일하게, value를 서로
            다르게 작성하고 defaultChecked는 한 항목에만 지정합니다.
          </p>
        )}
      </details>
    </section>
  );
}
