import { lazy, useState } from 'react';
import { CodeBlock, PageTitle, PreviewStage, PropTable, SourceFiles } from '../../ui/GuideUi.tsx';
import ChoicePreview from '../../ui/ChoicePreview.tsx';
import ChoiceUsageGuide from './ChoiceUsageGuide.tsx';
import ui from '../../ui/GuideUi.module.scss';
import styles from '../../ui/ControlGuide.module.scss';

const Checkbox = lazy(() => import('../../../components/mobile/selection/Checkbox/Checkbox.tsx'));
const Radio = lazy(() => import('../../../components/mobile/selection/Radio/Radio.tsx'));
const Switch = lazy(() => import('../../../components/mobile/selection/Switch/Switch.tsx'));

type ChoiceKind = 'checkbox' | 'radio' | 'switch';
const definitions = {
  checkbox: { name: 'Checkbox', node: '402:2961', number: '07' },
  radio: { name: 'Radio', node: '402:3762', number: '08' },
  switch: { name: 'Switch', node: '404:1500', number: '09' },
};

export default function ChoiceGuide({ kind }: { kind: ChoiceKind }) {
  const definition = definitions[kind];
  const [size, setSize] = useState<'s' | 'm'>(kind === 'switch' ? 'm' : 's');
  const [variant, setVariant] = useState<'square' | 'line' | 'box'>('square');
  const [disabled, setDisabled] = useState(false);
  const [showLabel, setShowLabel] = useState(true);
  const [checked, setChecked] = useState(false);

  const label = '알림 사용';
  const code = [
    '<Switch',
    '  size="' + size + '"',
    '  ' + (showLabel ? 'label' : 'aria-label') + '="' + label + '"',
    checked && '  defaultChecked',
    disabled && '  disabled',
    '/>',
  ]
    .filter(Boolean)
    .join('\n');
  const sizeControl = (
    <label>
      크기
      <select
        aria-label="크기"
        value={size}
        onChange={(event) => setSize(event.target.value as 's' | 'm')}
      >
        <option value="s">S</option>
        <option value="m">M</option>
      </select>
    </label>
  );
  const variants = kind === 'checkbox' ? (['square', 'line', 'box'] as const) : [undefined];
  return (
    <>
      <PageTitle
        number={definition.number}
        title={`<${definition.name}>`}
        description="기본 input의 선택·키보드·disabled 동작을 유지하는 퍼블리싱 컴포넌트입니다."
        node={definition.node}
      />

      {kind === 'checkbox' && (
        <ChoicePreview platform="mobile" kind="checkbox" size={size} variant={variant}>
          {sizeControl}
          <label>
            종류
            <select
              aria-label="종류"
              value={variant}
              onChange={(event) => setVariant(event.target.value as typeof variant)}
            >
              <option value="square">사각형</option>
              <option value="line">체크 표시</option>
              <option value="box">박스형</option>
            </select>
          </label>
        </ChoicePreview>
      )}
      {kind === 'radio' && (
        <ChoicePreview platform="mobile" kind="radio" size={size}>
          {sizeControl}
        </ChoicePreview>
      )}
      {kind === 'switch' && (
        <>
          <section className={ui.workbench} aria-label="Switch 실행 예제">
            <div className={ui.liveStage}>
              <span className={ui.stageLabel}>직접 눌러보기</span>
              <div className={styles.choices}>
                <Switch
                  size={size}
                  disabled={disabled}
                  label={showLabel ? label : undefined}
                  aria-label={label}
                  checked={checked}
                  onChange={(event) => setChecked(event.target.checked)}
                />
              </div>
              <p className={styles.status} role="status">
                선택: {checked ? '켜짐' : '꺼짐'}
              </p>
            </div>
            <form className={ui.controls} onSubmit={(event) => event.preventDefault()}>
              <h2>미리보기 설정</h2>
              {sizeControl}
              <label className={ui.check}>
                <input
                  type="checkbox"
                  checked={showLabel}
                  onChange={(event) => setShowLabel(event.target.checked)}
                />
                레이블 표시
              </label>
              <label className={ui.check}>
                <input
                  type="checkbox"
                  checked={disabled}
                  onChange={(event) => setDisabled(event.target.checked)}
                />
                비활성화
              </label>
            </form>
          </section>
          <CodeBlock label="<Switch> 사용 코드" code={code} />
        </>
      )}
      <ChoiceUsageGuide kind={kind} />
      <details className={ui.disclosure}>
        <summary>전체 상태 비교</summary>
        <div className={styles.choiceGallery}>
          {variants.flatMap((shape) =>
            (['s', 'm'] as const).flatMap((itemSize) =>
              [false, true].flatMap((isDisabled) =>
                [false, true].map((isChecked) => {
                  const name = `${shape ?? definition.name} · ${itemSize.toUpperCase()} · ${isChecked ? '선택' : '해제'} · ${isDisabled ? 'disabled' : 'default'}`;
                  const props = {
                    size: itemSize,
                    disabled: isDisabled,
                    defaultChecked: isChecked,
                    'aria-label': name,
                  };
                  return (
                    <figure key={name}>
                      <figcaption>{name}</figcaption>
                      <PreviewStage label={name}>
                        {kind === 'checkbox' ? (
                          <Checkbox
                            {...props}
                            variant={shape}
                            label={shape === 'box' ? '체크' : undefined}
                          />
                        ) : kind === 'radio' ? (
                          <Radio {...props} />
                        ) : (
                          <Switch {...props} />
                        )}
                      </PreviewStage>
                    </figure>
                  );
                }),
              ),
            ),
          )}
        </div>
      </details>
      <details className={ui.disclosure}>
        <summary>사용 옵션과 적용 기준</summary>
        <PropTable
          rows={[
            {
              name: 'size',
              type: 's | m',
              defaultValue: kind === 'switch' ? 'm' : 's',
              description:
                kind === 'checkbox'
                  ? '아이콘 20·24px. Box 높이 42·48px'
                  : kind === 'radio'
                    ? '아이콘 24·28px'
                    : 'S 42×28px / M 52×30px',
            },
            ...(kind === 'checkbox'
              ? [
                  {
                    name: 'variant',
                    type: 'square | line | box',
                    defaultValue: 'square',
                    description: 'Figma의 3종 표현',
                  },
                ]
              : []),
            {
              name: 'label / aria-label',
              type: 'ReactNode / string',
              defaultValue: '생략',
              description:
                '보이는 문구를 생략하면 aria-label 등 화면 읽기 프로그램이 읽을 이름을 전달',
            },
            {
              name: 'checked / defaultChecked',
              type: 'boolean',
              defaultValue: '기본 input과 동일',
              description:
                'checked와 onChange는 페이지에서 선택 여부를 관리할 때, defaultChecked는 처음 선택 여부만 정할 때 사용',
            },
            {
              name: 'name / value / onChange / disabled / ref',
              type: '기본 input 속성',
              defaultValue: '기본 input과 동일',
              description: 'Radio는 같은 name으로 묶어 단일 선택. 기본 폼 동작 유지',
            },
          ]}
        />
        <p className={ui.muted}>
          {kind === 'checkbox'
            ? '문구는 선택 요소이며 최대 2줄을 권장합니다. Square와 Line을 함께 사용하면 Square를 상위에 둡니다. 비활성 Box의 문구는 미선택이면 기본 글자색, 선택되어 있으면 비활성 글자색입니다.'
            : kind === 'radio'
              ? '같은 선택 그룹 안에서는 S·M 크기를 섞지 않습니다. SelectionGroup의 legend로 묶음 제목을 지정하세요.'
              : '실제 설정 저장은 onChange에서 연결합니다. 켜짐/꺼짐에 따라 별도 업무 동작을 자동으로 추가하지 않습니다.'}
        </p>
        <SourceFiles
          files={[
            `src/components/mobile/selection/${definition.name}/${definition.name}.tsx`,
            `src/components/mobile/selection/${definition.name}/${definition.name}.module.scss`,

            ...(kind === 'switch' ? [] : ['src/components/common/SelectionGroup/']),
            'src/assets/styles/mixins/_selection.scss',
            ...(kind === 'checkbox'
              ? ['src/components/common/Icon/', 'src/assets/icons/ico_*.svg']
              : []),
            'src/utils/cx.ts',
          ]}
        />
      </details>
    </>
  );
}
