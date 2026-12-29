import { useState } from 'react';
import Button from '../../../components/mobile/buttons/Button/Button.tsx';
import Toast from '../../../components/mobile/Toast/Toast.tsx';
export default function ToastExample() {
  const [mode, setMode] = useState<'auto' | 'manual' | null>(null);
  const manual = mode === 'manual';

  return (
    // 가이드 예제에서 버튼과 안내를 세로로 배치합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ maxWidth: 375, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Button onClick={() => setMode('auto')}>완료 메시지 보기</Button>
      <Button variant="secondary" onClick={() => setMode(manual ? null : 'manual')}>
        {manual ? '안내 닫기' : '직접 닫는 안내 보기'}
      </Button>
      <Toast
        open={mode !== null}
        message={manual ? '신청 내역은 마이페이지에서 확인할 수 있어요.' : '처리가 완료되었습니다.'}
        position={manual ? 'inline' : 'fixed'}
        duration={manual ? 0 : 3000}
        onClose={() => setMode(null)}
      />
    </div>
  );
}
