export const foundationFiles = [
  'src/assets/styles/main.scss',
  'src/assets/styles/_base.scss',
  'src/assets/styles/_component-fonts.scss',
  'src/assets/styles/mixins/_selection.scss',
  'src/assets/styles/tokens/_primitives.scss',
  'src/assets/styles/tokens/_semantic-colors.scss',
  'src/assets/fonts/Pretendard-Regular.woff',
  'src/assets/fonts/Pretendard-Medium.woff',
  'src/assets/fonts/Pretendard-SemiBold.woff',
  'src/assets/fonts/Pretendard-Bold.woff',
  'src/assets/fonts/Pretendard-LICENSE.txt',
];
export const allComponentsTree = `src/
├─ components/
│  ├─ common/
│  │  ├─ Icon/                  모바일·PC 공통 아이콘
│  │  └─ SelectionGroup/        체크박스·라디오 묶음 배치
│  └─ mobile/
│     ├─ buttons/                 Button·TextButton·FormButton
│     ├─ fields/
│     │  ├─ TextField/InputBody/  입력 유형별 내용
│     │  ├─ SearchField/·SelectField/
│     │  └─ FieldFrame/          레이블·안내문구 공통
│     ├─ selection/
│     │  └─ Checkbox/·Radio/·Switch/
│     ├─ tabs/
│     │  ├─ Tab/·TabClip/·SegmentedControl/
│     │  └─ TabList/             탭 선택·키보드 이동·가로 드래그
│     ├─ BottomSheet/SheetOptions/ 은행·계좌 선택 목록
│     ├─ Table/                  표·가로 스크롤
│     ├─ BottomCTA/·Badge/·…
│     └─ internal/ActionButtons/  BottomCTA·BottomSheet 공통 버튼 배치
├─ hooks/                      useValue.ts·useDialog.ts·useHorizontalDrag.ts
├─ utils/                      cx.ts (클래스 조합)
└─ assets/
   ├─ icons/
   │  ├─ ico_*.svg             일반 73 + Header 전용 5 SVG
   │  ├─ selection/            계좌형 바텀시트 체크 SVG
   │  └─ fields/               입력창 아이콘과 추가 구현용 SVG
   ├─ fonts/                   Pretendard 400·500·600·700 + 라이선스
   └─ styles/                  공통 SCSS
      ├─ main.scss
      ├─ _base.scss
      ├─ _component-fonts.scss
      ├─ mixins/
      │  └─ _selection.scss   체크박스·라디오·스위치 공통 스타일
      └─ tokens/
         ├─ _primitives.scss      기본 색상·치수·글자
         └─ _semantic-colors.scss 용도별 색상`;
