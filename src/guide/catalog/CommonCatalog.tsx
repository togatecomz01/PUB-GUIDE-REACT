import Icon from '../../components/common/Icon/Icon.tsx';
import { PageTitle } from '../ui/GuideUi.tsx';
import styles from './ComponentCatalog.module.scss';

export default function CommonCatalog() {
  return (
    <>
      <PageTitle
        title="공통 컴포넌트"
        description="모바일과 PC에서 같은 경로로 가져다 쓰는 컴포넌트입니다."
      />
      <div className={styles.grid}>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <div className={styles.iconRow}>
              <Icon name="user" />
              <Icon name="envelope" />
              <Icon name="message" />
            </div>
          </div>
          <a href="#icon">
            <strong>아이콘</strong>
            <code>Icon</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>이름과 크기로 가져다 쓰는 SVG</p>
        </article>
      </div>
    </>
  );
}
