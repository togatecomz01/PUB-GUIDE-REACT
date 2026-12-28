import { useState } from 'react';
import type { MouseEvent, SubmitEvent } from 'react';
import Badge from '../../../components/mobile/Badge/Badge.tsx';
import BottomCTA from '../../../components/mobile/BottomCTA/BottomCTA.tsx';
import TextField from '../../../components/mobile/fields/TextField/TextField.tsx';
import FormButton from '../../../components/mobile/buttons/FormButton/FormButton.tsx';
import SelectField from '../../../components/mobile/fields/SelectField/SelectField.tsx';
import { serviceOptions, type ChangeField, type RequestValues } from './useRequestExample.ts';
import styles from './RequestPage.module.scss';

type RequestErrors = { name?: string; email?: string };
type RequestFormProps = {
  values: RequestValues;
  onChange: ChangeField;
  onCheckEmail: () => void;
  emailHelp: string;
  onReview: () => void;
};
/* 이메일의 입력 여부와 브라우저가 판단한 형식을 확인 */
function getEmailError(input: HTMLInputElement | null | undefined) {
  if (!input?.value.trim()) return '이메일을 입력해 주세요.';
  if (input.validity.typeMismatch) return '이메일 형식을 확인해 주세요.';
}

export default function RequestForm({
  values,
  onChange,
  onCheckEmail,
  emailHelp,
  onReview,
}: RequestFormProps) {
  const [errors, setErrors] = useState<RequestErrors>({});

  /* 신청자 정보를 수정하면 해당 오류만 해제 */
  function changeApplicantField(field: keyof RequestErrors, value: string) {
    onChange(field, value);
    setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
  }

  /* 이메일 옆 입력 확인 버튼으로 이메일만 검사 */
  function checkEmail(event: MouseEvent<HTMLButtonElement>) {
    const input = event.currentTarget.form?.querySelector<HTMLInputElement>('input[name="email"]');
    const error = getEmailError(input);
    setErrors((previous) => ({ ...previous, email: error }));
    if (error) {
      requestAnimationFrame(() => input?.focus());
      return;
    }
    onCheckEmail();
  }

  /* 필수 입력과 이메일 형식을 검사한 뒤 확인 시트 열기 */
  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const emailInput = form.querySelector<HTMLInputElement>('input[name="email"]');
    const nextErrors: RequestErrors = {
      name: values.name.trim() ? undefined : '이름을 입력해 주세요.',
      email: getEmailError(emailInput),
    };

    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email) {
      const firstInvalid = nextErrors.name
        ? form.querySelector<HTMLInputElement>('input[name="name"]')
        : emailInput;
      requestAnimationFrame(() => firstInvalid?.focus());
      return;
    }
    onReview();
  }
  return (
    <form className={styles.form} noValidate onSubmit={submit}>
      <header className={styles.intro}>
        <Badge variant="fill" tone="brand-weak" size="s">
          컴포넌트 조합 예제
        </Badge>
        <h2>입력부터 확인까지</h2>
        <p>
          예시 데이터를 입력해 보세요.
          <br />
          입력 → 확인 시트 → 완료 모달로 연결됩니다.
        </p>
      </header>
      <fieldset className={styles.fields}>
        <legend>신청자 정보</legend>
        <TextField
          label="이름"
          name="name"
          autoComplete="off"
          placeholder="이름을 입력해 주세요"
          required
          value={values.name}
          status={errors.name ? 'error' : 'default'}
          helperText={errors.name}
          onValueChange={(value) => changeApplicantField('name', value)}
        />
        <TextField
          label="이메일"
          name="email"
          type="email"
          autoComplete="off"
          placeholder="name@example.com"
          required
          value={values.email}
          onValueChange={(value) => changeApplicantField('email', value)}
          status={errors.email ? 'error' : 'default'}
          helperText={errors.email ?? emailHelp}
          endAdornment={<FormButton onClick={checkEmail}>입력 확인</FormButton>}
        />
      </fieldset>
      <fieldset className={styles.fields}>
        <legend>문의 내용</legend>
        <SelectField
          label="문의 유형"
          name="service"
          options={serviceOptions}
          value={values.service}
          onValueChange={(value) => onChange('service', value)}
        />
        <TextField
          label="요청사항 (선택)"
          name="note"
          placeholder="간단히 입력해 주세요"
          value={values.note}
          onValueChange={(value) => onChange('note', value)}
        />
      </fieldset>
      <footer className={styles.footer}>
        <p>화면 연결 예제이며 실제 신청·인증·서버 전송은 하지 않습니다.</p>
        <BottomCTA className={styles.cta} primary={{ label: '입력 내용 확인', type: 'submit' }} />
      </footer>
    </form>
  );
}
