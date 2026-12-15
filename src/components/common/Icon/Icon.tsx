import { iconSources, iconSources24 } from './iconSources.ts';
import { cx } from '../../../utils/cx.ts';
import styles from './Icon.module.scss';

export type IconName = keyof typeof iconSources;
export const iconNames = Object.keys(iconSources) as IconName[];
export const iconSizes = [16, 20, 24, 28, 32] as const;
export type IconSize = (typeof iconSizes)[number];
export type IconProps = {
  name: IconName;
  size?: IconSize;
  label?: string;
  className?: string;
};
/* 이름에 맞는 SVG를 지정한 크기로 표시 */
export default function Icon({ name, size = 20, label, className }: IconProps) {
  const svg = size === 24 ? (iconSources24[name] ?? iconSources[name]) : iconSources[name];
  const source = svg?.replace(/#222222|#1E1E1E/gi, 'currentColor') ?? '';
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
