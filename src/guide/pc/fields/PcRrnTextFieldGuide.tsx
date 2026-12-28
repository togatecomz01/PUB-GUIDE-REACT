import { useState } from 'react';
import RrnTextField from '../../../components/pc/fields/RrnTextField/RrnTextField.tsx';
import fieldSource from '../../../components/pc/fields/RrnTextField/RrnTextField.tsx?raw';
import { pcRrnTextField } from '../../catalog/catalogData.ts';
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

/* 설정만 복사 코드에 반영하고 미리보기에 입력한 번호는 제외 */
export default function PcRrnTextFieldGuide() {
  const [label, setLabel] = useState('주민등록번호');
  const [showLabel, setShowLabel] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const title = label.trim() || '주민등록번호';
  const attributes = [
    (showLabel ? 'label=' : 'aria-label=') + jsxAttribute(title),
    readOnly && 'readOnly',
    disabled && 'disabled',
  ]
    .filter(Boolean)
    .join(' ');
  const code = '<RrnTextField ' + attributes + ' />';
  const page = `import { useState } from 'react';
import RrnTextField from '../components/pc/fields/RrnTextField/RrnTextField.tsx';

export default function ExamplePage() {
  const [value, setValue] = useState('');

  return (
    <RrnTextField
      ${attributes}
      value={value}
      onValueChange={setValue}
    />
  );
}`;

  return (
    <>
      <PageTitle
        title="PC 주민등록번호 입력창"
        description="임의의 숫자로 테스트하세요. 앞 6자리를 채우면 다음 칸으로 이동하고 뒤 7자리는 모두 가려집니다."
        sourceUrl={pcFigmaLink(pcRrnTextField.node)}
      />
      <section className={ui.workbench} aria-label="PC 주민등록번호 입력 예제">
        <div className={ui.liveStage}>
          <span className={ui.stageLabel}>직접 입력해 보기</span>
          <RrnTextField
            className={styles['pc-field']}
            label={showLabel ? title : undefined}
            aria-label={showLabel ? undefined : title}
            disabled={disabled}
            readOnly={readOnly}
          />
        </div>
        <div className={ui.controls}>
          <h2>미리보기 설정</h2>
          <label>
            {showLabel ? '레이블' : '화면 읽기용 이름'}
            <input
              value={label}
              placeholder="주민등록번호"
              onChange={(event) => setLabel(event.target.value)}
            />
          </label>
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
              checked={readOnly}
              onChange={(event) => setReadOnly(event.target.checked)}
            />{' '}
            읽기 전용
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
      <CodeBlock label="PC RrnTextField 사용 코드" code={code} />
      <p className={ui.muted}>
        빈 뒷자리에서 Backspace를 누르면 앞자리로 돌아갑니다. 미리보기에 입력한 번호는 복사 코드에
        포함되지 않습니다.
      </p>
      <details className={ui.disclosure}>
        <summary>입력값 관리까지 포함한 페이지 전체 예제</summary>
        <p className={ui.muted}>
          src/pages/ExamplePage.tsx 기준입니다. 이 예제처럼 value를 직접 관리하면 폼의 onReset에서
          setValue로 초기화하세요. 뒷자리는 화면에서만 가려지며, onValueChange는 앞뒤 숫자를
          하이픈으로 연결한 실제 값을 전달합니다.
        </p>
        <CodeBlock label="PC RrnTextField 전체 예제" code={page} />
      </details>
      <CodeReadingGuide
        note="PC TextField 두 개를 나란히 놓고 뒷자리만 password로 표시합니다. 입력 길이와 이동은 RrnTextField에서 처리합니다."
        sources={[{ name: 'RrnTextField.tsx', code: fieldSource }]}
      />
      <details className={ui.disclosure}>
        <summary>사용 옵션과 가져올 파일</summary>
        <PropTable
          rows={[
            {
              name: 'label / aria-label',
              type: 'string',
              defaultValue: '주민등록번호',
              description:
                'label은 화면에 표시할 이름입니다. 생략할 때는 aria-label로 화면 읽기용 이름을 지정할 수 있습니다.',
            },
            {
              name: 'value / onValueChange',
              type: 'string / 함수',
              defaultValue: '생략',
              description: '입력값을 화면에서 관리할 때 함께 사용',
            },
            {
              name: 'defaultValue',
              type: 'string',
              defaultValue: '빈 값',
              description:
                '처음 표시할 번호입니다. value를 생략하면 폼을 초기화할 때 두 칸 모두 이 번호로 돌아갑니다.',
            },
            {
              name: 'id / name',
              type: 'string',
              defaultValue: '생략',
              description:
                'id는 앞자리 입력칸에 연결합니다. name을 지정하면 두 칸을 하나의 값으로 제출합니다.',
            },
            {
              name: 'required',
              type: 'boolean',
              defaultValue: 'false',
              description:
                '두 칸 모두 필수로 지정합니다. 선택 입력도 한쪽을 채우면 두 칸을 모두 완성해야 합니다.',
            },
            {
              name: 'readOnly / disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: '읽기 전용은 값을 제출하고, 비활성화는 제출에서 제외합니다.',
            },
            {
              name: 'className',
              type: 'string',
              defaultValue: '생략',
              description: '두 칸을 감싼 영역에 추가할 클래스',
            },
          ]}
        />
        <SourceFiles
          files={[
            'src/components/pc/fields/RrnTextField/RrnTextField.tsx',
            'src/components/pc/fields/RrnTextField/PcRrnTextField.module.scss',
            'src/components/pc/fields/TextField/',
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
