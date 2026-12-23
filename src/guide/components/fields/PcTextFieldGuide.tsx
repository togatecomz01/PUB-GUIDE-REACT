import { useState } from 'react';
import TextField, {
  type TextFieldProps,
} from '../../../components/pc/fields/TextField/TextField.tsx';
import fieldSource from '../../../components/pc/fields/TextField/TextField.tsx?raw';
import { pcTextField } from '../../catalog/catalogData.ts';
import { pcFigmaLink } from '../../colors/foundations.ts';
import { jsxAttribute } from '../../ui/codeExamples.ts';
import {
  PageTitle,
  CodeBlock,
  CodeReadingGuide,
  PropTable,
  SourceFiles,
} from '../../ui/GuideUi.tsx';
import ui from '../../ui/GuideUi.module.scss';
import styles from '../../ui/ControlGuide.module.scss';

const options = [
  { value: 'service', label: '서비스 상담' },
  { value: 'other', label: '기타 문의' },
];
const examples = {
  basic: { label: '이름', placeholder: '내용을 입력해 주세요.' },
  unit: { label: '금액', placeholder: '금액을 입력하세요.' },
  select: { label: '문의 유형', placeholder: '선택해 주세요.' },
};
type Kind = keyof typeof examples;

/* 입력 종류를 바꾸면 해당 예제의 문구와 값으로 시작 */
export default function PcTextFieldGuide() {
  const [kind, setKind] = useState<Kind>('basic');
  return (
    <>
      <PageTitle
        title="PC 입력창"
        description="직접 입력하거나 목록에서 선택해 보세요. 아래 코드에 현재 값과 설정이 반영됩니다."
        sourceUrl={pcFigmaLink(pcTextField.node)}
      />
      <FieldExample key={kind} kind={kind} onKindChange={setKind} />
      <CodeReadingGuide
        note="기본형과 단위형은 input, 선택형은 select를 사용합니다. 오른쪽 버튼은 기존 PC FormButton입니다."
        sources={[{ name: 'TextField.tsx', code: fieldSource }]}
      />
      <details className={ui.disclosure}>
        <summary>사용 옵션과 가져올 파일</summary>
        <PropTable
          rows={[
            {
              name: 'kind',
              type: 'basic | unit | select',
              defaultValue: 'basic',
              description: '기본 입력, 단위 표시, 목록 선택',
            },
            {
              name: 'label / aria-label / aria-labelledby',
              type: 'string',
              defaultValue: '하나 필수',
              description: '입력 이름. 레이블을 숨기면 화면 읽기용 이름을 전달',
            },
            {
              name: 'type',
              type: 'text | password',
              defaultValue: 'text',
              description:
                '입력 내용을 가릴 때 password를 사용합니다. 선택형에는 적용하지 않습니다.',
            },
            {
              name: 'placeholder',
              type: 'string',
              defaultValue: '종류별 안내',
              description: '값이 비어 있을 때 보이는 문구',
            },
            {
              name: 'unit',
              type: 'string',
              defaultValue: '원',
              description: '단위형에서 입력값 오른쪽에 표시할 문구',
            },
            {
              name: 'options',
              type: '배열',
              defaultValue: '선택형 필수',
              description:
                '항목마다 value와 label을 지정하세요. 빈 문자열은 선택을 비우는 안내 항목에 사용합니다. disabled로 항목을 비활성화할 수 있습니다.',
            },
            {
              name: 'defaultValue',
              type: 'string',
              defaultValue: '빈 값',
              description:
                '처음 표시할 값입니다. value를 생략하면 폼을 초기화할 때 이 값으로 돌아갑니다.',
            },
            {
              name: 'value / onValueChange',
              type: 'string / 함수',
              defaultValue: '생략',
              description:
                '화면에서 입력값을 관리할 때 함께 사용합니다. 선택을 비우면 onValueChange에 빈 문자열이 전달됩니다.',
            },
            {
              name: 'actionLabel / onAction',
              type: 'string / 함수',
              defaultValue: '생략',
              description: '보조 버튼 문구와 클릭 시 현재 값을 받는 함수',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: '입력과 보조 버튼을 함께 비활성화',
            },
            {
              name: 'className',
              type: 'string',
              defaultValue: '생략',
              description: '바깥 영역에 추가할 클래스',
            },
          ]}
        />
        <SourceFiles
          files={[
            'src/components/pc/fields/TextField/TextField.tsx',
            'src/components/pc/fields/TextField/useFieldReset.ts',
            'src/components/pc/fields/TextField/PcTextField.module.scss',
            'src/components/pc/buttons/FormButton/',
            'src/components/common/Icon/',
            'src/assets/icons/ico_*.svg',
            'src/hooks/useValue.ts',
            'src/utils/cx.ts',
            'src/assets/styles/',
            'src/assets/fonts/',
          ]}
        />
      </details>
    </>
  );
}

