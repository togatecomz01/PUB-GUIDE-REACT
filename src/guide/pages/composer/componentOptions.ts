import { iconNames, iconSizes } from '../../../components/common/Icon/Icon.tsx';
import { exampleDomains, inputKinds } from '../../mobile/fields/fieldExamples.ts';
import { componentItems } from '../../catalog/catalogData.ts';

export type Item = {
  label: string;
  value: string;
  content?: string;
  disabled: boolean;
  defaultChecked?: boolean;
};
type ScalarSetting = string | boolean | number;
export type Setting = ScalarSetting | Item[];
export type Option = {
  name: string;
  label: string;
  initial: Setting;
  choices?: ReadonlyArray<string | number>;
  kind?:
    'text' | 'multiline' | 'number' | 'toggle' | 'select' | 'items' | 'target' | 'item-default';
  when?: [string, ScalarSetting[]];
  items?: string;
  minItems?: number;
};
type Definition = { component: string; path: string; options: Option[] };
const text = (name: string, label: string, initial = ''): Option => ({ name, label, initial });
const tableData = (name: string, initial: string): Option => ({
  name,
  label: '표 내용 (열은 | 또는 탭, 행은 줄바꿈)',
  kind: 'multiline',
  initial,
});
const select = (
  name: string,
  label: string,
  initial: string | number,
  choices: readonly (string | number)[],
): Option => ({ name, label, initial, choices, kind: 'select' });
const number = (name: string, label: string, initial: number): Option => ({
  name,
  label,
  initial,
  kind: 'number',
});
const toggle = (name: string, label: string, initial = false): Option => ({
  name,
  label,
  initial,
  kind: 'toggle',
});
const target = (name = 'target', label = '누르면 열기'): Option => ({
  name,
  label,
  initial: '',
  kind: 'target',
});
const when = (option: Option, name: string, ...values: ScalarSetting[]): Option => ({
  ...option,
  when: [name, values],
});
const heading = select('headingLevel', '제목 단계', 2, [1, 2, 3, 4, 5, 6]);
const fieldVariant = select('variant', '입력창 모양', 'box', ['box', 'line']);
const layout = select('layout', '버튼 배치', 'horizontal', ['horizontal', 'vertical']);
const disabled = toggle('disabled', '비활성화');
const label = (initial: string) => text('label', '레이블', initial);
const description = text('description', '안내문구');
const status = select('status', '상태', 'default', ['default', 'error', 'success']);
const checked = toggle('defaultChecked', '처음부터 선택');
const iconNamesWithDefault = ['', ...iconNames];
const buttonType = select('type', '버튼 유형', 'button', ['button', 'submit', 'reset']);
const buttonOptions = [text('children', '버튼 문구', '확인'), disabled, buttonType, target()];
const accessibleName = text('accessibleName', '레이블이 없을 때 읽을 이름');
const fieldOptions = [
  label('입력 항목'),
  accessibleName,
  text('placeholder', '입력 힌트', '내용을 입력하세요'),
  text('helperText', '안내문구'),
  status,
  disabled,
  text('name', '폼에서 사용할 이름'),
  toggle('required', '필수 입력'),
];
const textOptions = [text('defaultValue', '초기 입력값'), toggle('readOnly', '읽기 전용')];
const choiceOptions = [
  label('선택 항목'),
  accessibleName,
  select('size', '크기', 's', ['s', 'm']),
  checked,
  disabled,
  text('name', '폼에서 사용할 이름'),
  text('value', '제출 값'),
];
const entries = (name: string, label: string, initial: Item[], minItems = 0): Option => ({
  name,
  label,
  initial,
  kind: 'items',
  minItems,
});
const checkboxVariant = select('variant', '모양', 'square', ['square', 'line', 'box']);
const groupOptions = [
  text('title', '묶음 제목', '선택 항목'),
  select('layout', '배치 방향', 'horizontal', ['horizontal', 'vertical']),
  select('size', '크기', 's', ['s', 'm']),
  disabled,
  text('name', '폼에서 사용할 이름'),
];
const groupItems = entries(
  'options',
  '선택 항목',
  [
    { label: '선택 1', value: 'one', disabled: false },
    { label: '선택 2', value: 'two', disabled: false },
  ],
  2,
);
const itemDefault = (items: string): Option => ({
  ...text('defaultValue', '처음 선택할 항목'),
  kind: 'item-default',
  items,
});
const tabOptions = [
  text('aria-label', '탭 목록 이름', '메뉴'),
  entries('items', '탭 목록', [
    { label: '메뉴 1', value: 'one', content: '첫 번째 내용', disabled: false },
    { label: '메뉴 2', value: 'two', content: '두 번째 내용', disabled: false },
  ]),
  itemDefault('items'),
];
function define(component: string, path: string, options: Option[]): Definition {
  return { component, path, options: [...options, text('className', '추가 CSS 클래스명 (선택)')] };
}

