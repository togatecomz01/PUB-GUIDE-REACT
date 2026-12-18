import Table from '../../../../components/pc/Table/Table.tsx';

/* 가로형 · 합계 */
export default function PcTotalExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table caption="월별 입출금 합계" fixedWidth={fixedWidth}>
      <thead>
        <tr>
          <th scope="col">기간</th>
          <th scope="col">입금액</th>
          <th scope="col">출금액</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1월</td>
          <td>300,000원</td>
          <td>100,000원</td>
        </tr>
        <tr>
          <td>2월</td>
          <td>150,000원</td>
          <td>50,000원</td>
        </tr>
        <tr>
          <td>3월</td>
          <td>50,000원</td>
          <td>20,000원</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">합계</th>
          <td>500,000원</td>
          <td>170,000원</td>
        </tr>
      </tfoot>
    </Table>
  );
}
