import { useState } from 'react';

export function useValue(
  value: string | undefined,
  defaultValue: string,
  onValueChange?: (value: string) => void,
) {
  const [internal, setInternal] = useState(defaultValue);
  function update(next: string) {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  /* 폼 초기화는 사용자 입력과 구분해 변경 함수를 호출하지 않음 */
  function reset() {
    setInternal(defaultValue);
  }

  return [value ?? internal, update, value === undefined ? reset : undefined] as const;
}
