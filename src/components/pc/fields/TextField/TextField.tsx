import { useId, type ComponentPropsWithRef } from 'react';
import Icon from '../../../common/Icon/Icon.tsx';
import FormButton from '../../buttons/FormButton/FormButton.tsx';
import { useFieldReset } from './useFieldReset.ts';
import { useValue } from '../../../../hooks/useValue.ts';
import { cx } from '../../../../utils/cx.ts';
import styles from './PcTextField.module.scss';

type FieldName =
  | { label: string; 'aria-label'?: string; 'aria-labelledby'?: string }
  | { label?: string; 'aria-label': string; 'aria-labelledby'?: string }
  | { label?: string; 'aria-label'?: string; 'aria-labelledby': string };

type FieldOptions = {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  actionLabel?: string;
  onAction?: (value: string) => void;
};

type NativeField<T extends 'input' | 'select'> = Omit<
  ComponentPropsWithRef<T>,
  keyof FieldOptions | keyof FieldName | 'size' | 'multiple' | 'children' | 'onChange' | 'type'
>;

export type SelectOption = { value: string; label: string; disabled?: boolean };
export type TextFieldProps = FieldName &
  FieldOptions &
  (
    | (NativeField<'input'> & {
        kind?: 'basic' | 'unit';
        unit?: string;
        type?: 'text' | 'password';
      })
    | (NativeField<'select'> & { kind: 'select'; options: SelectOption[] })
  );

/* 기본 입력, 단위가 붙는 입력, 목록에서 선택하는 입력을 표시 */
export default function TextField({
  id,
  label,
  className,
  placeholder,
  value,
  defaultValue = '',
  onValueChange,
  actionLabel,
  onAction,
  disabled,
  ...field
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const [inputValue, update, reset] = useValue(value, defaultValue, onValueChange);

  const fieldRef = useFieldReset(reset);
  /* 선택할 수 없는 값은 화면, 폼 제출, 보조 버튼에서 모두 빈 값으로 처리 */
  const current =
    field.kind === 'select' &&
    !field.options.some((option) => option.value === inputValue && !option.disabled)
      ? ''
      : inputValue;

  let control;
  if (field.kind === 'select') {
    const { kind, options, ...select } = field;
    control = (
      <>
        <select
          {...select}
          id={fieldId}
          value={current}
          disabled={disabled}
          data-empty={!current || undefined}
          onChange={(event) => update(event.target.value)}
        >
          <option value="">{placeholder ?? '선택해 주세요.'}</option>
          {options
            .filter((option) => option.value !== '')
            .map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
        </select>
        <Icon className={styles.arrow} name="chevron_down" size={24} />
      </>
    );
  } else {
    const { kind, unit = '원', type = 'text', ...input } = field;
    const showUnit = kind === 'unit' && Boolean(unit);
    const unitId = fieldId + '-unit';
    control = (
      <>
        <input
          {...input}
          id={fieldId}
          type={type}
          placeholder={
            placeholder ?? (kind === 'unit' ? '금액을 입력하세요.' : '내용을 입력해 주세요.')
          }
          value={current}
          disabled={disabled}
          onChange={(event) => update(event.target.value)}
          aria-describedby={cx(input['aria-describedby'], showUnit && unitId) || undefined}
        />
        {showUnit && (
          <span id={unitId} className={styles.unit}>
            {unit}
          </span>
        )}
      </>
    );
  }

  return (
    <div className={cx(styles['text-field'], className)}>
      {label && <label htmlFor={fieldId}>{label}</label>}
      <div className={styles.row}>
        <div
          ref={fieldRef}
          className={styles.control}
          data-disabled={disabled || undefined}
          data-unit={field.kind === 'unit' || undefined}
        >
          {control}
        </div>
        {actionLabel && (
          <FormButton
            className={styles.action}
            disabled={disabled}
            onClick={() => onAction?.(current)}
          >
            {actionLabel}
          </FormButton>
        )}
      </div>
    </div>
  );
}
