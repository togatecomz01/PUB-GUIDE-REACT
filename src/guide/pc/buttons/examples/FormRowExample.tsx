import { useState } from 'react';
import TextField from '../../../../components/pc/fields/TextField/TextField.tsx';
import styles from './FormRowExample.module.scss';

/* actionLabel로 입력창 옆에 FormButton을 표시하고 onAction으로 입력값 확인 */
export default function FormRowExample() {
  const [message, setMessage] = useState('');

  /* 실제 인증 요청 없이 입력 여부만 안내 */
  function checkCode(value: string) {
    setMessage(
      value.trim()
        ? '입력값을 확인했습니다. 실제 인증은 진행하지 않습니다.'
        : '인증번호를 입력해 주세요.',
    );
  }

  return (
    <div className={styles.row}>
      <TextField
        aria-label="인증번호"
        placeholder="인증번호 입력"
        actionLabel="확인"
        onValueChange={() => setMessage('')}
        onAction={checkCode}
      />
      <div role="status">{message}</div>
    </div>
  );
}
