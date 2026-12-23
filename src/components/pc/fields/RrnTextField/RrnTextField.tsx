import { useId, useRef, type KeyboardEvent } from 'react';
import TextField from '../TextField/TextField.tsx';
import { useFieldReset } from '../TextField/useFieldReset.ts';
import { useValue } from '../../../../hooks/useValue.ts';
import { cx } from '../../../../utils/cx.ts';
import styles from './PcRrnTextField.module.scss';

export type RrnTextFieldProps = {
  label?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  id?: string;
  name?: string;
  className?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
};

/* 앞뒤 입력칸에 허용된 개수만큼 숫자만 남기기 */
function digits(text: string, length: number) {
  return text.replace(/\D/g, '').slice(0, length);
}

/* 두 칸의 값을 하이픈으로 연결하고 모두 지우면 빈 값으로 전달 */
function joinParts(front: string, back: string) {
  return front || back ? front + '-' + back : '';
}

/* 주민등록번호 앞 6자리와 가려진 뒤 7자리를 한 항목으로 표시 */
export default function RrnTextField({
  label,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
  id,
  name,
  className,
  value,
  defaultValue = '',
  onValueChange,
  required,
  disabled,
  readOnly,
}: RrnTextFieldProps) {
  const generatedId = useId();
  const frontRef = useRef<HTMLInputElement>(null);
  const backRef = useRef<HTMLInputElement>(null);
  const [current, update, reset] = useValue(value, defaultValue, onValueChange);
  const fieldRef = useFieldReset(reset);
  const fieldId = id ?? generatedId;
  const title = ariaLabel || label || '주민등록번호';
  const [first, last] = current.split('-');
  const front = digits(first, 6);
  const back = digits(last ?? first.slice(6), 7);
  const inputProps = {
    inputMode: 'numeric',
    autoComplete: 'off',
    disabled,
    readOnly,
    required: required || Boolean(front || back),
    'aria-describedby': describedBy,
  } as const;

  /* 앞자리 6개를 채우면 뒷자리로 이동 */
  function changeFront(text: string) {
    const next = digits(text, 6);
    update(joinParts(next, back));
    if (front.length < 6 && next.length === 6) backRef.current?.focus();
  }

  /* 빈 뒷자리에서 Backspace를 누르면 앞자리 끝으로 이동 */
  function returnToFront(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Backspace' || back || readOnly) return;
    event.preventDefault();
    frontRef.current?.focus();
    frontRef.current?.setSelectionRange(front.length, front.length);
  }

  return (
    <div className={cx(styles['rrn-field'], className)} role="group" aria-label={title}>
      {label && <label htmlFor={fieldId}>{label}</label>}
      <div ref={fieldRef} className={styles.row}>
        <TextField
          {...inputProps}
          className={styles.part}
          ref={frontRef}
          id={fieldId}
          aria-label={title + ' 앞 6자리'}
          placeholder="앞 6자리"
          maxLength={6}
          pattern="[0-9]{6}"
          value={front}
          onValueChange={changeFront}
        />
        <span className={styles.separator} aria-hidden="true">
          -
        </span>
        <TextField
          {...inputProps}
          className={styles.part}
          ref={backRef}
          id={fieldId + '-back'}
          aria-label={title + ' 뒤 7자리'}
          placeholder="뒤 7자리"
          type="password"
          maxLength={7}
          pattern="[0-9]{7}"
          value={back}
          onValueChange={(text) => update(joinParts(front, digits(text, 7)))}
          onKeyDown={returnToFront}
        />
      </div>
      {name && (
        <input type="hidden" name={name} value={joinParts(front, back)} disabled={disabled} />
      )}
    </div>
  );
}
