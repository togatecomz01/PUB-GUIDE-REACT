import { useState } from 'react';
import Icon, { iconNames, type IconSize } from '../../../components/common/Icon/Icon.tsx';
import styles from '../../ui/details/ExpansionGuide.module.scss';

const sizes = {
  mobile: [16, 20, 24, 32],
  pc: [20, 24, 28, 32],
} as const;

export default function IconGallery() {
  const [device, setDevice] = useState<'mobile' | 'pc'>('mobile');
  const [size, setSize] = useState<IconSize>(20);

  function changeDevice(value: string) {
    const isPc = value === 'pc';
    setDevice(isPc ? 'pc' : 'mobile');
    setSize(isPc ? 24 : 20);
  }
  return (
    <>
      <div className={styles['icon-size']}>
        <label>
          기기
          <select value={device} onChange={(event) => changeDevice(event.target.value)}>
            <option value="mobile">모바일</option>
            <option value="pc">PC</option>
          </select>
        </label>
        <label>
          아이콘 크기
          <select
            value={size}
            onChange={(event) => setSize(sizes[device][event.target.selectedIndex])}
          >
            {sizes[device].map((value) => (
              <option key={value} value={value}>
                {value}px
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className={styles.icons}>
        {iconNames.map((name) => (
          <div key={name}>
            <Icon name={name} size={size} />
            <code>{name}</code>
          </div>
        ))}
      </div>
    </>
  );
}