export const definitions = {
  button: define('Button', 'buttons/Button', [
    ...buttonOptions,
    select('variant', '종류', 'primary', ['primary', 'secondary', 'tertiary']),
    select('size', '크기', 'l', ['s', 'm', 'l']),
  ]),
  formbutton: define('FormButton', 'buttons/FormButton', buttonOptions),
  textbutton: define('TextButton', 'buttons/TextButton', [
    ...buttonOptions,
    select('appearance', '모양', 'arrow', ['arrow', 'clear', 'underline']),
    select('tone', '색상', 'brand', ['brand', 'neutral']),
    select('size', '크기', 'm', ['s', 'm', 'l']),
    select('icon', '아이콘', '', iconNamesWithDefault),
    select('iconPosition', '아이콘 위치', 'end', ['start', 'end']),
  ]),
  bottomcta: define('BottomCTA', 'BottomCTA', [
    text('primaryLabel', '주요 버튼 문구', '입력 내용 확인'),
    toggle('primaryDisabled', '주요 버튼 비활성화'),
    target('target', '주요 버튼을 누르면 열기'),
    text('secondaryLabel', '보조 버튼 문구'),
    when(toggle('secondaryDisabled', '보조 버튼 비활성화'), 'showSecondary', true),
    when(target('secondaryTarget', '보조 버튼을 누르면 열기'), 'showSecondary', true),
    select('weakVariant', '보조 버튼 모양', 'secondary', ['secondary', 'tertiary']),
    layout,
    select('as', '바깥 태그', 'div', ['div', 'footer']),
    select('position', '위치', 'static', ['static', 'sticky', 'fixed']),
    number('bottom', '하단 간격(px)', 0),
  ]),
  textfield: define('TextField', 'fields/TextField', [
    select('kind', '입력 종류', 'basic', ['basic', 'price', 'email', 'rrn', 'phone', 'code']),
    fieldVariant,
    ...fieldOptions,
    ...textOptions,
    when(
      select('inputType', '기본 입력 형식', 'text', ['text', 'email', 'tel', 'password', 'url']),
      'kind',
      'basic',
    ),
    when(text('unit', '단위', '원'), 'kind', 'price'),
    when(
      text('emailDomains', '이메일 도메인 (쉼표로 구분)', exampleDomains.join(', ')),
      'kind',
      'email',
    ),
    when(text('phonePrefixes', '휴대폰 앞자리 (쉼표로 구분)', '010'), 'kind', 'phone'),
    when(text('remainingTime', '남은 시간', '03:00'), 'kind', 'code'),
    when(text('actionLabel', '코드 입력 버튼 문구'), 'kind', 'code'),
    when(target('codeTarget', '코드 입력 버튼을 누르면 열기'), 'kind', 'code'),
    text('endButton', '오른쪽 폼버튼 문구'),
    target('endTarget', '오른쪽 폼버튼을 누르면 열기'),
  ]),
  searchfield: define('SearchField', 'fields/SearchField', [
    ...fieldOptions,
    ...textOptions,
    toggle('searchButton', '검색 버튼 표시', true),
    target('searchTarget', '검색하면 열기'),
  ]),
  selectfield: define('SelectField', 'fields/SelectField', [
    fieldVariant,
    ...fieldOptions,
    entries('options', '선택 항목', [
      { label: '서비스 상담', value: 'consultation', disabled: false },
      { label: '기타 문의', value: 'other', disabled: false },
    ]),
    itemDefault('options'),
  ]),
  checkbox: define('Checkbox', 'selection/Checkbox', [checkboxVariant, ...choiceOptions]),
  checkboxgroup: define('SelectionGroup', 'SelectionGroup', [
    ...groupOptions,
    checkboxVariant,
    groupItems,
  ]),
  radio: define('Radio', 'selection/Radio', [...choiceOptions]),
  radiogroup: define('SelectionGroup', 'SelectionGroup', [
    ...groupOptions,
    toggle('required', '필수 선택'),
    groupItems,
    itemDefault('options'),
  ]),
  switch: define('Switch', 'selection/Switch', [...choiceOptions]),
  tab: define('Tab', 'tabs/Tab', tabOptions),
  tabclip: define('TabClip', 'tabs/TabClip', tabOptions),
  segmented: define('SegmentedControl', 'tabs/SegmentedControl', [
    ...tabOptions,
    select('alignment', '항목 너비', 'full', ['full', 'fluid']),
    when(toggle('fadeEdges', '가려진 끝 흐리게 표시', true), 'alignment', 'fluid'),
    when(toggle('showScrollButton', '앞쪽 메뉴 보기 버튼', false), 'alignment', 'fluid'),
  ]),
  modal: define('Modal', 'Modal', [
    text('title', '제목', '확인해 주세요'),
    description,
    select('kind', '모달 종류', 'confirm', ['alert', 'confirm']),
    when(layout, 'kind', 'confirm'),
    text('confirmLabel', '확인 버튼 문구', '확인'),
    when(text('cancelLabel', '취소 버튼 문구', '취소'), 'kind', 'confirm'),
    target('target', '확인하면 이어서 열기'),
  ]),
  bottomsheet: define('BottomSheet', 'BottomSheet', [
    text('title', '제목', '내용 확인'),
    heading,
    description,
    text('children', '본문'),
    text('primaryLabel', '주요 버튼 문구', '확인'),
    toggle('primaryDisabled', '주요 버튼 비활성화'),
    text('secondaryLabel', '보조 버튼 문구', '닫기'),
    when(toggle('secondaryDisabled', '보조 버튼 비활성화'), 'showSecondary', true),
    target('target', '주요 버튼을 누르면 이어서 열기'),
    select('weakVariant', '보조 버튼 모양', 'secondary', ['secondary', 'tertiary']),
    layout,
    select('actionSize', '버튼 크기', 'l', ['m', 'l']),
    toggle('dim', '배경 어둡게', true),
    toggle('closeOnBackdrop', '배경을 누르면 닫기', true),
  ]),
  toast: define('Toast', 'Toast', [
    text('message', '메시지', '저장했어요'),
    number('duration', '표시 시간(ms, 0 이하는 직접 닫기 버튼 포함)', 3000),
    select('position', '위치', 'fixed', ['fixed', 'inline']),
    toggle('showIcon', '아이콘 표시', true),
    when(select('icon', '아이콘', '', iconNamesWithDefault), 'showIcon', true),
  ]),
  tooltip: define('Tooltip', 'Tooltip', [
    text('label', '버튼 문구 (기능별로 구분)'),
    text('title', '도움말 제목'),
    text('children', '본문', '안내 내용을 입력해 주세요.'),
    toggle('defaultOpen', '처음부터 열기'),
  ]),
  badge: define('Badge', 'Badge', [
    text('children', '배지 문구', '신규'),
    text('adjacentText', '배지 옆 텍스트'),
    select('variant', '모양', 'fill', ['line', 'fill']),
    when(
      select('fillTone', '색상', 'brand-weak', [
        'brand',
        'brand-weak',
        'gray',
        'success',
        'error',
        'warning',
      ]),
      'variant',
      'fill',
    ),
    when(
      select('lineTone', '색상', 'brand', ['brand', 'gray', 'success', 'error', 'warning']),
      'variant',
      'line',
    ),
    select('size', '크기', 's', ['l', 's']),
  ]),
  icon: define('Icon', 'Icon', [
    select('name', '아이콘 이름', 'check', iconNames),
    select('size', '크기(px)', 24, iconSizes),
    label(''),
  ]),
  header: define('Header', 'Header', [
    select('type', '헤더 종류', 'sub-page', ['main', 'main-sub', 'sub', 'sub-page', 'popup']),
    when(text('name', '사용자 이름', '사용자'), 'type', 'main', 'main-sub'),
    when(text('title', '화면 제목', '새 화면'), 'type', 'sub-page', 'popup'),
    toggle('gradient', '그라데이션', true),
    when(target('onAlarm', '알림 버튼'), 'type', 'main', 'main-sub'),
    when(target('onHome', '홈 버튼'), 'type', 'main'),
    when(target('onMenu', '메뉴 버튼'), 'type', 'main', 'main-sub'),
    when(target('onBack', '뒤로 버튼'), 'type', 'sub'),
    when(target('onClose', '닫기 버튼'), 'type', 'sub', 'popup'),
  ]),
  accordion: define('Accordion', 'Accordion', [
    text('title', '제목', '안내사항'),
    heading,
    text('children', '본문', '상세 내용을 확인해 주세요.'),
    select('variant', '모양', 'full', ['full', 'box']),
    toggle('icon', '제목 옆 아이콘 표시', true),
    toggle('defaultOpen', '처음부터 펼치기'),
  ]),
  table: define('Table', 'Table', [
    text('caption', '표 제목 (화면 읽기용)', '예금 금리'),
    select('tableType', '표 종류', '가로 스크롤', [
      '상단 제목 5:5',
      '상단 제목 3:7',
      '가로 스크롤',
      '왼쪽 제목 5:5',
    ]),

    when(
      tableData(
        'scrollData',
        '기간 | 기본 금리 | 최고 금리\n3개월 | 연 2.10% | 연 2.30%\n6개월 | 연 2.30% | 연 2.50%\n12개월 | 연 2.50% | 연 2.70%',
      ),
      'tableType',
      '가로 스크롤',
    ),
    when(
      tableData(
        'columnData',
        '기간 | 기본 금리\n3개월 | 연 2.10%\n6개월 | 연 2.30%\n12개월 | 연 2.50%',
      ),
      'tableType',
      '상단 제목 5:5',
      '상단 제목 3:7',
    ),
    when(
      tableData(
        'rowData',
        '상품명 | 정기예금\n가입 기간 | 12개월\n가입 금액 | 1,000,000원\n이자 지급 | 만기 일시',
      ),
      'tableType',
      '왼쪽 제목 5:5',
    ),
  ]),
  keypad: define('Keypad', 'Keypad', [
    toggle('showAmounts', '금액 추가 버튼 표시', true),
    when(
      entries('amountButtons', '금액 버튼 목록', [
        { label: '+10만', value: '100000', disabled: false },
        { label: '+50만', value: '500000', disabled: false },
        { label: '+100만', value: '1000000', disabled: false },
        { label: '+1000만', value: '10000000', disabled: false },
      ]),
      'showAmounts',
      true,
    ),
    disabled,
  ]),
} satisfies Record<string, Definition>;

