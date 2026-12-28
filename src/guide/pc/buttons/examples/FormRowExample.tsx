import FormButton from '../../../../components/pc/buttons/FormButton/FormButton.tsx';
import styles from './FormRowExample.module.scss';

/* 입력창과 폼 버튼 사이의 간격은 화면에서 지정합니다. */
export default function FormRowExample() {
  return (
    <div className={styles.row}>
      <input aria-label="인증번호" placeholder="인증번호 입력" />
      <FormButton>확인</FormButton>
    </div>
  );
}
