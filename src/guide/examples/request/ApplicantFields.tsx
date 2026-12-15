import type { MouseEventHandler } from 'react';
import TextField from '../../../components/mobile/fields/TextField/TextField.tsx';
import FormButton from '../../../components/mobile/buttons/FormButton/FormButton.tsx';
import type { RequestErrors, RequestValues } from './types.ts';

type ApplicantFieldsProps = {
  values: RequestValues;
  errors: RequestErrors;
  onChange: (field: keyof RequestErrors, value: string) => void;
  onCheckEmail: MouseEventHandler<HTMLButtonElement>;
  emailHelp: string;
};
export default function ApplicantFields({
  values,
  errors,
  onChange,
  onCheckEmail,
  emailHelp,
}: ApplicantFieldsProps) {
  return (
    <>
      <TextField
        label="이름"
        name="name"
        autoComplete="off"
        placeholder="이름을 입력해 주세요"
        required
        value={values.name}
        status={errors.name ? 'error' : 'default'}
        helperText={errors.name}
        onValueChange={(value) => onChange('name', value)}
      />
      <TextField
        label="이메일"
        name="email"
        type="email"
        autoComplete="off"
        placeholder="name@example.com"
        required
        value={values.email}
        onValueChange={(value) => onChange('email', value)}
        status={errors.email ? 'error' : 'default'}
        helperText={errors.email ?? emailHelp}
        endAdornment={<FormButton onClick={onCheckEmail}>입력 확인</FormButton>}
      />
    </>
  );
}
