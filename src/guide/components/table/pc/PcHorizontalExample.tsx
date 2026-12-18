import Table from '../../../../components/pc/Table/Table.tsx';

/* 가로형 */
export default function PcHorizontalExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table caption="입금 내역" fixedWidth={fixedWidth}>
      <thead>
        <tr>
          <th scope="col">거래일</th>
          <th scope="col">항목</th>
          <th scope="col">입금액</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>3월 2일</td>
          <td>정기 입금</td>
          <td>300,000원</td>
        </tr>
        <tr>
          <td>3월 9일</td>
          <td>추가 입금</td>
          <td>150,000원</td>
        </tr>
        <tr>
          <td>3월 16일</td>
          <td>추가 입금</td>
          <td>50,000원</td>
        </tr>
      </tbody>
    </Table>
  );
}
