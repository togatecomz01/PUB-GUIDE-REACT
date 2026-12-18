import Table from '../../../../components/pc/Table/Table.tsx';
import styles from './PcVerticalGroupExample.module.scss';

/* 세로형 · 제목 병합 */
export default function PcVerticalGroupExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table caption="적금 상품 안내" variant="vertical" fixedWidth={fixedWidth}>
      <colgroup>
        <col className={styles.group} />
        <col className={styles.item} />
        <col />
      </colgroup>
      <tbody>
        <tr>
          <th scope="rowgroup" rowSpan={2}>
            가입 조건
          </th>
          <th scope="row">대상</th>
          <td>개인 고객</td>
        </tr>
        <tr>
          <th scope="row">기간</th>
          <td>12개월</td>
        </tr>
      </tbody>
      <tbody>
        <tr>
          <th scope="row" colSpan={2}>
            납입 방식
          </th>
          <td>매월 정액 납입</td>
        </tr>
        <tr className={styles.details}>
          <th scope="row" colSpan={2}>
            가입 순서
          </th>
          <td>
            1. 가입 기간을 선택합니다.
            <br />
            2. 매월 납입할 금액을 입력합니다.
            <br />
            3. 입력한 내용을 확인합니다.
          </td>
        </tr>
      </tbody>
    </Table>
  );
}
