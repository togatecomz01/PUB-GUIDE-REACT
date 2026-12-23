import { useId, useRef, useState, type KeyboardEvent, type ClipboardEvent } from 'react';
import TextField, { type SelectOption } from '../TextField/TextField.tsx';
import { useFieldReset } from '../TextField/useFieldReset.ts';
import { useValue } from '../../../../hooks/useValue.ts';
import { cx } from '../../../../utils/cx.ts';
import styles from './PcPhoneTextField.module.scss';

const defaultPrefixes = ['010', '011', '016', '017', '018', '019'];
const carriers = ['SKT', 'KT', 'LGU+', '알뜰폰 SKT', '알뜰폰 KT', '알뜰폰 LGU+'].map((label) => ({
  label,
  value: label,
}));

export type PhoneTextFieldProps = {
  label?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  id?: string;
  className?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  phonePrefixes?: string[];
  carrierOptions?: SelectOption[];
  carrierName?: string;
  carrier?: string;
  defaultCarrier?: string;
  onCarrierChange?: (carrier: string) => void;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
};

/* 숫자 외의 문자 제거 */
function digits(text: string) {
  return text.replace(/\D/g, '');
}

/* 하이픈이 있는 입력 중간 값과 완성된 번호를 세 칸으로 분리 */
function splitPhone(text: string) {
  if (text.split('-').length === 3) {
    const [prefix, middle = '', last = ''] = text.split('-');
    return [digits(prefix), digits(middle).slice(0, 4), digits(last).slice(0, 4)];
  }
  const number = digits(text);
  const start = number.length === 10 && !number.startsWith('010') ? 6 : 7;
  return [number.slice(0, 3), number.slice(3, start), number.slice(start, start + 4)];
}

/* 통신사와 국번을 선택하고 나머지 번호를 두 칸에 입력 */
export default function PhoneTextField({
  label,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
  id,
  className,
  name,
  value,
  defaultValue = '',
  onValueChange,
  phonePrefixes = defaultPrefixes,
  carrierOptions = carriers,
  carrierName,
  carrier,
  defaultCarrier = '',
  onCarrierChange,
  required,
  disabled,
  readOnly,
}: PhoneTextFieldProps) {
  const generatedId = useId();
  const middleRef = useRef<HTMLInputElement>(null);
  const lastRef = useRef<HTMLInputElement>(null);
  const [current, update, reset] = useValue(value, defaultValue, onValueChange);
  const [carrierValue, changeCarrier, resetCarrier] = useValue(
    carrier,
    defaultCarrier,
    onCarrierChange,
  );
  const [prefixCleared, setPrefixCleared] = useState(false);
  const fieldRef = useFieldReset(resetNumber, resetCarrier);
  const fieldId = id ?? generatedId;
  const title = ariaLabel || label || '휴대폰 번호';
  const [savedPrefix, middle, last] = splitPhone(current);
  const prefixes = [...new Set(phonePrefixes.filter(Boolean))];
  // 처음에는 첫 국번을 표시하고, 선택을 비우거나 허용 목록에서 빠지면 다시 고르게 합니다.
  const initialPrefix = !current && !prefixCleared ? prefixes[0] : '';
  const prefix = prefixes.includes(savedPrefix) ? savedPrefix : initialPrefix || '';
  const hasDigits = Boolean(middle || last);
  const number = prefix && hasDigits ? [prefix, middle, last].join('-') : '';
  /* 선택할 수 없는 통신사는 화면과 제출값에서 모두 비우기 */
  const provider = carrierOptions.some(
    (option) => option.value === carrierValue && !option.disabled,
  )
    ? carrierValue
    : '';
  const isRequired = required || Boolean(hasDigits || provider);
  const selectProps = {
    kind: 'select',
    disabled: disabled || readOnly,
    required: isRequired,
    'aria-describedby': describedBy,
  } as const;
  const inputProps = {
    className: styles.part,
    inputMode: 'numeric',
    autoComplete: 'off',
    maxLength: 4,
    placeholder: '',
    disabled,
    readOnly,
    required: isRequired,
    'aria-describedby': describedBy,
  } as const;

  /* 폼 초기화 시 국번과 입력한 번호를 기본 상태로 복원 */
  function resetNumber() {
    setPrefixCleared(false);
    reset?.();
  }

  /* 앞자리 선택을 유지하고 입력한 번호만 하이픈으로 연결 */
  function changeNumber(first: string, second: string, third: string) {
    setPrefixCleared(!first && !second && !third);
    if (!second && !third) {
      update(first === prefixes[0] ? '' : first);
      return;
    }
    update([first, second, third].join('-'));
  }

  /* 가운데 네 자리를 채우면 마지막 칸으로 이동 */
  function changeMiddle(text: string) {
    const next = digits(text).slice(0, 4);
    changeNumber(prefix, next, last);
    if (middle.length < 4 && next.length === 4) lastRef.current?.focus();
  }

  /* 전체 번호를 붙여넣으면 국번과 나머지 두 칸에 나누어 표시 */
  function pasteNumber(event: ClipboardEvent<HTMLInputElement>) {
    const text = digits(event.clipboardData.getData('text'));
    if (text.length <= 4 || readOnly) return;
    event.preventDefault();
    const [first, second, third] = splitPhone(text);
    if (!prefixes.includes(first) || text.length > 11 || third.length !== 4) return;
    changeNumber(first, second, third);
    lastRef.current?.focus();
  }

  /* 마지막 칸이 비어 있을 때 Backspace로 가운데 칸에 복귀 */
  function returnToMiddle(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Backspace' || last || readOnly) return;
    event.preventDefault();
    middleRef.current?.focus();
    middleRef.current?.setSelectionRange(middle.length, middle.length);
  }

  return (
    <div className={cx(styles['phone-field'], className)} role="group" aria-label={title}>
      {label && <label htmlFor={fieldId}>{label}</label>}
      <div ref={fieldRef} className={styles.row}>
        <TextField
          {...selectProps}
          className={styles.carrier}
          id={fieldId}
          aria-label={title + ' 통신사'}
          placeholder="통신사"
          options={carrierOptions}
          value={provider}
          onValueChange={changeCarrier}
        />
        <div className={styles.number}>
          <TextField
            {...selectProps}
            className={styles.prefix}
            id={fieldId + '-prefix'}
            aria-label={title + ' 국번'}
            placeholder="국번"
            options={prefixes.map((item) => ({ value: item, label: item }))}
            value={prefix}
            onValueChange={(next) => changeNumber(next, middle, last)}
          />
          <span className={styles.separator} aria-hidden="true">
            -
          </span>
          <TextField
            {...inputProps}
            ref={middleRef}
            id={fieldId + '-middle'}
            aria-label={title + ' 가운데 자리'}
            pattern={prefix === '010' ? '[0-9]{4}' : '[0-9]{3,4}'}
            value={middle}
            onValueChange={changeMiddle}
            onPaste={pasteNumber}
          />
          <span className={styles.separator} aria-hidden="true">
            -
          </span>
          <TextField
            {...inputProps}
            ref={lastRef}
            id={fieldId + '-last'}
            aria-label={title + ' 끝 4자리'}
            pattern="[0-9]{4}"
            value={last}
            onValueChange={(text) => changeNumber(prefix, middle, digits(text).slice(0, 4))}
            onKeyDown={returnToMiddle}
            onPaste={pasteNumber}
          />
        </div>
      </div>
      {carrierName && (
        <input type="hidden" name={carrierName} value={provider} disabled={disabled} />
      )}
      {name && <input type="hidden" name={name} value={number} disabled={disabled} />}
    </div>
  );
}
