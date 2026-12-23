import { useState } from 'react';
import PhoneTextField from '../../../components/pc/fields/PhoneTextField/PhoneTextField.tsx';
import fieldSource from '../../../components/pc/fields/PhoneTextField/PhoneTextField.tsx?raw';
import { pcPhoneTextField } from '../../catalog/catalogData.ts';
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
export default function PcPhoneTextFieldGuide() {
  const [label, setLabel] = useState('휴대폰 번호');
  const [showLabel, setShowLabel] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [only010, setOnly010] = useState(false);
  const title = label.trim() || '휴대폰 번호';
  const attributes = [
    (showLabel ? 'label=' : 'aria-label=') + jsxAttribute(title),
    only010 && "phonePrefixes={['010']}",
    readOnly && 'readOnly',
    disabled && 'disabled',
  ]
    .filter(Boolean)
    .join(' ');
  const code = '<PhoneTextField ' + attributes + ' />';
  const page = `import { useState } from 'react';
import PhoneTextField from '../components/pc/fields/PhoneTextField/PhoneTextField.tsx';

export default function ExamplePage() {
  const [carrier, setCarrier] = useState('');
  const [value, setValue] = useState('');

  return (
    <PhoneTextField
      ${attributes}
      carrier={carrier}
      onCarrierChange={setCarrier}
      value={value}
      onValueChange={setValue}
    />
  );
}`;

  return (
    <>
      <PageTitle
        title="PC 휴대폰 번호 입력창"
        description="통신사와 국번을 고르고 임의의 숫자를 입력해 보세요. 목록 맨 위의 ‘통신사’나 ‘국번’을 고르면 입력한 숫자는 그대로 두고 해당 선택만 취소합니다."
        sourceUrl={pcFigmaLink(pcPhoneTextField.node)}
      />
      <section className={ui.workbench} aria-label="PC 휴대폰 번호 입력 예제">
        <div className={ui.liveStage}>
          <span className={ui.stageLabel}>직접 입력해 보기</span>
          <PhoneTextField
            className={styles['pc-field']}
            label={showLabel ? title : undefined}
            aria-label={showLabel ? undefined : title}
            phonePrefixes={only010 ? ['010'] : undefined}
            disabled={disabled}
            readOnly={readOnly}
          />
        </div>
        <div className={ui.controls}>
          <h2>미리보기 설정</h2>
          <label className={ui.check}>
            <input
              type="checkbox"
              checked={only010}
              onChange={(event) => setOnly010(event.target.checked)}
            />{' '}
            010만 허용
          </label>
          <label>
            {showLabel ? '레이블' : '화면 읽기용 이름'}
            <input
              value={label}
              placeholder="휴대폰 번호"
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
      <CodeBlock label="PC PhoneTextField 사용 코드" code={code} />
      <p className={ui.muted}>
        가운데 네 자리를 채우면 끝자리로 이동합니다. 전체 번호는 허용된 국번일 때만 세 칸에 나눠
        붙여넣습니다. 국번을 비우거나 허용 목록에서 빠지면 다시 선택해야 번호를 제출할 수 있습니다.
        미리보기에 입력한 번호는 복사 코드에 포함되지 않습니다.
      </p>
      <details className={ui.disclosure}>
        <summary>입력값 관리까지 포함한 페이지 전체 예제</summary>
        <p className={ui.muted}>
          src/pages/ExamplePage.tsx 기준입니다. 이 예제처럼 carrier와 value를 직접 관리하면 폼의
          onReset에서 setCarrier와 setValue로 두 값을 초기화하세요. 통신사는 onCarrierChange로,
          하이픈을 포함한 번호는 onValueChange로 전달합니다.
        </p>
        <CodeBlock label="PC PhoneTextField 전체 예제" code={page} />
      </details>
      <CodeReadingGuide
        note="PC TextField의 선택형 두 개와 기본형 두 개를 함께 씁니다. 통신사와 국번 목록은 화면에 맞게 바꿀 수 있습니다."
        sources={[{ name: 'PhoneTextField.tsx', code: fieldSource }]}
      />
      <details className={ui.disclosure}>
        <summary>사용 옵션과 가져올 파일</summary>
        <PropTable
          rows={[
            {
              name: 'label / aria-label',
              type: 'string',
              defaultValue: '휴대폰 번호',
              description:
                'label은 화면에 표시할 이름입니다. 생략할 때는 aria-label로 화면 읽기용 이름을 지정할 수 있습니다.',
            },
            {
              name: 'value / onValueChange',
              type: 'string / 함수',
              defaultValue: '생략',
              description:
                '입력 중인 값도 하이픈으로 구분합니다. 국번을 비우면 첫 칸은 빈 값으로 두고 나머지 숫자를 유지합니다.',
            },
            {
              name: 'carrier / onCarrierChange',
              type: 'string / 함수',
              defaultValue: '생략',
              description:
                '통신사 선택값을 화면에서 관리할 때 함께 씁니다. 선택을 취소하면 onCarrierChange에 빈 문자열을 전달합니다.',
            },
            {
              name: 'defaultCarrier / defaultValue',
              type: 'string',
              defaultValue: '빈 값',
              description:
                '처음 표시할 통신사와 번호입니다. 폼을 초기화하면 페이지에서 직접 관리하지 않는 값만 각 기본값으로 돌아갑니다.',
            },
            {
              name: 'carrierOptions',
              type: 'SelectOption[]',
              defaultValue: '예시 6개',
              description:
                '항목마다 value와 label을 지정합니다. 목록에 없거나 비활성화된 통신사는 선택 전 상태로 표시하고 제출값도 빈 문자열로 처리합니다.',
            },
            {
              name: 'phonePrefixes',
              type: 'string[]',
              defaultValue: '010 등 6개',
              description:
                "처음에는 목록의 첫 국번이 선택됩니다. ['010']은 010만 허용하고, 빈 배열은 모든 국번을 제외합니다. 목록에 없는 국번은 자동으로 추가하지 않습니다.",
            },
            {
              name: 'id / name / carrierName',
              type: 'string',
              defaultValue: '생략',
              description:
                'id는 통신사 선택칸에 연결합니다. name은 번호, carrierName은 통신사를 제출할 때 사용합니다.',
            },
            {
              name: 'required',
              type: 'boolean',
              defaultValue: 'false',
              description:
                '통신사와 번호를 모두 필수로 지정합니다. 선택 사항이어도 번호를 입력했다면 통신사를 골라야 하고, 통신사를 골랐다면 번호를 완성해야 합니다.',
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
              description: '네 칸을 감싼 영역에 추가할 클래스',
            },
          ]}
        />
        <SourceFiles
          files={[
            'src/components/pc/fields/PhoneTextField/PhoneTextField.tsx',
            'src/components/pc/fields/PhoneTextField/PcPhoneTextField.module.scss',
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
