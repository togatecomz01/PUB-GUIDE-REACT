import Table from '../../../../components/pc/Table/Table.tsx';

/* 세로형 · 3:7 */
export default function PcVerticalExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table caption="예금 가입 정보" variant="vertical" fixedWidth={fixedWidth}>
      <tbody>
        <tr>
          <th scope="row">상품명</th>
          <td>정기예금</td>
        </tr>
        <tr>
          <th scope="row">가입 기간</th>
          <td>12개월</td>
        </tr>
        <tr>
          <th scope="row">가입 금액</th>
          <td>1,000,000원</td>
        </tr>
        <tr>
          <th scope="row">이자 지급</th>
          <td>만기 일시 지급</td>
        </tr>
      </tbody>
    </Table>
  );
}
