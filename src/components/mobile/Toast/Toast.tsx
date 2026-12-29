import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import Icon from '../../common/Icon/Icon.tsx';
import { cx } from '../../../utils/cx.ts';
import styles from './Toast.module.scss';
export type ToastProps = {
  open: boolean;
  message: string;
  onClose: () => void;
  duration?: number;
  icon?: ReactNode | false;
  position?: 'fixed' | 'inline';
  className?: string;
};
/* 결과 문구를 표시하고 지정 시간이 지나면 닫기 요청 */
export default function Toast({
  open,
  message,
  onClose,
  duration = 3000,
  icon,
  position = 'fixed',
  className,
}: ToastProps) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);
  useEffect(() => {
    if (!open || duration <= 0) return;
    let remaining = duration;
    let startedAt = 0;
    let timer: number | undefined;

    /* 다른 탭이나 앱에 머문 시간은 알림 표시 시간에서 제외 */
    function syncTimer() {
      if (timer !== undefined) {
        window.clearTimeout(timer);
        remaining -= performance.now() - startedAt;
        timer = undefined;
      }
      if (document.hidden) return;

      startedAt = performance.now();
      timer = window.setTimeout(() => {
        document.removeEventListener('visibilitychange', syncTimer);
        close.current();
      }, remaining);
    }

    syncTimer();
    document.addEventListener('visibilitychange', syncTimer);
    return () => {
      document.removeEventListener('visibilitychange', syncTimer);
      window.clearTimeout(timer);
    };
  }, [open, message, duration]);
  return (
    <div
      className={cx(styles.live, position === 'fixed' && styles.fixed, className)}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {open && (
        <div className={styles.toast}>
          {icon !== false && (
            <span className={styles.icon}>{icon ?? <Icon name="check" size={16} />}</span>
          )}
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
