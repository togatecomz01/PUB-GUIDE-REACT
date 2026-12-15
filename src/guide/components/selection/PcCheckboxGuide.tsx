import { useState } from 'react';
import Checkbox, {
  type CheckboxVariant,
} from '../../../components/pc/selection/Checkbox/Checkbox.tsx';
import checkboxSource from '../../../components/pc/selection/Checkbox/Checkbox.tsx?raw';
import { pcCheckbox } from '../../catalog/catalogData.ts';
import { pcFigmaLink } from '../../colors/foundations.ts';
import { jsxAttribute } from '../../ui/codeExamples.ts';
import {
  CodeBlock,
  CodeReadingGuide,
  PageTitle,
  PreviewStage,
  PropTable,
  SourceFiles,
} from '../../ui/GuideUi.tsx';
import ui from '../../ui/GuideUi.module.scss';
import styles from '../../ui/ControlGuide.module.scss';

const variants = ['fill', 'outline', 'line', 'box'] as const;
const states = [
  { checked: true, disabled: false, title: '선택' },
  { checked: false, disabled: false, title: '해제' },
  { checked: true, disabled: true, title: '선택 · 비활성' },
  { checked: false, disabled: true, title: '해제 · 비활성' },
];

export default function PcCheckboxGuide() {
  const [variant, setVariant] = useState<CheckboxVariant>('fill');
  const [label, setLabel] = useState('선택 항목');
  const [showLabel, setShowLabel] = useState(true);
  const [checked, setChecked] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const text = label.trim() || '선택 항목';
  const visible = variant === 'box' || showLabel;
  const labelProp = (visible ? 'label=' : 'aria-label=') + jsxAttribute(text);
  const code = [
    '<Checkbox',
    '  variant="' + variant + '"',
    '  ' + labelProp,
    ...(checked ? ['  defaultChecked'] : []),
    ...(disabled ? ['  disabled'] : []),
    '/>',
  ].join('\n');
  const fullCode = [
    "import { useState } from 'react';",
    "import Checkbox from '../components/pc/selection/Checkbox/Checkbox.tsx';",
    '',
    'export default function ExamplePage() {',
    '  const [checked, setChecked] = useState(' + checked + ');',
    '',
    '  return (',
    '    <Checkbox',
    '      variant="' + variant + '"',
    '      ' + labelProp,
    '      checked={checked}',
    '      onChange={(event) => setChecked(event.target.checked)}',
    ...(disabled ? ['      disabled'] : []),
    '    />',
    '  );',
    '}',
  ].join('\n');

  return (
    <>
      <PageTitle
        title="PC 체크박스"
        description="여러 항목을 선택할 때 사용합니다. 종류와 상태를 바꾼 뒤 코드를 복사하세요."
        sourceUrl={pcFigmaLink(pcCheckbox.node)}
      />
      <section className={ui.workbench} aria-label="PC 체크박스 실행 예제">
        <div className={ui.liveStage}>
          <span className={ui.stageLabel}>직접 눌러보기</span>
          <Checkbox
            variant={variant}
            label={visible ? text : undefined}
            aria-label={visible ? undefined : text}
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
            disabled={disabled}
          />
          <p className={ui.liveMessage} role="status">
            {checked ? '선택됨' : '선택 안 됨'}
            {disabled && ' · 비활성화'}
          </p>
        </div>
        <form className={ui.controls} onSubmit={(event) => event.preventDefault()}>
          <h2>미리보기 설정</h2>
          <label>
            종류
            <select
              value={variant}
              onChange={(event) => setVariant(event.target.value as CheckboxVariant)}
            >
              <option value="fill">Fill · 채움</option>
              <option value="outline">Outline · 테두리</option>
              <option value="line">Line · 체크 표시</option>
              <option value="box">Box · 박스</option>
            </select>
          </label>
          <label>
            {visible ? '레이블' : '화면 읽기용 이름'}
            <input value={label} onChange={(event) => setLabel(event.target.value)} />
          </label>
          {variant !== 'box' && (
            <label className={ui.check}>
              <input
                type="checkbox"
                checked={showLabel}
                onChange={(event) => setShowLabel(event.target.checked)}
              />{' '}
              레이블 표시
            </label>
          )}
          <label className={ui.check}>
            <input
              type="checkbox"
              checked={checked}
              onChange={(event) => setChecked(event.target.checked)}
            />{' '}
            선택
          </label>
          <label className={ui.check}>
            <input
              type="checkbox"
              checked={disabled}
              onChange={(event) => setDisabled(event.target.checked)}
            />{' '}
            비활성화
          </label>
        </form>
      </section>
      <CodeBlock label="PC Checkbox 사용 코드" code={code} />
      <p className={ui.muted}>
        Fill과 Line을 같이 쓸 때는 상위 항목에 Fill, 하위 항목에 Line을 사용하세요. 레이블은 두 줄
        이내를 권장합니다. Box는 항상 문구가 보입니다.
      </p>
      <details className={ui.disclosure}>
        <summary>선택값 관리까지 포함한 페이지 전체 예제</summary>
        <p className={ui.muted}>
          src/pages/ExamplePage.tsx 기준입니다. 처음 선택 상태만 정하려면 defaultChecked를, 화면에서
          선택값을 읽거나 바꾸려면 checked와 onChange를 사용하세요.
        </p>
        <CodeBlock label="PC Checkbox 전체 예제" code={fullCode} />
      </details>
      <CodeReadingGuide
        note="실제 체크박스가 클릭과 Space 키 입력을 처리합니다. 체크 표시와 문구 색상은 SCSS에서 선택·비활성 상태에 맞춰 바뀝니다."
        sources={[{ name: 'Checkbox.tsx', code: checkboxSource }]}
      />
      <details className={ui.disclosure}>
        <summary>전체 상태 16개 보기</summary>
        {variants.map((shape) => (
          <div key={shape}>
            <h3>{shape}</h3>
            <div className={styles.choiceGallery}>
              {states.map((state) => (
                <figure key={state.title}>
                  <figcaption>{state.title}</figcaption>
                  <PreviewStage label={shape + ' · ' + state.title}>
                    <Checkbox
                      variant={shape}
                      label={shape === 'box' ? 'Check Box' : undefined}
                      aria-label={state.title}
                      defaultChecked={state.checked}
                      disabled={state.disabled}
                    />
                  </PreviewStage>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </details>
      <details className={ui.disclosure}>
        <summary>사용 옵션과 가져올 파일</summary>
        <PropTable
          rows={[
            {
              name: 'variant',
              type: 'fill | outline | line | box',
              defaultValue: 'fill',
              description: 'Fill·Outline은 24px, Line은 20px, Box는 159×48px',
            },
            {
              name: 'label',
              type: 'ReactNode',
              defaultValue: 'Box만 Check Box',
              description: '레이블을 생략하면 aria-label로 항목 이름을 전달하세요.',
            },
            {
              name: 'defaultChecked',
              type: 'boolean',
              defaultValue: 'false',
              description: '처음에 선택할지 지정',
            },
            {
              name: 'checked / onChange',
              type: 'boolean / 함수',
              defaultValue: '생략',
              description: '화면에서 선택 상태를 관리할 때 함께 사용',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: '선택 변경 차단',
            },
            {
              name: 'name / value',
              type: 'string',
              defaultValue: '생략',
              description: '폼에 전달할 항목 이름과 값',
            },
            {
              name: 'className',
              type: 'string',
              defaultValue: '생략',
              description: '바깥 label에 추가할 클래스',
            },
          ]}
        />
        <SourceFiles
          files={[
            'src/components/pc/selection/Checkbox/Checkbox.tsx',
            'src/components/pc/selection/Checkbox/PcCheckbox.module.scss',
            'src/components/common/Icon/',
            'src/assets/icons/ico_*.svg',
            'src/utils/cx.ts',
            'src/assets/styles/',
            'src/assets/fonts/',
          ]}
        />
      </details>
    </>
  );
}
