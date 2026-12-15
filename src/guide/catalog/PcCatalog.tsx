import Button from '../../components/pc/buttons/Button/Button.tsx';
import { PageTitle } from '../ui/GuideUi.tsx';
import styles from './ComponentCatalog.module.scss';

export default function PcCatalog() {
  return (
    <>
      <PageTitle
        title="PC 컴포넌트"
        description="컴포넌트를 선택해 동작을 확인하고 사용 코드를 복사하세요."
      />
      <div className={styles.grid}>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <Button size="m">확인</Button>
          </div>
          <a href="#pc-button">
            <strong>버튼</strong>
            <code>Button</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>종류와 크기별 마우스 올림·비활성 상태</p>
        </article>
      </div>
    </>
  );
}
