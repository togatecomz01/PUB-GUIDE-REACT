import { useState } from 'react';
import Button from '../../../../components/mobile/buttons/Button/Button.tsx';
import Toast from '../../../../components/mobile/Toast/Toast.tsx';
export default function ToastExample() {
  const [open, setOpen] = useState(false);
  return (
    // 가이드 예제의 미리보기 너비를 제한합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ maxWidth: 375 }}>
      <Button onClick={() => setOpen(true)} disabled={open}>
        완료 메시지 보기
      </Button>
      <Toast
        open={open}
        message="처리가 완료되었습니다."
        duration={3000}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
