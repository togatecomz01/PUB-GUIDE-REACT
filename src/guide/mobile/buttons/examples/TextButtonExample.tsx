import { useState } from 'react';
import TextButton from '../../../../components/mobile/buttons/TextButton/TextButton.tsx';
import Icon from '../../../../components/common/Icon/Icon.tsx';

export default function TextButtonExample() {
  const [message, setMessage] = useState('');
  return (
    // 가이드 예제에서 텍스트 버튼을 세로로 배치합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' }}>
      <TextButton appearance="arrow" size="l" onClick={() => setMessage('상세 보기')}>
        자세히 보기
      </TextButton>
      <TextButton appearance="underline" tone="neutral" onClick={() => setMessage('약관 보기')}>
        약관 확인
      </TextButton>
      <TextButton
        icon={<Icon name="download" />}
        iconPosition="start"
        onClick={() => setMessage('다운로드 처리')}
      >
        파일 다운로드
      </TextButton>
      <TextButton disabled>사용할 수 없음</TextButton>
      <p role="status">{message}</p>
    </div>
  );
}
