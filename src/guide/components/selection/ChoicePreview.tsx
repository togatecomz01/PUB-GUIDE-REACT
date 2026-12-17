import { lazy, useState, type ChangeEvent, type ReactNode } from 'react';
import { CodeBlock } from '../../ui/GuideUi.tsx';
import { selectionCode, type ChoiceLayout } from './selectionCode.ts';
import type { CheckboxVariant } from '../../../components/pc/selection/Checkbox/Checkbox.tsx';
import type { RadioVariant } from '../../../components/pc/selection/Radio/Radio.tsx';
import ui from '../../ui/GuideUi.module.scss';
import styles from '../../ui/ControlGuide.module.scss';

const MobileCheckbox = lazy(
  () => import('../../../components/mobile/selection/Checkbox/Checkbox.tsx'),
);
const MobileRadio = lazy(() => import('../../../components/mobile/selection/Radio/Radio.tsx'));
const SelectionGroup = lazy(
  () => import('../../../components/common/SelectionGroup/SelectionGroup.tsx'),
);
const PcCheckbox = lazy(() => import('../../../components/pc/selection/Checkbox/Checkbox.tsx'));
const PcRadio = lazy(() => import('../../../components/pc/selection/Radio/Radio.tsx'));

type PreviewProps = { children: ReactNode } & (
  | { platform: 'mobile'; kind: 'checkbox'; size: 's' | 'm'; variant: 'square' | 'line' | 'box' }
  | { platform: 'mobile'; kind: 'radio'; size: 's' | 'm'; variant?: never }
  | { platform: 'pc'; kind: 'checkbox'; variant: CheckboxVariant }
  | { platform: 'pc'; kind: 'radio'; variant: RadioVariant }
);

