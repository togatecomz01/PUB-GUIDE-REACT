import Toast from '../../../components/mobile/Toast/Toast.tsx';
import Header from '../../../components/mobile/Header/Header.tsx';
import Modal from '../../../components/mobile/Modal/Modal.tsx';
import RequestForm from './RequestForm.tsx';
import ReviewSheet from './ReviewSheet.tsx';
import useRequestExample from './useRequestExample.ts';
import styles from './RequestPage.module.scss';

/* 신청서와 확인 시트, 완료 모달, 토스트를 순서대로 연결 */
export default function RequestPage() {
  const demo = useRequestExample();
  return (
    <div className={styles.page} role="group" aria-label="서비스 신청 화면">
      <Header type="sub-page" title="서비스 신청 예제" gradient={false} />
      <div className={styles.content}>
        <RequestForm
          values={demo.values}
          onChange={demo.changeField}
          emailHelp={demo.emailHelp}
          onCheckEmail={demo.checkEmail}
          onReview={demo.openReview}
        />
        <ReviewSheet
          open={demo.stage === 'review'}
          values={demo.values}
          onClose={demo.closeReview}
          onConfirm={demo.complete}
        />
        <Modal
          open={demo.stage === 'complete'}
          onClose={demo.closeCompletion}
          title="예제 연결 완료"
          description="폼에서 입력한 내용이 확인 시트를 거쳐 완료 모달까지 연결되었습니다. 실제 신청은 전송하지 않았습니다."
          confirmLabel="화면으로 돌아가기"
        />
        <Toast
          open={demo.toastOpen}
          message="예제 흐름을 끝까지 확인했습니다."
          onClose={demo.closeToast}
        />
      </div>
    </div>
  );
}
