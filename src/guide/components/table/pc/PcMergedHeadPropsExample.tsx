import Table from '../../../../components/pc/Table/Table.tsx';
import styles from './PcMergedHeadExample.module.scss';

/* 혼합형 · 제목 두 줄 · props */
export default function PcMergedHeadPropsExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table
      caption="기간별 예금 금리"
      fixedWidth={fixedWidth}
      colgroup={
        <>
          <colgroup>
            <col className={styles.type} />
            <col className={styles.product} />
          </colgroup>
          <colgroup span={3} />
        </>
      }
      headers={[
        [
          { text: '구분', rowSpan: 2 },
          { text: '상품명', rowSpan: 2 },
          { text: '연 금리', colSpan: 3 },
        ],
        ['3개월', '6개월', '12개월'],
      ]}
      rows={[
        ['예금', '정기예금', '2.10%', '2.30%', '2.50%'],
        ['적금', '자유적금', '2.20%', '2.40%', '2.60%'],
      ]}
    />
  );
}
