import type { ComponentPropsWithRef } from 'react';
import Icon from '../../../common/Icon/Icon.tsx';
import { cx } from '../../../../utils/cx.ts';
import styles from './PcDownloadButton.module.scss';

export type DownloadButtonProps = ComponentPropsWithRef<'button'> & { variant?: 'text' | 'icon' };

/* 본문의 다운로드 문구 또는 표·목록의 다운로드 아이콘 표시 */
export default function DownloadButton({
  variant = 'text',
  type = 'button',
  className,
  children = '다운로드',
  ...props
}: DownloadButtonProps) {
  if (variant === 'icon') {
    return (
      <button
        {...props}
        type={type}
        className={cx(styles['download-button'], styles.icon, className)}
        aria-label={props['aria-label'] || '다운로드'}
      >
        <Icon name="download" size={24} />
      </button>
    );
  }
  const isPlainLabel = typeof children === 'string' || typeof children === 'number';

  return (
    <button
      {...props}
      type={type}
      className={cx(styles['download-button'], styles.text, className)}
    >
      {isPlainLabel ? <span className={styles.label}>{children}</span> : children}
    </button>
  );
}
