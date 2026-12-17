import { useState } from 'react';
import Switch from '../../../components/pc/selection/Switch/Switch.tsx';
import switchSource from '../../../components/pc/selection/Switch/Switch.tsx?raw';
import { pcSwitch } from '../../catalog/catalogData.ts';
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

const states = [
  { checked: true, disabled: false, title: '켜짐' },
  { checked: false, disabled: false, title: '꺼짐' },
  { checked: true, disabled: true, title: '켜짐 · 비활성' },
  { checked: false, disabled: true, title: '꺼짐 · 비활성' },
];

/* 스위치의 현재 상태를 미리보기와 복사 코드에 함께 반영 */
export default function PcSwitchGuide() {
  const [checked, setChecked] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [name, setName] = useState('알림 수신');
  const label = name.trim() || '알림 수신';
  const labelProp = 'aria-label=' + jsxAttribute(label);
  const code = `<Switch ${labelProp}${checked ? ' defaultChecked' : ''}${disabled ? ' disabled' : ''} />`;
  const page = `import { useState } from 'react';
import Switch from '../components/pc/selection/Switch/Switch.tsx';

export default function ExamplePage() {
  const [enabled, setEnabled] = useState(${checked});

  return (
    <Switch
      ${labelProp}
      checked={enabled}
      onChange={(event) => setEnabled(event.target.checked)}${disabled ? '\n      disabled' : ''}
    />
  );
}`;

  return (
    <>
      <PageTitle
        title="PC 스위치"
        description="설정을 켜거나 끌 때 사용합니다. 스위치를 클릭하거나 Tab으로 이동해 Space 키를 눌러 보세요."
        sourceUrl={pcFigmaLink(pcSwitch.node)}
      />
      <section className={ui.workbench} aria-label="PC 스위치 실행 예제">
        <div className={ui.liveStage}>
          <span className={ui.stageLabel}>직접 눌러보기</span>
          <Switch
            aria-label={label}
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
            disabled={disabled}
          />
          <p className={ui.liveMessage} role="status">
            {checked ? '켜짐' : '꺼짐'}
            {disabled && ' · 비활성화'}
          </p>
        </div>
        <form className={ui.controls} onSubmit={(event) => event.preventDefault()}>
          <h2>미리보기 설정</h2>
          <label>
            화면 읽기용 이름
            <input
              value={name}
              placeholder="알림 수신"
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className={ui.check}>
            <input
              type="checkbox"
              checked={checked}
              onChange={(event) => setChecked(event.target.checked)}
            />{' '}
            켜짐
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
      <CodeBlock label="PC Switch 사용 코드" code={code} />
      <p className={ui.muted}>
        PC 스위치는 40×24px 한 크기입니다. 화면 읽기용 이름에는 ‘알림 수신’처럼 설정의 목적을 적어
        주세요.
      </p>
      <details className={ui.disclosure}>
        <summary>선택값 관리까지 포함한 페이지 전체 예제</summary>
        <p className={ui.muted}>
          src/pages/ExamplePage.tsx 기준입니다. 설정값을 저장하려면 onChange에 저장 동작을
          연결하세요.
        </p>
        <CodeBlock label="PC Switch 전체 예제" code={page} />
      </details>
      <CodeReadingGuide
        note="스위치의 배경색과 손잡이 위치는 SCSS에서 checked와 disabled 상태에 따라 달라집니다."
        sources={[{ name: 'Switch.tsx', code: switchSource }]}
      />
      <details className={ui.disclosure}>
        <summary>전체 상태 4개 보기</summary>
        <div className={styles.choiceGallery}>
          {states.map((state) => (
            <figure key={state.title}>
              <figcaption>{state.title}</figcaption>
              <PreviewStage label={state.title}>
                <Switch
                  aria-label={state.title}
                  defaultChecked={state.checked}
                  disabled={state.disabled}
                />
              </PreviewStage>
            </figure>
          ))}
        </div>
      </details>
      <details className={ui.disclosure}>
        <summary>사용 옵션과 가져올 파일</summary>
        <PropTable
          rows={[
            {
              name: 'aria-label / aria-labelledby',
              type: 'string',
              defaultValue: '하나 필수',
              description: '설정 이름 또는 화면에 있는 이름 요소의 id',
            },
            {
              name: 'defaultChecked',
              type: 'boolean',
              defaultValue: 'false',
              description: '처음부터 켜 둘 때 지정',
            },
            {
              name: 'checked / onChange',
              type: 'boolean / 함수',
              defaultValue: '생략',
              description: '화면에서 켜짐 여부를 관리할 때 함께 사용',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: '현재 상태를 유지하고 조작 차단',
            },
            {
              name: 'name / value',
              type: 'string',
              defaultValue: '기본 input과 동일',
              description: '켜진 상태에서 폼으로 보낼 이름과 값',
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
            'src/components/pc/selection/Switch/Switch.tsx',
            'src/components/pc/selection/Switch/PcSwitch.module.scss',
            'src/utils/cx.ts',
            'src/assets/styles/',
            'src/assets/fonts/',
          ]}
        />
      </details>
    </>
  );
}
