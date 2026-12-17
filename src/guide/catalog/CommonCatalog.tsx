import Icon from '../../components/common/Icon/Icon.tsx';
import SelectionGroup from '../../components/common/SelectionGroup/SelectionGroup.tsx';
import Checkbox from '../../components/mobile/selection/Checkbox/Checkbox.tsx';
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
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <SelectionGroup legend="알림 수신 방법">
              <Checkbox label="이메일" defaultChecked />
              <Checkbox label="문자" />
            </SelectionGroup>
          </div>
          <div className={styles.groupTitle}>
            <strong>선택 묶음</strong>
            <code>SelectionGroup</code>
          </div>
          <p>각 예제의 배치에서 가로·세로 묶음을 선택하세요.</p>
          <div className={styles.groupLinks}>
            <a href="#checkbox">모바일 체크박스</a>
            <a href="#radio">모바일 라디오</a>
            <a href="#pc-checkbox">PC 체크박스</a>
            <a href="#pc-radio">PC 라디오</a>
          </div>
        </article>
      </div>
    </>
  );
}
