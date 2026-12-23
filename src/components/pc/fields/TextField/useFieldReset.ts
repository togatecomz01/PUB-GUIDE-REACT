import { useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';

type Reset = () => void;
const forms = new WeakMap<HTMLFormElement, ReturnType<typeof watchForm>>();

/* 페이지의 onReset이 끝나면 같은 폼의 입력값을 한 번에 반영 */
function watchForm(form: HTMLFormElement) {
  const fields = new Set<Reset>();
  const owner = form.ownerDocument.defaultView;

  /* 취소되지 않은 폼만 reset()이 끝나기 전에 초기화 */
  function handleReset(event: Event) {
    if (event.target !== form || event.defaultPrevented) return;

    // reset() 다음 줄에서 FormData를 읽어도 초기값이 나오도록 합니다.
    flushSync(() => {
      for (const reset of fields) reset();
    });
  }

  /* 마지막 입력창이 사라지면 폼의 이벤트 연결 해제 */
  function dispose() {
    owner?.removeEventListener('reset', handleReset);
    forms.delete(form);
  }

  owner?.addEventListener('reset', handleReset);
  return { fields, dispose };
}

/* 폼 초기화 시 컴포넌트가 관리하는 값만 기본값으로 되돌리기 */
export function useFieldReset(...resets: Array<Reset | undefined>) {
  const fieldRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const control = fieldRef.current?.querySelector<HTMLInputElement | HTMLSelectElement>(
      'input, select',
    );
    const form = control?.form;
    if (!form) return;

    // 브라우저가 폼을 초기화할 때 선택창만 첫 항목으로 돌아가지 않도록 합니다.
    if (control instanceof HTMLSelectElement) {
      for (const option of control.options) {
        if (option.defaultSelected !== option.selected) option.defaultSelected = option.selected;
      }
    }

    /* 휴대폰처럼 한 입력창에서 함께 쓰는 값도 모두 복원 */
    function resetField() {
      for (const reset of resets) reset?.();
    }

    const group = forms.get(form) ?? watchForm(form);
    forms.set(form, group);
    group.fields.add(resetField);
    return () => {
      group.fields.delete(resetField);
      if (!group.fields.size) group.dispose();
    };
  });

  return fieldRef;
}