export const existingStyleEntry = `// 기존 main.scss가 있으면 assets/styles/pub-guide.scss로 추가합니다.
@use './base';
@use './component-fonts';`;
export const existingEntryImports = `// src/main.tsx에 한 번 추가합니다.
import './assets/styles/pub-guide.scss';`;
export const dependencyRows = [
  {
    component: 'Button / FormButton',
    folders: 'buttons/에서 사용할 컴포넌트 폴더 + utils/cx.ts',
    extra: '공통 SCSS·로컬 Pretendard',
  },
  {
    component: 'Badge',
    folders: 'Badge/ + utils/cx.ts',
    extra: '공통 SCSS·로컬 Pretendard',
  },
  {
    component: 'Icon',
    folders: 'components/common/Icon/ + utils/cx.ts',
    extra: 'assets/icons/ico_*.svg 전체. iconSources.ts에서 이름마다 SVG 하나를 ?raw로 가져옵니다.',
  },
  {
    component: 'TextButton',
    folders: 'buttons/TextButton/ + components/common/Icon/ + utils/cx.ts',
    extra: 'assets/icons/ico_*.svg',
  },
  {
    component: 'Toast / Header / Accordion',
    folders: '사용할 컴포넌트 폴더 + components/common/Icon/ + utils/cx.ts',
    extra: 'assets/icons/ico_*.svg',
  },
  {
    component: 'Modal',
    folders:
      'Modal/ + buttons/Button/ + buttons/TextButton/ + components/common/Icon/ + utils/cx.ts + hooks/useDialog.ts',
    extra: 'assets/icons/ico_*.svg',
  },
  {
    component: 'BottomCTA',
    folders: 'BottomCTA/ + buttons/Button/ + internal/ActionButtons/ + utils/cx.ts',
    extra: '공통 SCSS·로컬 Pretendard',
  },
  {
    component: 'BottomSheet',
    folders:
      'BottomSheet/ + buttons/Button/ + internal/ActionButtons/ + hooks/useDialog.ts + utils/cx.ts',
    extra:
      'BottomSheet/SheetOptions/의 TSX·SCSS와 선택 체크 SVG 2개를 포함. 계좌·은행 로고는 image로 전달. 시안 옵션까지 복사하면 SelectField와 Checkbox 항목의 파일도 함께 준비',
  },
  {
    component: 'Tooltip',
    folders: 'Tooltip/ + components/common/Icon/ + utils/cx.ts',
    extra: 'assets/icons/ico_*.svg',
  },
  {
    component: 'Keypad',
    folders: 'Keypad/ + buttons/FormButton/ + components/common/Icon/ + utils/cx.ts',
    extra: 'assets/icons/ico_*.svg',
  },
  {
    component: 'Checkbox',
    folders: 'selection/Checkbox/ + utils/cx.ts + components/common/Icon/',
    extra: 'assets/styles/mixins/_selection.scss + assets/icons/ico_*.svg (공통 Icon의 check 사용)',
  },
  {
    component: 'Radio / Switch (모바일)',
    folders: 'selection/에서 사용할 컴포넌트 폴더 + utils/cx.ts',
    extra: 'assets/styles/mixins/_selection.scss 포함. 상태별 이미지는 필요하지 않습니다.',
  },
  {
    component: 'Switch (PC)',
    folders: 'components/pc/selection/Switch/ + utils/cx.ts',
    extra: '공통 스타일과 폰트 포함. mixins/_selection.scss와 tokens/의 두 파일을 함께 가져오세요.',
  },
  {
    component: 'SelectionGroup',
    folders: 'components/common/SelectionGroup/ + utils/cx.ts',
    extra: '공통 스타일과 해당 기기의 Checkbox 또는 Radio도 함께 복사',
  },
  {
    component: 'TextField (PC)',
    folders:
      'components/pc/fields/TextField/ + components/pc/buttons/FormButton/ + components/common/Icon/ + hooks/useValue.ts + utils/cx.ts',
    extra:
      'assets/icons/ico_*.svg와 공통 스타일·폰트. 기본형도 FormButton과 Icon을 함께 가져오세요.',
  },
  {
    component: 'RrnTextField (PC)',
    folders: 'components/pc/fields/RrnTextField/ + 위 TextField (PC)의 전체 파일',
    extra: '뒷자리 입력에 type="password"를 지원하는 PC TextField를 사용합니다.',
  },
  {
    component: 'PhoneTextField (PC)',
    folders: 'components/pc/fields/PhoneTextField/ + 위 TextField (PC)의 전체 파일',
    extra: '통신사 목록은 carrierOptions, 국번 목록은 phonePrefixes로 지정합니다.',
  },
  {
    component: 'TextField (모바일)',
    folders:
      'fields/TextField/ 전체(InputBody/ 포함) + fields/FieldFrame/ + buttons/FormButton/ + components/common/Icon/ + utils/cx.ts + hooks/useValue.ts',
    extra:
      'assets/icons/ico_*.svg와 assets/icons/fields/ico_input_clear_focus.svg. endAdornment에 쓰는 컴포넌트도 함께 복사',
  },
  {
    component: 'SelectField',
    folders:
      'fields/SelectField/ + fields/TextField/TextField.module.scss + fields/FieldFrame/ + components/common/Icon/ + utils/cx.ts + hooks/useValue.ts',
    extra: 'assets/icons/ico_*.svg. TextField.tsx·InputBody·FormButton은 불필요',
  },
  {
    component: 'SearchField',
    folders:
      'fields/SearchField/ + fields/FieldFrame/ + components/common/Icon/ + utils/cx.ts + hooks/useValue.ts',
    extra: 'assets/icons/ico_*.svg와 assets/icons/fields/ico_input_clear_focus.svg',
  },
  {
    component: 'Table (PC)',
    folders: 'components/pc/Table/ + hooks/useHorizontalDrag.ts + utils/cx.ts',
    extra:
      '두 방식 모두 TableContent.tsx와 공통 스타일·폰트를 포함합니다. 열 너비 예제의 SCSS도 TSX와 같은 폴더에 복사합니다.',
  },
  {
    component: 'Table (모바일)',
    folders: 'Table/ + hooks/useHorizontalDrag.ts + utils/cx.ts',
    extra:
      '표 제목은 caption으로 지정하고, headers·rows로 값을 넣거나 thead·tbody를 직접 작성합니다.',
  },
  {
    component: 'Tab / TabClip / SegmentedControl',
    folders:
      'tabs/에서 사용할 컴포넌트 폴더 + tabs/TabList/ + utils/cx.ts + hooks/useValue.ts + hooks/useHorizontalDrag.ts',
    extra:
      'SegmentedControl에만 components/common/Icon/ + assets/icons/ico_*.svg 추가. Tab·TabClip은 SVG 파일이 필요하지 않음',
  },
];

