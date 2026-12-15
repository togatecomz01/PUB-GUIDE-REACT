import { useState } from 'react';
import TextField from '../../../../components/mobile/fields/TextField/TextField.tsx';
import FormButton from '../../../../components/mobile/buttons/FormButton/FormButton.tsx';

export default function FormButtonExample() {
  const [message, setMessage] = useState('');
  return (
    // 가이드 예제에서 입력창 조합을 세로로 배치합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ maxWidth: 375, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <TextField
        label="인증번호"
        kind="code"
        remainingTime="3:30"
        onAction={() => setMessage('시간 연장 요청을 연결할 위치입니다.')}
      />
      <TextField
        label="이름"
        endAdornment={
          <FormButton onClick={() => setMessage('확인 요청을 연결할 위치입니다.')}>확인</FormButton>
        }
      />
      {/* 가이드 예제에서 추천 코드 입력창과 버튼을 나란히 배치합니다. */}
      <div style={{ display: 'flex', alignItems: 'end', gap: 8 }}>
        <TextField label="추천 코드" />
        <FormButton onClick={() => setMessage('추천 코드 확인을 연결할 위치입니다.')}>
          확인
        </FormButton>
      </div>
      <p role="status">{message}</p>
    </div>
  );
}