export type ComponentId = keyof typeof definitions;
export type Block = { id: number; type: ComponentId; settings: Record<string, Setting> };

export const availableComponents = [
  ...componentItems.filter((item): item is typeof item & { id: ComponentId } =>
    Object.hasOwn(definitions, item.id),
  ),
  {
    id: 'checkboxgroup',
    code: 'SelectionGroup',
    label: '체크박스 묶음',
    group: '입력·선택',
  } as const,
  { id: 'radiogroup', code: 'SelectionGroup', label: '라디오 묶음', group: '입력·선택' } as const,
];

export function normalizeOptions(items: Item[]): Item[] {
  const keys = new Set<string>();
  return items.map((item, index) => {
    let value = item.value.trim() || 'item-' + (index + 1);
    while (keys.has(value)) value += '-' + (index + 1);
    keys.add(value);
    return { ...item, value, label: item.label.trim() || '항목 ' + (index + 1) };
  });
}

export const popupTypes: ReadonlySet<ComponentId> = new Set(['modal', 'bottomsheet', 'toast']);
export const componentLabels = Object.fromEntries(
  availableComponents.map(({ id, label }) => [id, label]),
);

export function makeBlock(id: number, type: ComponentId, options: Block['settings'] = {}): Block {
  const defaults = Object.fromEntries(
    definitions[type].options.map((option) => [option.name, option.initial]),
  );
  return { id, type, settings: { ...defaults, ...options } };
}

