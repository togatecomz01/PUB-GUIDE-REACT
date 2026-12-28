import Table from '../../../../components/pc/Table/Table.tsx';
import styles from './PcVerticalGroupExample.module.scss';

/* 세로형 · 제목 병합 · props */
export default function PcVerticalGroupPropsExample({
  fixedWidth = false,
}: {
  fixedWidth?: boolean;
}) {
  return (
    <Table
      caption="적금 상품 안내"
      variant="vertical"
      fixedWidth={fixedWidth}
      colgroup={
        <colgroup>
          <col className={styles.group} />
          <col className={styles.item} />
          <col />
        </colgroup>
      }
      rows={[
        [{ text: '가입 조건', rowSpan: 2 }, { text: '대상', scope: 'row' }, '개인 고객'],
        [{ text: '기간', scope: 'row' }, '12개월'],
        [{ text: '납입 방식', colSpan: 2 }, '매월 정액 납입'],
        [
          { text: '가입 순서', colSpan: 2, className: styles.details },
          {
            text: (
              <>
                1. 가입 기간을 선택합니다.
                <br />
                2. 매월 납입할 금액을 입력합니다.
                <br />
                3. 입력한 내용을 확인합니다.
              </>
            ),
          },
        ],
      ]}
    />
  );
}
