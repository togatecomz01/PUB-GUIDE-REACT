import { useState } from 'react';
import { getPartLabel } from '../../FieldFrame/FieldFrame.tsx';
import type { ChangeEvent, ClipboardEvent } from 'react';
import Icon from '../../../../common/Icon/Icon.tsx';
import type { InputPartProps } from './inputParts.ts';
import styles from '../TextField.module.scss';

type EmailInputProps = InputPartProps & { emailDomains: string[] };

/* 아이디와 도메인을 입력하고 이메일 값으로 전달 */
export default function EmailInput({
  ids,
  inputProps,
  value,
  onValueChange,
  emailDomains,
}: EmailInputProps) {
  const [typedDomain, setTypedDomain] = useState<string | null>(null);
  const [user = '', domain = ''] = value.split('@');
  const placeholder = inputProps.placeholder ?? '아이디';
  const domains = [...new Set(emailDomains.filter(Boolean))];
  const isDirect =
    !domains.length || typedDomain === domain || (domain !== '' && !domains.includes(domain));
  const domainProps = {
    'aria-describedby': ids.describedBy,
    'aria-invalid': ids.invalid,
    disabled: inputProps.disabled,
    required: inputProps.required,
  };

  /* 아이디와 도메인을 합쳐 이메일 값 전달 */
  function updateEmail(userPart: string, domainPart: string) {
    onValueChange(userPart || domainPart ? `${userPart}@${domainPart}` : '');
  }
  /* 아이디 입력 변경 시 현재 도메인과 합쳐 전달 */
  function changeUser(event: ChangeEvent<HTMLInputElement>) {
    updateEmail(event.target.value, domain);
  }
  /* 아이디 칸에 이메일 전체를 붙여넣으면 두 칸을 채웁니다. */
  function pasteEmail(event: ClipboardEvent<HTMLInputElement>) {
    inputProps.onPaste?.(event);
    if (event.defaultPrevented || inputProps.disabled || inputProps.readOnly) return;

    const address = /^([^@\s]+)@([^@\s]+)$/.exec(event.clipboardData.getData('text').trim());
    if (!address) return;

    event.preventDefault();
    setTypedDomain(null);
    updateEmail(address[1], address[2]);
  }
  /* 목록에서 도메인을 고르거나 빈 직접 입력칸 열기 */
  function selectDomain(event: ChangeEvent<HTMLSelectElement>) {
    const selected = event.target.value;
    const direct = selected === '@direct';
    setTypedDomain(direct ? '' : null);
    updateEmail(user, direct ? '' : selected);
  }

  /* 목록에 있는 도메인을 직접 입력해도 입력칸 유지 */
  function changeDomain(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.value;
    setTypedDomain(next);
    updateEmail(user, next);
  }

  return (
    <>
      <span className={styles['email-user']}>
        {/* 안내 문구와 입력값 중 더 긴 쪽의 실제 글자 폭을 사용합니다. */}
        <span aria-hidden="true">
          {placeholder || '아이디'}
          <br />
          {user}
        </span>
        <input
          {...inputProps}
          {...getPartLabel(ids, 'input', '아이디')}
          type="text"
          placeholder={placeholder}
          value={user}
          onChange={changeUser}
          onPaste={pasteEmail}
        />
      </span>
      <span className={styles.separator} aria-hidden="true">
        @
      </span>
      <span className={styles.domain}>
        {isDirect && (
          <input
            {...domainProps}
            className={styles.input}
            {...getPartLabel(ids, 'domain', '도메인 직접 입력')}
            type="text"
            inputMode="email"
            placeholder="직접 입력"
            autoFocus={typedDomain === ''}
            value={domain}
            readOnly={inputProps.readOnly}
            onChange={changeDomain}
          />
        )}
        {domains.length > 0 && (
          <>
            <select
              {...domainProps}
              {...getPartLabel(ids, 'domain-list', '도메인 선택')}
              data-empty={!domain || undefined}
              data-direct={isDirect || undefined}
              value={isDirect ? '@direct' : domain}
              disabled={inputProps.disabled || inputProps.readOnly}
              onChange={selectDomain}
            >
              <option value="">선택</option>
              {domains.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
              <option value="@direct">직접 입력</option>
            </select>
            <Icon className={styles.arrow} name="chevron_down" size={24} />
          </>
        )}
      </span>
    </>
  );
}
