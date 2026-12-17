import { useId } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cx } from '../../../../utils/cx.ts';
import styles from './PcRadio.module.scss';

export type RadioVariant = 'default' | 'box';
type InputProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'size' | 'children'>;

// 옆에 입력칸이 있으면 같은 그룹의 선택값을 확인할 수 있도록 checked를 받습니다.
export type RadioProps = InputProps &
  (
    | { variant?: RadioVariant; label?: ReactNode; inputProps?: never }
    | {
        variant?: 'default';
        label: string;
        inputProps: InputProps;
        checked: boolean;
        defaultChecked?: never;
      }
  );

/* 같은 name에서 하나만 선택하고, 직접 입력은 해당 항목을 선택했을 때만 허용 */
export default function Radio({
  variant = 'default',
  label,
  className,
  disabled,
  id,
  inputProps,
  ...radio
}: RadioProps) {
  const generatedId = useId();
  const radioId = id ?? generatedId;
  const text = variant === 'box' ? label || 'Radio Button' : label;
  const canType = radio.checked && !disabled && !inputProps?.disabled;

  return (
    <span
      className={cx(styles.root, styles[variant], className)}
      data-disabled={disabled || undefined}
    >
      <input {...radio} className={styles.input} id={radioId} type="radio" disabled={disabled} />
      <label className={styles.visual} htmlFor={radioId}>
        <span className={styles.mark} aria-hidden="true" />
        {text != null && <span className={styles.label}>{text}</span>}
      </label>
      {inputProps && (
        <input
          aria-label={label + ' 직접 입력'}
          placeholder="내용을 입력해 주세요."
          {...inputProps}
          className={cx(styles.detail, inputProps.className)}
          type="text"
          disabled={!canType}
          data-disabled={disabled || inputProps.disabled || undefined}
        />
      )}
    </span>
  );
}