export const commonCodeRows = [
  {
    file: 'utils/cx.ts',
    when: '여러 클래스나 조건부 클래스를 합칠 때. 페이지에서도 직접 사용할 수 있습니다.',
    usedBy: 'FormButton·Checkbox 등 여러 컴포넌트',
    note: '기본 클래스와 페이지에서 전달한 className을 합칩니다. false·undefined는 제외합니다. 클래스 하나면 cx 없이 작성해도 됩니다.',
    code: "import { cx } from '../../../../utils/cx.ts';\n\n// components/mobile/buttons/FormButton/FormButton.tsx 내부: styles는 SCSS Modules, className은 전달받은 속성입니다.\n<button className={cx(styles['form-button'], className)}>확인</button>\n\n// cx('button', undefined) → 'button'\n// cx('button', 'wide') → 'button wide'",
  },
  {
    file: 'hooks/useValue.ts',
    when: '새 입력·선택 컴포넌트가 문자열 값을 내부에서 관리하거나 외부 value·실행할 함수로 받게 할 때.',
    usedBy: 'TextField·SearchField·SelectField·TabList 내부',
    note: 'value를 전달하면 페이지가 관리하는 값을 보여 줍니다. 생략하면 컴포넌트 안에서 defaultValue부터 값을 관리합니다. ID와 레이블 연결은 useId·getFieldIds가 준비합니다. 간단한 페이지의 값은 useState로 관리하면 됩니다.',
    code: 'import { useValue } from \'../../../../hooks/useValue.ts\';\n\n// components/mobile/fields/TextField/TextField.tsx 함수 내부. 아래 세 인자는 컴포넌트의 props입니다.\nconst [current, update] = useValue(value, defaultValue, onValueChange);\n\n<input\n  aria-label="이름"\n  value={current}\n  onChange={(event) => update(event.target.value)}\n/>',
  },
  {
    file: 'hooks/useDialog.ts',
    when: '새 dialog 기반 컴포넌트의 열기·닫기와 배경 스크롤 잠금을 연결할 때.',
    usedBy: 'Modal·BottomSheet 내부',
    note: '기존 Modal·BottomSheet를 쓰는 페이지는 open·onClose만 전달합니다. 직접 만들 때는 제목 연결·취소 처리·포커스도 함께 구현해야 합니다.',
    code: "import { useDialog } from '../../../hooks/useDialog.ts';\n\n// Modal.tsx 함수 내부. open은 전달받은 열림 상태입니다.\nconst modalRef = useDialog(open);\n// 반환된 ref를 <dialog ref={modalRef}>에 연결합니다.\n// 제목·취소·포커스 처리를 포함한 전체 구현은 components/mobile/Modal/을 참고하세요.",
  },
  {
    file: 'hooks/useHorizontalDrag.ts',
    when: '탭이나 표의 가로 넘침 감지와 마우스 드래그를 확인하거나 수정할 때.',
    usedBy: 'Tab·TabClip·SegmentedControl·Table',
    note: '탭과 표를 가로로 드래그할 때 사용합니다. 모바일 표에만 오른쪽에 더 볼 내용이 있으면 그라데이션을 표시합니다.',
    code: "import { useHorizontalDrag } from '../../../../hooks/useHorizontalDrag.ts';\n\n// TabList.tsx 함수 내부. items는 목록 항목 배열입니다.\nconst drag = useHorizontalDrag(items);\n\n// drag에는 ref·포인터 이벤트·넘침/드래그 상태 속성이 들어 있습니다.\n<div {...drag} className={styles.list}>목록 내용</div>",
  },
];