/* 모바일·PC에서 한 항목 또는 실제 SelectionGroup 묶음을 미리보기 */
export default function ChoicePreview(props: PreviewProps) {
  const { platform, kind, variant } = props;
  const pc = platform === 'pc';
  const radio = kind === 'radio';
  const [layout, setLayout] = useState<ChoiceLayout>('single');
  const [options, setOptions] = useState([
    { value: 'email', text: '이메일', checked: pc || radio },
    { value: radio ? 'other' : 'sms', text: radio ? '기타' : '문자', checked: false },
  ]);
  const [showLabel, setShowLabel] = useState(true);
  const [showInput, setShowInput] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const grouped = layout !== 'single';
  const legend = radio ? '연락 방법' : '알림 수신 방법';
  const component = radio ? 'Radio' : 'Checkbox';
  const title = pc ? 'PC ' + (radio ? '라디오' : '체크박스') : component;
  const allowInput = pc && radio && variant === 'default';
  const withInput = allowInput && showInput;
  const visible = variant === 'box' || withInput || showLabel;
  const items = (grouped ? options : options.slice(0, 1)).map((item, index) => ({
    ...item,
    text: item.text.trim() || '항목 ' + (index + 1),
    withInput: withInput && index === (grouped ? 1 : 0),
  }));
  const selected = items.filter((item) => item.checked).map((item) => item.text);
  const { snippet, fullCode } = selectionCode({
    platform,
    kind,
    layout,
    legend,
    visible,
    disabled,
    items,
    variant,
    size: props.platform === 'mobile' ? props.size : undefined,
  });

  /* 라디오는 하나만 선택하고 체크박스는 누른 항목만 변경 */
  function select(index: number, checked: boolean) {
    setOptions(
      options.map((item, i) => {
        if (index === i) return { ...item, checked };
        if (radio) return { ...item, checked: false };
        return item;
      }),
    );
  }

  function rename(index: number, text: string) {
    setOptions(options.map((item, i) => (index === i ? { ...item, text } : item)));
  }

  function addOption() {
    const number = options.length + 1;
    setOptions([...options, { value: 'option' + number, text: '항목 ' + number, checked: false }]);
  }

  const preview = items.map((item, index) => {
    const input = {
      name: radio ? 'contact' : grouped ? 'notifications' : undefined,
      value: radio || grouped ? item.value : undefined,
      label: visible ? item.text : undefined,
      'aria-label': visible ? undefined : item.text,
      checked: item.checked,
      onChange: (event: ChangeEvent<HTMLInputElement>) => select(index, event.target.checked),
      disabled,
    };
    if (props.platform === 'mobile') {
      return props.kind === 'radio' ? (
        <MobileRadio key={item.value} {...input} size={props.size} />
      ) : (
        <MobileCheckbox key={item.value} {...input} size={props.size} variant={props.variant} />
      );
    }
    if (props.kind === 'checkbox')
      return <PcCheckbox key={item.value} {...input} variant={props.variant} />;
    if (item.withInput) {
      return (
        <PcRadio
          key={item.value}
          {...input}
          label={item.text}
          variant="default"
          inputProps={{ name: 'contactDetail' }}
        />
      );
    }
    return <PcRadio key={item.value} {...input} variant={props.variant} />;
  });

  return (
    <>
      <section className={ui.workbench} aria-label={title + ' 실행 예제'}>
        <div className={ui.liveStage}>
          <span className={ui.stageLabel}>직접 눌러보기</span>
          {layout === 'single' ? (
            preview
          ) : (
            <SelectionGroup legend={legend} layout={layout}>
              {preview}
            </SelectionGroup>
          )}
          <p className={ui.liveMessage} role="status">
            {selected.length ? selected.join(' · ') + ' 선택됨' : '선택 안 됨'}
            {disabled && ' · 비활성화'}
          </p>
        </div>
        <form className={ui.controls} onSubmit={(event) => event.preventDefault()}>
          <h2>미리보기 설정</h2>
          <label>
            배치
            <select
              aria-label="배치"
              value={layout}
              onChange={(event) => setLayout(event.target.value as ChoiceLayout)}
            >
              <option value="single">단일</option>
              <option value="horizontal">가로 묶음</option>
              <option value="vertical">세로 묶음</option>
            </select>
          </label>
          {grouped && (
            <div className={styles.choiceCount}>
              <span>항목 {options.length}개</span>
              <button
                type="button"
                className={ui.action}
                aria-label="마지막 항목 삭제"
                disabled={options.length <= 2}
                onClick={() => setOptions(options.slice(0, -1))}
              >
                −
              </button>
              <button
                type="button"
                className={ui.action}
                aria-label="항목 추가"
                onClick={addOption}
              >
                +
              </button>
            </div>
          )}
          {props.children}
          {items.map((item, index) => (
            <label key={item.value}>
              {grouped && index + 1 + '번 '}
              {visible ? '레이블' : '화면 읽기용 이름'}
              <input
                value={options[index].text}
                placeholder={'항목 ' + (index + 1)}
                onChange={(event) => rename(index, event.target.value)}
              />
            </label>
          ))}
          {variant !== 'box' && !withInput && (
            <label className={ui.check}>
              <input
                type="checkbox"
                checked={showLabel}
                onChange={(event) => setShowLabel(event.target.checked)}
              />{' '}
              레이블 표시
            </label>
          )}
          {allowInput && (
            <label className={ui.check}>
              <input
                type="checkbox"
                checked={showInput}
                onChange={(event) => setShowInput(event.target.checked)}
              />{' '}
              {grouped && '두 번째 항목에 '}입력칸 표시
            </label>
          )}
          {(!radio || !grouped) &&
            items.map((item, index) => (
              <label key={item.value} className={ui.check}>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(event) => select(index, event.target.checked)}
                />{' '}
                {grouped ? index + 1 + '번 선택' : '선택'}
              </label>
            ))}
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
      <CodeBlock
        label={
          (pc ? 'PC ' : '') + component + (withInput ? ' 직접 입력 · 전체 예제' : ' 사용 코드')
        }
        code={snippet}
      />
      <p className={ui.muted}>
        가로·세로 묶음을 고르면 SelectionGroup 안에 항목이 두 개 생깁니다. +와 −로 개수를
        조절하세요. 모바일과 PC 모두 가로 간격은 16px, 세로 간격은 8px입니다.{' '}
        {radio
          ? '같은 묶음은 name을 같게, 각 항목은 value를 다르게 지정하세요. 다른 묶음은 name도 바꿔 주세요.'
          : '체크박스는 여러 항목을 함께 선택할 수 있습니다.'}
      </p>
      {!withInput && (
        <details className={ui.disclosure}>
          <summary>선택값 관리까지 포함한 페이지 전체 예제</summary>
          <p className={ui.muted}>
            src/pages/ExamplePage.tsx 기준입니다. 처음 선택만 지정할 때는 defaultChecked를, 선택값을
            관리할 때는 checked와 onChange를 사용하세요.
          </p>
          <CodeBlock label={(pc ? 'PC ' : '') + component + ' 전체 예제'} code={fullCode} />
        </details>
      )}
    </>
  );
}