/* 레이블과 읽을 이름을 모두 비웠을 때 사용할 가이드 예시 */
export function nameExample({ type, settings }: Block) {
  switch (type) {
    case 'textfield':
      if (settings.kind === 'basic') {
        if (settings.inputType === 'email') return '이메일';
        if (settings.inputType === 'tel') return '전화번호';
        if (settings.inputType === 'password') return '비밀번호';
        if (settings.inputType === 'url') return '웹 주소';
      }
      return inputKinds.find((item) => item.kind === settings.kind)?.label ?? '이름';
    case 'searchfield':
      return '검색어';
    case 'selectfield':
      return '문의 유형';
    case 'checkbox':
      return '이용약관 동의';
    case 'radio':
      return '문자로 받기';
    case 'switch':
      return '입금 알림 받기';
    default:
      return '';
  }
}

export function visibleOptions(block: Block) {
  return definitions[block.type].options.filter(({ name: optionName, when }) => {
    if (optionName === 'accessibleName') return !String(block.settings.label).trim();
    if (!when) return true;
    const [name, expected] = when;
    const current =
      name === 'showSecondary'
        ? Boolean(String(block.settings.secondaryLabel).trim())
        : block.settings[name];
    return expected.some((value) => current === value);
  });
}

/* 같은 화면에서 이미 사용한 도움말 문구는 건너뜁니다. */
export function tooltipPreset(blocks: Block[], id: number) {
  const examples = [
    {
      label: '수수료 안내',
      title: '수수료 적용 기준',
      children: '거래 조건에 따라 수수료가 달라집니다.',
    },
    {
      label: '이체 한도 안내',
      title: '이체 한도 확인 방법',
      children: '이체 전에 1회 한도와 오늘 남은 한도를 확인해 주세요.',
    },
  ];
  const used = blocks
    .filter((block) => block.type === 'tooltip')
    .map(({ settings }) => String(settings.label).trim() || String(settings.title).trim());
  return examples.find((example) => !used.includes(example.label)) ?? { label: '도움말 ' + id };
}

