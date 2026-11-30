import { iconSources } from './iconSources.ts';
import { cx } from '../../utils/cx.ts';
import styles from './Icon.module.scss';

export type IconName = keyof typeof iconSources;
export const iconNames = Object.keys(iconSources) as IconName[];
export type IconProps = {
  name: IconName;
  size?: 16 | 20 | 24 | 32;
  label?: string;
  className?: string;
};
/* 이름에 맞는 SVG를 지정한 크기로 표시 */
export default function Icon({ name, size = 20, label, className }: IconProps) {
  const source = iconSources[name]?.replace(/#222222/g, 'currentColor') ?? '';
  return (
    <span
      className={cx(styles.icon, styles['size-' + size], className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: source }}
    />
  );
}
