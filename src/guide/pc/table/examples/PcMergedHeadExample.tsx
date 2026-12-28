import Table from '../../../../components/pc/Table/Table.tsx';
import styles from './PcMergedHeadExample.module.scss';

/* 혼합형 · 제목 두 줄 */
export default function PcMergedHeadExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table caption="기간별 예금 금리" fixedWidth={fixedWidth}>
      <colgroup>
        <col className={styles.type} />
        <col className={styles.product} />
      </colgroup>
      <colgroup span={3} />
      <thead>
        <tr>
          <th scope="col" rowSpan={2}>
            구분
          </th>
          <th scope="col" rowSpan={2}>
            상품명
          </th>
          <th scope="colgroup" colSpan={3}>
            연 금리
          </th>
        </tr>
        <tr>
          <th scope="col">3개월</th>
          <th scope="col">6개월</th>
          <th scope="col">12개월</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>예금</td>
          <td>정기예금</td>
          <td>2.10%</td>
          <td>2.30%</td>
          <td>2.50%</td>
        </tr>
        <tr>
          <td>적금</td>
          <td>자유적금</td>
          <td>2.20%</td>
          <td>2.40%</td>
          <td>2.60%</td>
        </tr>
      </tbody>
    </Table>
  );
}