export function requestPreset(firstId: number): Block[] {
  const sheet = firstId + 7;
  const emailToast = firstId + 8;
  const modal = firstId + 9;
  const completionToast = firstId + 10;
  return [
    makeBlock(firstId, 'header', { title: '서비스 신청 예제' }),
    makeBlock(firstId + 1, 'badge', { children: '컴포넌트 조합 예제' }),
    makeBlock(firstId + 2, 'textfield', {
      label: '이름',
      placeholder: '이름을 입력해 주세요',
      name: 'name',
      required: true,
    }),
    makeBlock(firstId + 3, 'textfield', {
      label: '이메일',
      placeholder: 'name@example.com',
      name: 'email',
      inputType: 'email',
      required: true,
      helperText: '입력 확인 버튼의 연결을 확인해 보세요.',
      endButton: '입력 확인',
      endTarget: String(emailToast),
    }),
    makeBlock(firstId + 4, 'selectfield', {
      label: '문의 유형',
      defaultValue: 'consultation',
      name: 'service',
    }),
    makeBlock(firstId + 5, 'textfield', {
      label: '요청사항 (선택)',
      name: 'note',
      placeholder: '간단히 입력해 주세요',
    }),
    makeBlock(firstId + 6, 'bottomcta', { primaryLabel: '입력 내용 확인', target: String(sheet) }),
    makeBlock(sheet, 'bottomsheet', {
      title: '입력 내용 확인',
      children: '입력한 내용으로 신청할까요?',
      primaryLabel: '신청하기',
      secondaryLabel: '수정하기',
      target: String(modal),
    }),
    makeBlock(emailToast, 'toast', { message: '입력 확인 버튼을 눌렀어요.' }),
    makeBlock(modal, 'modal', {
      kind: 'alert',
      title: '신청이 완료됐어요',
      description: '신청 흐름을 끝까지 확인했어요.',
      target: String(completionToast),
    }),
    makeBlock(completionToast, 'toast', { message: '예제 흐름을 끝까지 확인했어요.' }),
  ];
}
