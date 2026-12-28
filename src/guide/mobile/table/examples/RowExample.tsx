import Table from '../../../../components/mobile/Table/Table.tsx';

/* 왼쪽 제목 · 5:5 */
export default function RowExample() {
  return (
    <Table caption="예금 가입 정보">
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
          <td>100만원</td>
        </tr>
        <tr>
          <th scope="row">이자 지급</th>
          <td>만기 일시</td>
        </tr>
      </tbody>
    </Table>
  );
}
