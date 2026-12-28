export const pcActions = [
  {
    id: 'pc-form-button',
    code: 'FormButton',
    label: '입력 보조 버튼',
    description: '입력창이나 선택창 옆에서 확인·인증 요청',
    node: '11:21',
    text: '인증 요청',
    note: '높이는 58px입니다. PC TextField의 actionLabel로 사용하면 입력창과 버튼 사이에 10px 간격이 적용됩니다.',
  },
  {
    id: 'pc-body-button',
    code: 'BodyButton',
    label: '본문 버튼',
    description: '본문에서 상세 보기 등 보조 동작 실행',
    node: '12:2127',
    text: '자세히 보기',
    note: '높이는 44px입니다. 마우스를 올리면 배경이 짙은 회색으로 바뀝니다.',
  },
  {
    id: 'pc-download-button',
    code: 'DownloadButton',
    label: '다운로드 버튼',
    description: '본문 하단은 문구형, 표·목록은 아이콘형',
    node: '17:2',
    text: '다운로드',
    note: '문구형은 높이 64px, 아이콘형은 36×36px입니다. 파일을 내려받는 동작은 화면에서 onClick으로 연결하세요.',
  },
] as const;

export type PcAction = (typeof pcActions)[number];
