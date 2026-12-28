import { useState } from 'react';
import Radio, { type RadioVariant } from '../../../components/pc/selection/Radio/Radio.tsx';
import ChoicePreview from '../../ui/ChoicePreview.tsx';
import radioSource from '../../../components/pc/selection/Radio/Radio.tsx?raw';
import { pcRadio } from '../../catalog/catalogData.ts';
import { pcFigmaLink } from '../../colors/foundations.ts';
import {
  CodeReadingGuide,
  PageTitle,
  PreviewStage,
  PropTable,
  SourceFiles,
} from '../../ui/GuideUi.tsx';
import ui from '../../ui/GuideUi.module.scss';
import styles from '../../ui/ControlGuide.module.scss';

const states = [
  { checked: true, disabled: false, title: '선택' },
  { checked: false, disabled: false, title: '미선택' },
  { checked: true, disabled: true, title: '선택 · 비활성' },
  { checked: false, disabled: true, title: '미선택 · 비활성' },
];

export default function PcRadioGuide() {
  const [variant, setVariant] = useState<RadioVariant>('default');
  return (
    <>
      {' '}
      <PageTitle
        title="PC 라디오"
        description="같은 이름으로 묶은 항목 중 하나를 선택합니다. 문구나 모양을 바꾼 뒤 코드를 복사하세요."
        sourceUrl={pcFigmaLink(pcRadio.node)}
      />
      <ChoicePreview platform="pc" kind="radio" variant={variant}>
        <label>
          종류
          <select
            value={variant}
            onChange={(event) => setVariant(event.target.value as RadioVariant)}
          >
            <option value="default">Default · 기본</option>
            <option value="box">Box · 박스</option>
          </select>
        </label>
      </ChoicePreview>
      <p className={ui.muted}>
        박스형과 직접 입력은 문구가 항상 보입니다. 묶음에서 직접 입력칸은 두 번째 항목을 선택하면
        활성화됩니다.
      </p>
      <CodeReadingGuide
        note="라디오를 클릭하거나 방향키로 이동하면 같은 name에서 하나만 선택됩니다. inputProps가 있으면 해당 항목을 선택한 동안만 옆의 입력칸을 사용할 수 있습니다."
        sources={[{ name: 'Radio.tsx', code: radioSource }]}
      />
      <details className={ui.disclosure}>
        <summary>전체 상태 8개 보기</summary>
        {(['default', 'box'] as const).map((shape) => (
          <div key={shape}>
            <h3>{shape}</h3>
            <div className={styles.choiceGallery}>
              {states.map((state) => (
                <figure key={state.title}>
                  <figcaption>{state.title}</figcaption>
                  <PreviewStage label={shape + ' · ' + state.title}>
                    <Radio
                      variant={shape}
                      label={shape === 'box' ? 'Radio Button' : undefined}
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
              type: 'default | box',
              defaultValue: 'default',
              description: '원형 표시 24px. 박스는 높이 48px, 최소 너비 159px',
            },
            {
              name: 'label',
              type: 'ReactNode',
              defaultValue: 'Box만 Radio Button',
              description: '기본형에서 문구를 생략할 때는 aria-label로 이름을 전달합니다.',
            },
            {
              name: 'name / value',
              type: 'string',
              defaultValue: '생략',
              description: '묶음 이름과 선택 시 폼에 전달할 값',
            },
            {
              name: 'defaultChecked',
              type: 'boolean',
              defaultValue: 'false',
              description: '묶음에서 처음 선택할 항목 하나에만 지정',
            },
            {
              name: 'checked / onChange',
              type: 'boolean / 함수',
              defaultValue: '생략',
              description: '선택값을 페이지에서 관리할 때 함께 사용',
            },
            {
              name: 'inputProps',
              type: '입력칸 속성',
              defaultValue: '생략',
              description:
                '기본형에서 문자열 label과 checked를 함께 지정합니다. 입력칸의 name, placeholder, onChange 등을 전달할 수 있습니다.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: '해당 라디오와 연결된 입력칸을 비활성화',
            },
            {
              name: 'className',
              type: 'string',
              defaultValue: '생략',
              description: '바깥 span에 추가할 클래스',
            },
          ]}
        />
        <SourceFiles
          files={[
            'src/components/pc/selection/Radio/Radio.tsx',
            'src/components/pc/selection/Radio/PcRadio.module.scss',
            'src/components/common/SelectionGroup/SelectionGroup.tsx',
            'src/components/common/SelectionGroup/SelectionGroup.module.scss',
            'src/utils/cx.ts',
            'src/assets/styles/',
            'src/assets/fonts/',
          ]}
        />
      </details>
    </>
  );
}
