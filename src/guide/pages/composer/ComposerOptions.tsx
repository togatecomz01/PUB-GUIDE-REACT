import { componentLabels, nameExample, normalizeOptions, popupTypes } from './componentOptions.ts';
import type { Block, Item, Option, Setting } from './componentOptions.ts';
import styles from './Composer.module.scss';

const optionLabels: Record<string, string> = {
  basic: '기본',
  price: '금액',
  email: '이메일',
  rrn: '주민등록번호',
  phone: '휴대폰',
  code: '인증 코드',
  box: '박스',
  line: '라인',
  default: '기본',
  error: '오류',
  success: '성공',
  primary: '주요',
  secondary: '보조',
  tertiary: '테두리',
  horizontal: '가로',
  vertical: '세로',
  alert: '안내',
  confirm: '확인·취소',
  fixed: '고정',
  static: '일반',
  sticky: '스크롤 고정',
  inline: '현재 위치',
  full: '전체 너비',
  fluid: '문구에 맞춤',
  fill: '채움',
  square: '사각형',
  arrow: '화살표',
  clear: '기본',
  underline: '밑줄',
  brand: '브랜드',
  neutral: '중립',
  start: '앞',
  end: '뒤',
};

function ItemOptions({
  items,
  name,
  minItems = 0,
  allowInitialCheck,
  onChange,
}: {
  items: Item[];
  name: string;
  minItems?: number;
  allowInitialCheck: boolean;
  onChange: (items: Item[]) => void;
}) {
  function update(index: number, changes: Partial<Item>) {
    onChange(items.map((item, position) => (position === index ? { ...item, ...changes } : item)));
  }

  return (
    <div className={styles['item-options']}>
      {items.map((item, index) => (
        <fieldset key={index} className={styles['item-option']}>
          <legend>{index + 1}번 항목</legend>
          <label>
            <span>문구</span>
            <input
              value={item.label}
              onChange={(event) => update(index, { label: event.target.value })}
            />
          </label>
          <label>
            <span>{name === 'amountButtons' ? '금액' : '값'}</span>
            <input
              type={name === 'amountButtons' ? 'number' : 'text'}
              value={item.value}
              onChange={(event) => update(index, { value: event.target.value })}
            />
          </label>
          {name === 'items' && (
            <label>
              <span>선택했을 때 보일 내용</span>
              <input
                value={item.content ?? ''}
                onChange={(event) => update(index, { content: event.target.value })}
              />
            </label>
          )}
          {allowInitialCheck && (
            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={Boolean(item.defaultChecked)}
                onChange={(event) => update(index, { defaultChecked: event.target.checked })}
              />
              <span>처음부터 선택</span>
            </label>
          )}
          <div className={styles['item-actions']}>
            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={item.disabled}
                onChange={(event) => update(index, { disabled: event.target.checked })}
              />
              <span>비활성화</span>
            </label>
            <button
              type="button"
              aria-label={index + 1 + '번 항목 삭제'}
              disabled={items.length <= minItems}
              onClick={() => onChange(items.filter((_, position) => position !== index))}
            >
              삭제
            </button>
          </div>
        </fieldset>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, { label: '새 항목', value: '', disabled: false }])}
      >
        항목 추가
      </button>
    </div>
  );
}

export function ComposerOption({
  option,
  block,
  blocks,
  onChange,
}: {
  option: Option;
  block: Block;
  blocks: Block[];
  onChange: (value: Setting) => void;
}) {
  const { name, label, kind, choices, items: listName } = option;
  const value = block.settings[name];
  if (name === 'accessibleName') {
    const example = nameExample(block);
    return (
      <label>
        <span>{label}</span>
        <input
          value={String(value)}
          placeholder={example}
          onChange={(event) => onChange(event.target.value)}
        />
        <small>비워 두면 예시로 ‘{example}’을 사용합니다. 실제 기능에 맞게 적어 주세요.</small>
      </label>
    );
  }
  if (kind === 'multiline')
    return (
      <label>
        <span>{label}</span>
        <textarea
          rows={6}
          value={String(value)}
          onChange={(event) => onChange(event.target.value)}
        />
        <small>
          {block.settings.tableType === '가로 스크롤'
            ? '첫 줄은 열 제목입니다. 3열부터 열을 더 추가할 수 있어요.'
            : block.settings.tableType === '왼쪽 제목 5:5'
              ? '한 줄에 제목과 내용을 두 칸으로 입력하세요.'
              : '첫 줄은 열 제목입니다. 한 줄에 두 칸씩 입력하세요.'}
        </small>
      </label>
    );
  if (kind === 'items') {
    return (
      <fieldset className={styles['list-option']}>
        <legend>{label}</legend>
        <ItemOptions
          items={value as Item[]}
          name={name}
          minItems={option.minItems}
          allowInitialCheck={block.type === 'checkboxgroup'}
          onChange={onChange}
        />
      </fieldset>
    );
  }
  if (kind === 'toggle') {
    return (
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{label}</span>
      </label>
    );
  }
  if (kind === 'target' || kind === 'item-default' || kind === 'select') {
    let options: { value: string; label: string }[] = [];
    if (kind === 'target') {
      options = [
        { value: '', label: '연결 없음' },
        ...blocks
          .filter((item) => item.id !== block.id && popupTypes.has(item.type))
          .map((item) => ({
            value: String(item.id),
            label:
              componentLabels[item.type] +
              ' · ' +
              (item.settings.title || item.settings.message || '항목') +
              ' (#' +
              item.id +
              ')',
          })),
      ];
    } else if (kind === 'item-default' && listName) {
      const items = normalizeOptions(block.settings[listName] as Item[]);
      options = [
        { value: '', label: block.type === 'radiogroup' ? '선택 없음' : '기본 선택' },
        ...items
          .filter((item) => !item.disabled)
          .map((item) => ({ value: item.value, label: item.label })),
      ];
    } else {
      options = (choices ?? []).map((choice) => ({
        value: String(choice),
        label: optionLabels[String(choice)] ?? String(choice),
      }));
    }
    const current = options.some((item) => item.value === String(value)) ? String(value) : '';
    return (
      <label>
        <span>{label}</span>
        <select
          value={current}
          onChange={(event) =>
            onChange(typeof value === 'number' ? Number(event.target.value) : event.target.value)
          }
        >
          {options.map((item, index) => (
            <option key={index} value={item.value}>
              {item.label || '기본값'}
            </option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <label>
      <span>{label}</span>
      <input
        type={kind === 'number' ? 'number' : 'text'}
        value={String(value)}
        onChange={(event) =>
          onChange(kind === 'number' ? Number(event.target.value) : event.target.value)
        }
      />
    </label>
  );
}
