import { useState } from 'react';
import Header from '../../../../components/mobile/Header/Header.tsx';
export default function HeaderExample() {
  const [message, setMessage] = useState('');
  return (
    // 가이드 예제의 미리보기 너비를 제한합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ maxWidth: 375 }}>
      <Header
        type="main"
        name="홍길동"
        onHome={() => setMessage('홈으로 이동')}
        onAlarm={() => setMessage('알림 열기')}
        onMenu={() => setMessage('메뉴 열기')}
      />
      <Header type="popup" title="제목" gradient={false} onClose={() => setMessage('닫기')} />
      <p role="status">{message}</p>
    </div>
  );
}
