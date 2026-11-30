import Icon, { iconNames } from '../../../components/Icon/Icon.tsx';
import styles from './ExpansionGuide.module.scss';

export default function IconGallery() {
  return (
    <div className={styles.icons}>
      {iconNames.map((name) => (
        <div key={name}>
          <Icon name={name} />
          <code>{name}</code>
        </div>
      ))}
    </div>
  );
}
