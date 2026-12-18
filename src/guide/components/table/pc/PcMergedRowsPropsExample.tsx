import Table from '../../../../components/pc/Table/Table.tsx';
import styles from './PcMergedRowsExample.module.scss';

/* 혼합형 · 본문 병합 · props */
export default function PcMergedRowsPropsExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table
      caption="거래별 이용 안내"
      fixedWidth={fixedWidth}
      colgroup={
        <colgroup>
          <col span={2} className={styles.type} />
          <col className={styles.content} />
          <col />
        </colgroup>
      }
      headers={['구분', '항목', '이용 방법', '비고']}
      rows={[
        [
          { text: '조회', rowSpan: 3 },
          '잔액',
          '계좌별 잔액 확인',
          { text: '로그인 후 이용', rowSpan: 3 },
        ],
        ['거래', '기간별 거래 내역 조회'],
        ['이자', '이자 지급 내역 조회'],
        [
          { text: '이체', rowSpan: 3 },
          { text: '자동 이체', rowSpan: 2 },
          '이체 일정 등록',
          {
            text: (
              <>
                · 이체 한도 확인
                <br />· 계좌 정보 확인
              </>
            ),
            rowSpan: 3,
          },
        ],
        ['이체 일정 변경'],
        ['즉시 이체', '받는 계좌로 송금'],
      ]}
    />
  );
}
