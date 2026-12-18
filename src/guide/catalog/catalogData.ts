// 가이드 목록용 데이터입니다. 실제 컴포넌트랑은 관련 X.
export const pcCheckbox = { id: 'pc-checkbox', label: 'PC 체크박스', node: '37:112' };

export const pcRadio = { id: 'pc-radio', label: 'PC 라디오', node: '40:54' };

export const pcSwitch = { id: 'pc-switch', label: 'PC 스위치', node: '21:3708' };

export const pcTextField = { id: 'pc-textfield', label: 'PC 입력창', node: '48:323' };

export const pcRrnTextField = {
  id: 'pc-rrn-textfield',
  label: 'PC 주민등록번호 입력창',
  node: '35:2506',
};

export const pcPhoneTextField = {
  id: 'pc-phone-textfield',
  label: 'PC 휴대폰 번호 입력창',
  node: '62:245',
};

export const pcTable = { id: 'pc-table', label: 'PC 테이블', node: '64:162' };

export const componentItems = [
  {
    id: 'button',
    code: 'Button',
    label: '버튼',
    group: '버튼',
    description: '크기와 색상을 바꿔 쓰는 기본 버튼',
  },
  {
    id: 'formbutton',
    code: 'FormButton',
    label: '입력 보조 버튼',
    group: '버튼',
    description: '입력 안이나 옆에서 확인·요청 실행',
  },
  {
    id: 'textbutton',
    code: 'TextButton',
    label: '텍스트 버튼',
    group: '버튼',
    description: '문구만 쓰거나 아이콘과 함께 사용',
  },
  {
    id: 'bottomcta',
    code: 'BottomCTA',
    label: '하단 버튼',
    group: '버튼',
    description: '화면 아래에 주요 버튼 1~2개 배치',
  },
  {
    id: 'textfield',
    code: 'TextField',
    label: '입력창',
    group: '입력·선택',
    description: '기본·금액·이메일·전화번호 등 입력',
  },
  {
    id: 'searchfield',
    code: 'SearchField',
    label: '검색창',
    group: '입력·선택',
    description: '검색어 입력과 검색·지우기 동작',
  },
  {
    id: 'selectfield',
    code: 'SelectField',
    label: '선택창',
    group: '입력·선택',
    description: '목록에서 항목 하나 선택',
  },
  {
    id: 'checkbox',
    code: 'Checkbox',
    label: '체크박스',
    group: '입력·선택',
    description: '여러 항목을 선택할 때 사용',
  },
  {
    id: 'radio',
    code: 'Radio',
    label: '라디오',
    group: '입력·선택',
    description: '여러 항목 중 하나만 선택',
  },
  {
    id: 'switch',
    code: 'Switch',
    label: '스위치',
    group: '입력·선택',
    description: '켜짐·꺼짐 전환',
  },
  { id: 'tab', code: 'Tab', label: '탭', group: '탭', description: '상위 메뉴와 내용 전환' },
  {
    id: 'tabclip',
    code: 'TabClip',
    label: '칩 탭',
    group: '탭',
    description: '탭 아래의 작은 하위 메뉴',
  },
  {
    id: 'segmented',
    code: 'SegmentedControl',
    label: '선택 탭',
    group: '탭',
    description: '상세 분류를 묶어서 전환',
  },
  {
    id: 'modal',
    code: 'Modal',
    label: '모달',
    group: '안내·팝업',
    description: '확인·취소가 필요한 안내창',
  },
  {
    id: 'bottomsheet',
    code: 'BottomSheet',
    label: '바텀시트',
    group: '안내·팝업',
    description: '아래에서 열리는 안내·선택창',
  },
  {
    id: 'toast',
    code: 'Toast',
    label: '토스트',
    group: '안내·팝업',
    description: '잠시 보여주는 결과 메시지',
  },
  {
    id: 'tooltip',
    code: 'Tooltip',
    label: '도움말',
    group: '안내·팝업',
    description: '눌러서 펼치는 짧은 보충 설명',
  },
  {
    id: 'badge',
    code: 'Badge',
    label: '배지',
    group: '기타',
    description: '완료·신규 등의 짧은 상태 표시',
  },
  {
    id: 'icon',
    code: 'Icon',
    label: '아이콘',
    group: '기타',
    description: '모바일·PC 공통 아이콘 73개와 헤더 전용 아이콘 5개',
  },
  {
    id: 'header',
    code: 'Header',
    label: '모바일 헤더',
    group: '기타',
    description: '제목·뒤로·닫기 등 상단 영역',
  },
  {
    id: 'accordion',
    code: 'Accordion',
    label: '접고 펼치기',
    group: '기타',
    description: '안내 내용을 필요할 때 펼치기',
  },
  {
    id: 'table',
    code: 'Table',
    label: '테이블',
    group: '기타',
    description:
      '두 열은 5:5 또는 3:7로 나누고, 세 열부터는 표가 화면보다 넓을 때 가로로 스크롤합니다.',
  },
  {
    id: 'keypad',
    code: 'Keypad',
    label: '숫자 키패드',
    group: '기타',
    description: '숫자·금액 입력용 버튼 묶음',
  },
] as const;
export const componentGroups = ['전체', '버튼', '입력·선택', '탭', '안내·팝업', '기타'] as const;
