import { useState } from 'react';
import TextField from '../../../../components/mobile/fields/TextField/TextField.tsx';
import Keypad from '../../../../components/mobile/Keypad/Keypad.tsx';
export default function KeypadExample() {
  const [amount, setAmount] = useState('');
  function append(key: string) {
    setAmount((value) => (value + key).replace(/^0+(?=\d)/, '').slice(0, 12));
  }
  function add(value: number) {
    setAmount((previous) => String(Number(previous || 0) + value));
  }
  return (
    // 가이드 예제의 입력창과 키패드 너비를 제한합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ maxWidth: 375 }}>
      <TextField label="금액" kind="price" value={amount} onValueChange={setAmount} readOnly />
      <Keypad
        onKey={append}
        onBackspace={() => setAmount((value) => value.slice(0, -1))}
        onAmount={add}
      />
    </div>
  );
}