/* 미리보기에서 선택한 설정으로 짧은 코드와 전체 예제 구성 */
function FieldExample({ kind, onKindChange }: { kind: Kind; onKindChange: (kind: Kind) => void }) {
  const example = examples[kind];
  const [label, setLabel] = useState(example.label);
  const [placeholder, setPlaceholder] = useState(example.placeholder);
  const [unit, setUnit] = useState('원');
  const [value, setValue] = useState('');
  const [showLabel, setShowLabel] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const name = label.trim() || example.label;
  const field: TextFieldProps = {
    ...(showLabel ? { label: name } : { 'aria-label': name }),
    ...(kind === 'select' ? { kind, options } : { kind, unit }),
    placeholder,
    disabled,
    actionLabel: showButton ? '확인' : undefined,
    onAction: (text) => window.alert(text || '값이 비어 있습니다.'),
  };

  const attributes = [
    (showLabel ? 'label=' : 'aria-label=') + jsxAttribute(name),
    kind !== 'basic' && 'kind=' + jsxAttribute(kind),
    kind === 'unit' && 'unit=' + jsxAttribute(unit),
    kind === 'select' &&
      'options={[\n' +
        options
          .map(
            (option) =>
              '  { value: ' +
              JSON.stringify(option.value) +
              ', label: ' +
              JSON.stringify(option.label) +
              ' },',
          )
          .join('\n') +
        '\n]}',
    'placeholder=' + jsxAttribute(placeholder),
    disabled && 'disabled',
    showButton && 'actionLabel="확인"',
    showButton && "onAction={(text) => window.alert(text || '값이 비어 있습니다.')}",
  ]
    .filter(Boolean)
    .join('\n');
  const initial = value ? '\ndefaultValue=' + jsxAttribute(value) : '';
  const code = '<TextField\n  ' + (attributes + initial).replace(/\n/g, '\n  ') + '\n/>';
  const page = `import { useState } from 'react';
import TextField from '../components/pc/fields/TextField/TextField.tsx';

export default function ExamplePage() {
  const [value, setValue] = useState(${JSON.stringify(value)});

  return (
    <TextField
      ${attributes.replace(/\n/g, '\n      ')}
      value={value}
      onValueChange={setValue}
    />
  );
}`;

  return (
    <>
      <section className={ui.workbench} aria-label="PC 입력창 실행 예제">
        <div className={ui.liveStage}>
          <span className={ui.stageLabel}>직접 사용해 보기</span>
          <TextField
            {...field}
            className={styles['pc-field']}
            value={value}
            onValueChange={setValue}
          />
        </div>
        <div className={ui.controls}>
          <h2>미리보기 설정</h2>
          <label>
            입력 종류
            <select value={kind} onChange={(event) => onKindChange(event.target.value as Kind)}>
              <option value="basic">기본형</option>
              <option value="unit">단위형</option>
              <option value="select">선택형</option>
            </select>
          </label>
          <label>
            {showLabel ? '레이블' : '화면 읽기용 이름'}
            <input
              value={label}
              placeholder={example.label}
              onChange={(event) => setLabel(event.target.value)}
            />
          </label>
          <label>
            안내 문구
            <input value={placeholder} onChange={(event) => setPlaceholder(event.target.value)} />
          </label>
          {kind === 'unit' && (
            <label>
              단위
              <input value={unit} onChange={(event) => setUnit(event.target.value)} />
            </label>
          )}
          <label className={ui.check}>
            <input
              type="checkbox"
              checked={showLabel}
              onChange={(event) => setShowLabel(event.target.checked)}
            />{' '}
            레이블 표시
          </label>
          <label className={ui.check}>
            <input
              type="checkbox"
              checked={showButton}
              onChange={(event) => setShowButton(event.target.checked)}
            />{' '}
            확인 버튼 표시
          </label>
          <label className={ui.check}>
            <input
              type="checkbox"
              checked={disabled}
              onChange={(event) => setDisabled(event.target.checked)}
            />{' '}
            비활성화
          </label>
        </div>
      </section>
      {kind === 'select' && (
        <p className={ui.muted}>
          첫 번째 안내 항목을 다시 고르면 선택이 해제됩니다. 목록에 없거나 비활성화된 값은 안내
          문구로 표시하고, 폼과 확인 버튼에 빈 문자열을 전달합니다. required를 지정하면 항목을
          선택해야 제출할 수 있습니다.
        </p>
      )}
      <CodeBlock label="PC TextField 사용 코드" code={code} />
      <p className={ui.muted}>
        입력칸 높이는 58px입니다. 미리보기는 최대 580px이며, 실제 화면에서는 부모 너비에 맞춰집니다.
        보조 버튼을 표시하면 입력칸과 버튼 사이에 10px 간격이 자동으로 생깁니다. 두 칸을 같은 너비로
        나란히 놓을 때는 사이를 40px 띄우세요.
      </p>
      <details className={ui.disclosure}>
        <summary>입력값 관리까지 포함한 페이지 전체 예제</summary>
        <p className={ui.muted}>
          src/pages/ExamplePage.tsx 기준입니다. 이 예제처럼 value를 직접 관리하면 폼의 onReset에서
          setValue로 초기화하세요. 입력값이 바뀔 때마다 onValueChange가 새 값을 전달합니다.
        </p>
        <CodeBlock label="PC TextField 전체 예제" code={page} />
      </details>
    </>
  );
}
